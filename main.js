XMLHttpRequest = 0;
Math.abs = n => n < 0 ? -n : n;
Math.floor = n => n ^ 0;
Math.round = n => n ? n + (n < 0 ? -.5 : .5) ^ 0 : n;
Object.defineProperties(navigator, {
  sendBeacon: { value: () => 0 },
  userAgent: { value: "" }
});
Object.defineProperties(Image.prototype, {
  onerror: { value: 0 },
  src: {
    set(v) {
      return (
        v.charCodeAt() == 100 ||
        v.charCodeAt(1) == 47 ||
        !v.startsWith(".google.", 11)
      ) && this.setAttribute("src", v);
    }
  }
});