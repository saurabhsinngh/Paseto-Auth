const { randomBytes } = require("crypto");
const { V3 } = require("paseto");

const env = require("./env");

let localKey;

function loadLocalKey() {
  if (localKey) {
    return localKey;
  }

  if (env.auth.pasetoLocalKey) {
    const keyBuffer = Buffer.from(env.auth.pasetoLocalKey, "base64");
    if (keyBuffer.length !== 32) {
      throw new Error("Invalid PASETO_LOCAL_KEY. It must be a base64-encoded 32-byte key.");
    }
    localKey = keyBuffer;
    return localKey;
  }

  localKey = randomBytes(32);
  console.warn(
    "PASETO_LOCAL_KEY is not configured in env. Ephemeral local key is being used for development only."
  );

  return localKey;
}

async function generateAccessToken(payload) {
  const encryptionKey = loadLocalKey();
  return V3.encrypt(payload, encryptionKey);
}

async function decryptAccessToken(token) {
  const encryptionKey = loadLocalKey();
  return V3.decrypt(token, encryptionKey);
}

module.exports = {
  generateAccessToken,
  decryptAccessToken
};
