package com.investmentai.ai.service.impl;

import com.investmentai.ai.service.NewsSummaryService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Slf4j
@Service
public class NewsSummaryServiceImpl implements NewsSummaryService {

    @Override
    public void summarizeLatestNews() {
        log.info("Summarizing latest news...");
    }
}