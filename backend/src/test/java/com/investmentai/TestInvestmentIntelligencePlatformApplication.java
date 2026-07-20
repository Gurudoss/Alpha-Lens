package com.investmentai;

import org.springframework.boot.SpringApplication;

public class TestInvestmentIntelligencePlatformApplication {

	public static void main(String[] args) {
		SpringApplication.from(InvestmentIntelligencePlatformApplication::main).with(TestcontainersConfiguration.class).run(args);
	}

}
