package com.investmentai.ai.advisor;

import org.springframework.stereotype.Component;

@Component
public class PortfolioAdvisor {

    public String analyzeDiversification(

            int companies,

            int sectors,

            double concentration) {

        if(companies<5){

            return "Portfolio is under-diversified.";

        }

        if(sectors<3){

            return "Increase sector diversification.";

        }

        if(concentration>40){

            return "Reduce concentration risk.";

        }

        return "Portfolio diversification is healthy.";

    }

}