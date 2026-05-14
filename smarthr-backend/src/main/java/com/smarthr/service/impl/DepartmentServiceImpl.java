package com.smarthr.service.impl;

import com.smarthr.dto.request.DepartmentRequest;
import com.smarthr.dto.response.DepartmentResponse;
import com.smarthr.entity.HrDepartment;
import com.smarthr.exception.ResourceNotFoundException;
import com.smarthr.repository.DepartmentRepository;
import com.smarthr.service.DepartmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DepartmentServiceImpl implements DepartmentService {

    private final DepartmentRepository departmentRepository;

    @Override
    @Transactional(readOnly = true)
    public List<DepartmentResponse> findAll() {
        return departmentRepository.findAll().stream()
                .filter(department -> "ACTIVE".equalsIgnoreCase(department.getStatus()) && !Boolean.TRUE.equals(department.getDelFlag()))
                .map(this::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public DepartmentResponse findById(Long id) {
        return toResponse(getDepartment(id));
    }

    @Override
    @Transactional
    public DepartmentResponse create(DepartmentRequest request) {
        if (departmentRepository.findByDepartmentCode(request.getDepartmentCode()).isPresent()) {
            throw new IllegalArgumentException("Department code already exists");
        }
        HrDepartment department = new HrDepartment();
        department.setDepartmentCode(request.getDepartmentCode());
        department.setDepartmentName(request.getDepartmentName());
        department.setParentDepartmentId(request.getParentDepartmentId());
        department.setManagerEmployeeId(request.getManagerEmployeeId());
        department.setStatus(request.getStatus() == null || request.getStatus().isBlank() ? "ACTIVE" : request.getStatus());
        department.setDelFlag(false);
        return toResponse(departmentRepository.save(department));
    }

    @Override
    @Transactional
    public DepartmentResponse update(Long id, DepartmentRequest request) {
        HrDepartment department = getDepartment(id);
        if (departmentRepository.findByDepartmentCode(request.getDepartmentCode()).filter(existing -> !existing.getDepartmentId().equals(id)).isPresent()) {
            throw new IllegalArgumentException("Department code already exists");
        }
        department.setDepartmentCode(request.getDepartmentCode());
        department.setDepartmentName(request.getDepartmentName());
        department.setParentDepartmentId(request.getParentDepartmentId());
        department.setManagerEmployeeId(request.getManagerEmployeeId());
        department.setStatus(request.getStatus() == null || request.getStatus().isBlank() ? "ACTIVE" : request.getStatus());
        return toResponse(departmentRepository.save(department));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        HrDepartment department = getDepartment(id);
        department.setStatus("INACTIVE");
        department.setDelFlag(true);
        departmentRepository.save(department);
    }

    private HrDepartment getDepartment(Long id) {
        return departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found: " + id));
    }

    private DepartmentResponse toResponse(HrDepartment department) {
        return DepartmentResponse.builder()
                .departmentId(department.getDepartmentId())
                .departmentCode(department.getDepartmentCode())
                .departmentName(department.getDepartmentName())
                .status(department.getStatus())
                .build();
    }
}
