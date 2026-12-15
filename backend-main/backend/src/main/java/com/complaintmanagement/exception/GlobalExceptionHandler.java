package com.complaintmanagement.exception;
import org.springframework.http.*; import org.springframework.web.bind.MethodArgumentNotValidException; import org.springframework.web.bind.annotation.*; import java.time.Instant; import java.util.*;
@RestControllerAdvice public class GlobalExceptionHandler {
 @ExceptionHandler(ApiException.class) public ResponseEntity<Map<String,Object>> handle(ApiException e){return response(e.getStatus(),e.getMessage());}
 @ExceptionHandler(MethodArgumentNotValidException.class) public ResponseEntity<Map<String,Object>> validation(MethodArgumentNotValidException e){String msg=e.getBindingResult().getFieldErrors().stream().map(x->x.getField()+": "+x.getDefaultMessage()).findFirst().orElse("Validation failed");return response(HttpStatus.BAD_REQUEST,msg);}
 @ExceptionHandler({org.springframework.dao.DuplicateKeyException.class}) public ResponseEntity<Map<String,Object>> duplicate(Exception e){return response(HttpStatus.CONFLICT,"A record with the same unique value already exists");}
 @ExceptionHandler(Exception.class) public ResponseEntity<Map<String,Object>> other(Exception e){return response(HttpStatus.INTERNAL_SERVER_ERROR,"An unexpected error occurred");}
 private ResponseEntity<Map<String,Object>> response(HttpStatus s,String m){Map<String,Object>b=new LinkedHashMap<>();b.put("timestamp",Instant.now());b.put("status",s.value());b.put("error",s.getReasonPhrase());b.put("message",m);return ResponseEntity.status(s).body(b);}
}
