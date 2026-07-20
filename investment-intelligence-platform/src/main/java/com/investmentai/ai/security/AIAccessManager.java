package com.investmentai.ai.security;

import org.springframework.stereotype.Component;

@Component
public class AIAccessManager {

    public boolean canChat() {

        return true;

    }

    public boolean canAnalyzeCompany() {

        return true;

    }

    public boolean canAnalyzePortfolio() {

        return true;

    }

    public boolean canGenerateReports() {

        return true;

    }

}