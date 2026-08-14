export class AuthRepository {
  constructor(pool) {
    this.pool = pool;
  }

  async findUserByEmail(email) {
    const result = await this.pool.query(
      `SELECT id, email, password_hash, failed_login_attempts, locked_until
       FROM users
       WHERE lower(email) = lower($1)
       LIMIT 1`,
      [email]
    );
    return result.rows[0] ?? null;
  }

  async createUser({ email, passwordHash }) {
    const result = await this.pool.query(
      `INSERT INTO users (email, password_hash)
       VALUES ($1, $2)
       RETURNING id, email, created_at, updated_at, failed_login_attempts, locked_until`,
      [email, passwordHash]
    );
    return result.rows[0];
  }

  async incrementFailedLoginAttempts({ userId, maxAttempts, lockMinutes, now }) {
    const result = await this.pool.query(
      `UPDATE users
       SET failed_login_attempts = CASE
         WHEN failed_login_attempts + 1 >= $2 THEN $2
         ELSE failed_login_attempts + 1
       END,
       locked_until = CASE
         WHEN failed_login_attempts + 1 >= $2 THEN $3
         ELSE locked_until
       END,
       updated_at = $1
       WHERE id = $4
       RETURNING failed_login_attempts, locked_until`,
      [now, maxAttempts, new Date(now.getTime() + lockMinutes * 60 * 1000), userId]
    );
    return result.rows[0] ?? null;
  }

  async resetLoginFailures({ userId, now }) {
    await this.pool.query(
      `UPDATE users
       SET failed_login_attempts = 0,
           locked_until = NULL,
           updated_at = $1
       WHERE id = $2`,
      [now, userId]
    );
  }

  async createRefreshSession({ userId, tokenHash, expiresAt }) {
    const result = await this.pool.query(
      `INSERT INTO auth_refresh_tokens (user_id, token_hash, expires_at)
       VALUES ($1, $2, $3)
       RETURNING id, user_id, token_hash, expires_at, created_at, revoked_at, replaced_by_token_id`,
      [userId, tokenHash, expiresAt]
    );
    return result.rows[0];
  }

  async findRefreshSessionByTokenHash(tokenHash) {
    const result = await this.pool.query(
      `SELECT t.id, t.user_id, t.token_hash, t.expires_at, t.created_at, t.revoked_at, t.replaced_by_token_id,
              u.email
       FROM auth_refresh_tokens t
       JOIN users u ON u.id = t.user_id
       WHERE t.token_hash = $1
       LIMIT 1`,
      [tokenHash]
    );
    return result.rows[0] ?? null;
  }

  async revokeRefreshSession({ sessionId, revokedAt, replacedByTokenId = null }) {
    await this.pool.query(
      `UPDATE auth_refresh_tokens
       SET revoked_at = $1,
           replaced_by_token_id = $2
       WHERE id = $3 AND revoked_at IS NULL`,
      [revokedAt, replacedByTokenId, sessionId]
    );
  }

  async revokeRefreshSessionByTokenHash({ tokenHash, revokedAt }) {
    await this.pool.query(
      `UPDATE auth_refresh_tokens
       SET revoked_at = $1
       WHERE token_hash = $2 AND revoked_at IS NULL`,
      [revokedAt, tokenHash]
    );
  }
  async invalidateExistingPasswordResetTokens({ userId, usedAt }) {
    await this.pool.query(
      `UPDATE password_reset_tokens
      SET used_at = $1
      WHERE user_id = $2
        AND used_at IS NULL`,
      [usedAt, userId]
    );
  }
  async createPasswordResetToken({ userId, tokenHash, expiresAt }) {
    const result = await this.pool.query(
      `INSERT INTO password_reset_tokens (user_id, token_hash, expires_at)
       VALUES ($1, $2, $3)
       RETURNING id, user_id, token_hash, expires_at, used_at, created_at`,
      [userId, tokenHash, expiresAt]
    );
    return result.rows[0];
  }

  async findPasswordResetTokenByHash(tokenHash) {
    const result = await this.pool.query(
      `SELECT id, user_id, token_hash, expires_at, used_at, created_at
       FROM password_reset_tokens
       WHERE token_hash = $1
       LIMIT 1`,
      [tokenHash]
    );
    return result.rows[0] ?? null;
  }

  async markPasswordResetTokenUsed({ tokenId, usedAt }) {
    await this.pool.query(
      `UPDATE password_reset_tokens
       SET used_at = $1
       WHERE id = $2 AND used_at IS NULL`,
      [usedAt, tokenId]
    );
  }

  async updateUserPasswordAndUnlock({ userId, passwordHash }) {
    await this.pool.query(
      `UPDATE users
       SET password_hash = $1,
           failed_login_attempts = 0,
           locked_until = NULL,
           updated_at = NOW()
       WHERE id = $2`,
      [passwordHash, userId]
    );
  }

  async revokeAllRefreshSessionsForUser({ userId, revokedAt }) {
    await this.pool.query(
      `UPDATE auth_refresh_tokens
       SET revoked_at = $1
       WHERE user_id = $2 AND revoked_at IS NULL`,
      [revokedAt, userId]
    );
  }
}
