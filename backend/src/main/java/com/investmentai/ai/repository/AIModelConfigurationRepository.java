package com.investmentai.ai.repository;

import com.investmentai.ai.entity.AIModelConfiguration;
import com.investmentai.ai.enums.AIModelType;
import com.investmentai.ai.enums.AIProviderType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AIModelConfigurationRepository
        extends JpaRepository<AIModelConfiguration, Long> {

    Optional<AIModelConfiguration> findByModel(
            AIModelType model
    );

    boolean existsByModel(
            AIModelType model
    );

    List<AIModelConfiguration> findByProvider(
            AIProviderType provider
    );

    List<AIModelConfiguration> findByEnabled(
            Boolean enabled
    );

    List<AIModelConfiguration> findByEnabledTrue();

    List<AIModelConfiguration> findByEnabledFalse();

    List<AIModelConfiguration> findByProviderAndEnabledTrue(
            AIProviderType provider
    );

    List<AIModelConfiguration> findBySupportsStreamingTrue();

    List<AIModelConfiguration> findBySupportsFunctionCallingTrue();

    List<AIModelConfiguration> findBySupportsJsonModeTrue();

    List<AIModelConfiguration> findByProviderOrderByDisplayNameAsc(
            AIProviderType provider
    );

    List<AIModelConfiguration> findAllByOrderByDisplayNameAsc();

    void deleteByModel(
            AIModelType model
    );

}