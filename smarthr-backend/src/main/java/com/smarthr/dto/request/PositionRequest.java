package com.smarthr.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class PositionRequest {

    @NotBlank
    @Size(max = 50)
    private String positionCode;

    @NotBlank
    @Size(max = 150)
    private String positionName;

    @NotNull
    private Long departmentId;

    @Size(max = 50)
    private String grade;

    @DecimalMin("0.00")
    private BigDecimal minSalary;

    @DecimalMin("0.00")
    private BigDecimal maxSalary;

    @Size(max = 20)
    private String status;
}
