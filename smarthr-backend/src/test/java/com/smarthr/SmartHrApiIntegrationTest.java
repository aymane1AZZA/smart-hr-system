package com.smarthr;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.smarthr.dto.request.EmployeeRequest;
import com.smarthr.entity.HrDepartment;
import com.smarthr.entity.HrPosition;
import com.smarthr.entity.SysRole;
import com.smarthr.entity.SysUser;
import com.smarthr.repository.DepartmentRepository;
import com.smarthr.repository.EmployeeRepository;
import com.smarthr.repository.PositionRepository;
import com.smarthr.repository.SysRoleRepository;
import com.smarthr.repository.SysUserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.HashSet;

import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.not;
import static org.hamcrest.Matchers.containsString;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class SmartHrApiIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private PositionRepository positionRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private SysRoleRepository roleRepository;

    @Autowired
    private SysUserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    private HrDepartment engineering;
    private HrPosition developer;

    @BeforeEach
    void setUp() {
        userRepository.deleteAll();
        roleRepository.deleteAll();
        employeeRepository.deleteAll();
        positionRepository.deleteAll();
        departmentRepository.deleteAll();

        engineering = departmentRepository.save(HrDepartment.builder()
                .departmentCode("ENG")
                .departmentName("Engineering")
                .build());

        developer = positionRepository.save(HrPosition.builder()
                .positionCode("DEV")
                .positionName("Developer")
                .department(engineering)
                .grade("G5")
                .minSalary(new BigDecimal("5000"))
                .maxSalary(new BigDecimal("9000"))
                .build());

        SysRole adminRole = roleRepository.save(SysRole.builder()
                .roleCode("ADMIN")
                .roleName("Administrator")
                .build());

        SysUser admin = SysUser.builder()
                .username("admin")
                .password(passwordEncoder.encode("Admin@123"))
                .email("admin@smarthr.test")
                .fullName("Admin User")
                .roles(new HashSet<>())
                .build();
        admin.getRoles().add(adminRole);
        userRepository.save(admin);
    }

    @Test
    void swaggerHealthAndSecurityStatusCodesAreCorrect() throws Exception {
        mockMvc.perform(get("/api/auth/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data").value("OK"));

        mockMvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.openapi").exists());

        mockMvc.perform(get("/swagger-ui.html"))
                .andExpect(status().is3xxRedirection())
                .andExpect(header().string("Location", containsString("/swagger-ui/index.html")));

        mockMvc.perform(get("/api/employees"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.success").value(false));

        mockMvc.perform(get("/api/employees").header("Authorization", "Bearer invalid.token.value"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message").value("Invalid or expired token"));

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{bad-json"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Malformed request body"));

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"admin\",\"password\":\"wrong\"}"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message").value("Invalid username or password"));
    }

    @Test
    void jwtAuthenticationAndEmployeeCrudFlowWorks() throws Exception {
        String token = loginAndGetToken();

        mockMvc.perform(get("/api/employees").header("Authorization", bearer(token)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data", hasSize(0)));

        MvcResult createResult = mockMvc.perform(post("/api/employees")
                        .header("Authorization", bearer(token))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(employeeRequest("EMP-001", "Alice", "alice@smarthr.test"))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.employeeCode").value("EMP-001"))
                .andExpect(jsonPath("$.data.departmentId").value(engineering.getDepartmentId()))
                .andExpect(jsonPath("$.data.positionId").value(developer.getPositionId()))
                .andReturn();

        Long employeeId = objectMapper.readTree(createResult.getResponse().getContentAsString())
                .path("data")
                .path("employeeId")
                .asLong();

        mockMvc.perform(get("/api/employees/{id}", employeeId).header("Authorization", bearer(token)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.firstName").value("Alice"));

        EmployeeRequest update = employeeRequest("EMP-001", "Alicia", "alicia@smarthr.test");
        mockMvc.perform(put("/api/employees/{id}", employeeId)
                        .header("Authorization", bearer(token))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(update)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.firstName").value("Alicia"))
                .andExpect(jsonPath("$.data.email").value("alicia@smarthr.test"));

        mockMvc.perform(get("/api/lookups/departments").header("Authorization", bearer(token)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data[0].departmentName").value("Engineering"));

        mockMvc.perform(get("/api/lookups/positions")
                        .param("departmentId", engineering.getDepartmentId().toString())
                        .header("Authorization", bearer(token)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data[0].positionName").value("Developer"));

        mockMvc.perform(delete("/api/employees/{id}", employeeId).header("Authorization", bearer(token)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("Employee deleted"));

        mockMvc.perform(get("/api/employees").header("Authorization", bearer(token)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data[*].employeeCode", not(containsString("EMP-001"))));
    }

    @Test
    void employeeCreateRejectsPositionFromAnotherDepartment() throws Exception {
        HrDepartment sales = departmentRepository.save(HrDepartment.builder()
                .departmentCode("SALES")
                .departmentName("Sales")
                .build());
        HrPosition salesRep = positionRepository.save(HrPosition.builder()
                .positionCode("SALES-REP")
                .positionName("Sales Representative")
                .department(sales)
                .build());

        EmployeeRequest request = employeeRequest("EMP-002", "Bob", "bob@smarthr.test");
        request.setPositionId(salesRep.getPositionId());

        mockMvc.perform(post("/api/employees")
                        .header("Authorization", bearer(loginAndGetToken()))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.message").value("Position does not belong to selected department"));
    }

    private String loginAndGetToken() throws Exception {
        MvcResult result = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"username\":\"admin\",\"password\":\"Admin@123\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.tokenType").value("Bearer"))
                .andReturn();

        JsonNode response = objectMapper.readTree(result.getResponse().getContentAsString());
        return response.path("data").path("token").asText();
    }

    private EmployeeRequest employeeRequest(String code, String firstName, String email) {
        EmployeeRequest request = new EmployeeRequest();
        request.setEmployeeCode(code);
        request.setFirstName(firstName);
        request.setLastName("Smith");
        request.setEmail(email);
        request.setPhone("+1-555-0100");
        request.setGender("F");
        request.setHireDate(LocalDate.now());
        request.setBaseSalary(new BigDecimal("7000.00"));
        request.setDepartmentId(engineering.getDepartmentId());
        request.setPositionId(developer.getPositionId());
        return request;
    }

    private String bearer(String token) {
        return "Bearer " + token;
    }
}
