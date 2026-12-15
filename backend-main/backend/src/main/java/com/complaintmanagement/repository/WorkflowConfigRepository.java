package com.complaintmanagement.repository;
import com.complaintmanagement.model.WorkflowConfig; import org.springframework.data.mongodb.repository.MongoRepository;
public interface WorkflowConfigRepository extends MongoRepository<WorkflowConfig,String> {}
