package com.smartattendance.service;

import com.smartattendance.dto.DashboardResponse;
import com.smartattendance.model.AttendanceStatus;
import com.smartattendance.repository.AttendanceRepository;
import com.smartattendance.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
public class DashboardService {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private AttendanceRepository attendanceRepository;

    public DashboardResponse getDashboardData() {

        long totalStudents = studentRepository.count();

        LocalDate today = LocalDate.now();

        long presentToday = attendanceRepository.countByDateAndStatus(
                today,
                AttendanceStatus.PRESENT
        );

        long absentToday = attendanceRepository.countByDateAndStatus(
                today,
                AttendanceStatus.ABSENT
        );

        double attendancePercentage = 0;

        if (totalStudents > 0) {
            attendancePercentage =
                    ((double) presentToday / totalStudents) * 100;
        }

        DashboardResponse response = new DashboardResponse();

        response.setTotalStudents(totalStudents);
        response.setPresentToday(presentToday);
        response.setAbsentToday(absentToday);
        response.setAttendancePercentage(
                Math.round(attendancePercentage * 100.0) / 100.0
        );

        return response;
    }
}