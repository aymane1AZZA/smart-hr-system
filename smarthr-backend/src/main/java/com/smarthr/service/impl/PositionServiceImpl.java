package com.smarthr.service.impl;

import com.smarthr.dto.request.PositionRequest;
import com.smarthr.dto.response.PositionResponse;
import com.smarthr.entity.HrDepartment;
import com.smarthr.entity.HrPosition;
import com.smarthr.exception.ResourceNotFoundException;
import com.smarthr.repository.DepartmentRepository;
import com.smarthr.repository.PositionRepository;
import com.smarthr.service.PositionService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class PositionServiceImpl implements PositionService {

    private final PositionRepository positionRepository;
    private final DepartmentRepository departmentRepository;

    @Override
    @Transactional(readOnly = true)
    public List<PositionResponse> findAll() {
        return positionRepository.findByStatusAndDelFlag("ACTIVE", false).stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public PositionResponse findById(Long id) {
        return toResponse(getPosition(id));
    }

    @Override
    @Transactional
    public PositionResponse create(PositionRequest request) {
        if (positionRepository.findByPositionCode(request.getPositionCode()).isPresent()) {
            throw new IllegalArgumentException("Position code already exists");
        }
        HrPosition position = new HrPosition();
        position.setPositionCode(request.getPositionCode());
        position.setPositionName(request.getPositionName());
        position.setDepartment(resolveDepartment(request.getDepartmentId()));
        position.setGrade(request.getGrade());
        position.setMinSalary(request.getMinSalary() == null ? BigDecimal.ZERO : request.getMinSalary());
        position.setMaxSalary(request.getMaxSalary() == null ? BigDecimal.ZERO : request.getMaxSalary());
        position.setStatus(request.getStatus() == null || request.getStatus().isBlank() ? "ACTIVE" : request.getStatus());
        position.setDelFlag(false);
        return toResponse(positionRepository.save(position));
    }

    @Override
    @Transactional
    public PositionResponse update(Long id, PositionRequest request) {
        HrPosition position = getPosition(id);
        if (positionRepository.findByPositionCode(request.getPositionCode()).filter(existing -> !existing.getPositionId().equals(id)).isPresent()) {
            throw new IllegalArgumentException("Position code already exists");
        }
        position.setPositionCode(request.getPositionCode());
        position.setPositionName(request.getPositionName());
        position.setDepartment(resolveDepartment(request.getDepartmentId()));
        position.setGrade(request.getGrade());
        position.setMinSalary(request.getMinSalary() == null ? BigDecimal.ZERO : request.getMinSalary());
        position.setMaxSalary(request.getMaxSalary() == null ? BigDecimal.ZERO : request.getMaxSalary());
        position.setStatus(request.getStatus() == null || request.getStatus().isBlank() ? "ACTIVE" : request.getStatus());
        return toResponse(positionRepository.save(position));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        HrPosition position = getPosition(id);
        position.setStatus("INACTIVE");
        position.setDelFlag(true);
        positionRepository.save(position);
    }

    @Override
    @Transactional(readOnly = true)
    public List<PositionResponse> findByDepartmentId(Long departmentId) {
        return positionRepository.findByDepartment_DepartmentId(departmentId).stream()
                .filter(position -> "ACTIVE".equalsIgnoreCase(position.getStatus()) && !Boolean.TRUE.equals(position.getDelFlag()))
                .map(this::toResponse)
                .toList();
    }

    private HrPosition getPosition(Long id) {
        return positionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Position not found: " + id));
    }

    private HrDepartment resolveDepartment(Long departmentId) {
        return departmentRepository.findById(departmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found: " + departmentId));
    }

    private PositionResponse toResponse(HrPosition position) {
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
