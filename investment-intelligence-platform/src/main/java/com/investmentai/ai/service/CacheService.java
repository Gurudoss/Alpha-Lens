package com.investmentai.ai.service;

import java.time.Duration;
import java.util.Optional;

public interface CacheService {

    /**
     * Save value in cache.
     */
    void put(String key,
             String value,
             Duration ttl);

    /**
     * Read cached value.
     */
    Optional<String> get(String key);

    /**
     * Check cache.
     */
    boolean exists(String key);

    /**
     * Remove cache.
     */
    void evict(String key);

    void refreshCache();

}