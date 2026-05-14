package com.smarthr.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class DepartmentRequest {

    @NotBlank
    @Size(max = 50)
    private String departmentCode;

    @NotBlank
    @Size(max = 150)
    private String departmentName;

    private Long parentDepartmentId;

    private Long managerEmployeeId;

    @Size(max = 20)
    private String status;
}
