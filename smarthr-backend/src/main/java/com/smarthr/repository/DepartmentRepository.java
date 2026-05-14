package com.smarthr.repository;

import com.smarthr.entity.HrDepartment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DepartmentRepository extends JpaRepository<HrDepartment, Long> {

    Optional<HrDepartment> findByDepartmentCode(String departmentCode);

    List<HrDepartment> findByStatusAndDelFlag(String status, Boolean delFlag);
}
