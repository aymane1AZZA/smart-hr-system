package com.smarthr.controller;

import com.smarthr.dto.response.ApiResponse;
import com.smarthr.dto.response.DepartmentResponse;
import com.smarthr.dto.response.PositionResponse;
import com.smarthr.service.LookupService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/lookups")
@RequiredArgsConstructor
public class LookupController {

    private final LookupService lookupService;

    @GetMapping("/departments")
    public ResponseEntity<ApiResponse<List<DepartmentResponse>>> departments() {
        return ResponseEntity.ok(ApiResponse.ok("Departments loaded", lookupService.findActiveDepartments()));
    }

    @GetMapping("/positions")
    public ResponseEntity<ApiResponse<List<PositionResponse>>> positions(
            @RequestParam(required = false) Long departmentId
    ) {
        List<PositionResponse> positions = departmentId == null
                ? lookupService.findActivePositions()
                : lookupService.findPositionsByDepartment(departmentId);
        return ResponseEntity.ok(ApiResponse.ok("Positions loaded", positions));
    }
}
