package com.investmentai.ai.client;

import com.investmentai.ai.config.AIProperties;
import com.investmentai.ai.exception.AIAuthenticationException;
import com.investmentai.ai.exception.AIProviderException;
import com.investmentai.ai.exception.AIRateLimitException;
import com.investmentai.ai.exception.AITimeoutException;
import com.investmentai.ai.exception.AIUnavailableException;
import com.investmentai.ai.dto.request.AIRequest;
import com.investmentai.ai.dto.response.AIResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;

import java.util.List;
import java.util.Map;

@Slf4j
@Component
public class ClaudeClient implements AIClient {

    private final RestClient restClient;
    private final AIProperties.Provider properties;

    public ClaudeClient(RestClient.Builder builder,
                        AIProperties aiProperties) {

        this.properties = aiProperties.getClaude();

        this.restClient = builder
                .baseUrl(properties.getBaseUrl())
                .defaultHeader(HttpHeaders.CONTENT_TYPE,
                        MediaType.APPLICATION_JSON_VALUE)
                .defaultHeader(HttpHeaders.ACCEPT,
                        MediaType.APPLICATION_JSON_VALUE)
                .defaultHeader("x-api-key",
                        properties.getApiKey())
                .defaultHeader("anthropic-version",
                        "2023-06-01")
                .build();
    }

    @Override
public AIResponse chat(AIRequest request) {

        log.info("Sending request to Claude. Model={}",
                properties.getModel());

        Map<String, Object> requestBody = Map.of(
                "model", properties.getModel(),
                "max_tokens", 4096,
                "messages", List.of(
                        Map.of(
                                "role", "user",
                                "content", request.getPrompt()
                        )
                )
        );

        String result = execute(
                restClient.post()
                        .uri("/v1/complete"),
                requestBody
        );

        return AIResponse.builder()
                .response(result)
                .success(true)
                .build();
    }

    public boolean healthCheck() {

        try {

            restClient.get()
                    .uri("/v1/models")
                    .retrieve()
                    .toBodilessEntity();

            return true;

        } catch (Exception ex) {

            log.warn("Claude health check failed.", ex);

            return false;
        }

    }

    private String execute(RestClient.RequestBodySpec request,
                           Object body) {

        try {

            return request
                    .body(body)
                    .retrieve()
                    .body(String.class);

        } catch (RestClientResponseException ex) {

            log.error("Claude HTTP Error {}",
                    ex.getStatusCode().value(),
                    ex);

            switch (ex.getStatusCode().value()) {

                case 400 ->
                        throw new AIProviderException(
                                "Invalid Claude request.",
                                ex);

                case 401 ->
                        throw new AIAuthenticationException(
                                "Invalid Claude API Key.",
                                ex);

                case 403 ->
                        throw new AIAuthenticationException(
                                "Claude access denied.",
                                ex);

                case 404 ->
                        throw new AIProviderException(
                                "Claude endpoint not found.",
                                ex);

                case 408 ->
                        throw new AITimeoutException(
                                "Claude request timeout.",
                                ex);

                case 429 ->
                        throw new AIRateLimitException(
                                "Claude rate limit exceeded.",
                                ex);

                case 500, 502, 503, 504 ->
                        throw new AIUnavailableException(
                                "Claude service unavailable.",
                                ex);

                default ->
                        throw new AIProviderException(
                                "Claude request failed.",
                                ex);
            }

        } catch (ResourceAccessException ex) {

            throw new AITimeoutException(
                    "Unable to connect to Claude.",
                    ex);

        } catch (Exception ex) {

            throw new AIProviderException(
                    "Unexpected Claude error.",
                    ex);

        }

    }

}