package com.complaintmanagement.dto;
import jakarta.validation.constraints.*; import lombok.Data;
@Data public class SlaUpdateRequest { @Min(1) @Max(720) private int slaHours; }
