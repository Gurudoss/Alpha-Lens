package com.investmentai.auth.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.stereotype.Component;

@Getter
@Setter
@Component
@ConfigurationProperties(prefix = "app.auth")
public class AuthProperties {

    private String jwtAccessSecret;
    private String jwtRefreshSecret;
    private String accessTokenExpiresIn = "15m";
    private String refreshTokenExpiresIn = "7d";
    private int maxFailedLoginAttempts = 5;
    private int lockDurationMinutes = 15;
    private String refreshCookieName = "refresh_token";
    private String allowedOrigins = "http://localhost:5173";
    private boolean cookieSecure = false;

}
