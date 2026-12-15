package com.complaintmanagement.repository;
import com.complaintmanagement.model.Counter; import org.springframework.data.mongodb.repository.MongoRepository;
public interface CounterRepository extends MongoRepository<Counter,String> {}
