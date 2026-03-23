const { get } = require("../src");

(async () => {
  try {
    console.log("Testing Chrome 120 fingerprint...");
    const res = await get("https://httpbin.org/headers", { profile: "chrome120" });
    console.log("Status:", res.status);
    console.log("Profile used:", res.profile);
    console.log("Timings:", res.timings);
    console.log("Response headers sent (as seen by server):");
    const parsed = JSON.parse(res.body);
    console.log(JSON.stringify(parsed.headers, null, 2));
  } catch (err) {
    console.error("Error:", err.message);
  }
})();
