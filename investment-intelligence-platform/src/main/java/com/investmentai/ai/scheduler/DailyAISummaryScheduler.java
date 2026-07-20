package com.investmentai.ai.scheduler;

import com.investmentai.ai.service.DailyAISummaryService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class DailyAISummaryScheduler {

    private final DailyAISummaryService dailyAISummaryService;

    @Scheduled(cron = "${scheduler.daily-ai-summary-cron:0 0 4 * * *}")
    public void generateDailySummary() {

        long startTime = System.currentTimeMillis();

        log.info("========== Daily AI Summary Started ==========");

        try {

            dailyAISummaryService.generateDailySummary();

            log.info("Daily AI Summary generated successfully.");

        } catch (Exception ex) {

            log.error("Daily AI Summary scheduler failed.", ex);

        } finally {

            long duration = System.currentTimeMillis() - startTime;

            log.info(
                    "========== Daily AI Summary Finished ({} ms) ==========",
                    duration
            );

        }

    }

}