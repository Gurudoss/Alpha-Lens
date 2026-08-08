package com.investmentai.ai.scheduler;

import com.investmentai.ai.service.PortfolioAnalysisService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class PortfolioAnalysisScheduler {

    private final PortfolioAnalysisService portfolioAnalysisService;
    
    @Scheduled(cron = "${scheduler.portfolio-analysis-cron:0 30 3 * * *}")
    public void analyzePortfolios() {

        long startTime = System.currentTimeMillis();

        log.info("========== Portfolio Analysis Started ==========");

        try {

            portfolioAnalysisService.analyzePortfolios();

            log.info("Portfolio analysis completed successfully.");

        } catch (Exception ex) {

            log.error("Portfolio analysis scheduler failed.", ex);

        } finally {

            long duration = System.currentTimeMillis() - startTime;

            log.info(
                    "========== Portfolio Analysis Finished ({} ms) ==========",
                    duration
            );

        }

    }

}