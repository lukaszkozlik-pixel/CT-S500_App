(function () {
  'use strict';

  const STORAGE_KEY = 'cts500_hub_keep_awake';
  let sentinel = null;
  let enabled = true;
  let listenersAttached = false;

  function readEnabledPreference() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'false' || saved === '0') return false;
      if (saved === 'true' || saved === '1') return true;
    } catch (e) {}
    return true;
  }

  function writeEnabledPreference(val) {
    try {
      localStorage.setItem(STORAGE_KEY, val ? 'true' : 'false');
    } catch (e) {}
  }

  function isSupported() {
    return typeof navigator !== 'undefined' &&
      'wakeLock' in navigator &&
      typeof navigator.wakeLock.request === 'function';
  }

  async function requestWakeLock() {
    if (!enabled) return;
    if (!isSupported()) return;
    if (document.visibilityState !== 'visible') return;
    if (sentinel && !sentinel.released) return;

    try {
      sentinel = await navigator.wakeLock.request('screen');
      sentinel.addEventListener('release', function () {
        sentinel = null;
        dispatchStatus();
      });
      dispatchStatus();
    } catch (err) {
      sentinel = null;
      dispatchStatus();
    }
  }

  async function releaseWakeLock() {
    if (sentinel && !sentinel.released) {
      try {
        await sentinel.release();
      } catch (e) {}
    }
    sentinel = null;
    dispatchStatus();
  }

  function handleVisibilityChange() {
    if (document.visibilityState === 'visible' && enabled) {
      requestWakeLock();
    }
  }

  function handleUserGesture() {
    if (enabled && (!sentinel || sentinel.released)) {
      requestWakeLock();
    }
  }

  function dispatchStatus() {
    window.dispatchEvent(new CustomEvent('cts500:wakelockchange', {
      detail: {
        supported: isSupported(),
        enabled: enabled,
        active: Boolean(sentinel && !sentinel.released)
      }
    }));
  }

  function attachListeners() {
    if (listenersAttached) return;
    listenersAttached = true;

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pointerdown', handleUserGesture, { passive: true });
    window.addEventListener('keydown', handleUserGesture, { passive: true });
    window.addEventListener('touchstart', handleUserGesture, { passive: true });

    window.addEventListener('storage', function (event) {
      if (event.key === STORAGE_KEY) {
        enabled = readEnabledPreference();
        if (enabled) requestWakeLock();
        else releaseWakeLock();
      }
    });
  }

  window.CTSWakeLock = {
    isSupported: isSupported,
    isEnabled: function () { return enabled; },
    isActive: function () { return Boolean(sentinel && !sentinel.released); },
    setEnabled: function (val) {
      enabled = Boolean(val);
      writeEnabledPreference(enabled);
      if (enabled) {
        requestWakeLock();
      } else {
        releaseWakeLock();
      }
      dispatchStatus();
    },
    toggle: function () {
      this.setEnabled(!enabled);
      return enabled;
    },
    ensureActive: requestWakeLock
  };

  enabled = readEnabledPreference();
  attachListeners();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', requestWakeLock);
  } else {
    requestWakeLock();
  }
})();
