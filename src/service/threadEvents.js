const listeners = new Set();

export function notifyRepliesUpdated() {
  listeners.forEach((callback) => callback());
}

export function onRepliesUpdated(callback) {
  listeners.add(callback);

  return () => {
    listeners.delete(callback);
  };
}
