"use strict";

const http2 = require("http2");
const { PROFILES } = require("./profiles");

function buildOrderedHeaders(profile, method, urlObj, extraHeaders = {}) {
  const merged = { ...profile.headers, ...extraHeaders };
  const ordered = {};

  for (const pseudo of profile.pseudoHeaderOrder) {
    if (pseudo === ":method") ordered[":method"] = method.toUpperCase();
    if (pseudo === ":authority") ordered[":authority"] = urlObj.host;
    if (pseudo === ":scheme") ordered[":scheme"] = urlObj.protocol.replace(":", "");
    if (pseudo === ":path") ordered[":path"] = urlObj.pathname + urlObj.search;
  }

  for (const key of profile.headerOrder) {
    if (merged[key] !== undefined) ordered[key] = merged[key];
  }

  for (const [key, value] of Object.entries(merged)) {
    if (!ordered[key]) ordered[key] = value;
  }

  return ordered;
}

function request(url, options = {}) {
  const {
    profile: profileName = "chrome120",
    method = "GET",
    headers: extraHeaders = {},
    body = null,
    timeout = 15000,
  } = options;

  const profile = PROFILES[profileName];
  if (!profile) {
    return Promise.reject(
      new Error(`Unknown profile "${profileName}". Available: ${Object.keys(PROFILES).join(", ")}`)
    );
  }

  const urlObj = new URL(url);
  if (urlObj.protocol !== "https:") {
    return Promise.reject(new Error("HTTP/2 requires HTTPS. Use an https:// URL."));
  }

  return new Promise((resolve, reject) => {
    const startTime = Date.now();
    let connectTime = null;

    const client = http2.connect(urlObj.origin, {
      settings: profile.settings,
      ALPNProtocols: ["h2"],
    });

    client.on("connect", () => { connectTime = Date.now() - startTime; });
    client.on("error", (err) => { client.destroy(); reject(err); });

    const orderedHeaders = buildOrderedHeaders(profile, method, urlObj, extraHeaders);
    const req = client.request(orderedHeaders);

    if (body) req.write(body);
    req.end();

    const timer = setTimeout(() => {
      req.destroy();
      client.destroy();
      reject(new Error(`Request timed out after ${timeout}ms`));
    }, timeout);

    let responseHeaders = {};
    let status = null;

    req.on("response", (headers) => {
      status = headers[":status"];
      for (const [k, v] of Object.entries(headers)) {
        if (!k.startsWith(":")) responseHeaders[k] = v;
      }
    });

    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));

    req.on("end", () => {
      clearTimeout(timer);
      client.close();
      resolve({
        status,
        headers: responseHeaders,
        body: Buffer.concat(chunks).toString("utf8"),
        profile: profile.name,
        timings: { connect: connectTime, total: Date.now() - startTime },
      });
    });

    req.on("error", (err) => {
      clearTimeout(timer);
      client.destroy();
      reject(err);
    });
  });
}

const get = (url, options = {}) => request(url, { ...options, method: "GET" });
const post = (url, options = {}) => request(url, { ...options, method: "POST" });

module.exports = { request, get, post, PROFILES };
