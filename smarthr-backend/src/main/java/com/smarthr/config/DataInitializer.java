package com.smarthr.config;

import com.smarthr.entity.HrDepartment;
import com.smarthr.entity.HrPosition;
import com.smarthr.entity.SysRole;
import com.smarthr.entity.SysUser;
import com.smarthr.repository.DepartmentRepository;
import com.smarthr.repository.PositionRepository;
import com.smarthr.repository.SysRoleRepository;
import com.smarthr.repository.SysUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Component
@RequiredArgsConstructor
public class DataInitializer implements ApplicationRunner {

    private static final String DEFAULT_ADMIN_PASSWORD = "Admin@123";

    private final SysRoleRepository roleRepository;
    private final SysUserRepository userRepository;
    private final DepartmentRepository departmentRepository;
    private final PositionRepository positionRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        SysRole adminRole = roleRepository.findByRoleCode("ADMIN")
                .orElseGet(() -> roleRepository.save(SysRole.builder()
                        .roleCode("ADMIN")
                        .roleName("Administrator")
                        .description("System administrator")
                        .build()));

        userRepository.findByUsername("admin")
                .ifPresentOrElse(
                        user -> ensureAdminRole(user, adminRole),
                        () -> createDefaultAdmin(adminRole)
                );

        HrDepartment engineering = departmentRepository.findByDepartmentCode("ENG")
                .orElseGet(() -> departmentRepository.save(HrDepartment.builder()
                        .departmentCode("ENG")
                        .departmentName("Engineering")
                        .build()));

        positionRepository.findByPositionCode("DEV")
                .orElseGet(() -> positionRepository.save(HrPosition.builder()
                        .positionCode("DEV")
                        .positionName("Developer")
                        .department(engineering)
                        .grade("G5")
                        .minSalary(new BigDecimal("5000.00"))
                        .maxSalary(new BigDecimal("9000.00"))
                        .build()));
    }

    private void createDefaultAdmin(SysRole adminRole) {
        SysUser admin = SysUser.builder()
                .username("admin")
                .password(passwordEncoder.encode(DEFAULT_ADMIN_PASSWORD))
                .email("admin@smarthr.local")
                .fullName("Smart HR Admin")
                .build();
        admin.getRoles().add(adminRole);
        userRepository.save(admin);
    }

    private void ensureAdminRole(SysUser user, SysRole adminRole) {
        if (user.getRoles().stream().noneMatch(role -> "ADMIN".equals(role.getRoleCode()))) {
            user.getRoles().add(adminRole);
            userRepository.save(user);
        }
    }
}
