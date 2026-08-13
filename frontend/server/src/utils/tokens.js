import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { config, isProduction } from '../config.js';

function getAccessSecret() {
  return process.env.JWT_ACCESS_SECRET || config.jwtAccessSecret;
}

export function createAccessToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      type: 'access',
    },
    getAccessSecret(),
    { expiresIn: config.accessTokenExpiresIn }
  );
}

export function verifyAccessToken(token) {
  return jwt.verify(token, getAccessSecret());
}

export function generateRefreshTokenValue() {
  return crypto.randomBytes(48).toString('hex');
}

export function hashRefreshToken(tokenValue) {
  return crypto.createHash('sha256').update(tokenValue).digest('hex');
}

export function getRefreshTokenExpiresAt(now = new Date()) {
  return new Date(now.getTime() + config.refreshTokenExpiresInDays * 24 * 60 * 60 * 1000);
}

export function setRefreshTokenCookie(response, tokenValue) {
  response.cookie('refresh_token', tokenValue, {
    httpOnly: true,
    secure: isProduction(),
    sameSite: isProduction() ? 'none' : 'lax',
    path: '/auth',
    maxAge: config.refreshTokenExpiresInDays * 24 * 60 * 60 * 1000,
  });
}

export function clearRefreshTokenCookie(response) {
  response.clearCookie('refresh_token', {
    httpOnly: true,
    secure: isProduction(),
    sameSite: isProduction() ? 'none' : 'lax',
    path: '/auth',
  });
}
