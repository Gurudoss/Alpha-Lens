package com.investmentai.ai.scheduler;

import com.investmentai.ai.service.NewsSummaryService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class NewsSummaryScheduler {

    private final NewsSummaryService newsSummaryService;

    @Scheduled(cron = "${scheduler.news-summary-cron:0 0 * * * *}")
    public void summarizeLatestNews() {

        long startTime = System.currentTimeMillis();

        log.info("========== News Summary Started ==========");

        try {

            newsSummaryService.summarizeLatestNews();

            log.info("News Summary completed successfully.");

        } catch (Exception ex) {

            log.error("News Summary scheduler failed.", ex);

        } finally {

            long duration = System.currentTimeMillis() - startTime;

            log.info(
                    "========== News Summary Finished ({} ms) ==========",
                    duration
            );

        }

    }

}