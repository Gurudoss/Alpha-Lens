import bcrypt from 'bcryptjs';
import crypto from 'node:crypto';
import {
  createAccessToken,
  generateRefreshTokenValue,
  getRefreshTokenExpiresAt,
  hashRefreshToken,
} from '../utils/tokens.js';
import {
  getPasswordRequirementMessage,
  isStrongPassword,
  isValidEmail,
} from '../utils/validation.js';

export class AuthError extends Error {
  constructor(message, status = 400, code = 'AUTH_ERROR') {
    super(message);
    this.name = 'AuthError';
    this.status = status;
    this.code = code;
  }
}

export class ValidationError extends AuthError {
  constructor(message) {
    super(message, 400, 'VALIDATION_ERROR');
  }
}

export class ConflictError extends AuthError {
  constructor(message) {
    super(message, 409, 'CONFLICT');
  }
}

export class UnauthorizedError extends AuthError {
  constructor(message = 'Invalid email or password') {
    super(message, 401, 'UNAUTHORIZED');
  }
}

export class LockedError extends AuthError {
  constructor(lockedUntil) {
    super('Account temporarily locked. Try again later.', 423, 'ACCOUNT_LOCKED');
    this.lockedUntil = lockedUntil;
  }
}

const DUMMY_PASSWORD_HASH = '$2b$12$MCR7IKr2DzM6M.GwYVvH5.FvwbxL1sABSEw5ppf95f0wV0YwQmbYS';

export class AuthService {
  constructor({ repository, config, emailService, nowProvider = () => new Date() }) {
    this.repository = repository;
    this.config = config;
    this.emailService =
      emailService ??
      {
        sendPasswordResetEmail: async () => {},
      };
    this.nowProvider = nowProvider;
  }

  normalizeEmail(email) {
    return String(email ?? '').trim().toLowerCase();
  }

  validateSignupInput({ email, password, confirmPassword }) {
    const normalizedEmail = this.normalizeEmail(email);

    if (!isValidEmail(normalizedEmail)) {
      throw new ValidationError('Please enter a valid email address.');
    }

    if (!password) {
      throw new ValidationError('Password is required.');
    }

    if (!isStrongPassword(password)) {
      throw new ValidationError(getPasswordRequirementMessage());
    }

    if (typeof confirmPassword !== 'undefined' && password !== confirmPassword) {
      throw new ValidationError('Passwords do not match.');
    }

    return normalizedEmail;
  }

  hashPasswordResetToken(token) {
    return crypto.createHash('sha256').update(token).digest('hex');
  }

  async forgotPassword({ email }) {
    const normalizedEmail = this.normalizeEmail(email);
    const genericMessage = 'If an account exists with this email, a reset link has been sent.';

    if (!isValidEmail(normalizedEmail)) {
      return { message: genericMessage };
    }

    const user = await this.repository.findUserByEmail(normalizedEmail);
    if (!user) {
      return { message: genericMessage };
    }

    const rawToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = this.hashPasswordResetToken(rawToken);
    const now = this.nowProvider();
    const expiresAt = new Date(
      now.getTime() + this.config.passwordResetTokenExpiresMinutes * 60 * 1000
    );

    await this.repository.invalidateExistingPasswordResetTokens({
      userId: user.id,
      usedAt: now,
    });

    await this.repository.createPasswordResetToken({
      userId: user.id,
      tokenHash,
      expiresAt,
    });

    const resetUrl = `${this.config.frontendOrigin}/reset-password?token=${encodeURIComponent(rawToken)}`;
    await this.emailService.sendPasswordResetEmail({
      to: user.email,
      resetUrl,
    });

    return { message: genericMessage };
  }

  async resetPassword({ token, password, confirmPassword }) {
    if (!token) {
      throw new ValidationError('Invalid or expired reset token.');
    }

    if (!password) {
      throw new ValidationError('Password is required.');
    }

    if (password !== confirmPassword) {
      throw new ValidationError('Passwords do not match.');
    }

    if (!isStrongPassword(password)) {
      throw new ValidationError(getPasswordRequirementMessage());
    }

    const tokenHash = this.hashPasswordResetToken(String(token));
    const resetToken = await this.repository.findPasswordResetTokenByHash(tokenHash);
    const now = this.nowProvider();

    if (
      !resetToken ||
      resetToken.used_at ||
      new Date(resetToken.expires_at) <= now
    ) {
      throw new ValidationError('Invalid or expired reset token.');
    }

    const passwordHash = await bcrypt.hash(password, this.config.bcryptRounds);

    await this.repository.updateUserPasswordAndUnlock({
      userId: resetToken.user_id,
      passwordHash,
    });

    await this.repository.markPasswordResetTokenUsed({
      tokenId: resetToken.id,
      usedAt: now,
    });

    await this.repository.revokeAllRefreshSessionsForUser({
      userId: resetToken.user_id,
      revokedAt: now,
    });

    return {
      message: 'Password reset successful.',
    };
  }

  async signup({ email, password, confirmPassword }) {
    const normalizedEmail = this.validateSignupInput({ email, password, confirmPassword });

    const existing = await this.repository.findUserByEmail(normalizedEmail);
    if (existing) {
      throw new ConflictError('An account with this email already exists.');
    }

    const passwordHash = await bcrypt.hash(password, this.config.bcryptRounds);
    const user = await this.repository.createUser({
      email: normalizedEmail,
      passwordHash,
    });

    return {
      id: user.id,
      email: user.email,
      createdAt: user.created_at,
    };
  }

  async login({ email, password }) {
    const normalizedEmail = this.normalizeEmail(email);

    if (!isValidEmail(normalizedEmail) || !password) {
      throw new UnauthorizedError();
    }

    const now = this.nowProvider();
    const user = await this.repository.findUserByEmail(normalizedEmail);

    if (!user) {
      await bcrypt.compare(password, DUMMY_PASSWORD_HASH);
      throw new UnauthorizedError();
    }

    if (user.locked_until && new Date(user.locked_until) > now) {
      throw new LockedError(user.locked_until);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      const update = await this.repository.incrementFailedLoginAttempts({
        userId: user.id,
        maxAttempts: this.config.maxFailedLoginAttempts,
        lockMinutes: this.config.accountLockMinutes,
        now,
      });

      if (update?.locked_until && new Date(update.locked_until) > now) {
        throw new LockedError(update.locked_until);
      }

      throw new UnauthorizedError();
    }

    await this.repository.resetLoginFailures({ userId: user.id, now });

    const refreshTokenValue = generateRefreshTokenValue();
    const refreshTokenHash = hashRefreshToken(refreshTokenValue);
    const refreshExpiresAt = getRefreshTokenExpiresAt(now);

    await this.repository.createRefreshSession({
      userId: user.id,
      tokenHash: refreshTokenHash,
      expiresAt: refreshExpiresAt,
    });

    const accessToken = createAccessToken({
      id: user.id,
      email: user.email,
    });

    return {
      accessToken,
      refreshTokenValue,
      user: {
        id: user.id,
        email: user.email,
      },
    };
  }

  async refresh(refreshTokenValue) {
    if (!refreshTokenValue) {
      throw new UnauthorizedError('Invalid refresh token');
    }

    const now = this.nowProvider();
    const refreshTokenHash = hashRefreshToken(refreshTokenValue);
    const session = await this.repository.findRefreshSessionByTokenHash(refreshTokenHash);

    if (!session || session.revoked_at) {
      throw new UnauthorizedError('Invalid refresh token');
    }

    if (new Date(session.expires_at) <= now) {
      await this.repository.revokeRefreshSession({
        sessionId: session.id,
        revokedAt: now,
      });
      throw new UnauthorizedError('Refresh token expired');
    }

    const newRefreshTokenValue = generateRefreshTokenValue();
    const newRefreshTokenHash = hashRefreshToken(newRefreshTokenValue);
    const newExpiresAt = getRefreshTokenExpiresAt(now);

    const newSession = await this.repository.createRefreshSession({
      userId: session.user_id,
      tokenHash: newRefreshTokenHash,
      expiresAt: newExpiresAt,
    });

    await this.repository.revokeRefreshSession({
      sessionId: session.id,
      revokedAt: now,
      replacedByTokenId: newSession.id,
    });

    const accessToken = createAccessToken({
      id: session.user_id,
      email: session.email,
    });

    return {
      accessToken,
      refreshTokenValue: newRefreshTokenValue,
      user: {
        id: session.user_id,
        email: session.email,
      },
    };
  }

  async logout(refreshTokenValue) {
    if (!refreshTokenValue) return;

    const now = this.nowProvider();
    const refreshTokenHash = hashRefreshToken(refreshTokenValue);

    await this.repository.revokeRefreshSessionByTokenHash({
      tokenHash: refreshTokenHash,
      revokedAt: now,
    });
  }
}
