package com.investmentai.research.service;

import com.investmentai.research.dto.request.CreateResearchRequest;
import com.investmentai.research.dto.response.ResearchResponse;

import java.util.List;

public interface ResearchService {

    ResearchResponse create(CreateResearchRequest request);

    List<ResearchResponse> getMyResearch();

    ResearchResponse getById(Long id);

    void delete(Long id);
}