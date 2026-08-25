package com.investmentai.research.repository;

import com.investmentai.auth.entity.User;
import com.investmentai.research.entity.Research;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ResearchRepository extends JpaRepository<Research, Long> {

    List<Research> findByUserOrderByCreatedAtDesc(User user);

    Optional<Research> findByIdAndUser(Long id, User user);
}