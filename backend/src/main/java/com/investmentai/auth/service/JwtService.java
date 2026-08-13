package com.investmentai.auth.service;

import com.investmentai.auth.config.AuthProperties;
import com.investmentai.auth.entity.User;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.Date;

@Service
@RequiredArgsConstructor
public class JwtService {

    private final AuthProperties authProperties;

    public String generateAccessToken(User user) {
        return buildToken(user, authProperties.getJwtAccessSecret(), authProperties.getAccessTokenExpiresIn());
    }

    public String generateRefreshToken(User user) {
        return buildToken(user, authProperties.getJwtRefreshSecret(), authProperties.getRefreshTokenExpiresIn());
    }

    public Claims validateAccessToken(String token) {
        return parseClaims(token, authProperties.getJwtAccessSecret());
    }

    public Claims validateRefreshToken(String token) {
        return parseClaims(token, authProperties.getJwtRefreshSecret());
    }

    private String buildToken(User user, String secret, String expiresIn) {
        Instant now = Instant.now();
        Duration duration = parseDuration(expiresIn);
        Instant expiry = now.plus(duration);

        return Jwts.builder()
                .subject(user.getEmail())
                .claim("userId", user.getId())
                .issuedAt(Date.from(now))
                .expiration(Date.from(expiry))
                .signWith(getSigningKey(secret), Jwts.SIG.HS256)
                .compact();
    }

    private Claims parseClaims(String token, String secret) {
        return Jwts.parser()
                .verifyWith(getSigningKey(secret))
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    private SecretKey getSigningKey(String secret) {
        return Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
    }

    private Duration parseDuration(String value) {
        if (value == null || value.isBlank()) {
            return Duration.ofMinutes(15);
        }

        String trimmed = value.trim().toLowerCase();
        if (trimmed.endsWith("d")) {
            return Duration.ofDays(Long.parseLong(trimmed.substring(0, trimmed.length() - 1)));
        }
        if (trimmed.endsWith("h")) {
            return Duration.ofHours(Long.parseLong(trimmed.substring(0, trimmed.length() - 1)));
        }
        if (trimmed.endsWith("m")) {
            return Duration.ofMinutes(Long.parseLong(trimmed.substring(0, trimmed.length() - 1)));
        }
        if (trimmed.endsWith("s")) {
            return Duration.ofSeconds(Long.parseLong(trimmed.substring(0, trimmed.length() - 1)));
        }

        return Duration.ofMinutes(15);
    }
}
