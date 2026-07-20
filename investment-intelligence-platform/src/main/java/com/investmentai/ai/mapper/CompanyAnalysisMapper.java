package com.investmentai.ai.mapper;

import com.investmentai.ai.dto.response.CompanyAnalysisResponse;
import org.springframework.stereotype.Component;
import java.util.List;

@Component
public class CompanyAnalysisMapper {

    public CompanyAnalysisResponse map(

            String summary,

            List<String> strengths,

            List<String> weaknesses,

            List<String> opportunities,

            List<String> risks,

            String recommendation,

            double confidenceScore) {

        return CompanyAnalysisResponse.builder()
                .summary(summary)
                .strengths(strengths)
                .weaknesses(weaknesses)
                .opportunities(opportunities)
                .risks(risks)
                .recommendation(recommendation)
                .confidenceScore(confidenceScore)
                .build();

    }

}