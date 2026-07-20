package com.investmentai.ai.util;

import org.springframework.stereotype.Component;

@Component
public class JsonExtractor {

    public String extract(String response) {

        if (response == null) {
            return "";
        }

        int start = response.indexOf("{");
        int end = response.lastIndexOf("}");

        if (start == -1 || end == -1) {
            return response;
        }

        return response.substring(start, end + 1);
    }

}