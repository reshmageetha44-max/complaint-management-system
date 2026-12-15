package com.complaintmanagement.model;
import lombok.*; import org.springframework.data.annotation.Id; import org.springframework.data.mongodb.core.index.Indexed; import org.springframework.data.mongodb.core.mapping.Document; import java.time.Instant;
@Document(collection="revoked_tokens") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class RevokedToken { @Id private String id; private String userId; @Indexed(unique=true) private String token; @Indexed(expireAfter="0s") private Instant expiresAt; }
