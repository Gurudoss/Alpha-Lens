package com.investmentai.ai.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.client.JdkClientHttpRequestFactory;
import org.springframework.web.client.RestClient;

import java.net.http.HttpClient;
import java.time.Duration;

@Configuration
public class AIConfiguration {

    @Bean
    public HttpClient aiHttpClient(AIProperties properties) {

        return HttpClient.newBuilder()
                .version(HttpClient.Version.HTTP_2)
                .followRedirects(HttpClient.Redirect.NORMAL)
                .connectTimeout(
                        Duration.ofSeconds(
                                properties.getConnectionTimeout()))
                .build();
    }

    @Bean
    public JdkClientHttpRequestFactory aiRequestFactory(
            HttpClient httpClient,
            AIProperties properties) {

        JdkClientHttpRequestFactory factory =
                new JdkClientHttpRequestFactory(httpClient);

        factory.setReadTimeout(
                Duration.ofSeconds(
                        properties.getReadTimeout()));

        return factory;
    }

    @Bean
    public RestClient.Builder restClientBuilder(
            JdkClientHttpRequestFactory requestFactory) {

        return RestClient.builder()
                .requestFactory(requestFactory)
                .defaultHeader(
                        HttpHeaders.CONTENT_TYPE,
                        MediaType.APPLICATION_JSON_VALUE)
                .defaultHeader(
                        HttpHeaders.ACCEPT,
                        MediaType.APPLICATION_JSON_VALUE);

    }

}