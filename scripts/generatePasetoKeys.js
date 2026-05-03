const { randomBytes } = require("crypto");

function generatePasetoV3LocalKey() {
  const localKey = randomBytes(32).toString("base64");
  console.log("PASETO_LOCAL_KEY=" + localKey);
}

generatePasetoV3LocalKey();
