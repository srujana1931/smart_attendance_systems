package com.smartattendance.service;

import com.smartattendance.model.Attendance;
import com.smartattendance.model.AttendanceStatus;
import com.smartattendance.model.Student;
import com.smartattendance.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class AttendanceService {


    @Autowired
    private AttendanceRepository attendanceRepository;


    @Autowired
    private StudentService studentService;



    // Save Attendance

    public Attendance markAttendance(Long studentId, LocalDate date, AttendanceStatus status) {

        Student student = studentService.getStudentById(studentId);

        Attendance attendance = new Attendance(
                student,
                date,
                status
        );

        return attendanceRepository.save(attendance);

    }




    // Get Attendance By Student

    public List<Attendance> getAttendanceByStudent(Long studentId) {

        return attendanceRepository.findByStudentId(studentId);

    }




    // Get Attendance By Date

    public List<Attendance> getAttendanceByDate(LocalDate date) {

        return attendanceRepository.findByDate(date);

    }




    // Get All Attendance

    public List<Attendance> getAllAttendance() {

        return attendanceRepository.findAll();

    }




    // Delete Attendance

    public void deleteAttendance(Long id) {

        attendanceRepository.deleteById(id);

    }


}