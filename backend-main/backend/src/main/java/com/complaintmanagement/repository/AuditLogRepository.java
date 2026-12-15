package com.complaintmanagement.repository;
import com.complaintmanagement.model.AuditLog; import org.springframework.data.mongodb.repository.MongoRepository; import java.util.List;
public interface AuditLogRepository extends MongoRepository<AuditLog,String> { List<AuditLog> findByEntityIdOrderByCreatedAtDesc(String entityId); }
