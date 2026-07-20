package com.investmentai.ai.mapper;

import com.investmentai.ai.dto.response.NewsAnalysisResponse;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

@Component
public class NewsAnalysisMapper {

    public NewsAnalysisResponse map(

            String symbol,

            String companyName,

            Integer articleCount,

            Integer positiveNews,

            Integer neutralNews,

            Integer negativeNews,

            String overallSentiment,

            String summary,

            String businessImpact,

            String marketImpact,

            String riskAnalysis,

            String opportunityAnalysis,

            String futureOutlook,

            List<String> keyEvents,

            List<String> majorRisks,

            List<String> majorOpportunities,

            List<String> importantHeadlines,

            String provider,

            String model,

            Integer promptTokens,

            Integer completionTokens,

            Integer totalTokens,

            Long responseTime) {

        return NewsAnalysisResponse.builder()
                .symbol(symbol)
                .companyName(companyName)
                .articleCount(articleCount)
                .positiveNews(positiveNews)
                .neutralNews(neutralNews)
                .negativeNews(negativeNews)
                .overallSentiment(overallSentiment)
                .summary(summary)
                .businessImpact(businessImpact)
                .marketImpact(marketImpact)
                .riskAnalysis(riskAnalysis)
                .opportunityAnalysis(opportunityAnalysis)
                .futureOutlook(futureOutlook)
                .keyEvents(keyEvents)
                .majorRisks(majorRisks)
                .majorOpportunities(majorOpportunities)
                .importantHeadlines(importantHeadlines)
                .provider(provider)
                .model(model)
                .promptTokens(promptTokens)
                .completionTokens(completionTokens)
                .totalTokens(totalTokens)
                .responseTime(responseTime)
                .generatedAt(LocalDateTime.now())
                .build();
    }
}