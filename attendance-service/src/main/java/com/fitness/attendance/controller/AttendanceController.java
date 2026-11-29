package com.fitness.attendance.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.fitness.attendance.entity.Attendance;
import com.fitness.attendance.service.AttendanceService;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    @PostMapping
    public ResponseEntity<Attendance> createAttendance(
            @RequestBody Attendance attendance) {

        return new ResponseEntity<>(
                attendanceService.createAttendance(attendance),
                HttpStatus.CREATED
        );
    }

    @PostMapping("/checkin")
    public ResponseEntity<Attendance> checkIn(
            @RequestBody Map<String, Object> body) {

        Long memberId = body.get("memberId") != null
                ? Long.valueOf(body.get("memberId").toString())
                : null;

        return new ResponseEntity<>(
                attendanceService.checkIn(memberId),
                HttpStatus.CREATED
        );
    }

    @PostMapping("/checkout")
    public ResponseEntity<Attendance> checkOut(
            @RequestBody Map<String, Object> body) {

        Long memberId = body.get("memberId") != null
                ? Long.valueOf(body.get("memberId").toString())
                : null;
        Long attendanceId = body.get("attendanceId") != null
                ? Long.valueOf(body.get("attendanceId").toString())
                : null;

        return ResponseEntity.ok(
                attendanceService.checkOut(memberId, attendanceId)
        );
    }

    @GetMapping("/member/{memberId}")
    public ResponseEntity<List<Attendance>> getAttendanceByMember(
            @PathVariable Long memberId) {

        return ResponseEntity.ok(
                attendanceService.getAttendanceByMember(memberId)
        );
    }

    @GetMapping
    public ResponseEntity<List<Attendance>> getAllAttendance() {

        return ResponseEntity.ok(
                attendanceService.getAllAttendance()
        );
    }

    @GetMapping("/summary")
    public ResponseEntity<List<Map<String, Object>>> getAttendanceSummary(
            @RequestParam(defaultValue = "week") String period) {

        return ResponseEntity.ok(
                attendanceService.getAttendanceSummary(period)
        );
    }

    @GetMapping("/today")
    public ResponseEntity<List<Attendance>> getTodayAttendance() {

        return ResponseEntity.ok(
                attendanceService.getTodayAttendance()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Attendance> getAttendanceById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                attendanceService.getAttendanceById(id)
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<Attendance> updateAttendance(
            @PathVariable Long id,
            @RequestBody Attendance attendance) {

        return ResponseEntity.ok(
                attendanceService.updateAttendance(id, attendance)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteAttendance(
            @PathVariable Long id) {

        attendanceService.deleteAttendance(id);

        return ResponseEntity.ok(
                "Attendance deleted successfully"
        );
    }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<Map<String, String>> handleRuntimeException(RuntimeException ex) {
        Map<String, String> err = new HashMap<>();
        err.put("message", ex.getMessage());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(err);
    }
}