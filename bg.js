onunhandledrejection = e => e.preventDefault();
{
  let { action, commands, contextMenus, debugger: _debugger, downloads, runtime, scripting } = chrome;
  let debuggerOnEvent;
  let port;
  let f = (a, b) => {
    scripting.executeScript({
      target: { tabId: (b ??= a).id, allFrames: !0 },
      files: ["main.js"]
    }, results => {
      let i = results.length;
      while (i) {
        let result = results[--i].result;
        if (result) {
          if (result.length === 2) {
            let bmp = result[1];
            let cvs = new OffscreenCanvas(bmp.width, bmp.height);
            cvs.getContext("bitmaprenderer").transferFromImageBitmap(bmp);
            cvs.convertToBlob().then(e => fr.readAsDataURL(e));
            let fr = new FileReader;
            fr.onload = () => downloads.download({ filename, url: fr.result });
          } else {
            let target = { tabId: b.id };
            _debugger.attach(target, "1.3");
            new Promise(resolve => {
              let dpr = result[7];
              let width = result[5];
              let clipData = {
                captureBeyondViewport: !0,
                clip: {
                  x: result[3] * dpr,
                  y: result[4] * dpr,
                  width: width * dpr,
                  height: result[6] * dpr,
                  scale: result[1] / width * dpr
                }
              };
              if (m[8])
                return resolve(_debugger.sendCommand(target, "Page.captureScreenshot", clipData));
              _debugger.sendCommand(target, "Target.setAutoAttach", {
                autoAttach: !0,
                waitForDebuggerOnStart: !1,
                flatten: !0,
                filter: [{ type: "iframe", exclude: !1 }]
              });
              return _debugger.onEvent.addListener(debuggerOnEvent = (source, method, params) =>
                method === "Target.attachedToTarget" &&
                resolve(_debugger.sendCommand({ ...source, sessionId: params.sessionId }, "Page.captureScreenshot", clipData))
              );
            }).then(e => (
              downloads.download({ filename, url: "data:image/png;base64," + e.data }),
              _debugger.detach(target)
            ));
          }
          let $0 = result[0];
          let $1 = $0 % 60;
          let $2 = $0 % 3600 / 60 ^ 0;
          return filename += ($0 >= 3600 ? ($0 / 3600 ^ 0) + "h-" : "") +
            ($2 ? $2 + "m-" : "") +
            (($0 = $1 ^ 0) ? $0 + "s-" : "") +
            (($1 - $0) * 1000 ^ 0) +
            "ms.png";
        }
      }
    });
    let filename = b.title.trim().replace(/^\.|[|?":/<>*\\]/g, "_") + "-";
  }
  action.onClicked.addListener(f);
  contextMenus.onClicked.addListener(f);
  commands.onCommand.addListener(f);
  _debugger.onDetach.addListener(() => (
    port?.disconnect(),
    port = 0,
    _debugger.onEvent.removeListener(debuggerOnEvent)
  ));
  runtime.onConnect.addListener(p => port = p);
  runtime.onInstalled.addListener(() =>
    contextMenus.create({
      id: "",
      title: "Snap video frame",
      contexts: ["page", "video"],
      documentUrlPatterns: ["https://*/*", "file://*"]
    })
  );
}
