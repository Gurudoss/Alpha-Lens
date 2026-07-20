package com.investmentai.ai.service.impl;

import com.investmentai.ai.service.PortfolioAnalysisService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Slf4j
@Service
public class PortfolioAnalysisServiceImpl implements PortfolioAnalysisService {

    @Override
    public void analyzePortfolios() {
        log.info("Running portfolio analysis...");
    }
}