package com.complaintmanagement.controller;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import com.complaintmanagement.dto.*;
import com.complaintmanagement.model.Complaint;
import com.complaintmanagement.service.ComplaintService;
import com.complaintmanagement.service.UserLookup;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController
@RequestMapping("/api/complaints")
@SecurityRequirement(name = "bearerAuth")
public class ComplaintController {
 private final ComplaintService service;
 private final UserLookup users;
 public ComplaintController(ComplaintService service, UserLookup users){this.service=service;this.users=users;}
 @PostMapping public ResponseEntity<Complaint> create(@Valid @RequestBody ComplaintRequest request, Authentication auth){return ResponseEntity.status(HttpStatus.CREATED).body(service.create(request,users.getId(auth.getName())));}
 @GetMapping("/my") public List<Complaint> mine(Authentication auth){return service.mine(users.getId(auth.getName()));}
 @GetMapping("/{id}") public Complaint get(@PathVariable String id,Authentication auth){return service.getMine(id,users.getId(auth.getName()));}
}
