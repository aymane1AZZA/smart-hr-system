package com.smarthr.service.impl;

import com.smarthr.dto.response.DepartmentResponse;
import com.smarthr.dto.response.PositionResponse;
import com.smarthr.entity.HrDepartment;
import com.smarthr.entity.HrPosition;
import com.smarthr.repository.DepartmentRepository;
import com.smarthr.repository.PositionRepository;
import com.smarthr.service.LookupService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LookupServiceImpl implements LookupService {

    private final DepartmentRepository departmentRepository;
    private final PositionRepository positionRepository;

    @Override
    @Transactional(readOnly = true)
    public List<DepartmentResponse> findActiveDepartments() {
        return departmentRepository.findByStatusAndDelFlag("ACTIVE", false).stream()
                .map(this::toDepartmentResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PositionResponse> findActivePositions() {
        return positionRepository.findByStatusAndDelFlag("ACTIVE", false).stream()
                .map(this::toPositionResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PositionResponse> findPositionsByDepartment(Long departmentId) {
        return positionRepository.findByDepartment_DepartmentId(departmentId).stream()
                .filter(position -> "ACTIVE".equalsIgnoreCase(position.getStatus()) && !Boolean.TRUE.equals(position.getDelFlag()))
                .map(this::toPositionResponse)
                .toList();
    }

    private DepartmentResponse toDepartmentResponse(HrDepartment department) {
        return DepartmentResponse.builder()
                .departmentId(department.getDepartmentId())
                .departmentCode(department.getDepartmentCode())
                .departmentName(department.getDepartmentName())
                .status(department.getStatus())
                .build();
    }

    private PositionResponse toPositionResponse(HrPosition position) {
        HrDepartment department = position.getDepartment();
        return PositionResponse.builder()
                .positionId(position.getPositionId())
                .positionCode(position.getPositionCode())
                .positionName(position.getPositionName())
                .departmentId(department == null ? null : department.getDepartmentId())
                .departmentName(department == null ? null : department.getDepartmentName())
                .grade(position.getGrade())
                .minSalary(position.getMinSalary())
                .maxSalary(position.getMaxSalary())
                .status(position.getStatus())
                .build();
    }
}
