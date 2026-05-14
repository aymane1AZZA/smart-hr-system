package com.smarthr.repository;

import com.smarthr.entity.HrPosition;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PositionRepository extends JpaRepository<HrPosition, Long> {

    Optional<HrPosition> findByPositionCode(String positionCode);

    List<HrPosition> findByStatusAndDelFlag(String status, Boolean delFlag);

    List<HrPosition> findByDepartment_DepartmentId(Long departmentId);
}
