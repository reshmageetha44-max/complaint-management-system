package com.complaintmanagement.dto;
import jakarta.validation.constraints.*; import lombok.Data;
@Data public class ComplaintRequest { @NotBlank @Size(min=4,max=120) private String title; @NotBlank @Size(min=10,max=5000) private String description; }
