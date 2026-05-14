package com.smarthr;

import com.smarthr.entity.HrDepartment;
import com.smarthr.entity.HrEmployee;
import com.smarthr.entity.HrPosition;
import com.smarthr.repository.DepartmentRepository;
import com.smarthr.repository.EmployeeRepository;
import com.smarthr.repository.PositionRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.test.context.ActiveProfiles;

import java.math.BigDecimal;
import java.time.LocalDate;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
@ActiveProfiles("test")
class RepositoryMappingIntegrationTest {

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private PositionRepository positionRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Test
    void persistsEmployeeDepartmentAndPositionRelationships() {
        HrDepartment department = departmentRepository.save(HrDepartment.builder()
                .departmentCode("ENG")
                .departmentName("Engineering")
                .build());
        HrPosition position = positionRepository.save(HrPosition.builder()
                .positionCode("DEV")
                .positionName("Developer")
                .department(department)
                .build());
        HrEmployee employee = employeeRepository.save(HrEmployee.builder()
                .employeeCode("EMP-001")
                .firstName("Alice")
                .lastName("Smith")
                .email("alice@smarthr.test")
                .hireDate(LocalDate.now())
                .baseSalary(new BigDecimal("7000.00"))
                .department(department)
                .position(position)
                .build());

        HrEmployee loaded = employeeRepository.findById(employee.getEmployeeId()).orElseThrow();

        assertThat(loaded.getDepartment().getDepartmentName()).isEqualTo("Engineering");
        assertThat(loaded.getPosition().getPositionName()).isEqualTo("Developer");
        assertThat(loaded.getCreatedAt()).isNotNull();
        assertThat(loaded.getUpdatedAt()).isNotNull();
        assertThat(loaded.getStatus()).isEqualTo("ACTIVE");
        assertThat(loaded.getDelFlag()).isFalse();
    }

    @Test
    void activeEmployeeQueriesIgnoreSoftDeletedEmployees() {
        HrEmployee active = HrEmployee.builder()
                .employeeCode("EMP-001")
                .firstName("Active")
                .lastName("Employee")
                .hireDate(LocalDate.now())
                .baseSalary(BigDecimal.ONE)
                .build();
        HrEmployee deleted = HrEmployee.builder()
                .employeeCode("EMP-002")
                .firstName("Deleted")
                .lastName("Employee")
                .hireDate(LocalDate.now())
                .baseSalary(BigDecimal.ONE)
                .status("INACTIVE")
                .delFlag(true)
                .build();
        employeeRepository.save(active);
        employeeRepository.save(deleted);

        assertThat(employeeRepository.findByStatusAndDelFlag("ACTIVE", false))
                .extracting(HrEmployee::getEmployeeCode)
                .containsExactly("EMP-001");
    }
}
