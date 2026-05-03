function readNumber(name, fallback) {
  const value = process.env[name];
  if (!value) return fallback;

  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

module.exports = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: readNumber("PORT", 4000),
  db: {
    host: process.env.DB_HOST || "127.0.0.1",
    port: readNumber("DB_PORT", 3306),
    name: process.env.DB_NAME || "paseto_auth_db",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || ""
  },
  auth: {
    tokenTtlMinutes: readNumber("PASETO_TOKEN_TTL_MINUTES", 60),
    bcryptSaltRounds: readNumber("BCRYPT_SALT_ROUNDS", 12),
    pasetoLocalKey: process.env.PASETO_LOCAL_KEY || ""
  }
};
