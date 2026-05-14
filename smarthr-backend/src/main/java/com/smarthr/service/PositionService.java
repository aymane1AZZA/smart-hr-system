package com.smarthr.service;

import com.smarthr.dto.request.PositionRequest;
import com.smarthr.dto.response.PositionResponse;

import java.util.List;

public interface PositionService {

    List<PositionResponse> findAll();

    PositionResponse findById(Long id);

    PositionResponse create(PositionRequest request);

    PositionResponse update(Long id, PositionRequest request);

    void delete(Long id);

    List<PositionResponse> findByDepartmentId(Long departmentId);
}
