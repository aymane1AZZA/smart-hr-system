package com.smarthr;

import com.smarthr.dto.request.EmployeeRequest;
import com.smarthr.entity.HrDepartment;
import com.smarthr.entity.HrEmployee;
import com.smarthr.entity.HrPosition;
import com.smarthr.exception.ResourceNotFoundException;
import com.smarthr.repository.DepartmentRepository;
import com.smarthr.repository.EmployeeRepository;
import com.smarthr.repository.PositionRepository;
import com.smarthr.service.impl.EmployeeServiceImpl;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class EmployeeServiceImplTest {

    @Mock
    private EmployeeRepository employeeRepository;

    @Mock
    private DepartmentRepository departmentRepository;

    @Mock
    private PositionRepository positionRepository;

    @InjectMocks
    private EmployeeServiceImpl employeeService;

    @Test
    void createRejectsDuplicateEmployeeCodeBeforeSaving() {
        EmployeeRequest request = request("EMP-001", "alice@smarthr.test", 1L, 1L);
        when(employeeRepository.existsByEmployeeCode("EMP-001")).thenReturn(true);

        assertThatThrownBy(() -> employeeService.create(request))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("Employee code already exists");

        verify(employeeRepository, never()).save(any());
    }

    @Test
    void updateRejectsDuplicateEmailBeforeSaving() {
        EmployeeRequest request = request("EMP-001", "alice@smarthr.test", 1L, 1L);
        when(employeeRepository.findById(10L)).thenReturn(Optional.of(new HrEmployee()));
        when(employeeRepository.existsByEmployeeCodeAndEmployeeIdNot("EMP-001", 10L)).thenReturn(false);
        when(employeeRepository.existsByEmailAndEmployeeIdNot("alice@smarthr.test", 10L)).thenReturn(true);

        assertThatThrownBy(() -> employeeService.update(10L, request))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("Employee email already exists");

        verify(employeeRepository, never()).save(any());
    }

    @Test
    void createRejectsPositionThatBelongsToDifferentDepartment() {
        HrDepartment engineering = HrDepartment.builder().departmentId(1L).departmentName("Engineering").build();
        HrDepartment sales = HrDepartment.builder().departmentId(2L).departmentName("Sales").build();
        HrPosition salesRep = HrPosition.builder().positionId(2L).department(sales).build();
        EmployeeRequest request = request("EMP-002", "bob@smarthr.test", 1L, 2L);

        when(employeeRepository.existsByEmployeeCode("EMP-002")).thenReturn(false);
        when(employeeRepository.existsByEmail("bob@smarthr.test")).thenReturn(false);
        when(departmentRepository.findById(1L)).thenReturn(Optional.of(engineering));
        when(positionRepository.findById(2L)).thenReturn(Optional.of(salesRep));

        assertThatThrownBy(() -> employeeService.create(request))
                .isInstanceOf(IllegalArgumentException.class)
                .hasMessage("Position does not belong to selected department");

        verify(employeeRepository, never()).save(any());
    }

    @Test
    void findByIdThrowsResourceNotFoundForMissingEmployee() {
        when(employeeRepository.findById(99L)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> employeeService.findById(99L))
                .isInstanceOf(ResourceNotFoundException.class)
                .hasMessage("Employee not found: 99");
    }

    private EmployeeRequest request(String code, String email, Long departmentId, Long positionId) {
        EmployeeRequest request = new EmployeeRequest();
        request.setEmployeeCode(code);
        request.setFirstName("Alice");
        request.setLastName("Smith");
        request.setEmail(email);
        request.setHireDate(LocalDate.now());
        request.setBaseSalary(BigDecimal.TEN);
        request.setDepartmentId(departmentId);
        request.setPositionId(positionId);
        return request;
    }
}
