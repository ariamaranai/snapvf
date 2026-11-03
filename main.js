(d => {
  let { scrollLeft, scrollTop } = d.documentElement;
  let fullscreenElement = d.fullscreenElement;
  let video = fullscreenElement;
  if (video?.localName !== "video") {
    let wndW = innerWidth;
    let wndH = innerHeight;
    let target = video ?? d;
    let maxVisibleSize = 0;
    let videos = target.getElementsByTagName("video");
    let i = videos.length;
    while (i) {
      let _video = videos[--i];
      if (_video.readyState) {
        let { right: $0, x, bottom, y } = _video.getBoundingClientRect();
        maxVisibleSize < ($0 = (($0 < wndW ? $0 : wndW) - (x < 0 ? 0 : x)) * ((bottom < wndH ? bottom : wndH) - (y < 0 ? 0 : y))) && (
          maxVisibleSize = $0,
          video = _video
        );
      }
    }
    video ??= fullscreenElement?.shadowRoot?.querySelector("video");
  }
  if (video?.readyState) {
    createImageBitmap(video)
    .then(r => chrome.runtime.sendMessage([video.currentTime, r]))
    .catch(() => {
      let port = chrome.runtime.connect();
      let rect = video.getBoundingClientRect();
      port.postMessage([
        video.currentTime,
        video.videoWidth,
        video.videoHeight,
        rect.x += scrollLeft,
        rect.y += scrollTop,
        rect.width,
        rect.height,
        devicePixelRatio
      ]);
      let controls = video.controls;
      let style = video.style;
      let position = style.position;
      let zIndex = style.zIndex;
      video.controls = 0;
      style.position = "relative";
      style.zIndex = 214783647;
      port.onDisconnect.addListener(() => (
        video.controls = controls,
        style.position = position,
        style.zIndex = zIndex
      ));
    });
    video.pause();
  }
})(document);
