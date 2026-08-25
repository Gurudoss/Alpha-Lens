package com.investmentai.research.service.impl;

import com.investmentai.auth.entity.User;
import com.investmentai.auth.repository.UserRepository;
import com.investmentai.research.dto.request.CreateResearchRequest;
import com.investmentai.research.dto.response.ResearchResponse;
import com.investmentai.research.entity.Research;
import com.investmentai.research.repository.ResearchRepository;
import com.investmentai.research.service.ResearchService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ResearchServiceImpl implements ResearchService {

    private final ResearchRepository researchRepository;
    private final UserRepository userRepository;

    @Override
    public ResearchResponse create(CreateResearchRequest request) {

        User user = getCurrentUser();

        Research research = Research.builder()
                .user(user)
                .symbol(request.symbol().trim().toUpperCase())
                .companyName(request.companyName())
                .exchange(request.exchange())
                .analysisType(request.analysisType())
                .summary(request.summary())
                .financialAnalysis(request.financialAnalysis())
                .newsAnalysis(request.newsAnalysis())
                .riskAnalysis(request.riskAnalysis())
                .opportunityAnalysis(request.opportunityAnalysis())
                .recommendation(request.recommendation())
                .confidenceScore(request.confidenceScore())
                .build();

        return ResearchResponse.from(researchRepository.save(research));
    }

    @Override
    public List<ResearchResponse> getMyResearch() {

        User user = getCurrentUser();

        return researchRepository
                .findByUserOrderByCreatedAtDesc(user)
                .stream()
                .map(ResearchResponse::from)
                .toList();
    }

    @Override
    public ResearchResponse getById(Long id) {

        User user = getCurrentUser();

        Research research = researchRepository
                .findByIdAndUser(id, user)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Research not found"
                        )
                );

        return ResearchResponse.from(research);
    }

    @Override
    public void delete(Long id) {

        User user = getCurrentUser();

        Research research = researchRepository
                .findByIdAndUser(id, user)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Research not found"
                        )
                );

        researchRepository.delete(research);
    }

    private User getCurrentUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null ||
                !authentication.isAuthenticated()) {

            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Unauthorized"
            );
        }

        String email = authentication.getName();

        return userRepository
                .findByEmailIgnoreCase(email)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.UNAUTHORIZED,
                                "User not found"
                        )
                );
    }
}