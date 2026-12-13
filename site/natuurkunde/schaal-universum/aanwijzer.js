// OrbitControls verwerkt slepen en knijpen. Alleen een korte beweging met één
// aanwijzer mag daarnaast een hemellichaam selecteren.
export function bijTikOpBeeld(canvas, kiesOpPlek) {
  const actief = new Set();
  let begin = null;

  canvas.addEventListener('pointerdown', event => {
    actief.add(event.pointerId);
    begin = actief.size === 1 && event.button === 0
      ? [event.clientX, event.clientY]
      : null;
  });

  function controleerAfstand(event) {
    if (begin && Math.hypot(event.clientX - begin[0], event.clientY - begin[1]) > 5) {
      begin = null;
    }
  }

  canvas.addEventListener('pointermove', controleerAfstand);
  canvas.addEventListener('pointerup', event => {
    if (!actief.has(event.pointerId)) return;
    controleerAfstand(event);
    const tik = begin !== null && actief.size === 1;
    actief.delete(event.pointerId);
    begin = null;
    if (tik) kiesOpPlek(event);
  });

  function annuleer(event) {
    if (actief.delete(event.pointerId)) begin = null;
  }

  canvas.addEventListener('pointercancel', annuleer);
  canvas.addEventListener('lostpointercapture', annuleer);
}
