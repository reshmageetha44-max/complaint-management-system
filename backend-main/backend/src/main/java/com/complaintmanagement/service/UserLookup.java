package com.complaintmanagement.service;
import com.complaintmanagement.repository.UserRepository;import com.complaintmanagement.exception.ApiException;import org.springframework.http.HttpStatus;import org.springframework.stereotype.Service;
@Service public class UserLookup {private final UserRepository users;public UserLookup(UserRepository u){users=u;}public String getId(String email){return users.findByEmail(email).orElseThrow(()->new ApiException(HttpStatus.UNAUTHORIZED,"User not found")).getId();}}
