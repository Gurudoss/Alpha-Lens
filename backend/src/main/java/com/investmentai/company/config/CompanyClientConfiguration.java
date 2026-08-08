package com.investmentai.company.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;

@Configuration
public class CompanyClientConfiguration {

    @Bean
    public RestClient companyRestClient() {
        return RestClient.builder().build();
    }
}