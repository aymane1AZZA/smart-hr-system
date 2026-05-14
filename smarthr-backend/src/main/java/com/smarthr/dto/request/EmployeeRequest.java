package com.smarthr.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class EmployeeRequest {

    @NotBlank
    @Size(max = 50)
    private String employeeCode;

    @NotBlank
    @Size(max = 100)
    private String firstName;

    @NotBlank
    @Size(max = 100)
    private String lastName;

    @Email
    @Size(max = 150)
    private String email;

    @Size(max = 50)
    private String phone;

    @Size(max = 20)
    private String gender;

    private LocalDate birthDate;

    @Size(max = 255)
    private String address;

    @Size(max = 80)
    private String nationalId;

    private Long departmentId;

    private Long positionId;

    @NotNull
    @PastOrPresent
    private LocalDate hireDate;

    @DecimalMin("0.00")
    private BigDecimal baseSalary;

    @Size(max = 20)
    private String status;
}
