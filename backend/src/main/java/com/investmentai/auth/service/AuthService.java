package com.investmentai.auth.service;

import com.investmentai.auth.dto.request.ForgotPasswordRequest;
import com.investmentai.auth.dto.request.ResetPasswordRequest;
import com.investmentai.auth.entity.PasswordResetToken;
import com.investmentai.auth.repository.PasswordResetTokenRepository;

import java.security.SecureRandom;
import java.util.Base64;
import com.investmentai.auth.dto.request.ForgotPasswordRequest;
import com.investmentai.auth.dto.request.ResetPasswordRequest;

import com.investmentai.auth.config.AuthProperties;
import com.investmentai.auth.dto.request.LoginRequest;
import com.investmentai.auth.dto.request.SignupRequest;
import com.investmentai.auth.dto.response.AuthResponse;
import com.investmentai.auth.dto.response.MessageResponse;
import com.investmentai.auth.dto.response.SignupResponse;
import com.investmentai.auth.dto.response.UserResponse;
import com.investmentai.auth.entity.RefreshToken;
import com.investmentai.auth.entity.User;
import com.investmentai.auth.repository.RefreshTokenRepository;
import com.investmentai.auth.repository.UserRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpCookie;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.LocalDateTime;
import java.util.HexFormat;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final JwtService jwtService;
    private final AuthProperties authProperties;
    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
    private final PasswordResetTokenRepository passwordResetTokenRepository;
    private final EmailService emailService;

    @Transactional
    public SignupResponse signup(SignupRequest request) {
        String email = normalizeEmail(request.getEmail());

        if (request.getPassword() == null || request.getConfirmPassword() == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Password and confirmation are required.");
        }

        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Passwords do not match.");
        }

        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "An account with that email already exists.");
        }

        User user = User.builder()
                .email(email)
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .build();

        userRepository.save(user);

        return SignupResponse.builder()
                .message("User created successfully.")
                .build();
    }
    @Transactional
    public MessageResponse forgotPassword(ForgotPasswordRequest request) {

        String email = normalizeEmail(request.getEmail());

        User user = userRepository.findByEmailIgnoreCase(email).orElse(null);

        /*
        * Always return the same message whether the account exists or not.
        * This prevents email enumeration.
        */
        if (user == null) {
            return MessageResponse.builder()
                    .message("If an account exists with this email, a reset link has been sent.")
                    .build();
        }

        // Remove older reset tokens for this user.
        passwordResetTokenRepository.deleteByUserId(user.getId());

        // Generate a secure random token.
        byte[] randomBytes = new byte[32];
        new SecureRandom().nextBytes(randomBytes);

        String rawToken = Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(randomBytes);

        // Store only the hash in the database.
        PasswordResetToken resetToken = PasswordResetToken.builder()
                .user(user)
                .tokenHash(hashToken(rawToken))
                .expiresAt(LocalDateTime.now().plusMinutes(15))
                .used(false)
                .build();

        passwordResetTokenRepository.save(resetToken);

        /*
        * Temporary development output.
        * We'll replace this with your actual email service next.
        */
        String resetUrl = "http://localhost:5173/reset-password?token=" + rawToken;

        try {
            emailService.sendPasswordResetEmail(
                    user.getEmail(),
                    resetUrl
            );
        } catch (Exception ex) {
            System.err.println("Failed to send password reset email.");
            ex.printStackTrace();
        }

        return MessageResponse.builder()
                .message("If an account exists with this email, a reset link has been sent.")
                .build();
    }

    @Transactional
    public MessageResponse resetPassword(ResetPasswordRequest request) {

        if (!request.getPassword().equals(request.getConfirmPassword())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Passwords do not match."
            );
        }

        PasswordResetToken resetToken =
                passwordResetTokenRepository
                        .findByTokenHash(hashToken(request.getToken()))
                        .orElseThrow(() ->
                                new ResponseStatusException(
                                        HttpStatus.BAD_REQUEST,
                                        "Invalid or expired reset token."
                                )
                        );

        if (!resetToken.isValid()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid or expired reset token."
            );
        }

        User user = resetToken.getUser();

        user.setPasswordHash(
                passwordEncoder.encode(request.getPassword())
        );

        user.setFailedLoginAttempts(0);
        user.setLockedUntil(null);

        userRepository.save(user);

        resetToken.setUsed(true);
        passwordResetTokenRepository.save(resetToken);

        return MessageResponse.builder()
                .message("Password reset successfully.")
                .build();
    }

    @Transactional
    public AuthResponse login(LoginRequest request, HttpServletResponse response) {
        String email = normalizeEmail(request.getEmail());
        User user = userRepository.findByEmailIgnoreCase(email).orElse(null);

        if (user != null && user.isLocked()) {
            throw new ResponseStatusException(HttpStatus.LOCKED, "Account temporarily locked. Please try again later.");
        }

        if (user == null || !passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            if (user != null) {
                int failedAttempts = user.getFailedLoginAttempts() + 1;
                user.setFailedLoginAttempts(failedAttempts);

                if (failedAttempts >= authProperties.getMaxFailedLoginAttempts()) {
                    user.setLockedUntil(LocalDateTime.now().plusMinutes(authProperties.getLockDurationMinutes()));
                }
                userRepository.save(user);
            }

            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }

        user.setFailedLoginAttempts(0);
        user.setLockedUntil(null);
        userRepository.save(user);

        String accessToken = jwtService.generateAccessToken(user);
        String refreshToken = jwtService.generateRefreshToken(user);
        saveRefreshToken(user, refreshToken);
        setRefreshCookie(response, refreshToken);

        return AuthResponse.builder()
                .accessToken(accessToken)
                .expiresIn(parseExpiresIn(authProperties.getAccessTokenExpiresIn()))
                .user(toUserResponse(user))
                .build();
    }

    @Transactional
    public AuthResponse refresh(HttpServletRequest request, HttpServletResponse response) {
        String refreshTokenValue = resolveRefreshToken(request);
        if (refreshTokenValue == null || refreshTokenValue.isBlank()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid refresh token");
        }

        try {
            jwtService.validateRefreshToken(refreshTokenValue);
        } catch (Exception ex) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid or expired refresh token");
        }

        RefreshToken refreshToken = refreshTokenRepository.findByTokenHash(hashToken(refreshTokenValue))
                .orElse(null);

        if (refreshToken == null || !refreshToken.isValid()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid or expired refresh token");
        }

        User user = refreshToken.getUser();
        if (user == null || user.isLocked()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid or expired refresh token");
        }

        refreshToken.setRevoked(true);
        refreshTokenRepository.save(refreshToken);

        String newAccessToken = jwtService.generateAccessToken(user);
        String newRefreshToken = jwtService.generateRefreshToken(user);
        saveRefreshToken(user, newRefreshToken);
        setRefreshCookie(response, newRefreshToken);

        return AuthResponse.builder()
                .accessToken(newAccessToken)
                .expiresIn(parseExpiresIn(authProperties.getAccessTokenExpiresIn()))
                .user(toUserResponse(user))
                .build();
    }

    @Transactional
    public MessageResponse logout(HttpServletRequest request, HttpServletResponse response) {
        String refreshTokenValue = resolveRefreshToken(request);
        if (refreshTokenValue != null && !refreshTokenValue.isBlank()) {
            Optional<RefreshToken> existing = refreshTokenRepository.findByTokenHash(hashToken(refreshTokenValue));
            existing.ifPresent(token -> {
                token.setRevoked(true);
                refreshTokenRepository.save(token);
            });
        }

        clearRefreshCookie(response);
        return MessageResponse.builder().message("Logged out successfully.").build();
    }

    private void saveRefreshToken(User user, String refreshTokenValue) {
        RefreshToken refreshToken = RefreshToken.builder()
                .user(user)
                .tokenHash(hashToken(refreshTokenValue))
                .expiresAt(LocalDateTime.now().plusDays(7))
                .revoked(false)
                .build();
        refreshTokenRepository.save(refreshToken);
    }

    private String resolveRefreshToken(HttpServletRequest request) {
        if (request.getCookies() == null) {
            return null;
        }

        for (var cookie : request.getCookies()) {
            if (authProperties.getRefreshCookieName().equals(cookie.getName())) {
                return cookie.getValue();
            }
        }

        return null;
    }

    private void setRefreshCookie(HttpServletResponse response, String refreshTokenValue) {
        ResponseCookie cookie = ResponseCookie.from(authProperties.getRefreshCookieName(), refreshTokenValue)
                .httpOnly(true)
                .secure(authProperties.isCookieSecure())
                .sameSite("Lax")
                .path("/")
                .maxAge(7L * 24 * 60 * 60)
                .build();
        response.addHeader("Set-Cookie", cookie.toString());
    }

    private void clearRefreshCookie(HttpServletResponse response) {
        ResponseCookie cookie = ResponseCookie.from(authProperties.getRefreshCookieName(), "")
                .httpOnly(true)
                .secure(authProperties.isCookieSecure())
                .sameSite("Lax")
                .path("/")
                .maxAge(0)
                .build();
        response.addHeader("Set-Cookie", cookie.toString());
    }

    private String normalizeEmail(String value) {
        return value == null ? null : value.trim().toLowerCase();
    }

    private String hashToken(String token) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] encoded = digest.digest(token.getBytes(StandardCharsets.UTF_8));
            return HexFormat.of().formatHex(encoded);
        } catch (NoSuchAlgorithmException ex) {
            throw new IllegalStateException("SHA-256 is not available on this platform.", ex);
        }
    }

    private long parseExpiresIn(String expiresIn) {
        String value = expiresIn == null ? "15m" : expiresIn.trim().toLowerCase();
        if (value.endsWith("d")) {
            return Long.parseLong(value.substring(0, value.length() - 1)) * 24L * 60 * 60;
        }
        if (value.endsWith("h")) {
            return Long.parseLong(value.substring(0, value.length() - 1)) * 60L * 60;
        }
        if (value.endsWith("m")) {
            return Long.parseLong(value.substring(0, value.length() - 1)) * 60L;
        }
        if (value.endsWith("s")) {
            return Long.parseLong(value.substring(0, value.length() - 1));
        }
        return 900L;
    }

    private UserResponse toUserResponse(User user) {
        String email = user.getEmail();
        String[] parts = email.split("@");
        String firstName = parts.length > 0 ? parts[0].replaceAll("[^a-zA-Z]", "") : "User";
        String lastName = "Account";
        String initials = firstName.length() > 0 ? firstName.substring(0, 1).toUpperCase() : "U";
        initials += "A";

        return UserResponse.builder()
                .id(String.valueOf(user.getId()))
                .email(user.getEmail())
                .firstName(firstName)
                .lastName(lastName)
                .role("portfolio_manager")
                .initials(initials)
                .organization("AlphaLens")
                .lastLogin(LocalDateTime.now().toString())
                .build();
    }
}
