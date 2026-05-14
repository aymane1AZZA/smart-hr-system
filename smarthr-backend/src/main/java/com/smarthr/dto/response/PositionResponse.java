package com.smarthr.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PositionResponse {

    private Long positionId;
    private String positionCode;
    private String positionName;
    private Long departmentId;
    private String departmentName;
    private String grade;
    private BigDecimal minSalary;
    private BigDecimal maxSalary;
    private String status;
}
