package com.investmentai.ai.repository;

import com.investmentai.ai.entity.AIPromptTemplate;
import com.investmentai.ai.enums.OutputFormat;
import com.investmentai.ai.enums.PromptType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AIPromptTemplateRepository
        extends JpaRepository<AIPromptTemplate, Long> {

    Optional<AIPromptTemplate> findByName(
            String name
    );

    boolean existsByName(
            String name
    );

    List<AIPromptTemplate> findByPromptType(
            PromptType promptType
    );

    List<AIPromptTemplate> findByOutputFormat(
            OutputFormat outputFormat
    );

    List<AIPromptTemplate> findByActive(
            Boolean active
    );

    List<AIPromptTemplate> findByDefaultTemplate(
            Boolean defaultTemplate
    );

    List<AIPromptTemplate> findByPromptTypeAndActiveTrue(
            PromptType promptType
    );

    Optional<AIPromptTemplate> findByPromptTypeAndDefaultTemplateTrue(
            PromptType promptType
    );

    List<AIPromptTemplate> findByPromptTypeOrderByVersionDesc(
            PromptType promptType
    );

    List<AIPromptTemplate> findByNameOrderByVersionDesc(
            String name
    );

    List<AIPromptTemplate> findAllByOrderByPromptTypeAscNameAscVersionDesc();

    void deleteByName(
            String name
    );

}