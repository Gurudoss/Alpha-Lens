package com.investmentai.ai.scheduler;

import com.investmentai.ai.service.CacheService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class CacheRefreshScheduler {

    private final CacheService cacheService;

    @Scheduled(cron = "${scheduler.cache-refresh-cron:0 */30 * * * *}")
    public void refreshCache() {

        long startTime = System.currentTimeMillis();

        log.info("========== AI Cache Refresh Started ==========");

        try {

            cacheService.refreshCache();

            log.info("AI Cache refreshed successfully.");

        } catch (Exception ex) {

            log.error("AI Cache refresh failed.", ex);

        } finally {

            long duration = System.currentTimeMillis() - startTime;

            log.info(
                    "========== AI Cache Refresh Finished ({} ms) ==========",
                    duration
            );

        }

    }

}