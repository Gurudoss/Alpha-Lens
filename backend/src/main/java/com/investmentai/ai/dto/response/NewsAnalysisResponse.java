package com.investmentai.ai.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class NewsAnalysisResponse {

    private String symbol;

    private String companyName;

    private Integer articleCount;

    private Integer positiveNews;

    private Integer neutralNews;

    private Integer negativeNews;

    private String overallSentiment;

    private String summary;

    private String businessImpact;

    private String marketImpact;

    private String riskAnalysis;

    private String opportunityAnalysis;

    private String futureOutlook;

    private List<String> keyEvents;

    private List<String> majorRisks;

    private List<String> majorOpportunities;

    private List<String> importantHeadlines;

    private String provider;

    private String model;

    private Integer promptTokens;

    private Integer completionTokens;

    private Integer totalTokens;

    private Long responseTime;

    private LocalDateTime generatedAt;

    public NewsAnalysisResponse(String symbol, String companyName, Integer articleCount, Integer positiveNews, Integer neutralNews, Integer negativeNews, String overallSentiment, String summary, String businessImpact, String marketImpact, String riskAnalysis, String opportunityAnalysis, String futureOutlook, List<String> keyEvents, List<String> majorRisks, List<String> majorOpportunities, List<String> importantHeadlines) {
        this.symbol = symbol;
        this.companyName = companyName;
        this.articleCount = articleCount;
        this.positiveNews = positiveNews;
        this.neutralNews = neutralNews;
        this.negativeNews = negativeNews;
        this.overallSentiment = overallSentiment;
        this.summary = summary;
        this.businessImpact = businessImpact;
        this.marketImpact = marketImpact;
        this.riskAnalysis = riskAnalysis;
        this.opportunityAnalysis = opportunityAnalysis;
        this.futureOutlook = futureOutlook;
        this.keyEvents = keyEvents;
        this.majorRisks = majorRisks;
        this.majorOpportunities = majorOpportunities;
        this.importantHeadlines = importantHeadlines    ;
    }

    public String getSymbol() {
        return symbol;
    }

        public void setSymbol(String symbol) {
                this.symbol = symbol;
        }

        public String getCompanyName() {
                return companyName;
        }

        public void setCompanyName(String companyName) {
                this.companyName = companyName;
        }

        public Integer getArticleCount() {
                return articleCount;
        }

        public void setArticleCount(Integer articleCount) {
                this.articleCount = articleCount;
        }

        public Integer getPositiveNews() {
                return positiveNews;
        }

        public void setPositiveNews(Integer positiveNews) {
                this.positiveNews = positiveNews;
        }

        public Integer getNeutralNews() {
                return neutralNews;
        }

        public void setNeutralNews(Integer neutralNews) {
                this.neutralNews = neutralNews;
        }

        public Integer getNegativeNews() {
                return negativeNews;
        }

        public void setNegativeNews(Integer negativeNews) {
                this.negativeNews = negativeNews;
        }

        public String getOverallSentiment() {
                return overallSentiment;
        }

        public void setOverallSentiment(String overallSentiment) {
                this.overallSentiment = overallSentiment;
        }

        public String getSummary() {
                return summary;
        }

        public void setSummary(String summary) {
                this.summary = summary;
        }

        public String getBusinessImpact() {
                return businessImpact;
        }

        public void setBusinessImpact(String businessImpact) {
                this.businessImpact = businessImpact;
        }

        public String getMarketImpact() {
                return marketImpact;
        }

        public void setMarketImpact(String marketImpact) {
                this.marketImpact = marketImpact;
        }

        public String getRiskAnalysis() {
                return riskAnalysis;
        }

        public void setRiskAnalysis(String riskAnalysis) {
                this.riskAnalysis = riskAnalysis;
        }

        public String getOpportunityAnalysis() {
                return opportunityAnalysis;
        }

        public void setOpportunityAnalysis(String opportunityAnalysis) {
                this.opportunityAnalysis = opportunityAnalysis;
        }

        public String getFutureOutlook() {
                return futureOutlook;
        }

        public void setFutureOutlook(String futureOutlook) {
                this.futureOutlook = futureOutlook;
        }

        public List<String> getKeyEvents() {
                return keyEvents;
        }

        public void setKeyEvents(List<String> keyEvents) {
                this.keyEvents = keyEvents;
        }

        public List<String> getMajorRisks() {
                return majorRisks;
        }

        public void setMajorRisks(List<String> majorRisks) {
                this.majorRisks = majorRisks;
        }

        public List<String> getMajorOpportunities() {
                return majorOpportunities;
        }

        public void setMajorOpportunities(List<String> majorOpportunities) {
                this.majorOpportunities = majorOpportunities;
        }

        public List<String> getImportantHeadlines() {
                return importantHeadlines;
        }

        public void setImportantHeadlines(List<String> importantHeadlines) {
                this.importantHeadlines = importantHeadlines;
        }

        public String getProvider() {
                return provider;
        }

        public void setProvider(String provider) {
                this.provider = provider;
        }

        public String getModel() {
                return model;
        }

        public void setModel(String model) {
                this.model = model;
        }

        public Integer getPromptTokens() {
                return promptTokens;
        }

        public void setPromptTokens(Integer promptTokens) {
                this.promptTokens = promptTokens;
        }

        public Integer getCompletionTokens() {
                return completionTokens;
        }

        public void setCompletionTokens(Integer completionTokens) {
                this.completionTokens = completionTokens;
        }

        public Integer getTotalTokens() {
                return totalTokens;
        }

        public void setTotalTokens(Integer totalTokens) {
                this.totalTokens = totalTokens;
        }

        public Long getResponseTime() {
                return responseTime;
        }

        public void setResponseTime(Long responseTime) {
                this.responseTime = responseTime;
        }

        public LocalDateTime getGeneratedAt() {
                return generatedAt;
        }

        public void setGeneratedAt(LocalDateTime generatedAt) {
                this.generatedAt = generatedAt;
        }

        

}