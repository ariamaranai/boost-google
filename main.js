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
{
  let eventListenerSet = new Set([
    "animationcancel",
    "animationend",
    "auxclick",
    "blur",
    "contextmenu",
    "copy",
    "dblclick",
    "error",
    "drag",
    "dragend",
    "dragenter",
    "dragleave",
    "dragover",
    "dragstart",
    "drop",
      // case "focus": calendar
    "focusin",
    "focusout",
    "keypress",
    "mousedown",
    "mouseenter",
    "mouseleave",
    "mousemove",
    "mouseout",
    "mouseover",
    "mouseup",
    "mousewheel",
    "orientationchange",
    "selectionchange",
    "paste",
    "pointerdown",
    "pointerenter",
    "pointerleave",
    "pointermove",
    "pointerout",
    "pointerover",
    "pointerup",
    "speech",
    "test",
    "touchcancel",
    "touchend",
    "touchmove",
    "touchstart",
    "transitioncancel",
    "transitionend",
    "transitionrun",
    "transitionstart",
    "visibilitychange"
  ]);
  let p = EventTarget.prototype;
  let _addEventListener = p.addEventListener;
  let _removeEventListener = p.removeEventListener;
  p.addEventListener = function (a, b, c) {
    return eventListenerSet.has(a) || _addEventListener.call(this, a, b ,c);
  }
  EventTarget.prototype.removeEventListener = function (a, b, c) {
    return eventListenerSet.has(a) || _removeEventListener.call(this, a, b ,c);
  }
}