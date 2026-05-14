package com.smarthr.service;

import com.smarthr.dto.response.DepartmentResponse;
import com.smarthr.dto.response.PositionResponse;

import java.util.List;

public interface LookupService {

    List<DepartmentResponse> findActiveDepartments();

    List<PositionResponse> findActivePositions();

    List<PositionResponse> findPositionsByDepartment(Long departmentId);
}
