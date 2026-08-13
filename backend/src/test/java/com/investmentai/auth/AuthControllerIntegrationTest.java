package com.investmentai.auth;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.investmentai.auth.dto.request.LoginRequest;
import com.investmentai.auth.dto.request.SignupRequest;
import com.investmentai.auth.entity.User;
import com.investmentai.auth.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class AuthControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private UserRepository userRepository;

    @BeforeEach
    void setUp() {
        userRepository.deleteAll();
    }

    @Test
    void signup_shouldCreateUserAndHashPassword() throws Exception {
        SignupRequest request = new SignupRequest();
        request.setEmail("newuser@example.com");
        request.setPassword("Password123");
        request.setConfirmPassword("Password123");

        mockMvc.perform(post("/api/auth/signup")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.message").value("User created successfully."));

        User savedUser = userRepository.findByEmailIgnoreCase("newuser@example.com").orElseThrow();
        assertThat(savedUser.getPasswordHash()).isNotEqualTo("Password123");
        assertThat(savedUser.getPasswordHash()).startsWith("$2a$");
    }

    @Test
    void signup_shouldRejectDuplicateEmail() throws Exception {
        SignupRequest request = new SignupRequest();
        request.setEmail("dupe@example.com");
        request.setPassword("Password123");
        request.setConfirmPassword("Password123");

        mockMvc.perform(post("/api/auth/signup")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated());

        mockMvc.perform(post("/api/auth/signup")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isConflict());
    }

    @Test
    void login_shouldAuthenticateAndReturnAccessToken() throws Exception {
        SignupRequest signupRequest = new SignupRequest();
        signupRequest.setEmail("login@example.com");
        signupRequest.setPassword("Password123");
        signupRequest.setConfirmPassword("Password123");

        mockMvc.perform(post("/api/auth/signup")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(signupRequest)))
                .andExpect(status().isCreated());

        LoginRequest loginRequest = new LoginRequest();
        loginRequest.setEmail("login@example.com");
        loginRequest.setPassword("Password123");

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(loginRequest)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.accessToken").exists())
                .andExpect(jsonPath("$.user.email").value("login@example.com"));
    }

    @Test
    void fiveFailedAttempts_shouldLockAccount() throws Exception {
        SignupRequest signupRequest = new SignupRequest();
        signupRequest.setEmail("lock@example.com");
        signupRequest.setPassword("Password123");
        signupRequest.setConfirmPassword("Password123");

        mockMvc.perform(post("/api/auth/signup")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(signupRequest)))
                .andExpect(status().isCreated());

        for (int i = 0; i < 5; i++) {
            LoginRequest loginRequest = new LoginRequest();
            loginRequest.setEmail("lock@example.com");
            loginRequest.setPassword("WrongPassword123!");

            mockMvc.perform(post("/api/auth/login")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(loginRequest)))
                    .andExpect(status().isUnauthorized());
        }

        User user = userRepository.findByEmailIgnoreCase("lock@example.com").orElseThrow();
        assertThat(user.getFailedLoginAttempts()).isGreaterThanOrEqualTo(5);
        assertThat(user.getLockedUntil()).isNotNull();

        LoginRequest validLogin = new LoginRequest();
        validLogin.setEmail("lock@example.com");
        validLogin.setPassword("Password123");

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(validLogin)))
                .andExpect(status().isLocked());
    }
}
