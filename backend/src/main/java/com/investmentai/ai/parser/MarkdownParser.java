package com.investmentai.ai.parser;

import org.springframework.stereotype.Component;

@Component
public class MarkdownParser {

    public String removeMarkdown(String markdown) {

        if (markdown == null || markdown.isBlank()) {
            return "";
        }

        return markdown

                // Code blocks
                .replaceAll("```[\\s\\S]*?```", "")

                // Inline code
                .replace("`", "")

                // Headers
                .replaceAll("(?m)^#+\\s*", "")

                // Bold
                .replace("**", "")

                // Italic
                .replace("*", "")

                // Blockquotes
                .replaceAll("(?m)^>\\s*", "")

                // Bullets
                .replaceAll("(?m)^[-*+]\\s*", "")

                // Numbered lists
                .replaceAll("(?m)^\\d+\\.\\s*", "")

                // Multiple blank lines
                .replaceAll("\\n{2,}", "\n")

                .trim();

    }

}