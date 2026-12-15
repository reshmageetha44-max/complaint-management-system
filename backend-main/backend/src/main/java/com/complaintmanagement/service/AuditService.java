package com.complaintmanagement.service;
import com.complaintmanagement.model.AuditLog; import com.complaintmanagement.repository.AuditLogRepository; import org.springframework.stereotype.Service; import java.time.Instant;
@Service public class AuditService {private final AuditLogRepository repo; public AuditService(AuditLogRepository r){repo=r;} public void log(String actor,String type,String id,String action,String details){repo.save(AuditLog.builder().actorUserId(actor).entityType(type).entityId(id).action(action).details(details).createdAt(Instant.now()).build());}}
