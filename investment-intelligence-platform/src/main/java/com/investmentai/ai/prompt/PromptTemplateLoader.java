package com.investmentai.ai.prompt;

import lombok.extern.slf4j.Slf4j;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

@Slf4j
@Component
public class PromptTemplateLoader {

    public String load(String templateName) {

        try {

            ClassPathResource resource =
                    new ClassPathResource(
                            "prompts/" + templateName + ".txt"
                    );

            byte[] bytes =
                    resource.getInputStream().readAllBytes();

            return new String(bytes, StandardCharsets.UTF_8);

        } catch (IOException ex) {

            log.error("Unable to load prompt template {}", templateName, ex);

            throw new RuntimeException(
                    "Prompt template not found : " + templateName
            );
        }

    }

}