
package com.complaintmanagement.controller;

import com.complaintmanagement.dto.*;
import com.complaintmanagement.model.*;
import com.complaintmanagement.service.*;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;

@RestController
@RequestMapping("/api/support")
@SecurityRequirement(name = "bearerAuth")
public class SupportController {

    private final ComplaintService complaints;
    private final UserLookup users;

    public SupportController(ComplaintService c, UserLookup u) {
        complaints = c;
        users = u;
    }

    @GetMapping("/complaints")
    public List<Complaint> all() {
        return complaints.all();
    }

    @PatchMapping("/complaints/{id}/status")
    public Complaint update(
            @PathVariable String id,
            @Valid @RequestBody StatusUpdateRequest r,
            Authentication a) {
        return complaints.updateStatus(id, r, users.getId(a.getName()));
    }

    @GetMapping("/workflow-config")
    public WorkflowConfig config() {
        return complaints.getConfig();
    }

    @PutMapping("/workflow-config/sla")
    public WorkflowConfig sla(
            @Valid @RequestBody SlaUpdateRequest r,
            Authentication a) {
        return complaints.updateSla(r, users.getId(a.getName()));
    }

    @GetMapping("/complaints/{id}/audit-logs")
    public List<AuditLog> logs(@PathVariable String id) {
        complaints.get(id);
        return complaints.logs(id);
    }
}
