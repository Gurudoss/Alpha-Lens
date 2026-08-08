package com.investmentai.ai.exception;

import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@Slf4j
@RestControllerAdvice
public class GlobalAIExceptionHandler {

    @ExceptionHandler(AIAuthenticationException.class)
    public ProblemDetail handleAuthentication(AIAuthenticationException ex) {

        log.error("AI Authentication Error", ex);

        ProblemDetail problem =
                ProblemDetail.forStatus(HttpStatus.UNAUTHORIZED);

        problem.setTitle("AI Authentication Failed");
        problem.setDetail(ex.getMessage());

        return problem;
    }

    @ExceptionHandler(AIRateLimitException.class)
    public ProblemDetail handleRateLimit(AIRateLimitException ex) {

        log.error("AI Rate Limit", ex);

        ProblemDetail problem =
                ProblemDetail.forStatus(HttpStatus.TOO_MANY_REQUESTS);

        problem.setTitle("AI Rate Limit Exceeded");
        problem.setDetail(ex.getMessage());

        return problem;
    }

    @ExceptionHandler(AITimeoutException.class)
    public ProblemDetail handleTimeout(AITimeoutException ex) {

        log.error("AI Timeout", ex);

        ProblemDetail problem =
                ProblemDetail.forStatus(HttpStatus.REQUEST_TIMEOUT);

        problem.setTitle("AI Request Timeout");
        problem.setDetail(ex.getMessage());

        return problem;
    }

    @ExceptionHandler(AIUnavailableException.class)
    public ProblemDetail handleUnavailable(AIUnavailableException ex) {

        log.error("AI Provider Unavailable", ex);

        ProblemDetail problem =
                ProblemDetail.forStatus(HttpStatus.SERVICE_UNAVAILABLE);

        problem.setTitle("AI Service Unavailable");
        problem.setDetail(ex.getMessage());

        return problem;
    }

    @ExceptionHandler(AIConfigurationException.class)
    public ProblemDetail handleConfiguration(AIConfigurationException ex) {

        log.error("AI Configuration Error", ex);

        ProblemDetail problem =
                ProblemDetail.forStatus(HttpStatus.INTERNAL_SERVER_ERROR);

        problem.setTitle("AI Configuration Error");
        problem.setDetail(ex.getMessage());

        return problem;
    }

    @ExceptionHandler(AIParsingException.class)
    public ProblemDetail handleParsing(AIParsingException ex) {

        log.error("AI Parsing Error", ex);

        ProblemDetail problem =
                ProblemDetail.forStatus(HttpStatus.INTERNAL_SERVER_ERROR);

        problem.setTitle("AI Parsing Error");
        problem.setDetail(ex.getMessage());

        return problem;
    }

    @ExceptionHandler(AIResponseException.class)
    public ProblemDetail handleResponse(AIResponseException ex) {

        log.error("AI Response Error", ex);

        ProblemDetail problem =
                ProblemDetail.forStatus(HttpStatus.BAD_GATEWAY);

        problem.setTitle("Invalid AI Response");
        problem.setDetail(ex.getMessage());

        return problem;
    }

    @ExceptionHandler(AIValidationException.class)
    public ProblemDetail handleValidation(AIValidationException ex) {

        log.error("AI Validation Error", ex);

        ProblemDetail problem =
                ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);

        problem.setTitle("AI Validation Failed");
        problem.setDetail(ex.getMessage());

        return problem;
    }

    @ExceptionHandler(PromptException.class)
    public ProblemDetail handlePrompt(PromptException ex) {

        log.error("Prompt Error", ex);

        ProblemDetail problem =
                ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);

        problem.setTitle("Prompt Error");
        problem.setDetail(ex.getMessage());

        return problem;
    }

    @ExceptionHandler(TokenLimitExceededException.class)
    public ProblemDetail handleToken(TokenLimitExceededException ex) {

        log.error("Token Limit Exceeded", ex);

        ProblemDetail problem =
                ProblemDetail.forStatus(HttpStatus.BAD_REQUEST);

        problem.setTitle("Token Limit Exceeded");
        problem.setDetail(ex.getMessage());

        return problem;
    }

    @ExceptionHandler(AIProviderException.class)
    public ProblemDetail handleProvider(AIProviderException ex) {

        log.error("AI Provider Error", ex);

        ProblemDetail problem =
                ProblemDetail.forStatus(HttpStatus.BAD_GATEWAY);

        problem.setTitle("AI Provider Error");
        problem.setDetail(ex.getMessage());

        return problem;
    }

    @ExceptionHandler(AIException.class)
    public ProblemDetail handleAI(AIException ex) {

        log.error("AI Error", ex);

        ProblemDetail problem =
                ProblemDetail.forStatus(HttpStatus.INTERNAL_SERVER_ERROR);

        problem.setTitle("AI Error");
        problem.setDetail(ex.getMessage());

        return problem;
    }

    @ExceptionHandler(Exception.class)
    public ProblemDetail handleUnknown(Exception ex) {

        log.error("Unexpected Error", ex);

        ProblemDetail problem =
                ProblemDetail.forStatus(HttpStatus.INTERNAL_SERVER_ERROR);

        problem.setTitle("Internal Server Error");
        problem.setDetail("An unexpected error occurred.");

        return problem;
    }

}