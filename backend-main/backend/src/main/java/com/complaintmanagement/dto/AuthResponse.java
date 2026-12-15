package com.complaintmanagement.dto;
import lombok.AllArgsConstructor; import lombok.Data;
@Data @AllArgsConstructor public class AuthResponse { private String token; private String tokenType; private String userId; private String name; private String email; private String role; }
