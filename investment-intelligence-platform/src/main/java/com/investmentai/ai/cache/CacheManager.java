package com.investmentai.ai.cache;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;


@Component
@RequiredArgsConstructor
public class CacheManager {

    private final PromptCache promptCache;

    public Object getCachedResponse(String provider,
                                    String model,
                                    String prompt) {

        String key =
                promptCache.generateKey(provider, model, prompt);

        return promptCache.get(key);

    }

    public void cacheResponse(String provider,
                              String model,
                              String prompt,
                              Object response) {

        String key =
                promptCache.generateKey(provider, model, prompt);

        promptCache.save(key, response);

    }

}