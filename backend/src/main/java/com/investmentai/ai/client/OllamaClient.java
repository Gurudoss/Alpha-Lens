package com.investmentai.ai.client;

import com.investmentai.ai.config.AIProperties;
import com.investmentai.ai.exception.AIProviderException;
import com.investmentai.ai.exception.AITimeoutException;
import com.investmentai.ai.exception.AIUnavailableException;
import com.investmentai.ai.exception.AIAuthenticationException;
import com.investmentai.ai.exception.AIRateLimitException;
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
public class OllamaClient implements AIClient {

    private final RestClient restClient;
    private final AIProperties.Provider properties;

    public OllamaClient(RestClient.Builder builder,
                        AIProperties aiProperties) {

        this.properties = aiProperties.getOllama();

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

        log.info("Sending request to Ollama. Model={}",
                properties.getModel());

        Map<String, Object> requestBody = Map.of(
                "model", properties.getModel(),
                "prompt", request.getPrompt(),
                "stream", false
        );

        String result = execute(
                restClient.post()
                        .uri("/api/completions"),
                requestBody
        );

        return AIResponse.builder()
                .response(result)
                .success(true)
                .build();

    }

    public List<?> listModels() {

        try {

            return restClient.get()
                    .uri("/api/tags")
                    .retrieve()
                    .body(List.class);

        } catch (Exception ex) {

            throw new AIProviderException(
                    "Unable to retrieve Ollama models.",
                    ex);

        }

    }

    public boolean pullModel(String model) {

        try {

            Map<String, Object> request = Map.of(
                    "name", model
            );

            restClient.post()
                    .uri("/api/pull")
                    .body(request)
                    .retrieve()
                    .toBodilessEntity();

            return true;

        } catch (Exception ex) {

            throw new AIProviderException(
                    "Unable to pull Ollama model.",
                    ex);

        }

    }

    public boolean healthCheck() {

        try {

            restClient.get()
                    .uri("/api/tags")
                    .retrieve()
                    .toBodilessEntity();

            return true;

        } catch (Exception ex) {

            log.warn("Ollama health check failed.", ex);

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

            log.error("Ollama HTTP Error {}",
                    ex.getStatusCode().value(),
                    ex);

            switch (ex.getStatusCode().value()) {

                case 404 ->
                        throw new AIProviderException(
                                "Ollama endpoint not found.",
                                ex);

                case 500, 502, 503, 504 ->
                        throw new AIUnavailableException(
                                "Ollama service unavailable.",
                                ex);

                default ->
                        throw new AIProviderException(
                                "Ollama request failed.",
                                ex);

            }

        } catch (ResourceAccessException ex) {

            throw new AITimeoutException(
                    "Unable to connect to Ollama.",
                    ex);

        } catch (Exception ex) {

            throw new AIProviderException(
                    "Unexpected Ollama error.",
                    ex);

        }

    }

}