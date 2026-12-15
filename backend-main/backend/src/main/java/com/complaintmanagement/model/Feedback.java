package com.complaintmanagement.model;
import lombok.*; import org.springframework.data.annotation.Id; import org.springframework.data.mongodb.core.index.CompoundIndex; import org.springframework.data.mongodb.core.mapping.Document; import java.time.Instant;
@Document(collection="feedbacks") @CompoundIndex(name="one_feedback_per_complaint",def="{'complaintId':1}",unique=true) @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Feedback { @Id private String id; private String complaintId; private String userId; private int rating; private String comment; private Instant createdAt; }
