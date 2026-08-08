package com.investmentai.ai.dto.response;

import lombok.Data;
import lombok.Builder;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.util.List;
import java.time.LocalDateTime;
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CompanyAnalysisResponse {

    private String symbol;
    private String companyName;
    private String exchange;
    private String sector;
    private String industry;
    private String marketCap;
    private String summary;
    private String financialAnalysis;
    private String newsAnalysis;
    private String riskAnalysis;
    private String opportunityAnalysis;
    private String recommendation;
    private double confidenceScore;

    private List<String> strengths;
    private List<String> weaknesses;
    private List<String> opportunities;
    private List<String> risks;

    private String provider;
    private String model;

    private Integer promptTokens;
    private Integer completionTokens;
    private Integer totalTokens;

    private Long responseTime;

    private LocalDateTime generatedAt;

    public CompanyAnalysisResponse(String summary, List<String> strengths, List<String> weaknesses, List<String> opportunities, List<String> risks, String recommendation, double confidenceScore,Integer promptTokens, Integer completionTokens, Integer totalTokens, Long responseTime, LocalDateTime generatedAt, String provider, String model) {
        this.summary = summary;
        this.strengths = strengths;
        this.weaknesses = weaknesses;
        this.opportunities = opportunities;
        this.risks = risks;
        this.recommendation = recommendation;
        this.confidenceScore = confidenceScore;
        this.promptTokens = promptTokens;
        this.completionTokens = completionTokens;
        this.totalTokens = totalTokens;
        this.responseTime = responseTime;
        this.generatedAt = generatedAt;
        this.provider = provider;
        this.model = model;
        
    }

        public String getSummary() {
        return summary;}

        public void setSummary(String summary) {
        this.summary = summary;
        }

        public List<String> getStrengths() {
        return strengths;}

        public void setStrengths(List<String> strengths) {
        this.strengths = strengths;}

        public List<String> getWeaknesses() {
        return weaknesses;}

        public void setWeaknesses(List<String> weaknesses) {
        this.weaknesses = weaknesses;}

        public List<String> getOpportunities() {
        return opportunities;}

        public void setOpportunities(List<String> opportunities) {
        this.opportunities = opportunities;}

        public List<String> getRisks() {
        return risks;}

        public void setRisks(List<String> risks) {
        this.risks = risks;}

        public String getRecommendation() {
        return recommendation;}

        public void setRecommendation(String recommendation) {
        this.recommendation = recommendation;}

        public double getConfidenceScore() {
        return confidenceScore;}

        public void setConfidenceScore(double confidenceScore) {
        this.confidenceScore = confidenceScore;}

        public String getProvider() {
        return provider;}

        public void setProvider(String provider) {
        this.provider = provider;}

        public String getModel() {
        return model;}

        public void setModel(String model) {
        this.model = model;}

        public Integer getPromptTokens() {
        return promptTokens;}

        public void setPromptTokens(Integer promptTokens) {
        this.promptTokens=promptTokens;}

        public Integer getCompletionTokens() {
        return completionTokens;}

        public void setCompletionTokens(Integer completionTokens) {
        this.completionTokens=completionTokens;}

        public Integer getTotalTokens() {
        return totalTokens;}

        public void setTotalTokens(Integer totalTokens) {
        this.totalTokens = totalTokens;}

        public Long getResponseTime() {
        return responseTime;}   

        public void setResponseTime(Long responseTime) {
        this.responseTime = responseTime;}

        public LocalDateTime getGeneratedAt() {
        return generatedAt;}

        public void setGeneratedAt(LocalDateTime generatedAt) {
        this.generatedAt = generatedAt;}
}