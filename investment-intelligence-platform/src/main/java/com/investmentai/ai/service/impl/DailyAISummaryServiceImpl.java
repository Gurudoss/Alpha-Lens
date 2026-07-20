package com.investmentai.ai.service.impl;

import com.investmentai.ai.service.DailyAISummaryService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Slf4j
@Service
public class DailyAISummaryServiceImpl implements DailyAISummaryService {

    @Override
    public void generateDailySummary() {
        log.info("Generating daily AI summary...");
    }

}