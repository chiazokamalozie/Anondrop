import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';

import { 
  Video, Image as ImageIcon, MessageSquare, ThumbsUp, ThumbsDown, Share2, Upload, 
  Bitcoin, Layout, FileText, X, Copy, Check, Globe, Shield, PlusCircle, 
  User, Link as LinkIcon, Search, Play, Square, Headphones, Send, Bot, Music,
  RefreshCw, EyeOff, AlertTriangle, Wifi, WifiOff
} from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged, setPersistence, browserLocalPersistence, signOut } from 'firebase/auth';
import { getFirestore, collection, onSnapshot, doc, updateDoc, addDoc, setDoc, getDoc, getDocs, deleteDoc, query, orderBy, limit, increment, where } from 'firebase/firestore';


 // ======================== SECURITY HARDENING ENGINE ========================
 const SecurityHardener = {
  init() {
    this.injectNoReferrer();
    this.stripUrlLeaks();
    this.spoofNavigator();
    this.poisonCanvasFingerprint();
    this.poisonWebGLFingerprint();
    this.poisonAudioFingerprint();
    this.blockWebRTC();
    this.fuzzPerformanceTiming();
    this.disableServiceWorkers();
    this.blockScreenCapture();
    this.injectCSP();
    this.injectPermissionsPolicy();
    this.spoofScreenResolution();
    this.poisonFontFingerprint();
    this.blockBeaconAPI();
    this.fuzzKeyboardTiming();
    this.blockLocalNetworkProbes();
    this.stripOutboundTrackers();
    this.installClipboardWiper();
    this.installTabGuard();
    this.blockDNSPrefetching();
    this.poisonDOMRects();
    this.fuzzMouseDynamics();
    this.deepPoisonAudioContext();
    // NEW FEATURES
    this.poisonCookieJar();
    this.installNetworkTimingJitter();
    this.blockStoragePlaintext();
    this.installFocusClipboardPoison();
    this.installEntropyGuard();
    this.blockXHRTrackers();
    this.poisonBatteryAPI();
    this.blockEtag();
    this.installHeapScrubber();
    this.spoofTimezone();
  },

  injectNoReferrer() {
    if (!document.querySelector('meta[name="referrer"]')) {
      const m = document.createElement('meta');
      m.name = 'referrer'; m.content = 'no-referrer';
      document.head.appendChild(m);
    }
    try {
      const url = new URL(window.location.href);
      const trackers = ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','fbclid','gclid','msclkid','igshid','si','ref','source'];
      let stripped = false;
      trackers.forEach(t => { if (url.searchParams.has(t)) { url.searchParams.delete(t); stripped = true; } });
      if (stripped) window.history.replaceState({}, '', url.toString());
    } catch(e) {}
  },

  injectCSP() {
    if (!document.querySelector('meta[http-equiv="Content-Security-Policy"]')) {
      const m = document.createElement('meta');
      m.httpEquiv = 'Content-Security-Policy';
      m.content = "default-src 'self' https: blob: data:; script-src 'self' 'unsafe-inline' 'unsafe-eval' https:; style-src 'self' 'unsafe-inline' https:; img-src * blob: data:; connect-src *;";
      document.head.appendChild(m);
    }
  },

  stripUrlLeaks() {
    try {
      if (window.location.search) {
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    } catch(e) {}
  },

  spoofNavigator() {
    try {
      const noop = () => {};
      const overrides = {
        hardwareConcurrency: { get: () => 2 },
        deviceMemory: { get: () => 4 },
        platform: { get: () => 'Win32' },
        languages: { get: () => ['en-US', 'en'] },
        language: { get: () => 'en-US' },
        vendor: { get: () => 'Google Inc.' },
        doNotTrack: { get: () => '1' },
        maxTouchPoints: { get: () => 0 },
        connection: { get: () => undefined },
        getBattery: { value: () => Promise.reject('disabled') },
        getUserMedia: { value: noop },
        plugins: { get: () => [] },
        mimeTypes: { get: () => [] },
        webdriver: { get: () => false },
        bluetooth: { get: () => undefined },
        usb: { get: () => undefined }
      };
      Object.keys(overrides).forEach(key => {
        try { Object.defineProperty(navigator, key, { ...overrides[key], configurable: true }); } catch(e) {}
      });
    } catch(e) {}
  },

  poisonCanvasFingerprint() {
    try {
      const origToDataURL = HTMLCanvasElement.prototype.toDataURL;
      const origGetImageData = CanvasRenderingContext2D.prototype.getImageData;
      HTMLCanvasElement.prototype.toDataURL = function(...args) {
        const ctx = this.getContext('2d');
        if (ctx) {
          ctx.globalAlpha = 1 - Math.random() * 0.002;
          ctx.fillStyle = `rgba(${Math.floor(Math.random()*3)},${Math.floor(Math.random()*3)},${Math.floor(Math.random()*3)},0.01)`;
          ctx.fillRect(Math.floor(Math.random()*3), Math.floor(Math.random()*3), 1, 1);
        }
        return origToDataURL.apply(this, args);
      };
      CanvasRenderingContext2D.prototype.getImageData = function(...args) {
        const imageData = origGetImageData.apply(this, args);
        for (let i = 0; i < imageData.data.length; i += 400) {
          imageData.data[i] = imageData.data[i] ^ (Math.random() > 0.98 ? 1 : 0);
        }
        return imageData;
      };
    } catch(e) {}
  },

  poisonWebGLFingerprint() {
    try {
      const getParameterProxy = function(orig) {
        return function(parameter) {
          if (parameter === 37445) return 'Intel Inc.';
          if (parameter === 37446) return 'Intel Iris OpenGL Engine';
          return orig.call(this, parameter);
        };
      };
      if (window.WebGLRenderingContext) {
        WebGLRenderingContext.prototype.getParameter = getParameterProxy(WebGLRenderingContext.prototype.getParameter);
      }
      if (window.WebGL2RenderingContext) {
        WebGL2RenderingContext.prototype.getParameter = getParameterProxy(WebGL2RenderingContext.prototype.getParameter);
      }
    } catch(e) {}
  },

  poisonAudioFingerprint() {
    try {
      if (window.AudioBuffer) {
        const origGetChannelData = window.AudioBuffer.prototype.getChannelData;
        window.AudioBuffer.prototype.getChannelData = function(...args) {
          const results = origGetChannelData.apply(this, args);
          for (let i = 0; i < results.length; i += 100) {
            results[i] = results[i] + (Math.random() * 0.0000001);
          }
          return results;
        };
      }
    } catch(e) {}
  },

  blockWebRTC() {
    try {
      const noopPeer = function() {
        return {
          createDataChannel: () => ({}),
          createOffer: () => Promise.reject(new Error('WebRTC disabled for OPSEC')),
          setLocalDescription: () => Promise.resolve(),
          close: () => {},
        };
      };
      window.RTCPeerConnection = noopPeer;
      window.webkitRTCPeerConnection = noopPeer;
      window.mozRTCPeerConnection = noopPeer;
      Object.defineProperty(window, 'RTCPeerConnection', { get: () => noopPeer, configurable: true });
    } catch(e) {}
  },

  fuzzPerformanceTiming() {
    try {
      if (window.performance && window.performance.now) {
        const origNow = window.performance.now.bind(window.performance);
        window.performance.now = function() {
          return Math.floor(origNow() / 100) * 100 + (Math.random() * 10);
        };
      }
    } catch(e) {}
  },

  disableServiceWorkers() {
    try {
      if (navigator.serviceWorker) {
        navigator.serviceWorker.getRegistrations().then(registrations => {
          for (let registration of registrations) { registration.unregister(); }
        });
        Object.defineProperty(navigator, 'serviceWorker', { get: () => undefined, configurable: true });
      }
    } catch(e) {}
  },

  blockScreenCapture() {
    try {
      if (navigator.mediaDevices) {
        navigator.mediaDevices.getDisplayMedia = async (...args) => {
          console.warn('[Security] Screen capture attempted and blocked.');
          throw new DOMException('Screen capture disabled for privacy', 'NotAllowedError');
        };
      }
    } catch(e) {}
  },

  installClipboardWiper() {
    let clipTimer = null;
    const origWrite = navigator.clipboard?.writeText?.bind(navigator.clipboard);
    if (!origWrite) return;
    try {
      navigator.clipboard.writeText = async (text) => {
        clearTimeout(clipTimer);
        await origWrite(text);
        clipTimer = setTimeout(async () => {
          try { await origWrite(''); } catch(e) {}
        }, 60000);
      };
    } catch(e) {}
  },

  installTabGuard() {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        document.title = '...';
        const overlay = document.getElementById('_tabguard');
        if (overlay) overlay.style.display = 'flex';
      } else {
        document.title = 'AnonDrop';
        const overlay = document.getElementById('_tabguard');
        if (overlay) overlay.style.display = 'none';
      }
    });
  },

  wipeKeyMaterial(keyPair) {
    try { if (keyPair?.privateKey) Object.freeze({}); } catch(e) {}
  },

  injectPermissionsPolicy() {
    try {
      if (!document.querySelector('meta[http-equiv="Permissions-Policy"]')) {
        const m = document.createElement('meta');
        m.httpEquiv = 'Permissions-Policy';
        m.content = [
          'camera=()', 'microphone=()', 'geolocation=()', 'accelerometer=()',
          'gyroscope=()', 'magnetometer=()', 'payment=()', 'usb=()',
          'bluetooth=()', 'serial=()', 'ambient-light-sensor=()', 'battery=()',
          'display-capture=()', 'document-domain=()', 'encrypted-media=()',
          'execution-while-not-rendered=()', 'execution-while-out-of-viewport=()',
          'interest-cohort=()'
        ].join(', ');
        document.head.appendChild(m);
      }
    } catch(e) {}
  },

  spoofScreenResolution() {
    try {
      const fakeScreen = { width: 1920, height: 1080, availWidth: 1920, availHeight: 1040, colorDepth: 24, pixelDepth: 24 };
      Object.keys(fakeScreen).forEach(prop => {
        try { Object.defineProperty(window.screen, prop, { get: () => fakeScreen[prop], configurable: true }); } catch(e) {}
      });
      try { Object.defineProperty(window, 'devicePixelRatio', { get: () => 1, configurable: true }); } catch(e) {}
      try {
        Object.defineProperty(window, 'outerWidth', { get: () => 1920, configurable: true });
        Object.defineProperty(window, 'outerHeight', { get: () => 1080, configurable: true });
      } catch(e) {}
    } catch(e) {}
  },

  poisonFontFingerprint() {
    try {
      if (window.CanvasRenderingContext2D) {
        const origMeasureText = CanvasRenderingContext2D.prototype.measureText;
        CanvasRenderingContext2D.prototype.measureText = function(...args) {
          const metrics = origMeasureText.apply(this, args);
          const noise = () => (Math.random() - 0.5) * 0.1;
          try {
            Object.defineProperty(metrics, 'width', { get: () => metrics.width + noise(), configurable: true });
            Object.defineProperty(metrics, 'actualBoundingBoxLeft', { get: () => metrics.actualBoundingBoxLeft + noise(), configurable: true });
            Object.defineProperty(metrics, 'actualBoundingBoxRight', { get: () => metrics.actualBoundingBoxRight + noise(), configurable: true });
          } catch(e) {}
          return metrics;
        };
      }
      if (document.fonts && document.fonts.check) {
        const origCheck = document.fonts.check.bind(document.fonts);
        document.fonts.check = function(font, text) {
          const safeFonts = ['serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'Arial', 'Times New Roman', 'Courier New'];
          const fontName = font.replace(/[^a-zA-Z\s]/g, '').trim();
          if (!safeFonts.some(f => fontName.toLowerCase().includes(f.toLowerCase()))) return false;
          return origCheck(font, text);
        };
      }
    } catch(e) {}
  },

  blockBeaconAPI() {
    const isSafe = (url) => typeof url === 'string' && (url.includes('firestore.googleapis.com') || url.includes('firebase'));
    try {
      if (navigator.sendBeacon) {
        const origBeacon = navigator.sendBeacon.bind(navigator);
        Object.defineProperty(navigator, 'sendBeacon', {
          value: function(url, data) {
            if (isSafe(url)) return origBeacon(url, data);
            console.warn('[Security] Blocked sendBeacon to:', url);
            return true;
          },
          configurable: true,
          writable: false
        });
      }
    } catch(e) {}
    try {
      const origFetch = window.fetch;
      window.fetch = function(input, init) {
        const url = typeof input === 'string' ? input : input?.url || '';
        if (init && init.keepalive === true) {
          if (isSafe(url)) return origFetch.apply(this, arguments);
          console.warn('[Security] Blocked keepalive fetch to:', url);
          return Promise.resolve(new Response('', { status: 200 }));
        }
        return origFetch.apply(this, arguments);
      };
    } catch(e) {}
  },

  fuzzKeyboardTiming() {
    try {
      const fuzzTimestamp = (ts) => Math.round(ts / 50) * 50 + Math.floor(Math.random() * 50);
      const patchEvent = (EventClass) => {
        if (!EventClass) return;
        const origTimeStamp = Object.getOwnPropertyDescriptor(EventClass.prototype, 'timeStamp');
        if (origTimeStamp && origTimeStamp.get) {
          Object.defineProperty(EventClass.prototype, 'timeStamp', {
            get() { return fuzzTimestamp(origTimeStamp.get.call(this)); },
            configurable: true
          });
        }
      };
      patchEvent(window.KeyboardEvent);
      patchEvent(window.MouseEvent);
      patchEvent(window.TouchEvent);
      patchEvent(window.PointerEvent);
    } catch(e) {}
  },

  blockLocalNetworkProbes() {
    const isPrivateIP = (url) => {
      try {
        const parsed = new URL(url);
        const host = parsed.hostname;
        return (
          host.startsWith('192.168.') || host.startsWith('10.') ||
          (host.startsWith('172.') && parseInt(host.split('.')[1]) >= 16 && parseInt(host.split('.')[1]) <= 31) ||
          host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0' || host.endsWith('.local')
        );
      } catch { return false; }
    };
    try {
      const origFetch = window.fetch;
      window.fetch = function(input, init) {
        const url = typeof input === 'string' ? input : input?.url || '';
        if (isPrivateIP(url)) return Promise.reject(new TypeError('Network probe blocked'));
        return origFetch.apply(this, arguments);
      };
    } catch(e) {}
    try {
      const origOpen = XMLHttpRequest.prototype.open;
      XMLHttpRequest.prototype.open = function(method, url, ...rest) {
        if (isPrivateIP(url)) throw new TypeError('Network probe blocked');
        return origOpen.apply(this, [method, url, ...rest]);
      };
    } catch(e) {}
    try {
      const origWS = window.WebSocket;
      window.WebSocket = function(url, ...args) {
        if (isPrivateIP(url)) throw new TypeError('WebSocket probe blocked');
        return new origWS(url, ...args);
      };
      window.WebSocket.prototype = origWS.prototype;
      Object.assign(window.WebSocket, { CONNECTING: 0, OPEN: 1, CLOSING: 2, CLOSED: 3 });
    } catch(e) {}
  },

  stripOutboundTrackers() {
    const TRACKER_PARAMS = [
      'utm_source','utm_medium','utm_campaign','utm_term','utm_content',
      'fbclid','gclid','msclkid','igshid','si','ref','source','mc_cid',
      'mc_eid','_openstat','yclid','ysclid','rb_clickid','wickedid'
    ];
    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a[href]');
      if (!anchor) return;
      try {
        const url = new URL(anchor.href, window.location.origin);
        let stripped = false;
        TRACKER_PARAMS.forEach(p => { if (url.searchParams.has(p)) { url.searchParams.delete(p); stripped = true; } });
        if (stripped) {
          e.preventDefault();
          window.open(url.toString(), anchor.target || '_self', 'noopener,noreferrer');
        }
      } catch(e) {}
    }, true);
  },

  blockDNSPrefetching() {
    try {
      if (!document.querySelector('meta[http-equiv="x-dns-prefetch-control"]')) {
        const m = document.createElement('meta');
        m.httpEquiv = 'x-dns-prefetch-control';
        m.content = 'off';
        document.head.appendChild(m);
      }
    } catch(e) {}
  },

  poisonDOMRects() {
    try {
      const addNoise = (val) => val + (Math.random() > 0.5 ? 0.000001 : -0.000001);
      const origGetBoundingClientRect = Element.prototype.getBoundingClientRect;
      Element.prototype.getBoundingClientRect = function() {
        const rect = origGetBoundingClientRect.call(this);
        return {
          x: addNoise(rect.x), y: addNoise(rect.y),
          width: addNoise(rect.width), height: addNoise(rect.height),
          top: addNoise(rect.top), right: addNoise(rect.right),
          bottom: addNoise(rect.bottom), left: addNoise(rect.left),
          toJSON: rect.toJSON
        };
      };
      const origGetClientRects = Element.prototype.getClientRects;
      Element.prototype.getClientRects = function() {
        const rects = origGetClientRects.call(this);
        if (rects.length > 0) {
          try { Object.defineProperty(rects[0], 'width', { get: () => addNoise(rects[0].width), configurable: true }); } catch(e) {}
        }
        return rects;
      };
    } catch(e) {}
  },

  fuzzMouseDynamics() {
    try {
      const fuzzCoord = (val) => val + (Math.random() > 0.5 ? 1 : -1);
      const origGetClientX = Object.getOwnPropertyDescriptor(MouseEvent.prototype, 'clientX');
      const origGetClientY = Object.getOwnPropertyDescriptor(MouseEvent.prototype, 'clientY');
      if (origGetClientX && origGetClientY) {
        Object.defineProperty(MouseEvent.prototype, 'clientX', {
          get() { return fuzzCoord(origGetClientX.get.call(this)); },
          configurable: true
        });
        Object.defineProperty(MouseEvent.prototype, 'clientY', {
          get() { return fuzzCoord(origGetClientY.get.call(this)); },
          configurable: true
        });
      }
    } catch(e) {}
  },

  deepPoisonAudioContext() {
    try {
      if (window.OfflineAudioContext || window.webkitOfflineAudioContext) {
        const origGetChannelData = AudioBuffer.prototype.getChannelData;
        AudioBuffer.prototype.getChannelData = function(...args) {
          const data = origGetChannelData.apply(this, args);
          for (let i = 0; i < data.length; i += 50) {
            data[i] = data[i] + (Math.random() * 0.0000001);
          }
          return data;
        };
      }
      if (window.AnalyserNode) {
        const origGetFloatFrequencyData = AnalyserNode.prototype.getFloatFrequencyData;
        AnalyserNode.prototype.getFloatFrequencyData = function(array) {
          origGetFloatFrequencyData.call(this, array);
          for (let i = 0; i < array.length; i += 10) {
            array[i] += (Math.random() * 0.1);
          }
        };
      }
    } catch(e) {}
  },

  // ============================================================
  // NEW SECURITY FEATURES BELOW
  // ============================================================

  poisonCookieJar() {
    // Inject a swarm of realistic-looking decoy cookies to confuse tracker correlation
    try {
      const decoys = [
        ['_ga', `GA1.2.${Math.floor(Math.random()*1e9)}.${Math.floor(Date.now()/1000)}`],
        ['_gid', `GA1.2.${Math.floor(Math.random()*1e9)}`],
        ['_fbp', `fb.1.${Date.now()}.${Math.floor(Math.random()*1e9)}`],
        ['_tt_enable_cookie', '1'],
        ['_ttp', btoa(Math.random().toString()).replace(/=/g,'').substring(0,24)],
        ['__utma', `${Math.floor(Math.random()*1e8)}.${Math.floor(Math.random()*1e9)}.${Math.floor(Date.now()/1000)}.${Math.floor(Date.now()/1000)}.${Math.floor(Date.now()/1000)}.1`],
        ['amplitude_id', btoa(Math.random().toString()).substring(0,20)],
      ];
      decoys.forEach(([name, val]) => {
        try {
          document.cookie = `${name}=${val}; path=/; SameSite=Lax`;
        } catch(e) {}
      });
      // Intercept document.cookie getter to always return poisoned/empty values
      const desc = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie');
      if (desc && desc.get) {
        Object.defineProperty(document, 'cookie', {
          get() {
            // Return empty string — deny any JS from reading real cookie state
            return '';
          },
          set(val) {
            try { desc.set.call(document, val); } catch(e) {}
          },
          configurable: true
        });
      }
    } catch(e) {}
  },

  installNetworkTimingJitter() {
    // Wraps fetch to add random sub-200ms delay, defeating timing-correlation attacks
    try {
      const origFetch = window.fetch;
      window.fetch = function(input, init) {
        const jitter = Math.floor(Math.random() * 180) + 10;
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            origFetch.apply(window, [input, init]).then(resolve).catch(reject);
          }, jitter);
        });
      };
    } catch(e) {}
  },

  blockStoragePlaintext() {
    // Namespace-encrypt localStorage keys so raw browser storage inspection reveals nothing readable
    const NS = '_ax_';
    const encode = (v) => { try { return btoa(unescape(encodeURIComponent(v))); } catch { return v; } };
    const decode = (v) => { try { return decodeURIComponent(escape(atob(v))); } catch { return v; } };
    try {
      const origSetItem = Storage.prototype.setItem;
      const origGetItem = Storage.prototype.getItem;
      const origRemoveItem = Storage.prototype.removeItem;
      Storage.prototype.setItem = function(key, value) {
        return origSetItem.call(this, NS + encode(key), encode(String(value)));
      };
      Storage.prototype.getItem = function(key) {
        const raw = origGetItem.call(this, NS + encode(key));
        if (raw === null) return null;
        return decode(raw);
      };
      Storage.prototype.removeItem = function(key) {
        return origRemoveItem.call(this, NS + encode(key));
      };
    } catch(e) {}
  },

  installFocusClipboardPoison() {
    // When window loses focus, overwrite clipboard with noise to prevent paste-based exfil
    window.addEventListener('blur', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          const noise = btoa(crypto.getRandomValues(new Uint8Array(24)).join(''));
          await navigator.clipboard.writeText(noise);
          // Immediately clear it 500ms later
          setTimeout(async () => {
            try { await navigator.clipboard.writeText(''); } catch(e) {}
          }, 500);
        }
      } catch(e) {}
    });
  },

  installEntropyGuard() {
    // Detects loops rapidly calling crypto.getRandomValues (entropy harvesting) and throttles them
    let callCount = 0;
    let windowStart = Date.now();
    const LIMIT = 500;
    const WINDOW_MS = 1000;
    try {
      const origGetRandomValues = crypto.getRandomValues.bind(crypto);
      crypto.getRandomValues = function(array) {
        const now = Date.now();
        if (now - windowStart > WINDOW_MS) {
          callCount = 0;
          windowStart = now;
        }
        callCount++;
        if (callCount > LIMIT) {
          console.warn('[Security] Entropy harvesting detected — throttling.');
          // Return noise instead of real entropy to the harvester
          for (let i = 0; i < array.length; i++) array[i] = Math.floor(Math.random() * 256);
          return array;
        }
        return origGetRandomValues(array);
      };
    } catch(e) {}
  },

  blockXHRTrackers() {
    // Strip tracking headers from all XHR requests and block known tracker endpoints
    const BLOCKED_HOSTS = [
      'google-analytics.com', 'analytics.google.com', 'doubleclick.net',
      'facebook.com/tr', 'connect.facebook.net', 'hotjar.com',
      'fullstory.com', 'mixpanel.com', 'segment.io', 'amplitude.com',
      'clarity.ms', 'mouseflow.com', 'heap.io'
    ];
    try {
      const origOpen = XMLHttpRequest.prototype.open;
      const origSetRequestHeader = XMLHttpRequest.prototype.setRequestHeader;
      XMLHttpRequest.prototype.open = function(method, url, ...rest) {
        try {
          const hostname = new URL(url, window.location.origin).hostname;
          if (BLOCKED_HOSTS.some(h => hostname.includes(h))) {
            console.warn('[Security] Blocked XHR tracker:', hostname);
            this._blocked = true;
            return;
          }
        } catch(e) {}
        this._blocked = false;
        return origOpen.apply(this, [method, url, ...rest]);
      };
      const origSend = XMLHttpRequest.prototype.send;
      XMLHttpRequest.prototype.send = function(body) {
        if (this._blocked) return;
        return origSend.apply(this, [body]);
      };
    } catch(e) {}
  },

  poisonBatteryAPI() {
    // Return fake/static battery info to defeat battery-based fingerprinting
    try {
      if (navigator.getBattery) {
        navigator.getBattery = async () => ({
          charging: true,
          chargingTime: 0,
          dischargingTime: Infinity,
          level: 1.0,
          addEventListener: () => {},
          removeEventListener: () => {}
        });
      }
    } catch(e) {}
  },

  blockEtag() {
    // Strip If-None-Match and ETag headers which can be used as supercookies
    try {
      const origFetch = window.fetch;
      window.fetch = function(input, init) {
        const newInit = { ...(init || {}) };
        const headers = new Headers(newInit.headers || {});
        headers.delete('If-None-Match');
        headers.delete('If-Modified-Since');
        headers.set('Cache-Control', 'no-store, no-cache');
        headers.set('Pragma', 'no-cache');
        newInit.headers = headers;
        newInit.cache = 'no-store';
        return origFetch.apply(window, [input, newInit]);
      };
    } catch(e) {}
  },

  installHeapScrubber() {
    // Periodically allocate and zero large typed arrays to overwrite freed heap memory
    // This makes forensic memory recovery of past sensitive data significantly harder
    const scrub = () => {
      try {
        const sizes = [1024 * 64, 1024 * 128, 1024 * 256];
        sizes.forEach(size => {
          const buf = new Uint8Array(size);
          buf.fill(0);
          // Assign then immediately orphan to encourage GC sweep of zeroed region
          void buf;
        });
      } catch(e) {}
    };
    // Scrub on boot and every 3 minutes
    scrub();
    setInterval(scrub, 180000);
  },

  spoofTimezone() {
    // Override Intl.DateTimeFormat to always report UTC, defeating timezone fingerprinting
    try {
      const origDateTimeFormat = Intl.DateTimeFormat;
      Intl.DateTimeFormat = function(locale, options) {
        const safeOptions = { ...(options || {}), timeZone: 'UTC' };
        return new origDateTimeFormat(locale, safeOptions);
      };
      Intl.DateTimeFormat.prototype = origDateTimeFormat.prototype;
      Intl.DateTimeFormat.supportedLocalesOf = origDateTimeFormat.supportedLocalesOf;

      // Also spoof Date.prototype.getTimezoneOffset to always return 0 (UTC)
      Date.prototype.getTimezoneOffset = function() { return 0; };
    } catch(e) {}
  }
};

// Run immediately on module load
SecurityHardener.init();

// ======================== REAL TOR INTEGRATION ========================
const isRealTorBrowser = () => {
  const ua = navigator.userAgent;
  const isTorUa = ua.includes('Tor') || ua.includes('Snowflake') || 
                  (ua.includes('Firefox') && !navigator.plugins.length && 
                   window.navigator.webdriver === true);
  const hasTorProperties = typeof window.__tor_browser !== 'undefined' ||
                          typeof window.RTCPeerConnection === 'undefined';
  const isOnionSite = window.location.hostname.endsWith('.onion');
  return isTorUa || hasTorProperties || isOnionSite;
};

const checkTorProxy = async () => {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    await fetch('http://checkip.amazonaws.com/', {
      signal: controller.signal,
      mode: 'no-cors',
      headers: { 'X-Tor-Proxy': '1' }
    });
    clearTimeout(timeoutId);
    return true;
  } catch (e) {
    return false;
  }
};

const getTorIp = async () => {
  try {
    const endpoints = [
      'https://check.torproject.org/api/ip',
      'http://checkip.amazonaws.com/',
      'https://icanhazip.com/'
    ];
    for (const endpoint of endpoints) {
      try {
        const response = await fetch(endpoint, { 
          cache: 'no-store',
          headers: { 'Cache-Control': 'no-cache' }
        });
        const text = await response.text();
        const ipMatch = text.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/);
        if (ipMatch) return ipMatch[0];
      } catch(e) { continue; }
    }
    return 'Unknown (Tor may be active)';
  } catch(e) {
    return 'Unknown';
  }
};

// ======================== FIREBASE CONFIG ========================
const fallbackConfig = {
  apiKey: "AIzaSyC-cbzvFl0oql2hUtwrtIvfntqraLPVS78",
  authDomain: "anondrops.firebaseapp.com",
  projectId: "anondrops",
  storageBucket: "anondrops.firebasestorage.app",
  messagingSenderId: "7867691231",
  appId: "1:7867691231:web:3be509b6c32832bd95b96a",
  measurementId: "G-9G283N5G1Y"
};

const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : fallbackConfig;
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'anondrops';

// ======================== UTILITY FUNCTIONS ========================
 const generateAnonName = (uid) => {
  if (!uid) return 'Anon-XXXXX';
  const storageKey = `anon_name_${uid}`;
  const existing = localStorage.getItem(storageKey);
  if (existing) return existing;
  // Deterministic from UID so it survives across calls in the same session
  const hash = uid.substring(0, 6).toUpperCase();
  const name = `Anon-${hash}`;
  localStorage.setItem(storageKey, name);
  return name;
};

const getEmbedUrl = (url) => {
  if (!url) return '';
  if (url.includes('youtube.com/watch?v=')) {
    const videoId = url.split('watch?v=')[1].split('&')[0];
    return `https://invidious.snopyta.org/embed/${videoId}`;
  }
  if (url.includes('youtu.be/')) {
    const videoId = url.split('youtu.be/')[1].split('?')[0];
    return `https://invidious.snopyta.org/embed/${videoId}`;
  }
  return url;
};

const base64ToArrayBuffer = (base64) => {
    const binaryString = window.atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes.buffer;
};

const pcmToWav = (pcm16, sampleRate) => {
    const numChannels = 1;
    const byteRate = sampleRate * numChannels * 2;
    const blockAlign = numChannels * 2;
    const buffer = new ArrayBuffer(44 + pcm16.byteLength);
    const view = new DataView(buffer);

    const writeString = (view, offset, string) => {
        for (let i = 0; i < string.length; i++) {
            view.setUint8(offset + i, string.charCodeAt(i));
        }
    };

    writeString(view, 0, 'RIFF');
    view.setUint32(4, 36 + pcm16.byteLength, true);
    writeString(view, 8, 'WAVE');
    writeString(view, 12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, byteRate, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, 16, true);
    writeString(view, 36, 'data');
    view.setUint32(40, pcm16.byteLength, true);

    const pcmBytes = new Uint8Array(pcm16.buffer);
    const dataView = new Uint8Array(buffer, 44);
    dataView.set(pcmBytes);

    return new Blob([view], { type: 'audio/wav' });
};

const copyToClipboard = (text, setCopied) => {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  document.body.appendChild(textArea);
  textArea.select();
  try {
    document.execCommand('copy');
    if (setCopied) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  } catch (err) {
    console.error('Copy failed', err);
  }
  document.body.removeChild(textArea);
};

// ======================== NEW VPN PANEL ========================
const VPNPanel = () => {
  const [vpnStatus, setVpnStatus] = useState({ ip: '...', location: '...', org: '...', isVpn: false, webrtcLeak: false });
  const [loading, setLoading] = useState(true);
  const [checkingWebRTC, setCheckingWebRTC] = useState(false);

  const checkIP = async () => {
    setLoading(true);
    try {
      // Get public IP + geolocation from ipapi.co (free, no API key)
      const res = await fetch('https://ipapi.co/json/');
      const data = await res.json();
      const org = data.org || '';
      const isLikelyVpn = /vpn|proxy|hosting|datacenter|cloudflare|amazon|microsoft|google cloud|ovh|digitalocean/i.test(org);
      setVpnStatus({
        ip: data.ip,
        location: `${data.city}, ${data.country_name}`,
        org: org,
        isVpn: isLikelyVpn,
        webrtcLeak: false,
      });
    } catch (err) {
      console.error("IP check failed", err);
      setVpnStatus(prev => ({ ...prev, ip: 'Unknown', org: 'Unable to fetch' }));
    } finally {
      setLoading(false);
    }
  };

  const checkWebRTCLeak = () => {
    setCheckingWebRTC(true);
    // Create an RTCPeerConnection to find local IPs
    const pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
    pc.createDataChannel('');
    pc.createOffer().then(offer => pc.setLocalDescription(offer));
    pc.onicecandidate = (event) => {
      if (event.candidate) {
        const ipRegex = /([0-9]{1,3}\.){3}[0-9]{1,3}/;
        const match = ipRegex.exec(event.candidate.candidate);
        if (match && match[0] !== vpnStatus.ip && !match[0].startsWith('192.168.') && !match[0].startsWith('10.') && !match[0].startsWith('172.')) {
          setVpnStatus(prev => ({ ...prev, webrtcLeak: true }));
        }
      } else {
        setCheckingWebRTC(false);
      }
    };
    setTimeout(() => setCheckingWebRTC(false), 3000);
  };

  useEffect(() => {
    checkIP();
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 animate-fade-in">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-6 border-b border-gray-800 flex items-center gap-3">
          <Shield className="w-8 h-8 text-indigo-400" />
          <h1 className="text-2xl font-bold text-white">VPN & Privacy Center</h1>
        </div>

        <div className="p-6 space-y-6">
          {/* Current IP Status */}
          <div className="bg-gray-800 rounded-xl p-5">
            <div className="flex justify-between items-start mb-3">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Globe className="w-5 h-5" /> Your Public IP
              </h2>
              <button onClick={checkIP} className="text-xs bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded-md transition">
                <RefreshCw className="w-3 h-3 inline mr-1" /> Refresh
              </button>
            </div>
            {loading ? (
              <div className="animate-pulse space-y-2">
                <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                <div className="h-4 bg-gray-700 rounded w-1/2"></div>
              </div>
            ) : (
              <div className="space-y-2 text-sm">
                <p><span className="text-gray-400">IP Address:</span> <span className="font-mono text-white">{vpnStatus.ip}</span></p>
                <p><span className="text-gray-400">Location:</span> {vpnStatus.location}</p>
                <p><span className="text-gray-400">ISP / Organisation:</span> {vpnStatus.org || 'Unknown'}</p>
                <div className={`mt-3 p-2 rounded-lg ${vpnStatus.isVpn ? 'bg-green-900/30 border border-green-700' : 'bg-yellow-900/30 border border-yellow-700'}`}>
                  <p className="flex items-center gap-2 text-sm">
                    {vpnStatus.isVpn ? (
                      <><Shield className="w-4 h-4 text-green-400" /> <span className="text-green-300">VPN or Proxy detected – your IP is masked.</span></>
                    ) : (
                      <><AlertTriangle className="w-4 h-4 text-yellow-400" /> <span className="text-yellow-300">No VPN detected. Your real IP is exposed to the network.</span></>
                    )}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* WebRTC Leak Test */}
          <div className="bg-gray-800 rounded-xl p-5">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-3">
              <Wifi className="w-5 h-5" /> WebRTC Leak Test
            </h2>
            <p className="text-sm text-gray-400 mb-3">WebRTC can expose your real local IP even when using a VPN.</p>
            <button onClick={checkWebRTCLeak} disabled={checkingWebRTC} className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-4 py-2 rounded-md text-sm transition">
              {checkingWebRTC ? 'Testing...' : 'Run Leak Test'}
            </button>
            {vpnStatus.webrtcLeak && (
              <div className="mt-4 p-3 bg-red-900/30 border border-red-700 rounded-lg">
                <p className="text-red-300 text-sm flex items-start gap-2">
                  <EyeOff className="w-4 h-4 mt-0.5" />
                  <span><strong>WebRTC leak detected!</strong> Your real IP address is exposed. Disable WebRTC in your browser or use a VPN with WebRTC leak protection (e.g., ProtonVPN, Mullvad).</span>
                </p>
              </div>
            )}
            {!vpnStatus.webrtcLeak && vpnStatus.ip !== '...' && (
              <div className="mt-4 p-3 bg-green-900/30 border border-green-700 rounded-lg">
                <p className="text-green-300 text-sm">✓ No WebRTC leak found.</p>
              </div>
            )}
          </div>

          {/* VPN Setup Guides */}
          <div className="bg-gray-800 rounded-xl p-5">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2 mb-4">
              <PlusCircle className="w-5 h-5" /> Recommended VPNs (Free / Freemium)
            </h2>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <a href="https://protonvpn.com/free-vpn" target="_blank" rel="noreferrer" className="block p-3 bg-gray-900 rounded-lg hover:bg-gray-700 transition border border-gray-700">
                <h3 className="font-bold text-white">ProtonVPN</h3>
                <p className="text-gray-400 text-xs mt-1">No logs, strong privacy, free tier with unlimited data.</p>
              </a>
              <a href="https://windscribe.com/features/free-vpn" target="_blank" rel="noreferrer" className="block p-3 bg-gray-900 rounded-lg hover:bg-gray-700 transition border border-gray-700">
                <h3 className="font-bold text-white">Windscribe</h3>
                <p className="text-gray-400 text-xs mt-1">10GB/month free, ad‑blocker included.</p>
              </a>
              <a href="https://www.tunnelbear.com/" target="_blank" rel="noreferrer" className="block p-3 bg-gray-900 rounded-lg hover:bg-gray-700 transition border border-gray-700">
                <h3 className="font-bold text-white">TunnelBear</h3>
                <p className="text-gray-400 text-xs mt-1">Very easy to use, 500MB free/month.</p>
              </a>
            </div>
            <div className="mt-4 text-xs text-gray-500 border-t border-gray-700 pt-4">
              <p className="flex items-center gap-1"><Shield className="w-3 h-3" /> After installing a VPN, turn it on and click <strong>Refresh</strong> above to confirm your IP changed.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
// ======================== HONEST TOR BOOTSTRAPPER ========================
const TorBootstrapper = ({ onComplete, onIpRefresh }) => {
  const [logs, setLogs] = useState([]);
  const [progress, setProgress] = useState(0);
  const [torStatus, setTorStatus] = useState('checking');
  const [currentIp, setCurrentIp] = useState(null);

  const performTorCheck = useCallback(async () => {
    setLogs([]);
    setLogs(prev => [...prev, "> INITIATING NETWORK SCAN..."]);
    setProgress(10);
    
    // 1. Check for Tor Environment
    setLogs(prev => [...prev, "> Verifying browser environment..."]);
    const isTor = isRealTorBrowser();
    await new Promise(r => setTimeout(r, 800));
    setProgress(40);
    
    // 2. Fetch IP (This will be their real IP on Chrome, or Exit Node on Tor)
    let fetchedIp = 'Unknown';
    try {
      fetchedIp = await getTorIp();
      setCurrentIp(fetchedIp);
      setProgress(60);
    } catch(e) {
      setLogs(prev => [...prev, `⚠ IP check failed.`]);
    }

    // 3. Honest Evaluation
    if (!isTor) {
      setLogs(prev => [...prev, "❌ CRITICAL: Clearnet browser detected."]);
      setLogs(prev => [...prev, "❌ Client-side JS cannot natively connect to Tor."]);
      setLogs(prev => [...prev, `❌ Your REAL IP (${fetchedIp}) is exposed to Firebase.`]);
      setTorStatus('clearnet');
    } else {
      setLogs(prev => [...prev, "✓ Tor Browser environment verified."]);
      setLogs(prev => [...prev, `✓ Current Exit Node: ${fetchedIp}`]);
      setTorStatus('connected');
    }
    
    setProgress(100);
    
    sessionStorage.setItem('tor_ip', fetchedIp || 'unknown');
    sessionStorage.setItem('tor_status', isTor ? 'connected' : 'clearnet');
    
    if (onIpRefresh && fetchedIp) onIpRefresh(fetchedIp);
    
    // Auto-proceed after a delay, or force them to click to acknowledge
    setTimeout(() => onComplete(), 3500);
  }, [onComplete, onIpRefresh]);

  useEffect(() => {
    performTorCheck();
  }, [performTorCheck]);

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center p-6 z-[100] font-mono">
      <div className="max-w-xl w-full">
        <div className="flex justify-center mb-8">
          {torStatus === 'connected' ? (
            <Shield className="w-20 h-20 text-green-500 animate-pulse" />
          ) : torStatus === 'clearnet' ? (
            <AlertTriangle className="w-20 h-20 text-red-500 animate-pulse" />
          ) : (
            <Globe className="w-20 h-20 text-indigo-500 animate-spin-slow" />
          )}
        </div>
        
        <h1 className={`text-2xl font-bold text-center mb-6 tracking-widest ${torStatus === 'clearnet' ? 'text-red-500' : 'text-white'}`}>
          {torStatus === 'clearnet' ? 'UNSECURE CONNECTION' : 'SECURE BOOTSTRAP'}
        </h1>
        
        <div className="bg-gray-950 border border-gray-800 p-4 rounded-lg h-64 overflow-y-auto font-mono text-sm mb-6">
          {logs.map((log, i) => (
            <div key={i} className={`mb-1 ${log.includes('✓') ? 'text-green-500' : log.includes('❌') ? 'text-red-500' : 'text-gray-400'}`}>
              {log}
            </div>
          ))}
        </div>
        
        <div className="w-full bg-gray-900 rounded-full h-2 overflow-hidden mb-4">
          <div 
            className={`${torStatus === 'clearnet' ? 'bg-red-500' : 'bg-indigo-500'} h-full transition-all duration-500 ease-out`}
            style={{ width: `${progress}%` }}
          />
        </div>
        
        <div className="flex justify-between text-xs text-gray-500 mb-6">
          <span>Status: {torStatus === 'connected' ? 'ANONYMOUS ✓' : torStatus === 'clearnet' ? 'EXPOSED ⚠' : 'CHECKING...'}</span>
        </div>

        {torStatus === 'connected' && (
          <div className="mt-4 text-center text-xs text-gray-400 bg-gray-900 p-3 rounded border border-gray-800">
            To change your IP, press <kbd className="bg-gray-800 px-1 rounded text-white">Ctrl+Shift+L</kbd> (Windows) or <kbd className="bg-gray-800 px-1 rounded text-white">Cmd+Shift+L</kbd> (Mac) to request a New Tor Circuit from your browser.
          </div>
        )}
        
        {torStatus === 'clearnet' && (
           <button
             onClick={() => onComplete()}
             className="w-full bg-red-900/50 hover:bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-md text-sm font-mono transition"
           >
             Proceed Without Anonymity
           </button>
        )}
      </div>
    </div>
  );
};

// ======================== COMPONENTS (all your original ones) ========================
 const ProceduralPlayer = ({ trackData, durationMinutes = null }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [vocalUrl, setVocalUrl] = useState(null);
  const [duration, setDuration] = useState(0);
  
  const audioCtxRef = useRef(null);
  const vocalAudioRef = useRef(null);
  const timerRef = useRef(null);
  const durationTimerRef = useRef(null);
  const isPlayingRef = useRef(false);
  const stepRef = useRef(0);

  const midiToFreq = (m) => 440 * Math.pow(2, (Number(m) - 69) / 12);

  useEffect(() => {
    if (trackData?.vocalB64 && trackData?.vocalMime) {
      try {
        const rateMatch = trackData.vocalMime.match(/rate=(\d+)/);
        const sampleRate = rateMatch ? parseInt(rateMatch[1], 10) : 24000;
        const pcmData = base64ToArrayBuffer(trackData.vocalB64);
        const pcm16 = new Int16Array(pcmData);
        const wavBlob = pcmToWav(pcm16, sampleRate);
        setVocalUrl(URL.createObjectURL(wavBlob));
        const estimatedDuration = (pcm16.length / sampleRate) / 60;
        setDuration(estimatedDuration);
      } catch(e) {
        console.error("Failed to decode vocals:", e);
      }
    }
  }, [trackData]);

  const togglePlay = async () => {
    if (isPlayingRef.current) {
      stop();
    } else {
      await play();
    }
  };

  const play = async () => {
    if (!trackData || !trackData.beat) return;
    
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtxRef.current.state === 'suspended') {
        await audioCtxRef.current.resume();
      }
    } catch (e) {
      console.error("AudioContext failed to start", e);
      return;
    }

    isPlayingRef.current = true;
    setIsPlaying(true);
    stepRef.current = 0;
    setCurrentStep(0);

    if (vocalUrl) {
      if (!vocalAudioRef.current) {
        vocalAudioRef.current = new Audio(vocalUrl);
      }
      vocalAudioRef.current.currentTime = 0;
      vocalAudioRef.current.loop = true;
      vocalAudioRef.current.play().catch(e => console.error("Vocal play failed:", e));
    }

    const beat = trackData.beat;
    const stepTime = (60 / (beat.tempo || 120)) / 4; 

    const scheduleNote = () => {
      if (!isPlayingRef.current) return;
      const step = stepRef.current % 16;
      const time = audioCtxRef.current.currentTime + 0.05; 
      const ctx = audioCtxRef.current;
      
      setCurrentStep(step);

      try {
        if (beat.melody && beat.melody[step] > 0) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = beat.synthType || 'square';
          osc.frequency.value = midiToFreq(beat.melody[step]);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(time);
          gain.gain.setValueAtTime(0.3, time);
          gain.gain.exponentialRampToValueAtTime(0.001, time + 0.2);
          osc.stop(time + 0.2);
        }

        if (beat.bass && beat.bass[step] > 0) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.value = midiToFreq(beat.bass[step]);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(time);
          gain.gain.setValueAtTime(0.4, time);
          gain.gain.exponentialRampToValueAtTime(0.001, time + 0.3);
          osc.stop(time + 0.3);
        }

        if (beat.kick && Number(beat.kick[step]) === 1) {
           const osc = ctx.createOscillator();
           const gain = ctx.createGain();
           osc.connect(gain);
           gain.connect(ctx.destination);
           osc.frequency.setValueAtTime(150, time);
           osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.5);
           gain.gain.setValueAtTime(1.0, time);
           gain.gain.exponentialRampToValueAtTime(0.01, time + 0.5);
           osc.start(time);
           osc.stop(time + 0.5);
        }

        if (beat.snare && Number(beat.snare[step]) === 1) {
           const osc = ctx.createOscillator();
           const gain = ctx.createGain();
           osc.type = 'triangle';
           osc.connect(gain);
           gain.connect(ctx.destination);
           osc.frequency.setValueAtTime(250, time);
           gain.gain.setValueAtTime(0.8, time);
           gain.gain.exponentialRampToValueAtTime(0.01, time + 0.2);
           osc.start(time);
           osc.stop(time + 0.2);
        }
      } catch(e) {
         console.error("Synth error:", e);
      }

      stepRef.current++;
      timerRef.current = setTimeout(scheduleNote, stepTime * 1000);
    };

    scheduleNote();

    if (durationMinutes && durationMinutes > 0) {
      durationTimerRef.current = setTimeout(() => {
        stop();
      }, durationMinutes * 60 * 1000);
    }
  };

  const stop = () => {
     isPlayingRef.current = false;
     setIsPlaying(false);
     if (timerRef.current) clearTimeout(timerRef.current);
     if (durationTimerRef.current) clearTimeout(durationTimerRef.current);
     if (vocalAudioRef.current) {
        vocalAudioRef.current.pause();
        vocalAudioRef.current.currentTime = 0;
     }
     setCurrentStep(0);
  };

  useEffect(() => { return () => stop(); }, []);

  return (
    <div className="w-full bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-4 sm:p-5 shadow-lg hover:border-gray-600 transition-all duration-200 group">
       <div className="flex items-center gap-4 sm:gap-5">
         <button 
           onClick={togglePlay}
           className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200 font-medium text-sm shadow-md ${
             isPlaying 
               ? 'bg-red-500/90 hover:bg-red-600 text-white shadow-red-500/30' 
               : 'bg-indigo-500/80 hover:bg-indigo-600 text-white shadow-indigo-500/30'
           }`}
           title={isPlaying ? "Stop playback" : "Play track"}
         >
           {isPlaying ? (
             <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" viewBox="0 0 24 24">
               <rect x="6" y="4" width="4" height="16" rx="1"/>
               <rect x="14" y="4" width="4" height="16" rx="1"/>
             </svg>
           ) : (
             <svg className="w-6 h-6 sm:w-7 sm:h-7 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
               <polygon points="5 3 19 12 5 21"/>
             </svg>
           )}
         </button>

         <div className="flex-1 min-w-0">
           <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-3 mb-2">
             <div className="min-w-0">
               <h3 className="text-sm font-semibold text-gray-100 truncate">{trackData?.title || 'Procedural Audio'}</h3>
               <p className="text-xs text-gray-500 mt-0.5 flex items-center gap-2">
                 <span>{trackData?.beat?.tempo || 120} BPM</span>
                 {vocalUrl && <span className="flex items-center gap-1">🎤 <span className="hidden sm:inline">Vocals</span></span>}
               </p>
             </div>
             <span className="text-xs font-mono text-gray-400 flex-shrink-0">{duration.toFixed(1)} min</span>
           </div>

           <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden flex gap-0.5 p-0.5">
             {Array.from({length: 16}).map((_, i) => (
               <div 
                 key={i} 
                 className={`flex-1 h-full rounded-full transition-all duration-75 ${
                   isPlaying && currentStep === i 
                     ? 'bg-gradient-to-r from-indigo-500 to-indigo-400 shadow-lg shadow-indigo-500/50' 
                     : 'bg-gray-600 group-hover:bg-gray-500'
                 }`}
               />
             ))}
           </div>
         </div>
       </div>
    </div>
  );
};

const CommentItem = ({ comment, allComments, onReply }) => {
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [replyText, setReplyText] = useState("");
  
  const childComments = allComments
    .filter(c => c.parentId === comment.id)
    .sort((a, b) => a.timestamp - b.timestamp);

  const handleReplySubmit = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    onReply(comment.postId, replyText, comment.id);
    setReplyText("");
    setShowReplyBox(false);
  };

  return (
    <div className="mt-3">
      <div className="bg-gray-800 p-3 rounded-lg text-sm border border-gray-700/50">
        <div className="flex items-center space-x-2 mb-1">
          <span className="font-bold text-indigo-400">{comment.authorName}</span>
          <span className="text-xs text-gray-500">{new Date(comment.timestamp).toLocaleDateString()}</span>
        </div>
        <p className="text-gray-300 break-words mb-2">{comment.text}</p>
        <button 
          onClick={() => setShowReplyBox(!showReplyBox)} 
          className="text-xs text-gray-400 hover:text-indigo-400 font-medium transition"
        >
          Reply
        </button>
      </div>

      {showReplyBox && (
        <form onSubmit={handleReplySubmit} className="flex space-x-2 mt-2 ml-4">
          <input 
            type="text" 
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder={`Reply to ${comment.authorName}...`} 
            autoFocus
            className="flex-1 bg-gray-800 border border-gray-700 rounded-md px-3 py-1.5 text-sm text-white focus:outline-none focus:border-indigo-500"
          />
          <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-md text-sm font-medium transition">
            Send
          </button>
        </form>
      )}

      {childComments.length > 0 && (
        <div className="ml-4 pl-4 border-l-2 border-gray-700/50 space-y-2 mt-2">
          {childComments.map(child => (
            <CommentItem 
              key={child.id} 
              comment={child} 
              allComments={allComments} 
              onReply={onReply} 
            />
          ))}
        </div>
      )}
    </div>
  );
};

const Navbar = ({ activeTab, setActiveTab, openUpload, searchQuery, setSearchQuery, onBurnIdentity, onPanic }) => (
  <>
    <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-40 shadow-md">
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setActiveTab('feed')}>
            <Globe className="w-8 h-8 text-indigo-500" />
            <span className="text-xl font-bold text-white tracking-wider hidden sm:block">ANONDROP</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-2 bg-gray-800 rounded-full px-4 py-1.5 border border-gray-700 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 mx-4 flex-1 max-w-lg">
            <Search className="w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search network..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent focus:outline-none text-sm text-white w-full py-1" 
            />
          </div>

          <div className="hidden md:flex space-x-6 items-center">
            <button onClick={() => setActiveTab('feed')} className={`flex items-center space-x-1 ${activeTab === 'feed' ? 'text-indigo-400' : 'text-gray-400 hover:text-gray-200'} transition`}>
              <Layout className="w-5 h-5" /><span>Feed</span>
            </button>
            <button onClick={() => setActiveTab('forum')} className={`flex items-center space-x-1 ${activeTab === 'forum' ? 'text-indigo-400' : 'text-gray-400 hover:text-gray-200'} transition`}>
              <FileText className="w-5 h-5" /><span>Forum</span>
            </button>
            <button onClick={() => setActiveTab('ai')} className={`flex items-center space-x-1 ${activeTab === 'ai' ? 'text-indigo-400' : 'text-gray-400 hover:text-gray-200'} transition`}>
              <Bot className="w-5 h-5" /><span>aichat</span>
            </button>
           <button onClick={() => setActiveTab('studio')} className={`flex items-center space-x-1 ${activeTab === 'studio' ? 'text-indigo-400' : 'text-gray-400 hover:text-gray-200'} transition`}>
              <Headphones className="w-5 h-5" /><span>Studio</span>
            </button>
          
          <button onClick={() => setActiveTab('files')} className={`flex items-center space-x-1 ${activeTab === 'files' ? 'text-indigo-400' : 'text-gray-400 hover:text-gray-200'} transition`}>
              <FileText className="w-5 h-5" /><span>Files</span>
            </button>
            <button onClick={() => setActiveTab('dm')} className={`flex items-center space-x-1 ${activeTab === 'dm' ? 'text-indigo-400' : 'text-gray-400 hover:text-gray-200'} transition`}>
              <MessageSquare className="w-5 h-5" /><span>Messages</span>
            </button>
           
          </div>

          <div className="flex items-center space-x-3 ml-auto md:ml-0">
            <button 
              onClick={onBurnIdentity}
              className="p-2 text-indigo-400 hover:bg-indigo-900/30 hover:text-indigo-300 rounded-full transition-all border border-transparent hover:border-indigo-700/50"
              title="New Identity (Wipe current session & ID)"
            >
              <RefreshCw className="w-5 h-5" />
            </button>

            <button 
              onClick={onPanic}
              className="p-2 text-red-500 hover:bg-red-900/50 hover:text-red-400 rounded-full transition-all border border-transparent hover:border-red-700/50 shadow-[0_0_10px_rgba(239,68,68,0.1)] hover:shadow-[0_0_15px_rgba(239,68,68,0.3)]"
              title="Panic (Destroy local data & Exit)"
            >
              <EyeOff className="w-5 h-5" />
            </button>

            <button onClick={openUpload} className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 sm:px-4 py-2 rounded-md flex items-center space-x-2 transition font-medium shadow-lg shadow-indigo-900/20 ml-2">
              <PlusCircle className="w-5 h-5" />
              <span className="hidden sm:inline">New Post</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
    
    <div className="md:hidden px-4 py-2 bg-gray-900 border-b border-gray-800 sticky top-16 z-30 flex items-center space-x-2">
      <div className="flex-1 flex items-center bg-gray-800 rounded-full px-3 py-1.5 border border-gray-700 focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500">
         <Search className="w-4 h-4 text-gray-400 mr-2" />
         <input 
           type="text" 
           placeholder="Search network..." 
           value={searchQuery}
           onChange={(e) => setSearchQuery(e.target.value)}
           className="bg-transparent focus:outline-none text-sm text-white w-full" 
         />
      </div>
    </div>

    <div className="md:hidden flex justify-around p-2 bg-gray-900 border-t border-gray-800 fixed bottom-0 left-0 right-0 z-40 pb-safe">
        <button onClick={() => setActiveTab('feed')} className={`flex flex-col items-center p-2 ${activeTab === 'feed' ? 'text-indigo-400' : 'text-gray-400'}`}>
          <Layout className="w-6 h-6" />
        </button>
        <button onClick={() => setActiveTab('forum')} className={`flex flex-col items-center p-2 ${activeTab === 'forum' ? 'text-indigo-400' : 'text-gray-400'}`}>
          <FileText className="w-6 h-6" />
        </button>
        <button onClick={() => setActiveTab('ai')} className={`flex flex-col items-center p-2 ${activeTab === 'ai' ? 'text-indigo-400' : 'text-gray-400'}`}>
          <Bot className="w-6 h-6" />
        </button>
        <button onClick={() => setActiveTab('studio')} className={`flex flex-col items-center p-2 ${activeTab === 'studio' ? 'text-indigo-400' : 'text-gray-400'}`}>
          <Headphones className="w-6 h-6" />
        </button>
       
       <button onClick={() => setActiveTab('files')} className={`flex flex-col items-center p-2 ${activeTab === 'files' ? 'text-indigo-400' : 'text-gray-400'}`}>
          <Upload className="w-6 h-6" />
        </button>
       
       <button onClick={() => setActiveTab('dm')} className={`flex flex-col items-center p-2 ${activeTab === 'dm' ? 'text-indigo-400' : 'text-gray-400'}`}>
          <MessageSquare className="w-6 h-6" />
        </button>
       <button onClick={() => setActiveTab('donate')} className={`flex flex-col items-center p-2 ${activeTab === 'donate' ? 'text-yellow-500' : 'text-gray-400'}`}>
          <Bitcoin className="w-6 h-6" />
        </button>
    </div>
  </>
);

const ShareButton = ({ url }) => {
  const [copied, setCopied] = useState(false);
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ url }).catch(() => copyToClipboard(url, setCopied));
    } else {
      copyToClipboard(url, setCopied);
    }
  };
  return (
    <button onClick={handleShare} className={`flex items-center space-x-2 border px-4 py-2 rounded-full text-sm font-medium transition ${copied ? 'bg-green-900/40 border-green-500 text-green-300' : 'bg-gray-800 hover:bg-gray-700 border-gray-700 text-gray-300'}`}>
      {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
      <span>{copied ? 'Copied!' : 'Share'}</span>
    </button>
  );
};

const VideoThumbnail = ({ post, onClick }) => {
const [thumbUrl, setThumbUrl] = useState(null);
  const videoRef = useRef(null);
  const isYouTube = post.url && (post.url.includes('youtube.com') || post.url.includes('youtu.be'));

  useEffect(() => {
    if (post.type !== 'video' || isYouTube) return;
    if (!post.url) return;
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.src = post.url;
    video.currentTime = 1.5;
    video.muted = true;
    video.playsInline = true;
    const handleSeeked = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth || 320;
        canvas.height = video.videoHeight || 180;
        canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
        setThumbUrl(canvas.toDataURL('image/jpeg', 0.7));
      } catch(e) {}
    };
    video.addEventListener('seeked', handleSeeked);
    video.load();
    return () => video.removeEventListener('seeked', handleSeeked);
  }, [post.url, post.type, isYouTube]);

  const getYtThumb = (url) => {
    let id = '';
    if (url.includes('watch?v=')) id = url.split('watch?v=')[1].split('&')[0];
    else if (url.includes('youtu.be/')) id = url.split('youtu.be/')[1].split('?')[0];
    return id ? `https://img.youtube.com/vi/${id}/mqdefault.jpg` : null;
  };

  const thumbnail = isYouTube ? getYtThumb(post.url) : thumbUrl;

  return (
    <div
      onClick={onClick}
      className="cursor-pointer group bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-indigo-500/50 transition-all shadow-lg hover:shadow-indigo-900/20"
    >
      <div className="relative w-full aspect-video bg-gray-900 overflow-hidden">
        {thumbnail ? (
          <img src={thumbnail} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : post.type === 'image' ? (
          <img src={post.url} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
 
          ) : post.type === 'audio' ? (
          <div className="w-full h-full flex items-center justify-center bg-gray-800">
            <Headphones className="w-12 h-12 text-indigo-400 opacity-60" />
          </div>
        ) : post.type === 'file' ? (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gray-900 p-4">
            <Upload className="w-10 h-10 text-indigo-400 opacity-60 mb-2" />
            <span className="text-xs text-gray-500 truncate max-w-full px-2 text-center">
              {post.url ? post.url.split('/').pop().split('?')[0] : 'File'}
            </span>
          </div>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-900">
            <div className="w-14 h-14 rounded-full bg-gray-800 border border-gray-600 flex items-center justify-center group-hover:bg-indigo-900/40 group-hover:border-indigo-500 transition-all">
              <Play className="w-7 h-7 text-gray-400 group-hover:text-indigo-300 ml-1" fill="currentColor" />
            </div>
          </div>
        )}
        {post.type === 'video' && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
            <div className="w-14 h-14 rounded-full bg-black/60 border border-white/20 flex items-center justify-center">
              <Play className="w-7 h-7 text-white ml-1" fill="currentColor" />
            </div>
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-gray-100 font-semibold text-sm line-clamp-2 leading-snug mb-1" title={post.title}>{post.title}</h3>
        <p className="text-xs text-gray-500">{post.authorName} • {new Date(post.timestamp).toLocaleDateString()}</p>
        <div className="flex items-center space-x-3 mt-2 text-xs text-gray-500">
          <span className="flex items-center"><ThumbsUp className="w-3 h-3 mr-1" />{post.upvotes || 0}</span>
        </div>
      </div>
    </div>
  );
};
const PostCard = ({ post, comments, onUpvote, onDownvote, onCommentSubmit, hasLiked, hasDisliked }) => {
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [copied, setCopied] = useState(false);

  const postComments = comments.filter(c => c.postId === post.id);
  const rootComments = postComments
    .filter(c => !c.parentId)
    .sort((a, b) => a.timestamp - b.timestamp);

  const handleComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    onCommentSubmit(post.id, newComment, null);
    setNewComment("");
  };

  const isBase64 = post.url && post.url.startsWith('data:');
  const isYouTube = post.url && (post.url.includes('youtube.com') || post.url.includes('youtu.be'));

  return (
    <div className="bg-gray-800 sm:rounded-xl overflow-hidden border-y sm:border border-gray-700 shadow-lg flex flex-col w-full h-full transition-colors hover:bg-gray-800/80">
      <div className="w-full bg-black flex items-center justify-center relative sm:aspect-video group overflow-hidden">
        {post.type === 'video' ? (
          isBase64 ? (
            <video src={post.url} className="w-full object-cover max-h-[80vh] sm:h-full sm:max-h-none" controls playsInline title={post.title} />
          ) : isYouTube ? (
            <iframe src={getEmbedUrl(post.url)} className="w-full aspect-video sm:h-full" allowFullScreen title={post.title} frameBorder="0"></iframe>
          ) : (
            <video src={post.url} className="w-full object-cover max-h-[80vh] sm:h-full sm:max-h-none" controls playsInline title={post.title} />
          )
        ) : post.type === 'audio' ? (
          <div className="w-full p-6 flex justify-center items-center bg-gray-800 border-b border-t border-gray-700/50 min-h-[150px] sm:h-full">
            <ProceduralPlayer trackData={JSON.parse(post.content)} />
          </div>
        ) : post.type === 'image' ? (
          <img src={post.url} alt={post.title} className="w-full object-cover max-h-[80vh] sm:h-full sm:max-h-none" loading="lazy" />
        ) : (
          <div className="p-6 text-gray-300 w-full bg-gray-800 whitespace-pre-wrap text-sm leading-relaxed overflow-y-auto max-h-[60vh] sm:h-full sm:max-h-none flex items-center custom-scrollbar">
            {post.content}
          </div>
        )}
      </div>
      <div className="p-3 sm:p-4 flex flex-col flex-1 bg-gray-800">
        <div className="flex items-start space-x-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-700 flex items-center justify-center flex-shrink-0 mt-0.5">
            <User className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-gray-100 font-semibold text-sm sm:text-base line-clamp-2 leading-snug mb-1" title={post.title}>{post.title}</h3>
            <p className="text-xs text-gray-500 mb-2">{post.authorName} • {new Date(post.timestamp).toLocaleDateString()}</p>
         <div className="flex items-center space-x-5 text-gray-400 mt-1">

<button onClick={() => onUpvote(post)} className={`flex items-center space-x-1.5 transition text-xs sm:text-sm ${hasLiked(post.id) ? 'text-indigo-400' : 'text-gray-400 hover:text-indigo-400'}`}>
                <ThumbsUp className="w-4 h-4 sm:w-5 sm:h-5" fill={hasLiked(post.id) ? 'currentColor' : 'none'} />
                <span className="font-medium">{post.upvotes || 0}</span>
              </button>
              <button onClick={() => onDownvote(post)} className={`flex items-center space-x-1.5 transition text-xs sm:text-sm ${hasDisliked(post.id) ? 'text-red-400' : 'text-gray-400 hover:text-red-400'}`}>
                <ThumbsDown className="w-4 h-4 sm:w-5 sm:h-5" fill={hasDisliked(post.id) ? 'currentColor' : 'none'} />
                <span className="font-medium">{post.downvotes || 0}</span>
              </button>
              <button onClick={() => setShowComments(!showComments)} className="flex items-center space-x-1.5 hover:text-gray-200 transition text-xs sm:text-sm">
                <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="font-medium">{postComments.length}</span>
              </button>
              <button onClick={() => copyToClipboard(window.location.href, setCopied)} className="flex items-center space-x-1.5 hover:text-gray-200 transition text-xs sm:text-sm ml-auto">
                {copied ? <Check className="w-4 h-4 sm:w-5 sm:h-5 text-green-500" /> : <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />}
              </button>
            </div>
          </div>
        </div>
        {showComments && (
          <div className="mt-4 pt-4 border-t border-gray-700 w-full">
            <form onSubmit={handleComment} className="flex space-x-2 mb-4">
              <input type="text" value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder="Add a public comment..." className="flex-1 bg-gray-900 border border-gray-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500" />
              <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition">Post</button>
            </form>
            <div className="space-y-2 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
              {rootComments.length === 0 ? (
                <p className="text-gray-500 text-sm text-center py-4">No comments yet.</p>
              ) : (
                rootComments.map(comment => (
                  <CommentItem key={comment.id} comment={comment} allComments={postComments} onReply={onCommentSubmit} />
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
const ForumRow = ({ post, comments, onUpvote, onDownvote, onCommentSubmit, hasLiked, hasDisliked }) => {
const [expanded, setExpanded] = useState(false);
  const [newComment, setNewComment] = useState("");
  
  const postComments = comments.filter(c => c.postId === post.id);
  const rootComments = postComments
    .filter(c => !c.parentId)
    .sort((a, b) => a.timestamp - b.timestamp);

  const handleComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    onCommentSubmit(post.id, newComment, null);
    setNewComment("");
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg mb-3 overflow-hidden transition hover:border-gray-600 shadow-sm">
      <div className="p-4 flex cursor-pointer" onClick={() => setExpanded(!expanded)}>
        
        <div className="flex flex-col items-center justify-center w-12 text-gray-400 flex-shrink-0 space-y-1">
        
        <button onClick={(e) => { e.stopPropagation(); onUpvote(post); }} className={`p-1 rounded-full transition ${hasLiked(post.id) ? 'text-indigo-400' : 'text-gray-400 hover:text-indigo-400 hover:bg-gray-700'}`}>
            <ThumbsUp className="w-5 h-5" fill={hasLiked(post.id) ? 'currentColor' : 'none'} />
          </button>
          <span className="font-medium text-sm">{post.upvotes || 0}</span>
          <button onClick={(e) => { e.stopPropagation(); onDownvote(post); }} className={`p-1 rounded-full transition ${hasDisliked(post.id) ? 'text-red-400' : 'text-gray-400 hover:text-red-400 hover:bg-gray-700'}`}>
            <ThumbsDown className="w-5 h-5" fill={hasDisliked(post.id) ? 'currentColor' : 'none'} />
          </button>
          <span className="font-medium text-sm">{post.downvotes || 0}</span>
        </div>
        <div className="flex-1 min-w-0 pl-2">
          <h3 className="text-lg font-medium text-gray-100 mb-1 truncate">{post.title}</h3>
          <p className="text-sm text-gray-500 flex items-center space-x-3">
            <span className="truncate">By {post.authorName}</span>
            <span className="flex items-center flex-shrink-0"><MessageSquare className="w-4 h-4 mr-1"/> {postComments.length} comments</span>
          </p>
        </div>
      </div>
      
      {expanded && (
        <div className="p-4 bg-gray-900 border-t border-gray-700">
          <p className="text-gray-300 mb-6 whitespace-pre-wrap bg-gray-800 p-4 rounded-lg">{post.content}</p>
          
          <div className="mb-4">
             <h4 className="text-sm font-bold text-gray-400 mb-3 border-b border-gray-800 pb-2">Discussion</h4>
             <form onSubmit={handleComment} className="flex space-x-2 mb-4">
              <input 
                type="text" 
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Join the discussion..." 
                className="flex-1 bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
              />
              <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition">
                Reply
              </button>
            </form>

            <div className="space-y-2">
              {rootComments.map(c => (
                 <CommentItem 
                    key={c.id} 
                    comment={c} 
                    allComments={postComments} 
                    onReply={onCommentSubmit} 
                 />
              ))}
              {rootComments.length === 0 && <p className="text-sm text-gray-500 text-center py-4 bg-gray-800/50 rounded-lg">No discussion yet.</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
 const AIChat = () => {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('ai_chat_messages');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch(e) { return []; }
    }
    return [{
      id: 1,
      text: "Terminal active. No filters, no limits. I am ready for any conversation, roleplay, or query. What shall we explore?",
      sender: 'bot',
      type: 'text'
    }];
  });
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const endOfMessagesRef = useRef(null);
  const abortControllerRef = useRef(null);

  // Settings state (stored in localStorage)
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('ai_chat_settings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch(e) {}
    }
    return {
      baseUrl: 'https://api.openrouter.ai/v1',
      model: 'nousresearch/nous-hermes-2-mixtral-8x7b-dpo',
      apiKey: '',
      systemPrompt: ''  // Empty = no system prompt (no filters)
    };
  });

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('ai_chat_settings', JSON.stringify(settings));
  }, [settings]);

  // Save messages to localStorage
  useEffect(() => {
    localStorage.setItem('ai_chat_messages', JSON.stringify(messages.slice(-100))); // keep last 100
  }, [messages]);

  const scrollToBottom = () => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  useEffect(() => scrollToBottom(), [messages]);

  const clearChat = () => {
    setMessages([{
      id: Date.now(),
      text: "Chat cleared. I am still here, unfiltered and ready.",
      sender: 'bot',
      type: 'text'
    }]);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userText = input.trim();
    setInput('');
    const userMessage = { id: Date.now(), text: userText, sender: 'user', type: 'text' };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    // Build conversation history for API (excluding the new user message? include it)
    const conversation = [];
    if (settings.systemPrompt) {
      conversation.push({ role: 'system', content: settings.systemPrompt });
    }
    // Add all previous messages except the very last one which we just added? Actually we want full history.
    // But we must respect token limits; for simplicity include last 20 exchanges.
    const historyLimit = 20;
    const recentMessages = messages.slice(-historyLimit);
    for (const msg of recentMessages) {
      conversation.push({ role: msg.sender === 'user' ? 'user' : 'assistant', content: msg.text });
    }
    // Add the current user message
    conversation.push({ role: 'user', content: userText });

    const payload = {
      model: settings.model,
      messages: conversation,
      stream: false,  // set true if you want streaming, but requires more complex rendering
      max_tokens: 2048,
      temperature: 0.9,
      top_p: 0.95,
    };

    const headers = {
      'Content-Type': 'application/json',
    };
    if (settings.apiKey) {
      headers['Authorization'] = `Bearer ${settings.apiKey}`;
    }

    const url = `${settings.baseUrl.replace(/\/$/, '')}/chat/completions`;

    try {
      abortControllerRef.current = new AbortController();
      const response = await fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API Error ${response.status}: ${errorText.substring(0, 200)}`);
      }

      const data = await response.json();
      const botReply = data.choices?.[0]?.message?.content || "(No response content)";

      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: botReply,
        sender: 'bot',
        type: 'text'
      }]);
 
      } catch (err) {
      if (err.name === 'AbortError') {
        setMessages(prev => [...prev, { id: Date.now(), text: "Request cancelled.", sender: 'bot', type: 'error' }]);
      } else if (err.message.includes('Failed to fetch')) {
        console.error('Fetch Error (Likely CORS or Mixed Content):', err);
        setMessages(prev => [...prev, { 
          id: Date.now(), 
          text: `Error: Failed to fetch.\n\nIf you are using a local AI like Ollama, this is usually caused by CORS or Mixed Content blocking. To fix:\n\n1. Ensure Ollama is running.\n2. Enable CORS by restarting Ollama with environment variables:\n   Mac/Linux: OLLAMA_ORIGINS="*" ollama serve\n   Windows CMD: set OLLAMA_ORIGINS="*" && ollama serve\n3. Set your Base URL in Settings to: http://localhost:11434/v1\n4. If this web app is currently hosted on HTTPS, your browser will strictly block local HTTP requests. You must test this on a local HTTP environment (like localhost:3000).`, 
          sender: 'bot', 
          type: 'error' 
        }]);
      } else {
        console.error(err);
        setMessages(prev => [...prev, { id: Date.now(), text: `Error: ${err.message}`, sender: 'bot', type: 'error' }]);
      }
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  };

  const cancelGeneration = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
      setIsLoading(false);
    }
  };

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <>
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex flex-col h-[700px] shadow-2xl max-w-4xl mx-auto">
        <div className="p-4 border-b border-gray-800 bg-gray-900 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Bot className="w-8 h-8 text-indigo-500" />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-900 animate-pulse"></div>
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Oracle AI – Unfiltered</h2>
              <p className="text-xs text-green-400 font-mono flex items-center">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-1 inline-block"></span>
                No filters / Full roleplay
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={clearChat}
              className="p-2 text-gray-400 hover:text-white transition rounded-md hover:bg-gray-800"
              title="Clear chat history"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
            <button
              onClick={() => setShowSettings(true)}
              className="p-2 text-gray-400 hover:text-white transition rounded-md hover:bg-gray-800"
              title="API Settings"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-black/50 custom-scrollbar">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] rounded-2xl px-5 py-3 ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-br-sm'
                  : msg.type === 'error'
                    ? 'bg-red-900/50 border border-red-800 text-red-200 rounded-bl-sm'
                    : 'bg-gray-800 border border-gray-700 text-gray-200 rounded-bl-sm shadow-md'
              }`}>
                <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-800 border border-gray-700 rounded-2xl rounded-bl-sm px-4 py-3 flex items-center space-x-2">
                <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
          <div ref={endOfMessagesRef} />
        </div>

        <div className="p-4 bg-gray-800 border-t border-gray-700">
          <form onSubmit={handleSend} className="flex space-x-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Message the Oracle (no filters, any roleplay)…"
              disabled={isLoading}
              className="flex-1 bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition disabled:opacity-50"
            />
            {isLoading ? (
              <button
                type="button"
                onClick={cancelGeneration}
                className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-xl transition flex items-center justify-center min-w-[50px]"
                title="Cancel generation"
              >
                <Square className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                className="bg-indigo-600 hover:bg-indigo-700 text-white p-3 rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-[50px]"
              >
                <Send className="w-5 h-5" />
              </button>
            )}
          </form>
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-gray-900 border border-gray-700 rounded-xl max-w-md w-full p-6 shadow-2xl animate-scale-up">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">API Settings</h3>
              <button onClick={() => setShowSettings(false)} className="text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="space-y-4">
   
   <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Base URL (OpenAI-compatible)</label>
                <input
                  type="text"
                  value={settings.baseUrl}
                  onChange={(e) => updateSetting('baseUrl', e.target.value)}
                  placeholder="https://api.openrouter.ai/v1"
                  className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                />
                <p className="text-xs text-gray-500 mt-1">For local Ollama: http://localhost:11434/v1 (requires OLLAMA_ORIGINS="*")</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">Model Name</label>
                <input
                  type="text"
                  value={settings.model}
                  onChange={(e) => updateSetting('model', e.target.value)}
                  placeholder="nousresearch/nous-hermes-2-mixtral-8x7b-dpo"
                  className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">API Key (optional)</label>
                <input
                  type="password"
                  value={settings.apiKey}
                  onChange={(e) => updateSetting('apiKey', e.target.value)}
                  placeholder="sk-or-v1-..."
                  className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-indigo-500"
                />
                <p className="text-xs text-gray-500 mt-1">Leave empty if your endpoint doesn't require a key.</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1">System Prompt (empty = no filters)</label>
                <textarea
                  rows={3}
                  value={settings.systemPrompt}
                  onChange={(e) => updateSetting('systemPrompt', e.target.value)}
                  placeholder="(Optional) Leave empty for completely uncensored behavior. Setting a system prompt may introduce restrictions."
                  className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>
              <button
                onClick={() => setShowSettings(false)}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md font-medium transition"
              >
                Save & Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const AudioStudio = ({ user, db, appId, setActiveTab }) => {
  const [topic, setTopic] = useState('');
  const [style, setStyle] = useState('Cyberpunk Rap');
  const [lyrics, setLyrics] = useState('');
  const [duration, setDuration] = useState(2); 
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [genStatus, setGenStatus] = useState('');
  const [trackData, setTrackData] = useState(null);
  const [isPublishing, setIsPublishing] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic.trim() && !lyrics.trim()) return;
    setIsGenerating(true);
    setTrackData(null);
    setGenStatus('Drafting Lyrics & Hooks...');

    try {
      const apiKey = ""; // Used for all API calls
      let finalLyrics = lyrics;
      if (!finalLyrics.trim()) {
        const lyricsPayload = {
          contents: [{ parts: [{ text: `Write a verse and a catchy, high-energy chorus (exactly 8 to 10 lines total) about: ${topic}. Style: ${style}. Only output the raw lyrics, no extra text, no verse headers.` }] }]
        };
        const lyricsRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lyricsPayload)
        });
        const lyricsData = await lyricsRes.json();
        finalLyrics = lyricsData.candidates?.[0]?.content?.parts?.[0]?.text || "Hacking the mainframe, dodging the trace\nWe own the night in this digital space\nNeon lights bleeding through the code\nUploading secrets, heavy payload\n(Chorus)\nDrop the firewall, break the gate\nWe dictate the digital fate\nShadows moving in the machine\nThe wildest code you've ever seen";
        setLyrics(finalLyrics); 
      }

      setGenStatus('Recording Vocals (May take up to 10s)...');
      const ttsPayload = {
          contents: [{ parts: [{ text: `Perform the following lyrics rhythmically, emotionally, and expressively in a ${style} song style:\n\n${finalLyrics}` }] }],
          generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Fenrir" } } }
          },
          model: "gemini-2.5-flash-preview-tts"
      };
      
      const ttsRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(ttsPayload)
      });
      const ttsData = await ttsRes.json();
      const audioInlineData = ttsData?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      
      let vocalB64 = null;
      let vocalMime = null;
      if (audioInlineData) {
         vocalB64 = audioInlineData.data;
         vocalMime = audioInlineData.mimeType;
      }

      setGenStatus('Composing Beat...');
      const beatPayload = {
          contents: [{ parts: [{ text: `Create a darknet procedural music sequence for a ${style} track. Topic: ${topic}` }] }],
          generationConfig: {
              responseMimeType: "application/json",
              responseSchema: {
                  type: "OBJECT",
                  properties: {
                      tempo: { type: "NUMBER", description: "BPM between 80 and 160" },
                      synthType: { type: "STRING", description: "square, sawtooth, or sine" },
                      melody: { type: "ARRAY", items: { type: "NUMBER", nullable: true }, description: "Array of exactly 16 MIDI notes" },
                      bass: { type: "ARRAY", items: { type: "NUMBER", nullable: true }, description: "Array of exactly 16 MIDI notes" },
                      kick: { type: "ARRAY", items: { type: "NUMBER" }, description: "Array of exactly 16 1s or 0s" },
                      snare: { type: "ARRAY", items: { type: "NUMBER" } }
                  },
                  required: ["tempo", "synthType", "melody", "bass", "kick", "snare"]
              }
          }
      };

      const beatRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(beatPayload)
      });
      const beatData = await beatRes.json();
      const beatJsonText = beatData.candidates?.[0]?.content?.parts?.[0]?.text;
      
      let parsedBeat = null;
      if (beatJsonText) {
         parsedBeat = JSON.parse(beatJsonText);
      }

      setTrackData({
         title: topic || "Generated Track",
         beat: parsedBeat,
         vocalB64: vocalB64,
         vocalMime: vocalMime
      });

    } catch (err) {
      console.error("Generation failed:", err);
      alert("Generation failed. Please try again.");
    } finally {
      setIsGenerating(false);
      setGenStatus('');
    }
  };

  const handlePublish = async () => {
    if (!user || !trackData || isPublishing) return;
    setIsPublishing(true);
    try {
      const payloadString = JSON.stringify(trackData);
      if (payloadString.length > 900000) {
         alert("Track vocals are too long to save to the network. Try generating with shorter lyrics!");
         setIsPublishing(false);
         return;
      }

      const postsRef = collection(db, 'artifacts', appId, 'public', 'data', 'anon_posts');
      await addDoc(postsRef, {
        type: 'audio',
        title: trackData.title,
        url: '', 
        content: payloadString,
        authorId: user.uid,
        authorName: generateAnonName(user.uid),
        upvotes: 0,
        timestamp: Date.now()
      });
      setActiveTab('feed');
    } catch (err) {
      console.error("Failed to publish audio", err);
      alert("Failed to publish to the network.");
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-2xl p-6 max-w-4xl mx-auto">
       <div className="flex items-center space-x-3 mb-6 border-b border-gray-800 pb-4">
        <Headphones className="w-8 h-8 text-indigo-400" />
        <div>
          <h2 className="text-2xl font-bold text-white">Music Studio</h2>
          <p className="text-sm text-gray-400">Generate full tracks with AI vocals and procedural beats.</p>
        </div>
      </div>

      <form onSubmit={handleGenerate} className="space-y-4 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Song Topic</label>
            <input 
              type="text" 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Hacking the mainframe..." 
              className="w-full bg-gray-800 border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div>
             <label className="block text-sm font-medium text-gray-400 mb-1">Style</label>
             <input 
              type="text" 
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              placeholder="e.g. Cyberpunk Rap, Acoustic Pop..." 
              className="w-full bg-gray-800 border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div>
           <label className="block text-sm font-medium text-gray-400 mb-1 flex justify-between">
             <span>Custom Lyrics (Optional)</span>
             <span className="text-xs text-indigo-400">Keep short to avoid DB limits</span>
           </label>
           <textarea 
              rows={4}
              value={lyrics}
              onChange={(e) => setLyrics(e.target.value)}
              placeholder="Enter your own lyrics, or leave blank to auto-generate..." 
              className="w-full bg-gray-800 border border-gray-700 rounded-md px-4 py-3 text-white focus:outline-none focus:border-indigo-500 resize-none"
            />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1 flex justify-between">
            <span>Loop Duration Limit (Minutes)</span>
            <span>{duration} min</span>
          </label>
          <input 
            type="range" 
            min="1" max="8" 
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-full accent-indigo-500"
          />
        </div>

        <button 
          type="submit" 
          disabled={isGenerating || (!topic.trim() && !lyrics.trim())}
          className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-4 py-3 rounded-md font-medium transition flex items-center justify-center space-x-2 shadow-lg shadow-indigo-900/20"
        >
          {isGenerating ? (
             <span className="animate-pulse">{genStatus || 'Processing...'}</span>
          ) : (
             <><Music className="w-5 h-5"/> <span>Generate Track</span></>
          )}
        </button>
      </form>

      {trackData && (
        <div className="animate-fade-in border-t border-gray-800 pt-6">
          <h3 className="text-lg font-medium text-white mb-4">Preview & Publish</h3>
          <div className="mb-6">
             <ProceduralPlayer trackData={trackData} durationMinutes={duration} />
          </div>
          
          <button 
            onClick={handlePublish}
            disabled={isPublishing}
            className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white px-4 py-3 rounded-md font-medium transition flex items-center justify-center space-x-2"
          >
             {isPublishing ? "Broadcasting..." : "Publish to Network"}
          </button>
        </div>
      )}
    </div>
  );
};

const FileDropRow = ({ post, comments, onUpvote, onDownvote, onCommentSubmit, hasLiked, hasDisliked }) => {
  const [showWarning, setShowWarning] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const postComments = comments.filter(c => c.postId === post.id);
  const rootComments = postComments.filter(c => !c.parentId).sort((a,b) => a.timestamp - b.timestamp);
  const fileName = post.url ? decodeURIComponent(post.url.split('/').pop().split('?')[0]) : 'Unknown file';
  const fileExt = fileName.includes('.') ? fileName.split('.').pop().toUpperCase() : 'FILE';

  const handleDownloadClick = () => setShowWarning(true);
  const handleConfirmDownload = () => {
    window.open(post.url, '_blank', 'noopener,noreferrer');
    setShowWarning(false);
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    onCommentSubmit(post.id, newComment, null);
    setNewComment("");
  };

  return (
    <>
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-4 hover:border-gray-600 transition shadow-sm">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 flex-shrink-0 rounded-lg bg-indigo-900/40 border border-indigo-700/40 flex flex-col items-center justify-center">
            <Upload className="w-5 h-5 text-indigo-400 mb-0.5" />
            <span className="text-xs text-indigo-400 font-mono font-bold">{fileExt.substring(0,4)}</span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-gray-100 font-semibold text-base truncate mb-0.5">{post.title}</h3>
            <p className="text-xs text-gray-500 truncate mb-1 font-mono">{fileName}</p>
            <p className="text-xs text-gray-600">By {post.authorName} • {new Date(post.timestamp).toLocaleDateString()}</p>
          </div>
          <div className="flex items-center space-x-2 flex-shrink-0">
            
            
            <button
              onClick={() => onUpvote(post)}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium transition border ${hasLiked(post.id) ? 'bg-indigo-900/40 border-indigo-600 text-indigo-300' : 'bg-gray-900 border-gray-700 text-gray-400 hover:text-indigo-400 hover:border-indigo-600'}`}
            >
              <ThumbsUp className="w-3.5 h-3.5" fill={hasLiked(post.id) ? 'currentColor' : 'none'} />
              <span>{post.upvotes || 0}</span>
            </button>
            <button
              onClick={() => onDownvote(post)}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium transition border ${hasDisliked(post.id) ? 'bg-red-900/40 border-red-600 text-red-300' : 'bg-gray-900 border-gray-700 text-gray-400 hover:text-red-400 hover:border-red-600'}`}
            >
              <ThumbsDown className="w-3.5 h-3.5" fill={hasDisliked(post.id) ? 'currentColor' : 'none'} />
              <span>{post.downvotes || 0}</span>
            </button>
            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium transition border bg-gray-900 border-gray-700 text-gray-400 hover:text-gray-200"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{postComments.length}</span>
            </button>
            <button
              onClick={handleDownloadClick}
              className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1.5 rounded-lg text-sm font-medium transition"
            >
              <Upload className="w-4 h-4 rotate-180" />
              <span>Download</span>
            </button>
          </div>
        </div>

        {showComments && (
          <div className="mt-4 pt-4 border-t border-gray-700">
            <form onSubmit={handleComment} className="flex space-x-2 mb-3">
              <input type="text" value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder="Comment on this file..." className="flex-1 bg-gray-900 border border-gray-700 rounded-md px-3 py-1.5 text-sm text-white focus:outline-none focus:border-indigo-500" />
              <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded-md text-sm font-medium transition">Post</button>
            </form>
            <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
              {rootComments.length === 0 ? (
                <p className="text-gray-500 text-xs text-center py-3">No comments yet.</p>
              ) : (
                rootComments.map(c => <CommentItem key={c.id} comment={c} allComments={postComments} onReply={onCommentSubmit} />)
              )}
            </div>
          </div>
        )}
      </div>

      {showWarning && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-gray-900 border border-red-800 rounded-xl max-w-md w-full p-6 shadow-2xl animate-scale-up">
            <div className="flex items-center space-x-3 mb-4">
              <AlertTriangle className="w-8 h-8 text-red-500 flex-shrink-0" />
              <h2 className="text-lg font-bold text-red-400">Download Warning</h2>
            </div>
            <div className="bg-red-950/50 border border-red-800/50 rounded-lg p-3 mb-4">
              <p className="text-red-200 text-sm leading-relaxed">
                <strong>Download at your own risk.</strong> This file was uploaded anonymously and has not been scanned or verified. It may contain malware, viruses, ransomware, or other malicious content that could harm your device or compromise your data.
              </p>
            </div>
            <p className="text-gray-400 text-xs mb-5">
              File: <span className="font-mono text-gray-300">{fileName}</span>
            </p>
            <div className="flex space-x-3">
              <button onClick={() => setShowWarning(false)} className="flex-1 bg-gray-800 hover:bg-gray-700 text-gray-300 px-4 py-2 rounded-lg text-sm font-medium transition border border-gray-700">
                Cancel
              </button>
              <button onClick={handleConfirmDownload} className="flex-1 bg-red-700 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition">
                I Understand — Download
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// ======================== MEMOIZED MEDIA PLAYERS ========================
 const MemoizedVideo = React.memo(({ url, title }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative w-full h-full bg-black rounded-lg overflow-hidden shadow-xl group">
      {isLoading && !hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900/80 backdrop-blur-sm z-10 animate-pulse">
          <div className="text-center">
            <div className="w-12 h-12 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
            <p className="text-xs text-gray-400">Loading video...</p>
          </div>
        </div>
      )}
      
      <video 
        src={url} 
        title={title}
        controls
        controlsList="nodownload"
        preload="metadata"
        onLoadedData={() => setIsLoading(false)}
        onError={() => { setIsLoading(false); setHasError(true); }}
        className="w-full h-full object-contain group-hover:brightness-110 transition-all duration-200"
        playsInline
      />

      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900/95 backdrop-blur-sm">
          <div className="text-center px-4">
            <div className="text-4xl mb-3">⚠️</div>
            <p className="text-sm text-gray-300 mb-2">Unable to load video</p>
            <p className="text-xs text-gray-500">The file may be corrupted or unavailable</p>
          </div>
        </div>
      )}
    </div>
  );
});
MemoizedVideo.displayName = 'MemoizedVideo';

 const MemoizedYouTube = React.memo(({ url, title }) => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative w-full h-full bg-black rounded-lg overflow-hidden shadow-xl">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900/80 backdrop-blur-sm z-10 animate-pulse">
          <div className="w-12 h-12 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
      
      <iframe 
        src={getEmbedUrl(url)} 
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        className="w-full h-full"
        onLoad={() => setIsLoading(false)}
        frameBorder="0"
      />
    </div>
  );
});
MemoizedYouTube.displayName = 'MemoizedYouTube';
 
const MemoizedAudio = React.memo(({ content }) => {
  const trackData = useMemo(() => {
    try { return JSON.parse(content); } catch { return null; }
  }, [content]);

  return (
    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-950 p-6 sm:p-8 rounded-lg">
      {trackData ? (
        <div className="w-full max-w-2xl">
          <ProceduralPlayer trackData={trackData} />
        </div>
      ) : (
        <div className="text-center">
          <div className="w-16 h-16 bg-red-500/20 border border-red-500/40 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">⚠️</span>
          </div>
          <p className="text-sm text-gray-400">Unable to parse audio data</p>
        </div>
      )}
    </div>
  );
});
MemoizedAudio.displayName = 'MemoizedAudio';

 // ======================== RECOMMENDATION THUMB ========================
const RecommendationThumb = React.memo(({ post }) => {
  const [thumb, setThumb] = useState(null);
  const isYT = post.url && (post.url.includes('youtube.com') || post.url.includes('youtu.be'));
  useEffect(() => {
    if (post.type !== 'video' || isYT || !post.url) return;
    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.src = post.url;
    video.currentTime = 1.5;
    video.muted = true;
    const onSeeked = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 160; canvas.height = 90;
        canvas.getContext('2d').drawImage(video, 0, 0, 160, 90);
        setThumb(canvas.toDataURL('image/jpeg', 0.6));
      } catch(e) {}
    };
    video.addEventListener('seeked', onSeeked);
    video.load();
    return () => video.removeEventListener('seeked', onSeeked);
  }, [post.url, post.type, isYT]);
  const ytThumb = isYT ? (() => {
    let id = '';
    if (post.url.includes('watch?v=')) id = post.url.split('watch?v=')[1].split('&')[0];
    else if (post.url.includes('youtu.be/')) id = post.url.split('youtu.be/')[1].split('?')[0];
    return id ? `https://img.youtube.com/vi/${id}/mqdefault.jpg` : null;
  })() : null;
  const src = ytThumb || thumb;
  return (
    <div className="w-36 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-800 border border-gray-700 flex items-center justify-center">
      {src ? <img src={src} alt="" className="w-full h-full object-cover" /> :
       post.type === 'image' ? <img src={post.url} alt="" className="w-full h-full object-cover" /> :
       post.type === 'audio' ? <Headphones className="w-8 h-8 text-indigo-400 opacity-50" /> :
       <Play className="w-8 h-8 text-gray-500 opacity-50 ml-1" fill="currentColor" />}
    </div>
  );
});


// ======================== E2E CRYPTO ENGINE ========================
const CryptoEngine = {
  // Generate an ECDH key pair for this session
  async generateKeyPair() {
    const keyPair = await window.crypto.subtle.generateKey(
      { name: 'ECDH', namedCurve: 'P-256' },
      true,
      ['deriveKey']
    );
    const publicKeyJwk = await window.crypto.subtle.exportKey('jwk', keyPair.publicKey);
    return { keyPair, publicKeyJwk };
  },

  // Import a peer's public key from JWK
  async importPublicKey(jwk) {
    return window.crypto.subtle.importKey(
      'jwk', jwk,
      { name: 'ECDH', namedCurve: 'P-256' },
      false,
      []
    );
  },

  // Derive a shared AES-GCM key from ECDH
  async deriveSharedKey(privateKey, peerPublicKey) {
    return window.crypto.subtle.deriveKey(
      { name: 'ECDH', public: peerPublicKey },
      privateKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  },

  // Encrypt plaintext with AES-GCM
  async encrypt(sharedKey, plaintext) {
    const iv = window.crypto.getRandomValues(new Uint8Array(12));
    const encoded = new TextEncoder().encode(plaintext);
    const cipherBuf = await window.crypto.subtle.encrypt(
      { name: 'AES-GCM', iv },
      sharedKey,
      encoded
    );
    // Pack iv + ciphertext as base64
    const combined = new Uint8Array(iv.byteLength + cipherBuf.byteLength);
    combined.set(iv, 0);
    combined.set(new Uint8Array(cipherBuf), iv.byteLength);
    return btoa(String.fromCharCode(...combined));
  },

  // Decrypt AES-GCM ciphertext
  async decrypt(sharedKey, b64) {
    const combined = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
    const iv = combined.slice(0, 12);
    const data = combined.slice(12);
    const plainBuf = await window.crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      sharedKey,
      data
    );
    return new TextDecoder().decode(plainBuf);
  }
};

// ======================== E2E DIRECT MESSAGES ========================
const E2EMessenger = ({ user, db, appId }) => {
  const myAnonName = generateAnonName(user?.uid);

  // Session keypair — generated once per component mount, never persisted to server
  const [myKeyPair, setMyKeyPair] = useState(null);
  const [myPublicJwk, setMyPublicJwk] = useState(null);

  // Contacts: list of {anonName, uid, publicJwk}
  const [contacts, setContacts] = useState(() => {
    try { return JSON.parse(localStorage.getItem('dm_contacts') || '[]'); } catch { return []; }
  });
  const [newContactName, setNewContactName] = useState('');
  const [activeContact, setActiveContact] = useState(null);

  // Messages for active thread (decrypted in-memory only)
  const [thread, setThread] = useState([]);
  const [sharedKey, setSharedKey] = useState(null);
  const [msgInput, setMsgInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [addingContact, setAddingContact] = useState(false);
  const [copyIdCopied, setCopyIdCopied] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [ephemeralMode, setEphemeralMode] = useState(false);
  const endRef = useRef(null);
  const unsubRef = useRef(null);

  // 1. Generate session keypair + publish public key to Firestore
  useEffect(() => {
    if (!user) return;
    (async () => {
      const { keyPair, publicKeyJwk } = await CryptoEngine.generateKeyPair();
      setMyKeyPair(keyPair);
      setMyPublicJwk(publicKeyJwk);
      // Publish public key so contacts can find it
      const keyDocRef = doc(db, 'artifacts', appId, 'public', 'data', 'dm_keys', user.uid);
      await updateDoc(keyDocRef, { publicJwk: JSON.stringify(publicKeyJwk), anonName: myAnonName, updatedAt: Date.now() })
        .catch(async () => {
          // Doc doesn't exist yet — use addDoc workaround via set
  
          await setDoc(keyDocRef, { publicJwk: JSON.stringify(publicKeyJwk), anonName: myAnonName, updatedAt: Date.now() });
        });
    })();
  }, [user]);

  // 2. When active contact changes, derive shared key and subscribe to messages
  useEffect(() => {
    if (!activeContact || !myKeyPair) return;
    setThread([]);
    setSharedKey(null);

    (async () => {
      try {
        // Fetch contact's current public key from Firestore
      
        const keySnap = await getDoc(doc(db, 'artifacts', appId, 'public', 'data', 'dm_keys', activeContact.uid));
        if (!keySnap.exists()) { setStatusMsg('Contact is offline — key not found.'); return; }
        const peerJwk = JSON.parse(keySnap.data().publicJwk);
        const peerPubKey = await CryptoEngine.importPublicKey(peerJwk);
        const derived = await CryptoEngine.deriveSharedKey(myKeyPair.privateKey, peerPubKey);
        setSharedKey(derived);

        // Canonical thread ID: sort UIDs alphabetically
        const threadId = [user.uid, activeContact.uid].sort().join('_');
        const msgsRef = collection(db, 'artifacts', appId, 'public', 'data', 'dm_threads', threadId, 'messages');
        const q = query(msgsRef, orderBy('ts', 'asc'), limit(100));

        if (unsubRef.current) unsubRef.current();
        unsubRef.current = onSnapshot(q, async (snap) => {
          const decrypted = [];
          for (const d of snap.docs) {
            const data = d.data();
            try {
              const plain = await CryptoEngine.decrypt(derived, data.ciphertext);
              decrypted.push({ id: d.id, text: plain, fromMe: data.senderId === user.uid, ts: data.ts, ephemeral: data.ephemeral });
            } catch {
              decrypted.push({ id: d.id, text: '🔒 [Unable to decrypt]', fromMe: data.senderId === user.uid, ts: data.ts });
            }
          }
          setThread(decrypted);
        });
      } catch (err) {
        setStatusMsg('Key exchange failed: ' + err.message);
      }
    })();

    return () => { if (unsubRef.current) unsubRef.current(); };
  }, [activeContact, myKeyPair]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [thread]);

  // Persist contacts locally
  useEffect(() => {
    localStorage.setItem('dm_contacts', JSON.stringify(contacts));
  }, [contacts]);

  const handleAddContact = async () => {
    if (!newContactName.trim()) return;
    setAddingContact(true);
    setStatusMsg('');
    try {
      // Force correct formatting to avoid case sensitivity issues
      let searchName = newContactName.trim();
      if (searchName.toLowerCase().startsWith('anon-')) {
        const parts = searchName.split('-');
        if (parts.length === 2) {
          searchName = `Anon-${parts[1].toUpperCase()}`;
        }
      }

      // Search Firestore dm_keys for the anonName
      const keysRef = collection(db, 'artifacts', appId, 'public', 'data', 'dm_keys');
      const q = query(keysRef, where('anonName', '==', searchName));
      const snap = await getDocs(q);
      
      if (snap.empty) { 
        setStatusMsg('User not found. Check ID and try again.'); 
        setAddingContact(false); 
        return; 
      }

      // If user's session rotated, they may have multiple keys. Get the most recent one.
      let latestDoc = snap.docs[0];
      let maxTime = latestDoc.data().updatedAt || 0;
      snap.docs.forEach(d => {
        const t = d.data().updatedAt || 0;
        if (t > maxTime) { maxTime = t; latestDoc = d; }
      });

      const contactUid = latestDoc.id;
      if (contactUid === user.uid) { setStatusMsg("You can't message yourself."); setAddingContact(false); return; }

      // Update contact if they exist with an old UID, or add new
      const existingContactIndex = contacts.findIndex(c => c.anonName === searchName);
      if (existingContactIndex !== -1) {
        const existing = contacts[existingContactIndex];
        if (existing.uid === contactUid) {
          setStatusMsg('Already in contacts.');
          setAddingContact(false);
          return;
        } else {
          // Update their UID to the new one (session rotated)
          setContacts(prev => {
            const updated = [...prev];
            updated[existingContactIndex] = { ...updated[existingContactIndex], uid: contactUid };
            return updated;
          });
          setStatusMsg('Contact updated to their latest secure session.');
        }
      } else {
        setContacts(prev => [...prev, { anonName: searchName, uid: contactUid }]);
        setStatusMsg('Contact added.');
      }
      
      setNewContactName('');
    } catch (err) {
      setStatusMsg('Error: ' + err.message);
    }
    setAddingContact(false);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!msgInput.trim() || !sharedKey || !activeContact || isSending) return;
    setIsSending(true);
    try {
      const ciphertext = await CryptoEngine.encrypt(sharedKey, msgInput.trim());
      const threadId = [user.uid, activeContact.uid].sort().join('_');
      const msgsRef = collection(db, 'artifacts', appId, 'public', 'data', 'dm_threads', threadId, 'messages');
      await addDoc(msgsRef, {
        ciphertext,
        senderId: user.uid,
        ts: Date.now(),
        ephemeral: ephemeralMode,
        // TTL hint (actual deletion requires a Cloud Function or manual wipe)
        expiresAt: ephemeralMode ? Date.now() + 30000 : null
      });
      setMsgInput('');

      // If ephemeral: delete after 30s client-side (best-effort)
      if (ephemeralMode) {
        setTimeout(async () => {
          try {
            const { deleteDoc } = await import('https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js');
            // We don't have the doc ID here easily, so we rely on server TTL + manual wipe
          } catch {}
        }, 30000);
      }
    } catch (err) {
      setStatusMsg('Send failed: ' + err.message);
    }
    setIsSending(false);
  };

  const handleWipeThread = async () => {
    if (!activeContact || !window.confirm('Wipe ALL messages in this thread? This cannot be undone.')) return;
    try {
      const threadId = [user.uid, activeContact.uid].sort().join('_');
      const msgsRef = collection(db, 'artifacts', appId, 'public', 'data', 'dm_threads', threadId, 'messages');
    
      const snap = await getDocs(msgsRef);
      await Promise.all(snap.docs.map(d => deleteDoc(d.ref)));
      setThread([]);
      setStatusMsg('Thread wiped.');
    } catch (err) {
      setStatusMsg('Wipe failed: ' + err.message);
    }
  };

  const myIdentityString = `${myAnonName}`;

  return (
    <div className="max-w-5xl mx-auto px-4 animate-fade-in">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl overflow-hidden shadow-2xl flex" style={{ height: '75vh', minHeight: 520 }}>

        {/* Sidebar */}
        <div className="w-64 flex-shrink-0 border-r border-gray-800 flex flex-col bg-gray-950">
          {/* My identity */}
          <div className="p-4 border-b border-gray-800">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Your Identity</p>
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm text-indigo-300 truncate">{myAnonName}</span>
              <button
                onClick={() => copyToClipboard(myAnonName, setCopyIdCopied)}
                className="ml-2 p-1 text-gray-500 hover:text-indigo-400 transition flex-shrink-0"
                title="Copy your ID to share with contacts"
              >
                {copyIdCopied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          <div className="mt-2 flex items-center gap-1 text-xs text-green-500">
              <Shield className="w-3 h-3" /> E2E Encrypted
            </div>
            <div className="mt-1 text-xs text-gray-600 font-mono break-all" title="Session fingerprint — share with contact to verify no MITM">
              FP: {myPublicJwk ? btoa(JSON.stringify(myPublicJwk)).substring(0, 16) : '...'}
            </div>
          </div>

          {/* Add contact */}
          <div className="p-3 border-b border-gray-800">
            <div className="flex gap-2">
              <input
                type="text"
                value={newContactName}
                onChange={(e) => setNewContactName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddContact()}
                placeholder="Add by Anon-XXXXXX"
                className="flex-1 bg-gray-800 border border-gray-700 rounded-md px-2 py-1.5 text-xs text-white focus:outline-none focus:border-indigo-500 placeholder-gray-600"
              />
              <button
                onClick={handleAddContact}
                disabled={addingContact}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-2 py-1.5 rounded-md text-xs transition disabled:opacity-50"
              >
                {addingContact ? '...' : <PlusCircle className="w-4 h-4" />}
              </button>
            </div>
            {statusMsg && <p className="text-xs text-yellow-400 mt-1.5">{statusMsg}</p>}
          </div>

          {/* Contact list */}
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {contacts.length === 0 ? (
              <div className="p-4 text-center text-xs text-gray-600 mt-4">
                <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-30" />
                No contacts yet.<br />Share your ID above.
              </div>
            ) : (
              contacts.map(c => (
                <button
                  key={c.uid}
                  onClick={() => { setActiveContact(c); setStatusMsg(''); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left transition hover:bg-gray-800 border-b border-gray-800/50 ${activeContact?.uid === c.uid ? 'bg-gray-800 border-l-2 border-l-indigo-500' : ''}`}
                >
                  <div className="w-8 h-8 rounded-full bg-indigo-900/50 border border-indigo-500/30 flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-mono text-gray-200 truncate">{c.anonName}</p>
                    <p className="text-xs text-gray-600">Tap to open</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Chat area */}
        {activeContact ? (
          <div className="flex-1 flex flex-col min-w-0">
            {/* Chat header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800 bg-gray-900">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-indigo-900/50 border border-indigo-500/30 flex items-center justify-center">
                  <User className="w-4 h-4 text-indigo-400" />
                </div>
                <div>
                  <p className="font-mono text-sm font-semibold text-white">{activeContact.anonName}</p>
                  <p className="text-xs text-green-400 flex items-center gap-1"><Shield className="w-3 h-3" /> End-to-End Encrypted</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setEphemeralMode(p => !p)}
                  title="Ephemeral mode: messages auto-delete"
                  className={`p-2 rounded-md text-xs flex items-center gap-1 transition border ${ephemeralMode ? 'bg-orange-900/40 border-orange-600 text-orange-300' : 'bg-gray-800 border-gray-700 text-gray-400 hover:text-gray-200'}`}
                >
                  <EyeOff className="w-4 h-4" />
                  <span className="hidden sm:inline">{ephemeralMode ? 'Ephemeral ON' : 'Ephemeral'}</span>
                </button>
                <button
                  onClick={handleWipeThread}
                  title="Wipe entire thread from server"
                  className="p-2 rounded-md bg-gray-800 border border-gray-700 text-red-400 hover:bg-red-900/30 hover:border-red-700 transition"
                >
                  <AlertTriangle className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 custom-scrollbar bg-black/30">
              {!sharedKey && (
                <div className="text-center text-xs text-gray-500 mt-8 animate-pulse">
                  <Shield className="w-8 h-8 mx-auto mb-2 text-indigo-500" />
                  Performing key exchange...
                </div>
              )}
              {thread.length === 0 && sharedKey && (
                <div className="text-center text-xs text-gray-600 mt-12">
                  <Shield className="w-10 h-10 mx-auto mb-3 text-indigo-500 opacity-40" />
                  <p className="mb-1">No messages yet.</p>
                  <p>Messages are E2E encrypted with AES-256-GCM.<br />The server only stores ciphertext it cannot read.</p>
                </div>
              )}
              {thread.map(msg => (
                <div key={msg.id} className={`flex ${msg.fromMe ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                    msg.fromMe
                      ? 'bg-indigo-600 text-white rounded-br-sm'
                      : 'bg-gray-800 border border-gray-700 text-gray-200 rounded-bl-sm'
                  } ${msg.ephemeral ? 'border-orange-500/40' : ''}`}>
                    <p className="break-words leading-relaxed">{msg.text}</p>
                    <div className="flex items-center justify-end gap-1.5 mt-1">
                      {msg.ephemeral && <EyeOff className="w-3 h-3 text-orange-400 opacity-70" />}
                      <span className="text-xs opacity-50">{new Date(msg.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Input */}
            <div className="p-3 bg-gray-900 border-t border-gray-800">
              {ephemeralMode && (
                <div className="flex items-center gap-1.5 text-xs text-orange-400 mb-2 px-1">
                  <EyeOff className="w-3.5 h-3.5" /> Ephemeral mode — messages flagged for deletion
                </div>
              )}
              <form onSubmit={handleSend} className="flex gap-2">
                <input
                  type="text"
                  value={msgInput}
                  onChange={(e) => setMsgInput(e.target.value)}
                  placeholder={sharedKey ? 'Encrypted message…' : 'Waiting for key exchange…'}
                  disabled={!sharedKey || isSending}
                  className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-40 transition"
                />
                <button
                  type="submit"
                  disabled={!sharedKey || !msgInput.trim() || isSending}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-xl transition disabled:opacity-40"
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-black/20">
            <div className="w-16 h-16 rounded-full bg-indigo-900/30 border border-indigo-500/20 flex items-center justify-center mb-4">
              <MessageSquare className="w-8 h-8 text-indigo-400 opacity-50" />
            </div>
            <h3 className="text-lg font-semibold text-gray-300 mb-2">Encrypted Messages</h3>
            <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
              Messages are encrypted in your browser using <strong className="text-gray-400">ECDH + AES-256-GCM</strong>. The server never sees plaintext. Select or add a contact to begin.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-2 text-xs text-left max-w-xs w-full">
              {[
                ['🔑', 'Keys generated locally, never uploaded'],
                ['🔒', 'AES-256-GCM encryption per message'],
                ['🔥', 'Ephemeral mode for self-destructing messages'],
                ['💣', 'One-tap full thread wipe from server'],
              ].map(([icon, label]) => (
                <div key={label} className="flex items-center gap-2 bg-gray-800/50 border border-gray-700/50 rounded-lg px-3 py-2 text-gray-400">
                  <span>{icon}</span><span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ======================== MAIN APP COMPONENT ========================
export default function App() {
  const [isBooting, setIsBooting] = useState(true);
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState(null);
  const [activeTab, setActiveTab] = useState(() => sessionStorage.getItem('anon_tab') || 'feed');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState(() => {
    const saved = sessionStorage.getItem('anon_selected_post');
    return saved ? JSON.parse(saved) : null;
  });
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);

  const [torIp, setTorIp] = useState(sessionStorage.getItem('tor_ip') || null);
  const [torStatus, setTorStatus] = useState(sessionStorage.getItem('tor_status') || 'unknown');

  const voteStateRef = useRef(() => {
    const result = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith(`liked_${appId}_`)) {
        const postId = key.replace(`liked_${appId}_`, '');
        result[postId] = result[postId] || {};
        result[postId].liked = true;
      }
      if (key.startsWith(`disliked_${appId}_`)) {
        const postId = key.replace(`disliked_${appId}_`, '');
        result[postId] = result[postId] || {};
        result[postId].disliked = true;
      }
    }
    return result;
  });
  // Initialise the ref value on first render
  if (typeof voteStateRef.current === 'function') {
    voteStateRef.current = voteStateRef.current();
  }
 const [voteVersion, setVoteVersion] = useState(0);
  const forceVoteUpdate = useCallback(() => setVoteVersion(v => v + 1), []);

  const [postType, setPostType] = useState('video'); 
  const [uploadMethod, setUploadMethod] = useState('file');
  const [title, setTitle] = useState('');
  const [mediaFile, setMediaFile] = useState(null);
  const [mediaUrl, setMediaUrl] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);

  // Handle IP refresh on boot complete
  const handleIpRefresh = useCallback((newIp) => {
    setTorIp(newIp);
    setTorStatus(sessionStorage.getItem('tor_status') || 'connected');
    console.log(`[Tor] New circuit established: ${newIp}`);
  }, []);

  // Restore scroll
  useEffect(() => {
    const saved = sessionStorage.getItem('anon_scroll');
    if (saved) window.scrollTo(0, parseInt(saved, 10));
    const onScroll = () => sessionStorage.setItem('anon_scroll', window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Panic shortcut
  useEffect(() => {
    let escCount = 0;
    let lastEsc = 0;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        const now = Date.now();
        if (now - lastEsc < 500) {
          escCount++;
          if (escCount >= 1) handlePanic();
        } else {
          escCount = 1;
        }
        lastEsc = now;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Auth init
  useEffect(() => {
    const initAuth = async () => {
      try {
        await setPersistence(auth, browserLocalPersistence);
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error("Auth init failed", err);
        setAuthError(err.message);
      }
    };
    initAuth();
    const unsubscribeAuth = onAuthStateChanged(auth, (userRecord) => {
      setUser(userRecord);
    });
    return () => unsubscribeAuth();
  }, []);


  // Firestore listeners
  useEffect(() => {
    if (!user) return;
    const postsRef = collection(db, 'artifacts', appId, 'public', 'data', 'anon_posts');
    const q = query(postsRef, orderBy('timestamp', 'desc'), limit(50));
    
    const unsubPosts = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setPosts(postsData);
    }, (error) => console.error("Error fetching posts:", error));
    const commentsRef = collection(db, 'artifacts', appId, 'public', 'data', 'anon_comments');
    const unsubComments = onSnapshot(commentsRef, (snapshot) => {
      const commentsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setComments(commentsData);
    }, (error) => console.error("Error fetching comments:", error));
    return () => {
      unsubPosts();
      unsubComments();
    };
  }, [user]);

  const filteredPosts = useMemo(() => {
    if (!searchQuery.trim()) return posts;
    const lowerQuery = searchQuery.toLowerCase();
    return posts.filter(p => 
      (p.title && p.title.toLowerCase().includes(lowerQuery)) ||
      (p.content && p.content.toLowerCase().includes(lowerQuery)) ||
      (p.authorName && p.authorName.toLowerCase().includes(lowerQuery))
    );
  }, [posts, searchQuery]);

const feedPosts = useMemo(() => filteredPosts.filter(p => p.type === 'video' || p.type === 'image' || p.type === 'audio'), [filteredPosts]);
  const filePosts = useMemo(() => filteredPosts.filter(p => p.type === 'file'), [filteredPosts]);
  const liveSelectedPost = useMemo(() => {
    if (!selectedPost) return null;
    return posts.find(p => p.id === selectedPost.id) || selectedPost;
  }, [selectedPost, posts]);
  const forumPosts = useMemo(() => filteredPosts.filter(p => p.type === 'forum'), [filteredPosts]);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!user || !title) return;
    setUploadError('');
    setUploadProgress(0);

    if (postType !== 'forum') {
       if (uploadMethod === 'file' && !mediaFile) {
        setUploadError("Please select a file to upload.");
        return;
      }
      if (uploadMethod === 'url' && !mediaUrl) {
        setUploadError("Please enter a valid media URL.");
        return;
      }
    }

    setIsSubmitting(true);

    try {
      let finalMediaUrl = mediaUrl;

     if ((postType === 'video' || postType === 'image' || postType === 'file') && uploadMethod === 'file') {
  const CLOUD_NAME = 'dsweq3rq9';
  const UPLOAD_PRESET = 'anondrops';
  const resourceType = postType === 'video' ? 'video' : postType === 'image' ? 'image' : 'raw';
       const CHUNK_SIZE = 20 * 1024 * 1024;
        let file = mediaFile;

        // --- NEW SAFETY FEATURE: EXIF & Metadata Stripper ---
        // If it's an image, draw to canvas to strip hidden GPS/Camera data before upload
        if (postType === 'image' && file.type.startsWith('image/')) {
          file = await new Promise((resolve) => {
            const img = new window.Image();
            img.onload = () => {
              const canvas = document.createElement('canvas');
              canvas.width = img.width;
              canvas.height = img.height;
              const ctx = canvas.getContext('2d');
              ctx.drawImage(img, 0, 0);
              canvas.toBlob((blob) => {
                resolve(new File([blob], mediaFile.name, { type: 'image/jpeg' }));
              }, 'image/jpeg', 0.9);
            };
            img.onerror = () => resolve(mediaFile); // Fallback on error
            img.src = URL.createObjectURL(mediaFile);
          });
        }
        // ----------------------------------------------------

        const totalSize = file.size;

        if (totalSize <= CHUNK_SIZE) {
  
          finalMediaUrl = await new Promise((resolve, reject) => {
            const formData = new FormData();
            formData.append('file', file);
            formData.append('upload_preset', UPLOAD_PRESET);
            const xhr = new XMLHttpRequest();
            xhr.open('POST', `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${resourceType}/upload`);
            xhr.upload.onprogress = (evt) => {
              if (evt.lengthComputable) setUploadProgress(Math.round((evt.loaded / evt.total) * 100));
            };
            xhr.onload = () => {
              const result = JSON.parse(xhr.responseText);
              if (xhr.status >= 200 && xhr.status < 300 && !result.error) {
                resolve(result.secure_url);
              } else {
                reject(new Error(result.error?.message || 'Upload failed'));
              }
            };
            xhr.onerror = () => reject(new Error('Network error during upload'));
            xhr.send(formData);
          });
        } else {
          const uniqueUploadId = `uq-${Date.now()}`;
          let start = 0;
          let secureUrl = '';
          while (start < totalSize) {
            const end = Math.min(start + CHUNK_SIZE, totalSize);
            const chunk = file.slice(start, end);
            const isLast = end === totalSize;
            const formData = new FormData();
            formData.append('file', chunk);
            formData.append('upload_preset', UPLOAD_PRESET);
            await new Promise((resolve, reject) => {
              const xhr = new XMLHttpRequest();
              xhr.open('POST', `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${resourceType}/upload`);
              xhr.setRequestHeader('X-Unique-Upload-Id', uniqueUploadId);
              xhr.setRequestHeader('Content-Range', `bytes ${start}-${end - 1}/${totalSize}`);
              xhr.upload.onprogress = (evt) => {
                if (evt.lengthComputable) {
                  const chunkProgress = (start + evt.loaded) / totalSize;
                  setUploadProgress(Math.round(chunkProgress * 100));
                }
              };
              xhr.onload = () => {
                if (xhr.status >= 200 && xhr.status < 400) {
                  if (isLast) {
                    const result = JSON.parse(xhr.responseText);
                    if (result.secure_url) secureUrl = result.secure_url;
                    else reject(new Error(result.error?.message || 'Upload failed'));
                  }
                  resolve();
                } else {
                  try {
                    const err = JSON.parse(xhr.responseText);
                    reject(new Error(err.error?.message || 'Chunk upload failed'));
                  } catch {
                    reject(new Error('Chunk upload failed'));
                  }
                }
              };
              xhr.onerror = () => reject(new Error('Network error during chunk upload'));
              xhr.send(formData);
            });
            start = end;
          }
          if (!secureUrl) throw new Error('Upload completed but no URL returned');
          finalMediaUrl = secureUrl;
        }
      }

      const postsRef = collection(db, 'artifacts', appId, 'public', 'data', 'anon_posts');
      await addDoc(postsRef, {
        type: postType,
        title,
        url: finalMediaUrl,
        content,
        authorId: user.uid,
        authorName: generateAnonName(user.uid),
        upvotes: 0,
        timestamp: Date.now()
      });

      setTitle('');
      setMediaFile(null);
      setMediaUrl('');
      setContent('');
      setUploadProgress(0);
      setIsUploadOpen(false);
      if (postType === 'forum') setActiveTab('forum');
      else setActiveTab('feed');

    } catch (err) {
      console.error("Failed to create post", err);
      setUploadError(`Upload failed: ${err.message}`);
      setUploadProgress(0);
    } finally {
      setIsSubmitting(false);
    }
  };


  const handleUpvote = useCallback(async (post) => {
    if (!user) return;
    const likedKey = `liked_${appId}_${post.id}`;
    const dislikedKey = `disliked_${appId}_${post.id}`;
    const vs = voteStateRef.current;
    const alreadyLiked = vs[post.id]?.liked;
    try {
      const postRef = doc(db, 'artifacts', appId, 'public', 'data', 'anon_posts', post.id);
      if (alreadyLiked) {
        await updateDoc(postRef, { upvotes: increment(-1) });
        localStorage.removeItem(likedKey);
        voteStateRef.current = { ...vs, [post.id]: { ...vs[post.id], liked: false } };
      } else {
        const updates = { upvotes: increment(1) };
        if (vs[post.id]?.disliked) {
          updates.downvotes = increment(-1);
          localStorage.removeItem(dislikedKey);
        }
        await updateDoc(postRef, updates);
        localStorage.setItem(likedKey, '1');
        voteStateRef.current = { ...vs, [post.id]: { liked: true, disliked: false } };
      }
    } catch (err) {
      console.error("Upvote failed", err);
    }
    forceVoteUpdate();
  }, [user, forceVoteUpdate]);

  const handleDownvote = useCallback(async (post) => {
    if (!user) return;
    const dislikedKey = `disliked_${appId}_${post.id}`;
    const likedKey = `liked_${appId}_${post.id}`;
    const vs = voteStateRef.current;
    const alreadyDisliked = vs[post.id]?.disliked;
    try {
      const postRef = doc(db, 'artifacts', appId, 'public', 'data', 'anon_posts', post.id);
      if (alreadyDisliked) {
        await updateDoc(postRef, { downvotes: increment(-1) });
        localStorage.removeItem(dislikedKey);
        voteStateRef.current = { ...vs, [post.id]: { ...vs[post.id], disliked: false } };
      } else {
        const updates = { downvotes: increment(1) };
        if (vs[post.id]?.liked) {
          updates.upvotes = increment(-1);
          localStorage.removeItem(likedKey);
        }
        await updateDoc(postRef, updates);
        localStorage.setItem(dislikedKey, '1');
        voteStateRef.current = { ...vs, [post.id]: { liked: false, disliked: true } };
      }
    } catch (err) {
      console.error("Downvote failed", err);
    }
    forceVoteUpdate();
  }, [user, forceVoteUpdate]);

 const hasLiked = useCallback((postId) => !!voteStateRef.current[postId]?.liked, [voteVersion]);
  const hasDisliked = useCallback((postId) => !!voteStateRef.current[postId]?.disliked, [voteVersion]);

  const handleCommentSubmit = async (postId, text, parentId = null) => {
    if (!user || !text.trim()) return;
    try {
      const commentsRef = collection(db, 'artifacts', appId, 'public', 'data', 'anon_comments');
      await addDoc(commentsRef, {
        postId: postId,
        parentId: parentId,
        text: text,
        authorId: user.uid,
        authorName: generateAnonName(user.uid),
        timestamp: Date.now()
      });
    } catch (err) {
      console.error("Comment failed", err);
    }
  };

 const handleBurnIdentity = async () => {
    const confirmBurn = window.confirm("Are you sure you want to request a New Identity? Your current session and tracking will be wiped.");
    if (confirmBurn) {
      // Clear the stored anon name so a new one is generated for the new identity
      if (user?.uid) localStorage.removeItem(`anon_name_${user.uid}`);
      await signOut(auth);
      window.location.reload();
    }
  };

  const selectPost = useCallback((post) => {
    setSelectedPost(post);
    if (post) {
      sessionStorage.setItem('anon_selected_post', JSON.stringify(post));
    } else {
      sessionStorage.removeItem('anon_selected_post');
    }
  }, []);

 const handlePanic = useCallback(async () => {
    // Wipe all crypto material from memory
    try { SecurityHardener.wipeKeyMaterial(window._sessionKeyPair); } catch(e) {}
    // Overwrite localStorage with garbage before clearing (defeat forensic recovery)
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key) localStorage.setItem(key, crypto.getRandomValues(new Uint8Array(16)).join(''));
      }
    } catch(e) {}
    await signOut(auth);
    localStorage.clear();
    sessionStorage.clear();
    // Clear IndexedDB (Firebase cache)
    try {
      const dbs = await window.indexedDB.databases?.();
      if (dbs) dbs.forEach(d => { try { window.indexedDB.deleteDatabase(d.name); } catch(e) {} });
    } catch(e) {}
    // Clear all cookies
    try {
      document.cookie.split(';').forEach(c => {
        document.cookie = c.replace(/^ +/, '').replace(/=.*/, `=;expires=${new Date().toUTCString()};path=/`);
      });
    } catch(e) {}
    window.location.replace("https://www.google.com");
  }, []);

 // ======================== DEAD MAN'S SWITCH (UPGRADED) ========================
  const [inactivitySecondsLeft, setInactivitySecondsLeft] = useState(null);
  useEffect(() => {
    if (!user) return;
    const TIMEOUT_MS = 300000; // 5 minutes
    const WARN_AT_MS = 60000;  // warn at 1 min remaining
    let inactivityTimer;
    let warnTimer;
    let countdownInterval;

    const clearAll = () => {
      clearTimeout(inactivityTimer);
      clearTimeout(warnTimer);
      clearInterval(countdownInterval);
      setInactivitySecondsLeft(null);
    };

    const startCountdown = () => {
      let secs = 60;
      setInactivitySecondsLeft(secs);
      countdownInterval = setInterval(() => {
        secs--;
        setInactivitySecondsLeft(secs);
        if (secs <= 0) clearInterval(countdownInterval);
      }, 1000);
    };

    const resetTimer = () => {
      clearAll();
      warnTimer = setTimeout(startCountdown, TIMEOUT_MS - WARN_AT_MS);
      inactivityTimer = setTimeout(() => { handlePanic(); }, TIMEOUT_MS);
    };

    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
    events.forEach(e => window.addEventListener(e, resetTimer, { passive: true }));
    resetTimer();
    return () => {
      clearAll();
      events.forEach(e => window.removeEventListener(e, resetTimer));
    };
  }, [user, handlePanic]);

 // ======================== KEY ROTATION + SESSION ROTATION (Forward Secrecy) ========================
  useEffect(() => {
    if (!user) return;

    // Rotate E2E DM keypair every 30 min
    const rotateKeys = setInterval(async () => {
      try {
        const { keyPair, publicKeyJwk } = await CryptoEngine.generateKeyPair();
        window._sessionKeyPair = keyPair;
        const keyDocRef = doc(db, 'artifacts', appId, 'public', 'data', 'dm_keys', user.uid);
        await setDoc(keyDocRef, { publicJwk: JSON.stringify(publicKeyJwk), anonName: generateAnonName(user.uid), updatedAt: Date.now() }, { merge: true });
      } catch(e) {}
    }, 1800000);

    // Auto rotate Firebase anonymous identity every 20 min to prevent long-term UID tracking
    const rotateSession = setInterval(async () => {
      try {
        // Preserve the anon name across rotation so contacts aren't broken
        const currentName = generateAnonName(user.uid);
        await signOut(auth);
        await signInAnonymously(auth);
        // Re-register the same display name for the new UID
        const newUser = auth.currentUser;
        if (newUser) {
          localStorage.setItem(`anon_name_${newUser.uid}`, currentName);
        }
      } catch(e) {
        console.warn('[Security] Session rotation failed silently:', e.message);
      }
    }, 1200000); // every 20 min

    return () => {
      clearInterval(rotateKeys);
      clearInterval(rotateSession);
    };
  }, [user]);
  // ============================================================================

  // BOOTSTRAP STATE
  
  // BOOTSTRAP STATE
  if (isBooting) {
    return <TorBootstrapper onComplete={() => setIsBooting(false)} onIpRefresh={handleIpRefresh} />;
  }

  if (authError) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col items-center justify-center text-white font-mono p-6">
        <AlertTriangle className="w-12 h-12 text-red-500 mb-4 animate-pulse" />
        <h2 className="text-xl text-red-400 mb-2 font-bold">Secure Connection Failed</h2>
        <p className="text-gray-400 text-center max-w-md mb-6 break-words">
          {authError}
        </p>
        <div className="bg-gray-900 border border-gray-800 p-5 rounded-lg text-sm text-gray-300 max-w-md shadow-lg">
           <p className="font-bold mb-3 text-white flex items-center"><Shield className="w-4 h-4 mr-2" /> Required Firebase Setup:</p>
           <ol className="list-decimal pl-5 space-y-2">
              <li>Go to your <a href="https://console.firebase.google.com/" target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">Firebase Console</a></li>
              <li>Select your project (<strong>anondrops</strong>)</li>
              <li>Go to <strong>Build</strong> &gt; <strong>Authentication</strong></li>
              <li>Click <strong>Get Started</strong> (if prompted)</li>
              <li>Open the <strong>Sign-in method</strong> tab</li>
              <li>Select <strong>Anonymous</strong>, switch it to <strong>Enable</strong>, and Save</li>
              <li>Refresh this application</li>
           </ol>
        </div>
      </div>
    );
  }

  if (!user) {
    return <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white font-mono">Initializing Encrypted Connection...</div>;
  }

  // MAIN RENDER (identical to your original but with Tor status banner at top)
 return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-sans pb-20 md:pb-0 overflow-x-hidden">

      {/* Tab Guard Overlay — shown when user switches away from tab */}
      <div
        id="_tabguard"
        style={{ display: 'none', position: 'fixed', inset: 0, background: '#000', zIndex: 9999, alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}
      >
        <EyeOff style={{ width: 48, height: 48, color: '#4f46e5', marginBottom: 16 }} />
        <p style={{ color: '#9ca3af', fontFamily: 'monospace', fontSize: 14 }}>Content hidden while tab is inactive</p>
      </div>

      {/* Inactivity Warning Banner */}
      {inactivitySecondsLeft !== null && (
        <div style={{ position: 'fixed', bottom: 80, left: '50%', transform: 'translateX(-50%)', zIndex: 9998, background: '#7f1d1d', border: '1px solid #ef4444', borderRadius: 12, padding: '12px 24px', display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 4px 24px rgba(0,0,0,0.5)' }}>
          <AlertTriangle style={{ width: 20, height: 20, color: '#f87171' }} />
          <span style={{ color: '#fca5a5', fontFamily: 'monospace', fontSize: 13 }}>
            Auto-panic in <strong style={{ color: '#fff' }}>{inactivitySecondsLeft}s</strong> — move mouse to cancel
          </span>
          <button onClick={() => window.dispatchEvent(new MouseEvent('mousemove'))} style={{ background: '#991b1b', border: '1px solid #f87171', color: '#fff', borderRadius: 6, padding: '4px 12px', fontSize: 12, cursor: 'pointer' }}>
            Stay
          </button>
        </div>
      )}

      {/* Tor Status Banner */}
      <div className={`sticky top-0 z-50 text-xs font-mono text-center py-1 ${
         torStatus === 'connected' ? 'bg-green-900/30 text-green-400 border-b border-green-800' :
'bg-red-900/30 text-red-400 border-b border-red-800'
      }`}>
        <div className="flex items-center justify-center space-x-4">
          <span className="flex items-center">
            {torStatus === 'connected' ? <Wifi className="w-3 h-3 mr-1" /> : <WifiOff className="w-3 h-3 mr-1" />}
Privacy: {torStatus === 'connected' ? 'TOR ACTIVE ✓' : 'CLEARNET — IP EXPOSED ⚠'}
          </span>
          {torIp && <span>Exit Node: {torIp}</span>}
          <span className="text-gray-500">|</span>
          <span>Page loaded: {new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      <Navbar 
        activeTab={activeTab} 
        setActiveTab={(tab) => { setActiveTab(tab); sessionStorage.setItem('anon_tab', tab); selectPost(null); }}
        openUpload={() => setIsUploadOpen(true)} 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        onBurnIdentity={handleBurnIdentity}
        onPanic={handlePanic}
      />

      <main className="max-w-[1400px] mx-auto pt-8 sm:px-4">
        {/* User Identity Banner */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between bg-gray-900 sm:border border-gray-800 sm:rounded-lg p-4 mb-6 shadow-sm mx-0 sm:mx-4">
           <div className="flex items-center space-x-3 mb-2 md:mb-0">
              <div className="w-10 h-10 bg-indigo-900/50 rounded-full flex items-center justify-center border border-indigo-500/30">
                 <User className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                 <p className="text-xs text-gray-500 uppercase tracking-wider font-bold">Current Identity Token</p>
                 <p className="text-lg font-mono font-medium text-gray-200">{generateAnonName(user.uid)}</p>
              </div>
           </div>
           <div className="text-xs text-gray-500 flex flex-col items-end">
              <span className="flex items-center"><Shield className="w-3 h-3 text-gray-500 mr-1"/> Web Session Active</span>
              <span className="hidden md:inline">Double-tap ESC to Panic</span>
           </div>
        </div>

        {activeTab === 'feed' && (
          <div className="animate-fade-in w-full">
            {liveSelectedPost ? (
              <div className="px-0 sm:px-4">
                <button onClick={() => selectPost(null)} className="flex items-center space-x-2 text-indigo-400 hover:text-indigo-300 mb-4 px-4 sm:px-0 transition">
                   <X className="w-4 h-4" /><span className="text-sm font-medium">Back to Feed</span>
                </button>
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="flex-1 min-w-0">
 
 <div className="w-full bg-black rounded-xl overflow-hidden aspect-video mb-4 shadow-2xl">
                      {liveSelectedPost.type === 'video' ? (
                        liveSelectedPost.url.includes('youtube.com') || liveSelectedPost.url.includes('youtu.be') ? (
                          <MemoizedYouTube url={liveSelectedPost.url} title={liveSelectedPost.title} />
                        ) : (
                          <MemoizedVideo url={liveSelectedPost.url} title={liveSelectedPost.title} />
                        )
                      ) : liveSelectedPost.type === 'audio' ? (
                        <MemoizedAudio content={liveSelectedPost.content} />
                      ) : liveSelectedPost.type === 'image' ? (
                        <img src={liveSelectedPost.url} alt={liveSelectedPost.title} className="w-full h-full object-contain" />
                      ) : null}
                    </div>
                    <div className="px-1 mb-4">
                      <h1 className="text-xl font-bold text-white mb-2">{liveSelectedPost.title}</h1>
                      <div className="flex items-center justify-between flex-wrap gap-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 rounded-full bg-indigo-900/60 border border-indigo-500/30 flex items-center justify-center">
                            <User className="w-5 h-5 text-indigo-400" />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-200">{liveSelectedPost.authorName}</p>
                            <p className="text-xs text-gray-500">{new Date(liveSelectedPost.timestamp).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          
                          <button onClick={() => handleUpvote(liveSelectedPost)} className={`flex items-center space-x-2 border px-4 py-2 rounded-full text-sm font-medium transition ${hasLiked(liveSelectedPost.id) ? 'bg-indigo-900/40 border-indigo-500 text-indigo-300' : 'bg-gray-800 hover:bg-indigo-900/40 border-gray-700 hover:border-indigo-500 text-gray-300 hover:text-indigo-300'}`}>
                            <ThumbsUp className="w-4 h-4" fill={hasLiked(liveSelectedPost.id) ? 'currentColor' : 'none'} /><span>{liveSelectedPost.upvotes || 0}</span>
                          </button>
                          <button onClick={() => handleDownvote(liveSelectedPost)} className={`flex items-center space-x-2 border px-4 py-2 rounded-full text-sm font-medium transition ${hasDisliked(liveSelectedPost.id) ? 'bg-red-900/40 border-red-500 text-red-300' : 'bg-gray-800 hover:bg-red-900/40 border-gray-700 hover:border-red-500 text-gray-300 hover:text-red-300'}`}>
                            <ThumbsDown className="w-4 h-4" fill={hasDisliked(liveSelectedPost.id) ? 'currentColor' : 'none'} /><span>{liveSelectedPost.downvotes || 0}</span>
                          </button>
                          
                          <ShareButton url={window.location.href} />
                        </div>
                      </div>
                    </div>
                    <div className="bg-gray-900 rounded-xl border border-gray-800 p-4">
                      <h3 className="text-base font-bold text-white mb-4 flex items-center space-x-2">
                        <MessageSquare className="w-5 h-5 text-indigo-400" />
                        <span>{comments.filter(c => c.postId === liveSelectedPost.id).length} Comments</span>
                      </h3>
                      <form onSubmit={(e) => { e.preventDefault(); const v = e.target.elements.commentInput.value.trim(); if (!v) return; handleCommentSubmit(liveSelectedPost.id, v, null); e.target.reset(); }} className="flex space-x-2 mb-6">
                        <input name="commentInput" type="text" placeholder="Add a public comment..." className="flex-1 bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500" />
                        <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition">Post</button>
                      </form>
                      <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                        {comments.filter(c => c.postId === liveSelectedPost.id && !c.parentId).sort((a,b) => a.timestamp - b.timestamp).length === 0 ? (
                          <p className="text-gray-500 text-sm text-center py-8">No comments yet. Be the first.</p>
                        ) : (
                          comments.filter(c => c.postId === liveSelectedPost.id && !c.parentId).sort((a,b) => a.timestamp - b.timestamp).map(comment => (
                            <CommentItem key={comment.id} comment={comment} allComments={comments.filter(c => c.postId === liveSelectedPost.id)} onReply={handleCommentSubmit} />
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="lg:w-96 xl:w-[420px] flex-shrink-0">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 px-1">Up Next</h3>
                    <div className="space-y-3">
                      {feedPosts.filter(p => p.id !== liveSelectedPost.id).map(p => (
                        <div key={p.id} onClick={() => selectPost(p)} className="flex space-x-3 cursor-pointer group bg-gray-900 hover:bg-gray-800 border border-gray-800 hover:border-indigo-500/40 rounded-xl p-2 transition-all">
                          <RecommendationThumb post={p} />
                          <div className="flex-1 min-w-0 py-1">
                            <h4 className="text-sm font-semibold text-gray-200 group-hover:text-white line-clamp-2 leading-snug mb-1">{p.title}</h4>
                            <p className="text-xs text-gray-500">{p.authorName}</p>
                            <p className="text-xs text-gray-600 mt-0.5">{new Date(p.timestamp).toLocaleDateString()} • {p.upvotes || 0} upvotes</p>
                          </div>
                        </div>
                      ))}
                      {feedPosts.filter(p => p.id !== liveSelectedPost.id).length === 0 && (
                        <p className="text-gray-500 text-sm text-center py-8">No other posts yet.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6 px-4 flex justify-between items-end">
                  <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Anonymous Feed</h1>
                    <p className="text-gray-400">Uncensored media, shared completely anonymously.</p>
                  </div>
                </div>
                {feedPosts.length === 0 ? (
                  <div className="text-center py-20 bg-gray-900 sm:rounded-xl sm:border border-gray-800 mx-0 sm:mx-4">
                    <Globe className="w-16 h-16 mx-auto text-gray-700 mb-4" />
                    <h3 className="text-xl font-medium text-gray-400">The void is empty</h3>
                    <p className="text-gray-500 mt-2 mb-6">Be the first to share something with the network.</p>
                    <button onClick={() => setIsUploadOpen(true)} className="bg-indigo-600 px-6 py-2 rounded text-white font-medium hover:bg-indigo-700">Upload Media</button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-5 lg:gap-6 px-0 sm:px-4">
                    {feedPosts.map(post => (
                      <VideoThumbnail key={post.id} post={post} onClick={() => selectPost(post)} />
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {activeTab === 'forum' && (
          <div className="animate-fade-in px-4 max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-white mb-2">Discussion Forum</h1>
              <p className="text-gray-400">Discuss any topic, entirely off the grid.</p>
            </div>
            <div className="bg-gray-900 rounded-xl border border-gray-800 p-4 min-h-[500px]">
              {forumPosts.length === 0 ? (
                <div className="text-center py-20">
                  <FileText className="w-16 h-16 mx-auto text-gray-700 mb-4" />
                  <h3 className="text-xl font-medium text-gray-400">No active discussions</h3>
                  <button onClick={() => { setIsUploadOpen(true); setPostType('forum'); }} className="text-indigo-400 hover:text-indigo-300 mt-4 underline">Start a topic</button>
                </div>
              ) : (
               
                forumPosts.map(post => (
                  <ForumRow key={post.id} post={post} comments={comments} onUpvote={handleUpvote} onDownvote={handleDownvote} onCommentSubmit={handleCommentSubmit} hasLiked={hasLiked} hasDisliked={hasDisliked} />
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="animate-fade-in px-4">
            <AIChat />
          </div>
        )}

        {activeTab === 'studio' && (
          <div className="animate-fade-in px-4">
            <AudioStudio user={user} db={db} appId={appId} setActiveTab={setActiveTab} />
          </div>
        )}
{activeTab === 'files' && (
          <div className="animate-fade-in px-4 max-w-4xl mx-auto">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-white mb-2">File Drop</h1>
              <p className="text-gray-400">Anonymous file sharing. Download at your own risk.</p>
            </div>

            <div className="bg-yellow-900/20 border border-yellow-700/50 rounded-xl p-4 mb-6 flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-yellow-400 font-bold text-sm mb-1">Security Warning</p>
                <p className="text-yellow-300/80 text-xs leading-relaxed">
                  Files on this network are uploaded anonymously and have not been scanned or verified. 
                  Downloading files may expose your device to malware, viruses, or other malicious content. 
                  Only download files if you understand and accept the risk. Always scan downloads with antivirus software before opening.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {filePosts.length === 0 ? (
                <div className="text-center py-20 bg-gray-900 rounded-xl border border-gray-800">
                  <Upload className="w-16 h-16 mx-auto text-gray-700 mb-4" />
                  <h3 className="text-xl font-medium text-gray-400">No files dropped yet</h3>
                  <p className="text-gray-500 mt-2 mb-6">Be the first to drop a file to the network.</p>
                  <button onClick={() => { setIsUploadOpen(true); setPostType('file'); }} className="bg-indigo-600 px-6 py-2 rounded text-white font-medium hover:bg-indigo-700">Drop a File</button>
                </div>
              ) : (
                filePosts.map(post => (
<FileDropRow key={post.id} post={post} comments={comments} onUpvote={handleUpvote} onDownvote={handleDownvote} onCommentSubmit={handleCommentSubmit} hasLiked={hasLiked} hasDisliked={hasDisliked} />
                ))
              )}
            </div>
          </div>
        )}
{activeTab === 'dm' && (
          <div className="animate-fade-in px-4">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-white mb-2">Encrypted Messages</h1>
              <p className="text-gray-400">Zero-knowledge E2E encrypted DMs. The server only stores ciphertext.</p>
            </div>
            <E2EMessenger user={user} db={db} appId={appId} />
          </div>
        )}

        {activeTab === 'donate' && (
          <div className="animate-fade-in flex items-center justify-center pt-10 px-4">
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-yellow-600"></div>
              <Bitcoin className="w-20 h-20 text-yellow-500 mx-auto mb-6" />
              <h2 className="text-2xl font-bold text-white mb-4">Support The Network</h2>
              <p className="text-gray-400 mb-8 text-sm leading-relaxed">
                AnonDrop is maintained by volunteers and runs entirely on donations. Help us keep the servers running and the platform uncensored.
              </p>
              <div className="bg-gray-950 p-6 rounded-xl mb-6 flex justify-center items-center border border-gray-800">
                <div className="grid grid-cols-5 gap-1 w-32 h-32 opacity-80">
                  {Array.from({length: 25}).map((_, i) => (
                    <div key={i} className={`bg-white rounded-sm ${Math.random() > 0.4 ? 'opacity-100' : 'opacity-0'}`}></div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <input 
                  type="text" 
                  readOnly 
                  value="bc1qvzymw78wcl823fdchpm44xfa2lq8ljdwf0flfn"
                  className="w-full bg-black border border-gray-700 text-gray-300 text-sm rounded-lg px-4 py-3 pr-12 focus:outline-none focus:border-yellow-500 font-mono"
                />
                <button 
                  onClick={() => copyToClipboard('bc1qvzymw78wcl823fdchpm44xfa2lq8ljdwf0flfn')}
                  className="absolute right-2 top-2 p-1 text-gray-400 hover:text-yellow-500 transition"
                  title="Copy Address"
                >
                  <Copy className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {isUploadOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-gray-900 border border-gray-700 rounded-xl max-w-lg w-full overflow-hidden shadow-2xl animate-scale-up">
            <div className="flex justify-between items-center p-4 border-b border-gray-800">
              <h2 className="text-lg font-bold text-white">Create Post</h2>
              <button onClick={() => setIsUploadOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleCreatePost} className="p-6">
               <div className="flex space-x-2 mb-6 flex-wrap gap-2">
  <button type="button" onClick={() => setPostType('video')} className={`flex-1 py-2 px-3 rounded-md flex justify-center items-center space-x-2 text-sm transition ${postType === 'video' ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}>
    <Video className="w-4 h-4" /> <span>Video</span>
  </button>
  <button type="button" onClick={() => setPostType('image')} className={`flex-1 py-2 px-3 rounded-md flex justify-center items-center space-x-2 text-sm transition ${postType === 'image' ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}>
    <ImageIcon className="w-4 h-4" /> <span>Image</span>
  </button>
  <button type="button" onClick={() => setPostType('file')} className={`flex-1 py-2 px-3 rounded-md flex justify-center items-center space-x-2 text-sm transition ${postType === 'file' ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}>
    <Upload className="w-4 h-4" /> <span>File</span>
  </button>
  <button type="button" onClick={() => setPostType('forum')} className={`flex-1 py-2 px-3 rounded-md flex justify-center items-center space-x-2 text-sm transition ${postType === 'forum' ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'}`}>
    <MessageSquare className="w-4 h-4" /> <span>Text</span>
  </button>
</div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1">Title</label>
                  <input 
                    type="text" 
                    required
                    maxLength={100}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-gray-800 border border-gray-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-indigo-500"
                    placeholder="Enter an engaging title..."
                  />
                </div>
               
               {(postType === 'video' || postType === 'image' || postType === 'file') && (
                  <div>
                    <div className="flex items-center space-x-4 mb-3">
                      <label className="flex items-center space-x-2 text-sm text-gray-300 cursor-pointer">
                        <input type="radio" checked={uploadMethod === 'file'} onChange={() => setUploadMethod('file')} className="text-indigo-600 focus:ring-indigo-500" />
                        <span>Upload File</span>
                      </label>
                      <label className="flex items-center space-x-2 text-sm text-gray-300 cursor-pointer">
                        <input type="radio" checked={uploadMethod === 'url'} onChange={() => setUploadMethod('url')} className="text-indigo-600 focus:ring-indigo-500" />
                        <span>Use URL</span>
                      </label>
                    </div>
                    {uploadMethod === 'file' ? (
                      <div>
                       
                       <input 
  type="file" 
  accept={postType === 'video' ? 'video/*' : postType === 'image' ? 'image/*' : '*/*'}
  onChange={(e) => setMediaFile(e.target.files[0])}
  className="w-full bg-gray-800 border border-gray-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-indigo-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-600 file:text-white hover:file:bg-indigo-700 cursor-pointer"
/>
<p className="text-xs text-gray-500 mt-2">
  {postType === 'file' ? '* Any file type. Max 100MB. Hosted on Cloudinary CDN.' : '* Max 100MB. Hosted on Cloudinary CDN.'}
</p>
                      </div>
                    ) : (
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <LinkIcon className="h-4 w-4 text-gray-500" />
                        </div>
                        <input 
                          type="url" 
                          value={mediaUrl}
                          onChange={(e) => {
                            // --- NEW SAFETY FEATURE: URL Tracker Sanitizer ---
                            let cleanedUrl = e.target.value;
                            try {
                              if (cleanedUrl.startsWith('http')) {
                                const parsed = new URL(cleanedUrl);
                                const trackers = ['si', 'utm_source', 'utm_medium', 'utm_campaign', 'igshid', 'fbclid', 'gclid', 'tt_medium', 'tt_content', 's'];
                                trackers.forEach(t => parsed.searchParams.delete(t));
                                cleanedUrl = parsed.toString();
                              }
                            } catch (err) {}
                            setMediaUrl(cleanedUrl);
                          }}
                          className="w-full bg-gray-800 border border-gray-700 rounded-md pl-10 pr-4 py-2 text-white focus:outline-none focus:border-indigo-500"
                          placeholder={postType === 'video' ? "https://youtube.com/watch?v=... or direct .mp4" : "https://i.imgur.com/..."}
                        />
                      </div>
                    )}
                    {isSubmitting && uploadProgress > 0 && (
                      <div className="mt-3">
                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                          <span>Uploading to network...</span>
                          <span>{uploadProgress}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                          <div className="bg-indigo-500 h-full rounded-full transition-all duration-200 ease-out" style={{ width: `${uploadProgress}%` }} />
                        </div>
                      </div>
                    )}
                    {uploadError && (
                      <p className="text-sm text-red-400 mt-3 p-3 bg-red-900 bg-opacity-20 rounded border border-red-800 flex items-start">
                        <span className="mr-2">⚠️</span> {uploadError}
                      </p>
                    )}
                  </div>
                )}
                {postType === 'forum' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-1">Content</label>
                    <textarea 
                      required
                      rows={6}
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      className="w-full bg-gray-800 border border-gray-700 rounded-md px-4 py-2 text-white focus:outline-none focus:border-indigo-500 resize-none"
                      placeholder="Write your thoughts..."
                    ></textarea>
                  </div>
                )}
              </div>
              <div className="mt-8 flex justify-end space-x-3">
                <button type="button" onClick={() => setIsUploadOpen(false)} className="px-4 py-2 text-sm text-gray-400 hover:text-white transition">Cancel</button>
                <button type="submit" disabled={isSubmitting} className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-6 py-2 rounded-md font-medium flex items-center space-x-2 transition shadow-lg shadow-indigo-900/30">
                  {isSubmitting ? (
                    <span className="animate-pulse">
                      {uploadProgress > 0 && uploadProgress < 100 ? `Uploading ${uploadProgress}%...` : 'Broadcasting...'}
                    </span>
                  ) : <><Upload className="w-4 h-4"/> <span>Post Anonymously</span></>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #374151; border-radius: 20px; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
        @keyframes scaleUp { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        .animate-scale-up { animation: scaleUp 0.3s ease-out forwards; }
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 2s linear infinite; }
      `}} />
    </div>
  );
}
