package com.smarthr.service;

import com.smarthr.dto.request.EmployeeRequest;
import com.smarthr.dto.response.EmployeeResponse;

import java.util.List;

public interface EmployeeService {

    List<EmployeeResponse> findAll();

    EmployeeResponse findById(Long id);

    EmployeeResponse create(EmployeeRequest request);

    EmployeeResponse update(Long id, EmployeeRequest request);

    void delete(Long id);

    List<EmployeeResponse> findByDepartmentId(Long departmentId);
}
