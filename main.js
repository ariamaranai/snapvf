{
  let d = document;
  let { scrollLeft, scrollTop } = d.documentElement;
  let fullscreenElement = d.fullscreenElement;
  let video = fullscreenElement;
  if (video?.localName !== "video") {
    let wndW = innerWidth;
    let wndH = innerHeight;
    let target = video ?? d;
    let maxVisibleSize = 0;
    let videos = target.getElementsByTagName("video");
    let shadowRoot = target.shadowRoot;
    shadowRoot &&
    (shadowRoot = shadowRoot.querySelectorAll("video")).length &&
    (videos = [...videos, ...shadowRoot]);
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
  }
  if (video?.readyState) {
    createImageBitmap(video)
    .then(r => chrome.runtime.sendMessage([video.currentTime, r]))
    .catch(() => {
      let style = video.style;
      let controls = video.controls;
      let position = style.position;
      let zIndex = style.zIndex;
      video.controls = 0;
      style.position = "relative";
      style.zIndex = 214783647;
      let rect = video.getBoundingClientRect();
      chrome.runtime.sendMessage([
        video.currentTime,
        video.videoWidth,
        video.videoHeight,
        rect.x += scrollLeft,
        rect.y += scrollTop,
        rect.width,
        rect.height,
        devicePixelRatio
      ], () => (
        video.controls = controls,
        style.position = position,
        style.zIndex = zIndex
      ));
    });
    video.pause();
  }
}
