onunhandledrejection = e => e.preventDefault();
{
  let { action, commands, contextMenus, debugger: _debugger, downloads, runtime, scripting } = chrome;
  let f = (a, b) => scripting.executeScript({
    target: { tabId: (b ?? a).id, allFrames: !0 },
    files: ["main.js"]
  });
  let onMessage = (msg, port) => {
    let msgLen = msg.length;
    if (msgLen === 8) {
      let target = { tabId: tab.id };
      _debugger.attach(target, "1.3");
      let dpr = msg[7];
      let width = msg[5];
      _debugger.sendCommand(target, "Page.captureScreenshot", {
        captureBeyondViewport: !0,
        clip: {
          x: dpr * msg[3],
          y: dpr * msg[4],
          width: dpr * width,
          height: dpr * msg[6],
          scale: dpr * (msg[1] / width)
        }
      }, r =>
        downloads.download({ filename, url: "data:image/png;base64," + r.data })
      );
      _debugger.detach(target);
    } else {
      let bitmap = msg[1];
      let cvs = new OffscreenCanvas(bitmap.width, bitmap.height);
      cvs.getContext("bitmaprenderer").transferFromImageBitmap(bitmap);
      cvs.convertToBlob().then(r => fr.readAsDataURL(r));
      let fr = new FileReader;
      fr.onload = () =>  downloads.download({ filename, url: fr.result });
    }
    let $0 = msg[0];
    let $1 = $0 % 60;
    let $2 = $0 % 3600 / 60 ^ 0;
    let { tab } = port.sender || port;
    let filename =
      tab.title.trim().replace(/^\.|[|?":/<>*\\]/g, "_") + "-" +
      ($0 >= 3600 ? ($0 / 3600 ^ 0) + "h-" : "") +
      ($2 ? $2 + "m-" : "") +
      (($0 = $1 ^ 0) ? $0 + "s-" : "") +
      (($1 - $0) * 1000 ^ 0) +
      "ms.png";
  }
  action.onClicked.addListener(f);
  contextMenus.onClicked.addListener(f);
  commands.onCommand.addListener(f);
  runtime.onMessage.addListener(onMessage);
  runtime.onConnect.addListener(p => p.onMessage.addListener(onMessage));
  runtime.onInstalled.addListener(() =>
    contextMenus.create({
      id: "",
      title: "Snap video frame",
      contexts: ["page", "video"],
      documentUrlPatterns: ["https://*/*", "file://*"]
    })
  );
}
