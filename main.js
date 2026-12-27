{
  let d = document;
  let video = d.fullscreenElement;
  if (video?.localName !== "video") {
    let wndW = innerWidth;
    let wndH = innerHeight;
    let maxVisibleSize = 0;
    let target = video ?? d;
    let videos = target.getElementsByTagName("video");
    let shadowRoot = target.shadowRoot;
    (shadowRoot &&= shadowRoot.querySelector("video")) &&
    (videos = [...videos, shadowRoot]);
    let i = videos.length;
    while (i) {
      let v = videos[--i];
      if (v.readyState) {
        let { right: $0, x, bottom, y } = v.getBoundingClientRect();
        maxVisibleSize < ($0 = (($0 < wndW ? $0 : wndW) - (x < 0 ? 0 : x)) * ((bottom < wndH ? bottom : wndH) - (y < 0 ? 0 : y))) && (
          maxVisibleSize = $0,
          video = v
        );
      }
    }
  }
  video && video.readyState && (
    createImageBitmap(video)
    .then(r => chrome.runtime.sendMessage([video.currentTime, r]))
    .catch(() => {
      let rect = video.getBoundingClientRect();
      chrome.runtime.sendMessage([
        video.currentTime,
        video.videoWidth,
        video.videoHeight,
        rect.x += (d = d.documentElement).scrollLeft,
        rect.y += d.scrollTop,
        rect.width,
        rect.height,
        devicePixelRatio,
        self === top
      ], () => (
        controls === null ? video.removeAttribute("controls") : (video.controls = controls),
        styleAttr === null ? video.removeAttribute("style") : video.setAttribute("style", styleAttr)
      ));
      let controls = video.getAttribute("controls");
      let styleAttr = video.getAttribute("style");
      let style = video.style;
      style.position = "relative";
      style.zIndex = 214783647;
      return video.controls = 0;
    }),
    video.pause()
  );
}