/**
 * Browser HTTP/2 fingerprint profiles
 * Based on public research into browser HTTP/2 SETTINGS frames and header ordering.
 *
 * References:
 * - https://www.rfc-editor.org/rfc/rfc7540 (HTTP/2 spec)
 * - https://www.rfc-editor.org/rfc/rfc7541 (HPACK spec)
 * - https://browserleaks.com/http2
 * - https://tls.peet.ws/
 */

const PROFILES = {
  chrome120: {
    name: "Chrome 120 / Windows 11",
    settings: {
      HEADER_TABLE_SIZE: 65536,
      ENABLE_PUSH: 0,
      INITIAL_WINDOW_SIZE: 6291456,
      MAX_HEADER_LIST_SIZE: 262144,
    },
    windowUpdate: 15663105,
    pseudoHeaderOrder: [":method", ":authority", ":scheme", ":path"],
    headerOrder: [
      "cache-control",
      "sec-ch-ua",
      "sec-ch-ua-mobile",
      "sec-ch-ua-platform",
      "upgrade-insecure-requests",
      "user-agent",
      "accept",
      "sec-fetch-site",
      "sec-fetch-mode",
      "sec-fetch-user",
      "sec-fetch-dest",
      "accept-encoding",
      "accept-language",
    ],
    headers: {
      "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
      "accept-language": "en-US,en;q=0.9",
      "accept-encoding": "gzip, deflate, br",
      "cache-control": "max-age=0",
      "sec-ch-ua": '"Not_A Brand";v="8", "Chromium";v="120", "Google Chrome";v="120"',
      "sec-ch-ua-mobile": "?0",
      "sec-ch-ua-platform": '"Windows"',
      "sec-fetch-dest": "document",
      "sec-fetch-mode": "navigate",
      "sec-fetch-site": "none",
      "sec-fetch-user": "?1",
      "upgrade-insecure-requests": "1",
    },
  },

  firefox121: {
    name: "Firefox 121 / Windows 11",
    settings: {
      HEADER_TABLE_SIZE: 65536,
      INITIAL_WINDOW_SIZE: 131072,
      MAX_FRAME_SIZE: 16384,
      ENABLE_PUSH: 0,
    },
    windowUpdate: 12517377,
    pseudoHeaderOrder: [":method", ":path", ":authority", ":scheme"],
    headerOrder: [
      "user-agent",
      "accept",
      "accept-language",
      "accept-encoding",
      "upgrade-insecure-requests",
    ],
    headers: {
      "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:121.0) Gecko/20100101 Firefox/121.0",
      accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
      "accept-language": "en-US,en;q=0.5",
      "accept-encoding": "gzip, deflate, br",
      "upgrade-insecure-requests": "1",
      "sec-fetch-dest": "document",
      "sec-fetch-mode": "navigate",
      "sec-fetch-site": "none",
      "sec-fetch-user": "?1",
    },
  },

  safari17: {
    name: "Safari 17 / macOS Sonoma",
    settings: {
      HEADER_TABLE_SIZE: 4096,
      ENABLE_PUSH: 0,
      INITIAL_WINDOW_SIZE: 4194304,
      MAX_FRAME_SIZE: 16384,
      MAX_HEADER_LIST_SIZE: 16384,
    },
    windowUpdate: 10420225,
    pseudoHeaderOrder: [":method", ":scheme", ":path", ":authority"],
    headerOrder: [
      "accept",
      "user-agent",
      "accept-language",
      "accept-encoding",
    ],
    headers: {
      "user-agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_2_1) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.2 Safari/605.1.15",
      accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "accept-language": "en-US,en;q=0.9",
      "accept-encoding": "gzip, deflate, br",
    },
  },
};

module.exports = { PROFILES };