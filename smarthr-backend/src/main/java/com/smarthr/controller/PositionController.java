package com.smarthr.controller;

import com.smarthr.dto.request.PositionRequest;
import com.smarthr.dto.response.ApiResponse;
import com.smarthr.dto.response.PositionResponse;
import com.smarthr.service.PositionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/positions")
@RequiredArgsConstructor
public class PositionController {

    private final PositionService positionService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<PositionResponse>>> findAll(@RequestParam(required = false) Long departmentId) {
        List<PositionResponse> positions = departmentId == null
                ? positionService.findAll()
                : positionService.findByDepartmentId(departmentId);
        return ResponseEntity.ok(ApiResponse.ok("Positions loaded", positions));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<PositionResponse>> findById(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.ok("Position loaded", positionService.findById(id)));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('HR_MANAGER')")
    public ResponseEntity<ApiResponse<PositionResponse>> create(@Valid @RequestBody PositionRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok("Position created", positionService.create(request)));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('HR_MANAGER')")
    public ResponseEntity<ApiResponse<PositionResponse>> update(@PathVariable Long id, @Valid @RequestBody PositionRequest request) {
        return ResponseEntity.ok(ApiResponse.ok("Position updated", positionService.update(id, request)));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('HR_MANAGER')")
    public ResponseEntity<ApiResponse<Void>> delete(@PathVariable Long id) {
        positionService.delete(id);
        return ResponseEntity.ok(ApiResponse.ok("Position deleted", null));
    }
}
