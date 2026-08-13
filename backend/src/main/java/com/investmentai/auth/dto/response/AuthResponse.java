package com.investmentai.auth.dto.response;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class AuthResponse {

    private String accessToken;
    private long expiresIn;
    private UserResponse user;

}
