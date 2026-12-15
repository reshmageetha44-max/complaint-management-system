package com.complaintmanagement.repository;
import com.complaintmanagement.model.*; import org.springframework.data.mongodb.repository.MongoRepository; import java.util.List;
public interface ComplaintRepository extends MongoRepository<Complaint,String> { List<Complaint> findByUserIdOrderByCreatedAtDesc(String userId); List<Complaint> findAllByOrderByCreatedAtDesc(); }
