package com.investmentai.ai.dto.request;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AIRequest {

    private String prompt;
    private String provider;
    private String model;

}