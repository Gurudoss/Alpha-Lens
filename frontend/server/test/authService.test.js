import test from 'node:test';
import assert from 'node:assert/strict';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import {
  AuthService,
  ConflictError,
  LockedError,
  UnauthorizedError,
  ValidationError,
} from '../src/services/authService.js';

class InMemoryAuthRepository {
  constructor() {
    this.users = [];
    this.sessions = [];
    this.userCounter = 1;
    this.sessionCounter = 1;
  }

  async findUserByEmail(email) {
    return this.users.find((item) => item.email.toLowerCase() === email.toLowerCase()) ?? null;
  }

  async createUser({ email, passwordHash }) {
    const user = {
      id: String(this.userCounter++),
      email,
      password_hash: passwordHash,
      failed_login_attempts: 0,
      locked_until: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    this.users.push(user);
    return user;
  }

  async incrementFailedLoginAttempts({ userId, maxAttempts, lockMinutes, now }) {
    const user = this.users.find((item) => item.id === userId);
    if (!user) return null;

    const nextAttempts = user.failed_login_attempts + 1;
    user.failed_login_attempts = Math.min(nextAttempts, maxAttempts);

    if (nextAttempts >= maxAttempts) {
      user.locked_until = new Date(now.getTime() + lockMinutes * 60 * 1000).toISOString();
    }

    return {
      failed_login_attempts: user.failed_login_attempts,
      locked_until: user.locked_until,
    };
  }

  async resetLoginFailures({ userId }) {
    const user = this.users.find((item) => item.id === userId);
    if (!user) return;
    user.failed_login_attempts = 0;
    user.locked_until = null;
  }

  async createRefreshSession({ userId, tokenHash, expiresAt }) {
    const session = {
      id: String(this.sessionCounter++),
      user_id: userId,
      token_hash: tokenHash,
      expires_at: expiresAt.toISOString(),
      created_at: new Date().toISOString(),
      revoked_at: null,
      replaced_by_token_id: null,
    };
    this.sessions.push(session);
    return session;
  }

  async findRefreshSessionByTokenHash(tokenHash) {
    const session = this.sessions.find((item) => item.token_hash === tokenHash);
    if (!session) return null;
    const user = this.users.find((item) => item.id === session.user_id);
    return {
      ...session,
      email: user?.email,
    };
  }

  async revokeRefreshSession({ sessionId, revokedAt, replacedByTokenId = null }) {
    const session = this.sessions.find((item) => item.id === sessionId);
    if (!session || session.revoked_at) return;
    session.revoked_at = revokedAt.toISOString();
    session.replaced_by_token_id = replacedByTokenId;
  }

  async revokeRefreshSessionByTokenHash({ tokenHash, revokedAt }) {
    const session = this.sessions.find((item) => item.token_hash === tokenHash);
    if (!session || session.revoked_at) return;
    session.revoked_at = revokedAt.toISOString();
  }
}

function buildService({ nowProvider = () => new Date() } = {}) {
  const repository = new InMemoryAuthRepository();
  const config = {
    bcryptRounds: 4,
    maxFailedLoginAttempts: 5,
    accountLockMinutes: 15,
    accessTokenExpiresIn: '15m',
    refreshTokenExpiresInDays: 7,
    jwtAccessSecret: 'test-access-secret',
    jwtRefreshSecret: 'test-refresh-secret',
  };

  process.env.JWT_ACCESS_SECRET = config.jwtAccessSecret;
  process.env.JWT_REFRESH_SECRET = config.jwtRefreshSecret;
  process.env.ACCESS_TOKEN_EXPIRES_IN = config.accessTokenExpiresIn;
  process.env.REFRESH_TOKEN_EXPIRES_IN_DAYS = String(config.refreshTokenExpiresInDays);

  const service = new AuthService({ repository, config, nowProvider });
  return { service, repository };
}

test('signup: valid signup hashes password and stores user', async () => {
  const { service, repository } = buildService();

  const created = await service.signup({
    email: 'User@Example.com',
    password: 'StrongP@ss1',
    confirmPassword: 'StrongP@ss1',
  });

  assert.equal(created.email, 'user@example.com');
  assert.equal(repository.users.length, 1);
  assert.notEqual(repository.users[0].password_hash, 'StrongP@ss1');
  assert.equal(await bcrypt.compare('StrongP@ss1', repository.users[0].password_hash), true);
});

test('signup: invalid email rejected', async () => {
  const { service } = buildService();

  await assert.rejects(
    () =>
      service.signup({
        email: 'invalid-email',
        password: 'StrongP@ss1',
        confirmPassword: 'StrongP@ss1',
      }),
    ValidationError
  );
});

test('signup: weak password rejected', async () => {
  const { service } = buildService();

  await assert.rejects(
    () =>
      service.signup({
        email: 'user@example.com',
        password: 'weakpass',
        confirmPassword: 'weakpass',
      }),
    ValidationError
  );
});

test('signup: confirm password mismatch rejected', async () => {
  const { service } = buildService();

  await assert.rejects(
    () =>
      service.signup({
        email: 'user@example.com',
        password: 'StrongP@ss1',
        confirmPassword: 'StrongP@ss2',
      }),
    ValidationError
  );
});

test('signup: duplicate email rejected', async () => {
  const { service } = buildService();

  await service.signup({
    email: 'user@example.com',
    password: 'StrongP@ss1',
    confirmPassword: 'StrongP@ss1',
  });

  await assert.rejects(
    () =>
      service.signup({
        email: 'USER@example.com',
        password: 'StrongP@ss1',
        confirmPassword: 'StrongP@ss1',
      }),
    ConflictError
  );
});

test('login: correct credentials return tokens and reset failures', async () => {
  const { service, repository } = buildService();

  await service.signup({
    email: 'user@example.com',
    password: 'StrongP@ss1',
    confirmPassword: 'StrongP@ss1',
  });

  const user = repository.users[0];
  user.failed_login_attempts = 3;
  user.locked_until = new Date(Date.now() - 1000).toISOString();

  const result = await service.login({
    email: 'user@example.com',
    password: 'StrongP@ss1',
  });

  assert.equal(typeof result.accessToken, 'string');
  assert.equal(typeof result.refreshTokenValue, 'string');
  assert.equal(repository.users[0].failed_login_attempts, 0);
  assert.equal(repository.users[0].locked_until, null);
});

test('login: incorrect password increments consecutive failures and locks at attempt 5', async () => {
  const { service, repository } = buildService();

  await service.signup({
    email: 'user@example.com',
    password: 'StrongP@ss1',
    confirmPassword: 'StrongP@ss1',
  });

  for (let i = 0; i < 4; i += 1) {
    await assert.rejects(
      () => service.login({ email: 'user@example.com', password: 'WrongP@ss1' }),
      UnauthorizedError
    );
  }

  await assert.rejects(
    () => service.login({ email: 'user@example.com', password: 'WrongP@ss1' }),
    LockedError
  );

  assert.equal(repository.users[0].failed_login_attempts, 5);
  assert.ok(repository.users[0].locked_until);
});

test('login: incorrect email returns generic unauthorized', async () => {
  const { service } = buildService();

  await assert.rejects(
    () => service.login({ email: 'missing@example.com', password: 'StrongP@ss1' }),
    UnauthorizedError
  );
});

test('login during lock period is blocked', async () => {
  const lockedNow = new Date('2026-08-13T10:00:00.000Z');
  let currentTime = lockedNow;

  const { service } = buildService({ nowProvider: () => currentTime });

  await service.signup({
    email: 'user@example.com',
    password: 'StrongP@ss1',
    confirmPassword: 'StrongP@ss1',
  });

  for (let i = 0; i < 5; i += 1) {
    await assert.rejects(
      () => service.login({ email: 'user@example.com', password: 'WrongP@ss1' }),
      Error
    );
  }

  await assert.rejects(
    () => service.login({ email: 'user@example.com', password: 'StrongP@ss1' }),
    LockedError
  );
});

test('login after lock expiry succeeds and resets failed attempts', async () => {
  const base = new Date('2026-08-13T10:00:00.000Z');
  let currentTime = base;

  const { service, repository } = buildService({ nowProvider: () => currentTime });

  await service.signup({
    email: 'user@example.com',
    password: 'StrongP@ss1',
    confirmPassword: 'StrongP@ss1',
  });

  for (let i = 0; i < 5; i += 1) {
    await assert.rejects(
      () => service.login({ email: 'user@example.com', password: 'WrongP@ss1' }),
      Error
    );
  }

  currentTime = new Date(base.getTime() + 16 * 60 * 1000);

  const result = await service.login({ email: 'user@example.com', password: 'StrongP@ss1' });

  assert.equal(typeof result.accessToken, 'string');
  assert.equal(repository.users[0].failed_login_attempts, 0);
  assert.equal(repository.users[0].locked_until, null);
});

test('tokens: access token expires in 15 minutes', async () => {
  const { service } = buildService();

  await service.signup({
    email: 'user@example.com',
    password: 'StrongP@ss1',
    confirmPassword: 'StrongP@ss1',
  });

  const result = await service.login({
    email: 'user@example.com',
    password: 'StrongP@ss1',
  });

  const payload = jwt.decode(result.accessToken);
  assert.ok(payload && typeof payload === 'object');
  assert.equal(payload.exp - payload.iat, 15 * 60);
});

test('tokens: refresh token remains valid up to 7 days and can rotate', async () => {
  const base = new Date('2026-08-13T10:00:00.000Z');
  let currentTime = base;
  const { service, repository } = buildService({ nowProvider: () => currentTime });

  await service.signup({
    email: 'user@example.com',
    password: 'StrongP@ss1',
    confirmPassword: 'StrongP@ss1',
  });

  const loginResult = await service.login({
    email: 'user@example.com',
    password: 'StrongP@ss1',
  });

  const firstSession = repository.sessions[0];
  const expiresAt = new Date(firstSession.expires_at);
  const days = (expiresAt.getTime() - base.getTime()) / (1000 * 60 * 60 * 24);
  assert.ok(days >= 6.9 && days <= 7.1);

  const refreshResult = await service.refresh(loginResult.refreshTokenValue);
  assert.notEqual(refreshResult.refreshTokenValue, loginResult.refreshTokenValue);

  const oldSession = repository.sessions.find((item) => item.id === firstSession.id);
  assert.ok(oldSession.revoked_at);

  await assert.rejects(
    () => service.refresh(loginResult.refreshTokenValue),
    UnauthorizedError
  );

  currentTime = new Date(base.getTime() + 8 * 24 * 60 * 60 * 1000);

  await assert.rejects(
    () => service.refresh(refreshResult.refreshTokenValue),
    UnauthorizedError
  );
});

test('logout invalidates refresh token session', async () => {
  const { service } = buildService();

  await service.signup({
    email: 'user@example.com',
    password: 'StrongP@ss1',
    confirmPassword: 'StrongP@ss1',
  });

  const loginResult = await service.login({
    email: 'user@example.com',
    password: 'StrongP@ss1',
  });

  await service.logout(loginResult.refreshTokenValue);

  await assert.rejects(
    () => service.refresh(loginResult.refreshTokenValue),
    UnauthorizedError
  );
});
