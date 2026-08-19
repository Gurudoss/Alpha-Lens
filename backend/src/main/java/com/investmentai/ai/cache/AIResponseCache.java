package com.investmentai.ai.cache;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Component;

import java.time.Duration;
import lombok.extern.slf4j.Slf4j;

@Slf4j
//@Component
@RequiredArgsConstructor
public class AIResponseCache {

    private final RedisTemplate<String, Object> redisTemplate;

    @Value("${ai.cache.ttl-hours:24}")
    private long ttlHours;

    public void save(String key, Object value) {

        redisTemplate.opsForValue()
                .set(key, value, Duration.ofHours(ttlHours));

        log.debug("AI Cache SAVE : {}", key);

    }

    public Object get(String key) {

        Object value = redisTemplate.opsForValue().get(key);

        if (value != null) {
            log.debug("AI Cache HIT : {}", key);
        } else {
            log.debug("AI Cache MISS : {}", key);
        }

        return value;

    }

    public boolean exists(String key) {

        return Boolean.TRUE.equals(redisTemplate.hasKey(key));

    }

    public void delete(String key) {

        redisTemplate.delete(key);

        log.debug("AI Cache DELETE : {}", key);

    }

}