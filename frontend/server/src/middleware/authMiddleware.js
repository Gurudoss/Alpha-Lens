import { verifyAccessToken } from '../utils/tokens.js';

export function requireAccessToken(request, response, next) {
  const authHeader = request.headers.authorization ?? '';
  const [scheme, token] = authHeader.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return response.status(401).json({
      error: 'Unauthorized',
    });
  }

  try {
    const payload = verifyAccessToken(token);
    request.auth = {
      userId: payload.sub,
      email: payload.email,
      type: payload.type,
    };
    return next();
  } catch {
    return response.status(401).json({
      error: 'Unauthorized',
    });
  }
}
