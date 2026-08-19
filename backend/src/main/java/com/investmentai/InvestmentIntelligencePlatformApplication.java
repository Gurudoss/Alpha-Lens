package com.investmentai;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication(scanBasePackages = "com.investmentai.auth")
@EntityScan(basePackages = "com.investmentai.auth.entity")
@EnableJpaRepositories(basePackages = "com.investmentai.auth.repository")
public class InvestmentIntelligencePlatformApplication {

    public static void main(String[] args) {
        SpringApplication.run(
                InvestmentIntelligencePlatformApplication.class,
                args
        );
    }
}