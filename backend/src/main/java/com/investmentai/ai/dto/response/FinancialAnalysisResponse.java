package com.investmentai.ai.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FinancialAnalysisResponse {

    private String symbol;

    private String companyName;

    private String exchange;

    private Integer yearsAnalyzed;

    private BigDecimal revenue;

    private BigDecimal netIncome;

    private BigDecimal operatingIncome;

    private BigDecimal freeCashFlow;

    private BigDecimal totalAssets;

    private BigDecimal totalLiabilities;

    private BigDecimal shareholderEquity;

    private BigDecimal cash;

    private BigDecimal debt;

    private Double revenueGrowth;

    private Double earningsGrowth;

    private Double eps;

    private Double roe;

    private Double roa;

    private Double roic;

    private Double grossMargin;

    private Double operatingMargin;

    private Double netMargin;

    private Double currentRatio;

    private Double debtToEquity;

    private Double peRatio;

    private Double pbRatio;

    private Double pegRatio;

    private String financialSummary;

    private String profitabilityAnalysis;

    private String liquidityAnalysis;

    private String leverageAnalysis;

    private String valuationAnalysis;

    private String growthAnalysis;

    private String aiConclusion;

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

    public FinancialAnalysisResponse(String symbol, String companyName, String exchange, Integer yearsAnalyzed, BigDecimal revenue, BigDecimal netIncome, BigDecimal operatingIncome, BigDecimal freeCashFlow, BigDecimal totalAssets, BigDecimal totalLiabilities, BigDecimal shareholderEquity, BigDecimal cash, BigDecimal debt, Double revenueGrowth, Double earningsGrowth, Double eps, Double roe, Double roa, Double roic, Double grossMargin, Double operatingMargin, Double netMargin, Double currentRatio, Double debtToEquity, Double peRatio, Double pbRatio, Double pegRatio) {
        this.symbol = symbol;
        this.companyName = companyName;
        this.exchange = exchange;
        this.yearsAnalyzed = yearsAnalyzed;
        this.revenue = revenue;
        this.netIncome = netIncome;
        this.operatingIncome = operatingIncome;
        this.freeCashFlow = freeCashFlow;
        this.totalAssets = totalAssets;
        this.totalLiabilities = totalLiabilities;
        this.shareholderEquity = shareholderEquity;
        this.cash = cash;
        this.debt = debt;
        this.revenueGrowth = revenueGrowth;
        this.earningsGrowth = earningsGrowth;
        this.eps = eps;
        this.roe = roe;
        this.roa = roa;
        this.roic = roic;
        this.grossMargin = grossMargin;
        this.operatingMargin = operatingMargin;
        this.netMargin = netMargin;
        this.currentRatio = currentRatio;
        this.debtToEquity = debtToEquity;
        this.peRatio = peRatio;
        this.pbRatio = pbRatio;
        this.pegRatio = pegRatio;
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

        public String getExchange() {
                return exchange;
        }

        public void setExchange(String exchange) {
                this.exchange = exchange;
        }

        public Integer getYearsAnalyzed() {
                return yearsAnalyzed;
        }

        public void setYearsAnalyzed(Integer yearsAnalyzed) {
                this.yearsAnalyzed = yearsAnalyzed;
        }

        public BigDecimal getRevenue() {
                return revenue;
        }

        public void setRevenue(BigDecimal revenue) {
                this.revenue = revenue;
        }

        public BigDecimal getNetIncome() {
                return netIncome;
        }

        public void setNetIncome(BigDecimal netIncome) {
                this.netIncome = netIncome;
        }

        public BigDecimal getOperatingIncome() {
                return operatingIncome;
        }

        public void setOperatingIncome(BigDecimal operatingIncome) {
                this.operatingIncome = operatingIncome;
        }

        public BigDecimal getFreeCashFlow() {
                return freeCashFlow;
        }

        public void setFreeCashFlow(BigDecimal freeCashFlow) {
                this.freeCashFlow = freeCashFlow;
        }

        public BigDecimal getTotalAssets() {
                return totalAssets;
        }

        public void setTotalAssets(BigDecimal totalAssets) {
                this.totalAssets = totalAssets;
        }

        public BigDecimal getTotalLiabilities() {
                return totalLiabilities;
        }

        public void setTotalLiabilities(BigDecimal totalLiabilities) {
                this.totalLiabilities = totalLiabilities;
        }

        public BigDecimal getShareholderEquity() {
                return shareholderEquity;
        }       

        public void setShareholderEquity(BigDecimal shareholderEquity) {
                this.shareholderEquity = shareholderEquity;
        }

        public BigDecimal getCash() {
                return cash;
        }

        public void setCash(BigDecimal cash) {
                this.cash = cash;
        }

        public BigDecimal getDebt() {
                return debt;
        }

        public void setDebt(BigDecimal debt) {
                this.debt = debt;
        }

        public Double getRevenueGrowth() {
                return revenueGrowth;
        }

        public void setRevenueGrowth(Double revenueGrowth) {
                this.revenueGrowth = revenueGrowth;
        }

        public Double getEarningsGrowth() {
                return earningsGrowth;
        }

        public void setEarningsGrowth(Double earningsGrowth) {
                this.earningsGrowth = earningsGrowth;
        }

        public Double getEps() {
                return eps;
        }

        public void setEps(Double eps) {
                this.eps = eps;
        }

        public Double getRoe() {
                return roe;
        }

        public void setRoe(Double roe) {
                this.roe = roe;
        }

        public Double getRoa() {
                return roa;
        }

        public void setRoa(Double roa) {
                this.roa = roa;
        }

        public Double getRoic() {
                return roic;
        }       

        public void setRoic(Double roic) {
                this.roic = roic;
        }

        public Double getGrossMargin() {
                return grossMargin;
        }

        public void setGrossMargin(Double grossMargin) {
                this.grossMargin = grossMargin;
        }

        public Double getOperatingMargin() {
                return operatingMargin;
        }

        public void setOperatingMargin(Double operatingMargin) {
                this.operatingMargin = operatingMargin;
        }

        public Double getNetMargin() {
                return netMargin;
        }

        public void setNetMargin(Double netMargin) {
                this.netMargin = netMargin;
        }

        public Double getCurrentRatio() {
                return currentRatio;
        }

        public void setCurrentRatio(Double currentRatio) {
                this.currentRatio = currentRatio;
        }

        public Double getDebtToEquity() {
                return debtToEquity;
        }

        public void setDebtToEquity(Double debtToEquity) {
                this.debtToEquity = debtToEquity;
        }

        public Double getPeRatio() {
                return peRatio;
        }

        public void setPeRatio(Double peRatio) {
                this.peRatio = peRatio;
        }

        public Double getPbRatio() {
                return pbRatio;
        }       

        public void setPbRatio(Double pbRatio) {
                this.pbRatio = pbRatio;
        }       

        public Double getPegRatio() {
                return pegRatio;
        }       

        public void setPegRatio(Double pegRatio) {
                this.pegRatio = pegRatio;
        }

        public String getFinancialSummary() {
                return financialSummary;
        }

        public void setFinancialSummary(String financialSummary) {
                this.financialSummary = financialSummary;
        }

        public String getProfitabilityAnalysis() {
                return profitabilityAnalysis;
        }

        public void setProfitabilityAnalysis(String profitabilityAnalysis) {
                this.profitabilityAnalysis = profitabilityAnalysis;
        }

        public String getLiquidityAnalysis() {
                return liquidityAnalysis;
        }

        public void setLiquidityAnalysis(String liquidityAnalysis) {
                this.liquidityAnalysis = liquidityAnalysis;
        }

        public String getLeverageAnalysis() {
                return leverageAnalysis;
        }

        public void setLeverageAnalysis(String leverageAnalysis) {
                this.leverageAnalysis = leverageAnalysis;
        }

        public String getValuationAnalysis() {
                return valuationAnalysis;
        }

        public void setValuationAnalysis(String valuationAnalysis) {
                this.valuationAnalysis = valuationAnalysis;
        }

        public String getGrowthAnalysis() {
                return growthAnalysis;
        }

        public void setGrowthAnalysis(String growthAnalysis) {
                this.growthAnalysis = growthAnalysis;
        }

        public String getAiConclusion() {
                return aiConclusion;
        }

        public void setAiConclusion(String aiConclusion) {
                this.aiConclusion = aiConclusion;
        }

        public List<String> getStrengths() {
                return strengths;
        }

        public void setStrengths(List<String> strengths) {
                this.strengths = strengths;
        }

        public List<String> getWeaknesses() {
                return weaknesses;
        }

        public void setWeaknesses(List<String> weaknesses) {
                this.weaknesses = weaknesses;
        }

        public List<String> getOpportunities() {
                return opportunities;
        }

        public void setOpportunities(List<String> opportunities) {
                this.opportunities = opportunities;
        }

        public List<String> getRisks() {
                return risks;
        }

        public void setRisks(List<String> risks) {
                this.risks = risks;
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