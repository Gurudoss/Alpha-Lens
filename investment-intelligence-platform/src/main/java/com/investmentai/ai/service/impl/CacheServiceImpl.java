package com.investmentai.ai.service.impl;

import com.investmentai.ai.service.CacheService;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.Optional;
import lombok.extern.slf4j.Slf4j;


@Slf4j
@Service
public class CacheServiceImpl implements CacheService {

    private final StringRedisTemplate redisTemplate;

    public CacheServiceImpl(StringRedisTemplate redisTemplate) {
        this.redisTemplate = redisTemplate;
    }

    @Override
    public void put(String key,
                    String value,
                    Duration ttl) {

        redisTemplate.opsForValue()
                .set(key, value, ttl);
    }

    @Override
    public Optional<String> get(String key) {

        return Optional.ofNullable(
                redisTemplate.opsForValue().get(key)
        );
    }

    @Override
    public boolean exists(String key) {

        Boolean exists = redisTemplate.hasKey(key);

        return Boolean.TRUE.equals(exists);
    }

    @Override
    public void evict(String key) {

        redisTemplate.delete(key);
    }

    @Override
public void refreshCache() {
    log.info("Refreshing AI cache...");
}

}