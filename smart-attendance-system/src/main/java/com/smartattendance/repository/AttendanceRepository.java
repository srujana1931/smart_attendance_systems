package com.smartattendance.repository;

import com.smartattendance.model.Attendance;
import com.smartattendance.model.AttendanceStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    // Get attendance by student
    List<Attendance> findByStudentId(Long studentId);

    // Get attendance by date
    List<Attendance> findByDate(LocalDate date);

    // Get attendance by student and date
    List<Attendance> findByStudentIdAndDate(Long studentId, LocalDate date);

    // Count total attendance records for a date
    long countByDate(LocalDate date);

    // Count Present/Absent records for a date
    long countByDateAndStatus(LocalDate date, AttendanceStatus status);
}