{
  onunhandledrejection = e => (
    e?.preventDefault(),
    resolver &&= (resolver(), 0),
    _debugger.onEvent.removeListener(debuggerOnEvent)
  );
  let { action, commands, contextMenus, debugger: _debugger, downloads, runtime, scripting } = chrome;
  let debuggerOnEvent;
  let resolver;
  let f = (a, b) => scripting.executeScript({
    target: { tabId: (b ?? a).id, allFrames: !0 },
    files: ["main.js"]
  });
  let onMessage = (msg, { tab }, r) => {  
    if (msg.length === 2) {
      let bmp = msg[1];
      let cvs = new OffscreenCanvas(bmp.width, bmp.height);
      cvs.getContext("bitmaprenderer").transferFromImageBitmap(bmp);
      cvs.convertToBlob().then(e => fr.readAsDataURL(e));
      let fr = new FileReader;
      fr.onload = () => downloads.download({ filename, url: fr.result });
    } else {
      let target = { tabId: tab.id };
      _debugger.attach(target, "1.3");
      resolver = r;
      let dpr = msg[7];
      let width = msg[5];
      let screenshotAndDownload = _target =>
        _debugger.sendCommand(_target, "Page.captureScreenshot", {
          captureBeyondViewport: !0,
          clip: {
            x: msg[3] * dpr,
            y: msg[4] * dpr,
            width: width * dpr,
            height: result[6] * dpr,
            scale: result[1] / width * dpr
          }
        }, e => (
          downloads.download({ filename, url: "data:image/png;base64," + e.data }),
          _debugger.detach(target)
        ));
      m[8]
        ? screenshotAndDownload(target)
        : (
          _debugger.onEvent.addListener(debuggerOnEvent = (source, method, params) =>
            method === "Target.attachedToTarget" &&
            screenshotAndDownload({ ...source, sessionId: params.sessionId })
          ),
          _debugger.sendCommand(target, "Target.setAutoAttach", {
            autoAttach: !0,
            waitForDebuggerOnStart: !1,
            flatten: !0,
            filter: [{ type: "iframe", exclude: !1 }]
          })
        );
    }
    let $0 = msg[0];
    let $1 = $0 % 60;
    let $2 = $0 % 3600 / 60 ^ 0;
    let filename =
      tab.title.trim().replace(/^\.|[|?":/<>*\\]/g, "_") + "-" +
      ($0 >= 3600 ? ($0 / 3600 ^ 0) + "h-" : "") +
      ($2 ? $2 + "m-" : "") +
      (($0 = $1 ^ 0) ? $0 + "s-" : "") +
      (($1 - $0) * 1000 ^ 0) +
      "ms.png";
    return !0;
  }
  action.onClicked.addListener(f);
  contextMenus.onClicked.addListener(f);
  commands.onCommand.addListener(f);
  _debugger.onDetach.addListener(onunhandledrejection);
  runtime.onMessage.addListener(onMessage);
  runtime.onInstalled.addListener(() =>
    contextMenus.create({
      id: "",
      title: "Snap video frame",
      contexts: ["page", "video"],
      documentUrlPatterns: ["https://*/*", "file://*"]
    })
  );
}