package com.complaintmanagement.repository;
import com.complaintmanagement.model.RevokedToken; import org.springframework.data.mongodb.repository.MongoRepository;
public interface RevokedTokenRepository extends MongoRepository<RevokedToken,String> { boolean existsByToken(String token); }
