package com.complaintmanagement.dto;
import com.complaintmanagement.model.ComplaintStatus; import jakarta.validation.constraints.NotNull; import lombok.Data;
@Data public class StatusUpdateRequest { @NotNull private ComplaintStatus status; }
