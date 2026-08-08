package com.investmentai.ai.exception;

public class PromptException extends AIException {

    public PromptException(String message) {
        super(message);
    }

    public PromptException(String message, Throwable cause) {
        super(message, cause);
    }

}