package com.investmentai.auth.dto.response;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class UserResponse {

    private String id;
    private String email;
    private String firstName;
    private String lastName;
    private String role;
    private String initials;
    private String organization;
    private String lastLogin;

}
