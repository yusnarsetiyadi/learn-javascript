const fs = require("fs");
const { execSync } = require("child_process");

const builds = JSON.parse(fs.readFileSync("builds.json"));

builds.forEach(build => {
  if (build.platform === "android") {
    execSync(`curl -L "${build.artifacts.buildUrl}" -o build/app-release.aab`);
  }
  if (build.platform === "ios") {
    execSync(`curl -L "${build.artifacts.buildUrl}" -o build/ios/app.ipa`);
  }
});
