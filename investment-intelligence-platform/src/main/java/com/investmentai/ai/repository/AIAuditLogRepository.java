package com.investmentai.ai.repository;

import com.investmentai.ai.entity.AIAuditLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface AIAuditLogRepository
        extends JpaRepository<AIAuditLog, Long> {

    Optional<AIAuditLog> findByAuditUuid(
            String auditUuid
    );

    boolean existsByAuditUuid(
            String auditUuid
    );

    List<AIAuditLog> findByUserId(
            Long userId
    );

    List<AIAuditLog> findByAction(
            String action
    );

    List<AIAuditLog> findByEntityName(
            String entityName
    );

    List<AIAuditLog> findByEntityId(
            String entityId
    );

    List<AIAuditLog> findByRequestId(
            String requestId
    );

    List<AIAuditLog> findBySuccess(
            Boolean success
    );

    List<AIAuditLog> findByIpAddress(
            String ipAddress
    );

    List<AIAuditLog> findByCreatedAtBetween(
            LocalDateTime start,
            LocalDateTime end
    );

    List<AIAuditLog> findByUserIdOrderByCreatedAtDesc(
            Long userId
    );

    List<AIAuditLog> findByActionOrderByCreatedAtDesc(
            String action
    );

    List<AIAuditLog> findByEntityNameOrderByCreatedAtDesc(
            String entityName
    );

    List<AIAuditLog> findBySuccessOrderByCreatedAtDesc(
            Boolean success
    );

    List<AIAuditLog> findTop100ByOrderByCreatedAtDesc();

    void deleteByAuditUuid(
            String auditUuid
    );

}