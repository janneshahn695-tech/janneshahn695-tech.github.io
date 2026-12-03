// Detection only: never activate a worker, reload, announce, or mutate storage.
// A single owner per registration path; callers can dispose this scheduler.
export function startUpdateChecks(registration, {
  window = globalThis.window,
  document = globalThis.document,
  navigator = globalThis.navigator,
  now = () => globalThis.performance.now(),
  setTimeout = globalThis.setTimeout.bind(globalThis),
  clearTimeout = globalThis.clearTimeout.bind(globalThis),
  minIntervalMs = 60_000,
  intervalMs = 15 * 60_000,
} = {}) {
  if (!Number.isFinite(minIntervalMs) || minIntervalMs <= 0 ||
      !Number.isFinite(intervalMs) || intervalMs < minIntervalMs || intervalMs > 2_147_483_647) {
    throw new RangeError('Update check intervals must be positive, ordered, bounded milliseconds.');
  }
  let disposed = false, inFlight = false, timer = null, due = Infinity;
  let lastAttempt = -Infinity;
  const eligible = () => navigator.onLine !== false && document.visibilityState === 'visible';
  function cancelTimer() {
    if (timer !== null) clearTimeout(timer);
    timer = null;
    due = Infinity;
  }
  function schedule(delay = 0) {
    if (disposed) return;
    if (!eligible()) { cancelTimer(); return; }
    if (inFlight) return;
    const time = now();
    const next = Math.max(time + delay, lastAttempt + minIntervalMs);
    if (timer !== null && due <= next) return;
    cancelTimer();
    due = next;
    timer = setTimeout(check, Math.max(0, next - time));
  }
  async function check() {
    timer = null;
    due = Infinity;
    if (disposed || inFlight || !eligible()) return;
    inFlight = true;
    lastAttempt = now();
    try {
      await registration.update();
    } catch {
      // A transient detection failure is internal, not an app error or user notice.
    } finally {
      inFlight = false;
      if (!disposed) schedule(intervalMs);
    }
  }
  const request = () => schedule();
  const windowEvents = ['focus', 'pageshow', 'online', 'offline'];
  for (const event of windowEvents) window.addEventListener(event, request);
  document.addEventListener('visibilitychange', request);
  schedule();
  return function dispose() {
    if (disposed) return;
    disposed = true;
    cancelTimer();
    for (const event of windowEvents) window.removeEventListener(event, request);
    document.removeEventListener('visibilitychange', request);
    // The platform update promise is not cancellable; its completion is fenced above.
  };
}
