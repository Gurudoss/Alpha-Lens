import cors from 'cors';
import cookieParser from 'cookie-parser';
import express from 'express';

import { config } from './config.js';
import { AuthRepository } from './repositories/authRepository.js';
import {
  AuthError,
  AuthService,
  LockedError,
  UnauthorizedError,
  ValidationError,
} from './services/authService.js';
import { createEmailService } from './services/emailService.js';
import { requireAccessToken } from './middleware/authMiddleware.js';
import { clearRefreshTokenCookie, setRefreshTokenCookie } from './utils/tokens.js';

export function createApp({ pool }) {
  const app = express();
  const repository = new AuthRepository(pool);
  const emailService = createEmailService();

  const service = new AuthService({
    repository,
    config,
    emailService,
  });

  app.use(
    cors({
      origin: config.frontendOrigin,
      credentials: true,
    })
  );
  app.use(express.json());
  app.use(cookieParser());

  app.get('/health', (_request, response) => {
    response.json({ ok: true });
  });

  app.post('/auth/signup', async (request, response, next) => {
    try {
      const user = await service.signup({
        email: request.body.email,
        password: request.body.password,
        confirmPassword: request.body.confirmPassword,
      });

      return response.status(201).json({
        user,
      });
    } catch (error) {
      return next(error);
    }
  });

  app.post('/auth/login', async (request, response, next) => {
    try {
      const result = await service.login({
        email: request.body.email,
        password: request.body.password,
      });

      setRefreshTokenCookie(response, result.refreshTokenValue);

      return response.status(200).json({
        accessToken: result.accessToken,
        user: result.user,
      });
    } catch (error) {
      return next(error);
    }
  });

  app.post('/auth/refresh', async (request, response, next) => {
    try {
      const refreshTokenValue = request.cookies.refresh_token;
      const result = await service.refresh(refreshTokenValue);

      setRefreshTokenCookie(response, result.refreshTokenValue);

      return response.status(200).json({
        accessToken: result.accessToken,
        user: result.user,
      });
    } catch (error) {
      return next(error);
    }
  });

  app.post('/auth/logout', async (request, response, next) => {
    try {
      const refreshTokenValue = request.cookies.refresh_token;
      await service.logout(refreshTokenValue);
      clearRefreshTokenCookie(response);

      return response.status(204).send();
    } catch (error) {
      return next(error);
    }
  });
  app.post('/auth/forgot-password', async (request, response, next) => {
    try {
      const result = await service.forgotPassword({
        email: request.body.email,
      });

      return response.status(200).json(result);
    } catch (error) {
      return next(error);
    }
  });
  app.post('/auth/reset-password', async (request, response, next) => {
    try {
      const result = await service.resetPassword({
        token: request.body.token,
        password: request.body.password,
        confirmPassword: request.body.confirmPassword,
      });

      return response.status(200).json(result);
    } catch (error) {
      return next(error);
    }
  });
  app.get('/auth/me', requireAccessToken, async (request, response) => {
    return response.status(200).json({
      user: {
        id: request.auth.userId,
        email: request.auth.email,
      },
    });
  });

  app.use((error, _request, response, _next) => {
    if (error instanceof ValidationError) {
      return response.status(error.status).json({ error: error.message, code: error.code });
    }

    if (error instanceof LockedError) {
      return response.status(error.status).json({
        error: error.message,
        code: error.code,
        lockedUntil: error.lockedUntil,
      });
    }

    if (error instanceof UnauthorizedError) {
      return response.status(error.status).json({ error: error.message, code: error.code });
    }

    if (error instanceof AuthError) {
      return response.status(error.status).json({ error: error.message, code: error.code });
    }

    console.error(error);
    return response.status(500).json({ error: 'Internal server error' });
  });

  return app;
}
