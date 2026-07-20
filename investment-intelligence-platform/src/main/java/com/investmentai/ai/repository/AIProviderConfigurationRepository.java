package com.investmentai.ai.repository;

import com.investmentai.ai.entity.AIProviderConfiguration;
import com.investmentai.ai.enums.AIProviderStatus;
import com.investmentai.ai.enums.AIProviderType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AIProviderConfigurationRepository
        extends JpaRepository<AIProviderConfiguration, Long> {

    Optional<AIProviderConfiguration> findByProvider(
            AIProviderType provider
    );

    boolean existsByProvider(
            AIProviderType provider
    );

    List<AIProviderConfiguration> findByEnabled(
            Boolean enabled
    );

    List<AIProviderConfiguration> findByStatus(
            AIProviderStatus status
    );

    List<AIProviderConfiguration> findByEnabledTrue();

    List<AIProviderConfiguration> findByEnabledFalse();

    List<AIProviderConfiguration> findByStatusOrderByPriorityAsc(
            AIProviderStatus status
    );

    List<AIProviderConfiguration> findByEnabledOrderByPriorityAsc(
            Boolean enabled
    );

    List<AIProviderConfiguration> findAllByOrderByPriorityAsc();

    void deleteByProvider(
            AIProviderType provider
    );

}