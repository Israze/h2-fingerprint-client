/**
 * Compare how different browser fingerprint profiles appear to a server.
 * Run: node examples/compare-profiles.js
 */
const { get, PROFILES } = require("../src");

(async () => {
  const profileNames = Object.keys(PROFILES);
  console.log(`Comparing ${profileNames.length} profiles against httpbin.org/headers\n`);

  for (const profileName of profileNames) {
    try {
      console.log(`\n--- ${PROFILES[profileName].name} ---`);
      const res = await get("https://httpbin.org/headers", { profile: profileName });
      const parsed = JSON.parse(res.body);
      console.log("Status:", res.status);
      console.log("User-Agent:", parsed.headers["User-Agent"]);
      console.log("Total time:", res.timings.total + "ms");
    } catch (err) {
      console.error(`  Error: ${err.message}`);
    }
  }
})();
