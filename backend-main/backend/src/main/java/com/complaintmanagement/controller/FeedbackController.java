
package com.complaintmanagement.controller;

import com.complaintmanagement.dto.FeedbackRequest;
import com.complaintmanagement.model.Feedback;
import com.complaintmanagement.service.*;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;

@RestController
@RequestMapping("/api/feedback")
@SecurityRequirement(name = "bearerAuth")
public class FeedbackController {

    private final FeedbackService service;
    private final UserLookup users;

    public FeedbackController(FeedbackService s, UserLookup u) {
        service = s;
        users = u;
    }

    @PostMapping("/complaints/{complaintId}")
    public Feedback submit(
            @PathVariable String complaintId,
            @Valid @RequestBody FeedbackRequest r,
            Authentication a) {
        return service.submit(complaintId, r, users.getId(a.getName()));
    }
}
