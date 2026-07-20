package com.investmentai.ai.cache;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

@Component
@RequiredArgsConstructor
public class PromptCache {

    private final AIResponseCache cache;

    public String generateKey(String provider,
                              String model,
                              String prompt) {

        return provider
                + ":"
                + model
                + ":"
                + sha256(prompt);

    }

    public Object get(String key) {

        return cache.get(key);

    }

    public void save(String key,
                     Object value) {

        cache.save(key, value);

    }

    private String sha256(String text) {

        try {

            MessageDigest digest =
                    MessageDigest.getInstance("SHA-256");

            byte[] hash =
                    digest.digest(text.getBytes(StandardCharsets.UTF_8));

            StringBuilder builder = new StringBuilder();

            for (byte b : hash) {

                builder.append(String.format("%02x", b));

            }

            return builder.toString();

        } catch (NoSuchAlgorithmException e) {

            throw new RuntimeException("Unable to generate cache key", e);

        }

    }

}