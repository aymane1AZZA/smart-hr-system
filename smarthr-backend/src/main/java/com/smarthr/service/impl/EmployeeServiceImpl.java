package com.smarthr.service.impl;

import com.smarthr.dto.request.EmployeeRequest;
import com.smarthr.dto.response.EmployeeResponse;
import com.smarthr.entity.HrDepartment;
import com.smarthr.entity.HrEmployee;
import com.smarthr.entity.HrPosition;
import com.smarthr.exception.ResourceNotFoundException;
import com.smarthr.repository.DepartmentRepository;
import com.smarthr.repository.EmployeeRepository;
import com.smarthr.repository.PositionRepository;
import com.smarthr.service.EmployeeService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final PositionRepository positionRepository;

    @Override
    @Transactional(readOnly = true)
    public List<EmployeeResponse> findAll() {
        return employeeRepository.findByStatusAndDelFlag("ACTIVE", false).stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public EmployeeResponse findById(Long id) {
        return toResponse(getEmployee(id));
    }

    @Override
    @Transactional
    public EmployeeResponse create(EmployeeRequest request) {
        if (employeeRepository.existsByEmployeeCode(request.getEmployeeCode())) {
            throw new IllegalArgumentException("Employee code already exists");
        }
        if (request.getEmail() != null && employeeRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Employee email already exists");
        }

        HrEmployee employee = new HrEmployee();
        applyRequest(employee, request);
        return toResponse(employeeRepository.save(employee));
    }

    @Override
    @Transactional
    public EmployeeResponse update(Long id, EmployeeRequest request) {
        HrEmployee employee = getEmployee(id);
        if (employeeRepository.existsByEmployeeCodeAndEmployeeIdNot(request.getEmployeeCode(), id)) {
            throw new IllegalArgumentException("Employee code already exists");
        }
        if (request.getEmail() != null && employeeRepository.existsByEmailAndEmployeeIdNot(request.getEmail(), id)) {
            throw new IllegalArgumentException("Employee email already exists");
        }
        applyRequest(employee, request);
        return toResponse(employeeRepository.save(employee));
    }

    @Override
    @Transactional
    public void delete(Long id) {
        HrEmployee employee = getEmployee(id);
        employee.setStatus("INACTIVE");
        employee.setDelFlag(true);
        employeeRepository.save(employee);
    }

    @Override
    @Transactional(readOnly = true)
    public List<EmployeeResponse> findByDepartmentId(Long departmentId) {
        return employeeRepository.findByDepartment_DepartmentId(departmentId).stream()
                .filter(employee -> "ACTIVE".equalsIgnoreCase(employee.getStatus()) && !Boolean.TRUE.equals(employee.getDelFlag()))
                .map(this::toResponse)
                .toList();
    }

    private HrEmployee getEmployee(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found: " + id));
    }

    private void applyRequest(HrEmployee employee, EmployeeRequest request) {
        employee.setEmployeeCode(request.getEmployeeCode());
        employee.setFirstName(request.getFirstName());
        employee.setLastName(request.getLastName());
        employee.setEmail(request.getEmail());
        employee.setPhone(request.getPhone());
        employee.setGender(request.getGender());
        employee.setBirthDate(request.getBirthDate());
        employee.setAddress(request.getAddress());
        employee.setNationalId(request.getNationalId());
        employee.setHireDate(request.getHireDate());
        employee.setBaseSalary(request.getBaseSalary() == null ? BigDecimal.ZERO : request.getBaseSalary());
        employee.setStatus(request.getStatus() == null || request.getStatus().isBlank() ? "ACTIVE" : request.getStatus());
        employee.setDelFlag(false);
        HrDepartment department = resolveDepartment(request.getDepartmentId());
        HrPosition position = resolvePosition(request.getPositionId());
        validatePositionDepartment(department, position);
        employee.setDepartment(department);
        employee.setPosition(position);
    }

    private HrDepartment resolveDepartment(Long departmentId) {
        if (departmentId == null) {
            return null;
        }
        return departmentRepository.findById(departmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found: " + departmentId));
    }

    private HrPosition resolvePosition(Long positionId) {
        if (positionId == null) {
            return null;
        }
        return positionRepository.findById(positionId)
                .orElseThrow(() -> new ResourceNotFoundException("Position not found: " + positionId));
    }

    private void validatePositionDepartment(HrDepartment department, HrPosition position) {
        if (department == null || position == null || position.getDepartment() == null) {
            return;
        }
        if (!department.getDepartmentId().equals(position.getDepartment().getDepartmentId())) {
            throw new IllegalArgumentException("Position does not belong to selected department");
        }
    }

    private EmployeeResponse toResponse(HrEmployee employee) {
        HrDepartment department = employee.getDepartment();
        HrPosition position = employee.getPosition();
        return EmployeeResponse.builder()
                .employeeId(employee.getEmployeeId())
                .employeeCode(employee.getEmployeeCode())
                .firstName(employee.getFirstName())
                .lastName(employee.getLastName())
                .email(employee.getEmail())
                .phone(employee.getPhone())
                .gender(employee.getGender())
                .birthDate(employee.getBirthDate())
                .address(employee.getAddress())
                .nationalId(employee.getNationalId())
                .departmentId(department == null ? null : department.getDepartmentId())
                .departmentName(department == null ? null : department.getDepartmentName())
                .positionId(position == null ? null : position.getPositionId())
                .positionName(position == null ? null : position.getPositionName())
                .hireDate(employee.getHireDate())
                .baseSalary(employee.getBaseSalary())
                .status(employee.getStatus())
                .createdAt(employee.getCreatedAt())
                .updatedAt(employee.getUpdatedAt())
                .build();
    }
}
