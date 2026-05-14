package com.smarthr.repository;

import com.smarthr.entity.HrEmployee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface EmployeeRepository extends JpaRepository<HrEmployee, Long> {

    Optional<HrEmployee> findByEmployeeCode(String employeeCode);

    boolean existsByEmployeeCode(String employeeCode);

    boolean existsByEmployeeCodeAndEmployeeIdNot(String employeeCode, Long employeeId);

    boolean existsByEmail(String email);

    boolean existsByEmailAndEmployeeIdNot(String email, Long employeeId);

    List<HrEmployee> findByDepartment_DepartmentId(Long departmentId);

    List<HrEmployee> findByStatusAndDelFlag(String status, Boolean delFlag);

    @Query("""
            SELECT e FROM HrEmployee e
            WHERE e.department.departmentId = :departmentId
              AND e.hireDate BETWEEN :startDate AND :endDate
              AND e.status = 'ACTIVE'
              AND e.delFlag = false
            """)
    List<HrEmployee> findActiveByDepartmentAndHireDateBetween(
            @Param("departmentId") Long departmentId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate
    );
}
