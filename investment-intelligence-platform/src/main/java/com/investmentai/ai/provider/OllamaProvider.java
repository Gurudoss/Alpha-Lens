package com.investmentai.ai.provider;

import com.investmentai.ai.config.AIProperties;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.util.Map;

@Component
public class OllamaProvider implements AIProvider {

    private final RestClient restClient;
    private final AIProperties properties;

    public OllamaProvider(RestClient restClient,
                          AIProperties properties) {

        this.restClient = restClient;
        this.properties = properties;
    }

    @Override
    public String getProviderName() {
        return "OLLAMA";
    }

    @Override
    public String chat(String prompt) {

        Map<String, Object> body = Map.of(
                "model", properties.getOllama().getModel(),
                "prompt", prompt,
                "stream", false
        );

        return restClient.post()
                .uri("/api/generate")
                .contentType(MediaType.APPLICATION_JSON)
                .body(body)
                .retrieve()
                .body(String.class);
    }

    @Override
    public String summarize(String text) {

        return chat("""
                Summarize the following text.

                %s
                """.formatted(text));
    }

    @Override
    public String analyze(String prompt) {

        return chat(prompt);
    }

    @Override
    public boolean isAvailable() {
        return true;
    }
}