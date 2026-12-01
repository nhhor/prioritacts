// Tracks in-flight Google API requests so the UI can show a loading indicator.
let pending = 0;
const listeners = new Set();

const notify = () => listeners.forEach((listener) => listener(pending));

export const getPendingCount = () => pending;

export const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

// Drop-in replacement for fetch() for calls to Google APIs.
export default async function googleApiFetch(...args) {
  pending += 1;
  notify();
  try {
    return await fetch(...args);
  } finally {
    pending -= 1;
    notify();
  }
}
