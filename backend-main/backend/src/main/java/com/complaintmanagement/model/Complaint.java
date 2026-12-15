package com.complaintmanagement.model;
import lombok.*; import org.springframework.data.annotation.Id; import org.springframework.data.mongodb.core.index.Indexed; import org.springframework.data.mongodb.core.mapping.Document; import java.time.Instant;
@Document(collection="complaints") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Complaint { @Id private String id; private String userId; private String assignedSupportId; private String updatedBy; @Indexed(unique=true) private String complaintNumber; private String title; private String description; private ComplaintStatus status; private Instant createdAt; private Instant updatedAt; private Instant dueAt; }
