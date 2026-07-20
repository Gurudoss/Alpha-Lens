package com.investmentai.ai.scheduler;

import com.investmentai.ai.service.CompanyAnalysisService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Slf4j
@Component
@RequiredArgsConstructor
public class CompanyAnalysisScheduler {

    private final CompanyAnalysisService companyAnalysisService;

    @Scheduled(cron = "${scheduler.company-analysis-cron:0 0 2 * * *}")
    public void analyzeCompanies() {

        long startTime = System.currentTimeMillis();

        log.info("========== Company Analysis Started ==========");

        try {

            companyAnalysisService.analyzeCompanies();

            log.info("Company analysis completed successfully.");

        } catch (Exception ex) {

            log.error("Company analysis scheduler failed.", ex);

        } finally {

            long duration = System.currentTimeMillis() - startTime;

            log.info(
                    "========== Company Analysis Finished ({} ms) ==========",
                    duration
            );

        }

    }

}