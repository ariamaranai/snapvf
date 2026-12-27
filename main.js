(d => {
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
  return video && video.readyState && (
    video.pause(),
    createImageBitmap(video)
    .then(r => [video.currentTime, r])
    .catch(() => {
      let port = chrome.runtime.connect();
      let controls = video.getAttribute("controls");
      let style = video.getAttribute("style");
      port.onDisconnect.addListener(() => (
        controls === null ? video.removeAttribute("controls") : (video.controls = controls),
        style ? video.setAttribute("style", style) : video.removeAttribute("style")
      ));
      video.controls = 0;
      video.style.position = "relative";
      video.style.zIndex = 214783647;
      let rect = video.getBoundingClientRect();
      return [
        video.currentTime,
        video.videoWidth,
        video.videoHeight,
        rect.x += (d = d.documentElement).scrollLeft,
        rect.y += d.scrollTop,
        rect.width,
        rect.height,
        devicePixelRatio,
        self === self.top
      ];
    })
  );
})(document);
