package com.investmentai.ai.provider;

public interface AIProvider {

    String getProviderName();

    String chat(String prompt);

    String summarize(String text);

    String analyze(String prompt);

    boolean isAvailable();
}   