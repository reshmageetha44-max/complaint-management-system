package com.complaintmanagement.model;
import lombok.*; import org.springframework.data.annotation.Id; import org.springframework.data.mongodb.core.mapping.Document; import java.time.Instant;
@Document(collection="workflow_config") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class WorkflowConfig { @Id private String id; private int slaHours; private String updatedBy; private Instant updatedAt; }
