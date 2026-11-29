package com.fitness.member.exception;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.fitness.member.service.MemberService;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MemberService.MemberNotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleMemberNotFound(
            MemberService.MemberNotFoundException exception) {

        Map<String, Object> response = new HashMap<>();

        response.put("status", 404);
        response.put("error", "Member Not Found");
        response.put("message", exception.getMessage());

        return ResponseEntity
                .status(HttpStatus.NOT_FOUND)
                .body(response);
    }
}