package com.investmentai.ai.exception;

public class TokenLimitExceededException extends AIException {

    public TokenLimitExceededException(String message) {
        super(message);
    }

    public TokenLimitExceededException(String message, Throwable cause) {
        super(message, cause);
    }

}