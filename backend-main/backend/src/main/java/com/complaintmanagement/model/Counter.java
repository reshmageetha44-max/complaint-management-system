package com.complaintmanagement.model;
import lombok.*; import org.springframework.data.annotation.Id; import org.springframework.data.mongodb.core.mapping.Document;
@Document(collection="counters") @Data @NoArgsConstructor @AllArgsConstructor @Builder
public class Counter { @Id private String id; private long seq; }
