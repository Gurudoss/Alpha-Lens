package com.investmentai.company.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;

@Getter
@Setter
@ConfigurationProperties(prefix = "company")
public class CompanyProperties {

    private String defaultCountry;

    private String defaultExchange;

    private boolean refreshEnabled;

    private String refreshCron;

    private long cacheTtl;
}