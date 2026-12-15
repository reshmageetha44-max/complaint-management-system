package com.complaintmanagement.repository;
import com.complaintmanagement.model.Feedback; import org.springframework.data.mongodb.repository.MongoRepository; import java.util.Optional;
public interface FeedbackRepository extends MongoRepository<Feedback,String> { Optional<Feedback> findByComplaintId(String complaintId); }
