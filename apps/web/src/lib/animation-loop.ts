type Frame = (time: number) => void;
const subscribers = new Set<Frame>();
let frame = 0;
function tick(time: number) {
 frame = 0;
 if (document.hidden) return;
 subscribers.forEach(callback => callback(time));
 if (subscribers.size) frame = requestAnimationFrame(tick);
}
function visibility() {
 document.body.classList.toggle('animations-paused', document.hidden);
 if (document.hidden) { cancelAnimationFrame(frame); frame = 0; }
 else if (subscribers.size && !frame) frame = requestAnimationFrame(tick);
}
export function subscribeFrame(callback: Frame) {
 if (!subscribers.size) document.addEventListener('visibilitychange', visibility);
 subscribers.add(callback);
 visibility();
 return () => { subscribers.delete(callback); if (!subscribers.size) { cancelAnimationFrame(frame); frame = 0; document.removeEventListener('visibilitychange', visibility); } };
}
