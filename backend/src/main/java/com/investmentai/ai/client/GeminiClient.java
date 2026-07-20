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
public class GeminiClient implements AIClient {

    private final RestClient restClient;
    private final AIProperties.Provider properties;

    public GeminiClient(RestClient.Builder builder,
                        AIProperties aiProperties) {

        this.properties = aiProperties.getGemini();

        this.restClient = builder
                .baseUrl(properties.getBaseUrl())
                .defaultHeader(
                        HttpHeaders.CONTENT_TYPE,
                        MediaType.APPLICATION_JSON_VALUE)
                .defaultHeader(
                        HttpHeaders.ACCEPT,
                        MediaType.APPLICATION_JSON_VALUE)
                .build();
    }

    @Override
public AIResponse chat(AIRequest request) {

        log.info("Sending request to Gemini. Model={}", properties.getModel());

        Map<String, Object> requestBody = Map.of(
                "contents",
                List.of(
                        Map.of(
                                "parts",
                                List.of(
                                        Map.of(
                                                "text",
                                                request.getPrompt()
                                        )
                                )
                        )
                )
        );

        String result = execute(
                restClient.post()
                        .uri("/v1beta/engines/" + properties.getModel() + "/completions"),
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
                    .uri(uriBuilder ->
                            uriBuilder.path("/v1beta/models")
                                    .queryParam("key", properties.getApiKey())
                                    .build())
                    .retrieve()
                    .toBodilessEntity();

            return true;

        } catch (Exception ex) {

            log.warn("Gemini health check failed.", ex);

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

            log.error("Gemini HTTP Error {}", ex.getStatusCode().value(), ex);

            switch (ex.getStatusCode().value()) {

                case 400 ->
                        throw new AIProviderException(
                                "Invalid Gemini request.",
                                ex);

                case 401 ->
                        throw new AIAuthenticationException(
                                "Invalid Gemini API Key.",
                                ex);

                case 403 ->
                        throw new AIAuthenticationException(
                                "Gemini access denied.",
                                ex);

                case 404 ->
                        throw new AIProviderException(
                                "Gemini endpoint not found.",
                                ex);

                case 408 ->
                        throw new AITimeoutException(
                                "Gemini request timeout.",
                                ex);

                case 429 ->
                        throw new AIRateLimitException(
                                "Gemini rate limit exceeded.",
                                ex);

                case 500, 502, 503, 504 ->
                        throw new AIUnavailableException(
                                "Gemini service unavailable.",
                                ex);

                default ->
                        throw new AIProviderException(
                                "Gemini request failed.",
                                ex);
            }

        } catch (ResourceAccessException ex) {

            throw new AITimeoutException(
                    "Unable to connect to Gemini.",
                    ex);

        } catch (Exception ex) {

            throw new AIProviderException(
                    "Unexpected Gemini error.",
                    ex);

        }

    }

}