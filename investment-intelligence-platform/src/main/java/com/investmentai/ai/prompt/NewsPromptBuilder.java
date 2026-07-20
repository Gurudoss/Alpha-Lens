package com.investmentai.ai.prompt;
import com.investmentai.ai.dto.request.NewsAnalysisRequest;
import org.springframework.stereotype.Component;
import com.investmentai.ai.dto.request.AIRequest;

@Component
public class NewsPromptBuilder implements PromptBuilder {

    public String build(NewsAnalysisRequest request) {

    StringBuilder prompt = new StringBuilder();

    prompt.append("""
            You are a professional financial news analyst.

            Analyze the latest news for the company.

            Summarize the important news.

            Determine the overall sentiment.

            Explain market impact.

            Identify risks and opportunities.

            Provide a future outlook.
            """);

    prompt.append("\n\nSymbol: ").append(request.symbol());

    prompt.append("\nCompany Name: ").append(request.companyName());

    prompt.append("\nExchange: ").append(request.exchange());

    prompt.append("\nDays: ").append(request.days());

    prompt.append("\nMax Articles: ").append(request.maxArticles());

    prompt.append("\nSummarize: ").append(request.summarize());

    prompt.append("\nSentiment Analysis: ").append(request.sentiment());

    prompt.append("\nRisk Analysis: ").append(request.riskAnalysis());

    prompt.append("\nOpportunity Analysis: ").append(request.opportunityAnalysis());

    prompt.append("\nTimeline: ").append(request.timeline());

    prompt.append("\nProvider: ").append(request.provider());

    prompt.append("\nModel: ").append(request.model());

    return prompt.toString();
}

@Override
    public String buildPrompt(AIRequest request) {
        return "...";
    }

}