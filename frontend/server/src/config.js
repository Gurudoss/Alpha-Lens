import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// .env is located in the server directory
dotenv.config({
  path: path.resolve(__dirname, "../.env"),
});

const DEFAULT_PORT = 8080;
const DEFAULT_FRONTEND_ORIGIN = "http://localhost:5173";

function parseInteger(value, fallback) {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export const config = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: parseInteger(process.env.AUTH_SERVER_PORT, DEFAULT_PORT),
  frontendOrigin:
    process.env.FRONTEND_ORIGIN ?? DEFAULT_FRONTEND_ORIGIN,

  databaseUrl: process.env.DATABASE_URL ?? "",

  jwtAccessSecret: process.env.JWT_ACCESS_SECRET ?? "",

  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET ?? "",

  accessTokenExpiresIn:
    process.env.ACCESS_TOKEN_EXPIRES_IN ?? "15m",

  refreshTokenExpiresInDays:
    parseInteger(
      process.env.REFRESH_TOKEN_EXPIRES_IN_DAYS,
      7
    ),

  bcryptRounds:
    parseInteger(
      process.env.BCRYPT_ROUNDS,
      12
    ),

  maxFailedLoginAttempts:
    parseInteger(
      process.env.MAX_FAILED_LOGIN_ATTEMPTS,
      5
    ),

  accountLockMinutes:
    parseInteger(
      process.env.ACCOUNT_LOCK_MINUTES,
      15
    ),

  passwordResetTokenExpiresMinutes:
    parseInteger(
      process.env.PASSWORD_RESET_TOKEN_EXPIRES_MINUTES,
      15
    ),
};

export function assertRequiredConfig() {
  const missing = [];

  if (!config.databaseUrl) {
    missing.push("DATABASE_URL");
  }

  if (!config.jwtAccessSecret) {
    missing.push("JWT_ACCESS_SECRET");
  }

  if (!config.jwtRefreshSecret) {
    missing.push("JWT_REFRESH_SECRET");
  }

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(", ")}`
    );
  }
}

export function isProduction() {
  return config.nodeEnv === "production";
}