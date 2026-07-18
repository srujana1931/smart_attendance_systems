package com.smartattendance.dto;

public class DashboardResponse {

    private long totalStudents;
    private long presentToday;
    private long absentToday;
    private double attendancePercentage;

    public DashboardResponse() {
    }

    public DashboardResponse(long totalStudents,
                             long presentToday,
                             long absentToday,
                             double attendancePercentage) {
        this.totalStudents = totalStudents;
        this.presentToday = presentToday;
        this.absentToday = absentToday;
        this.attendancePercentage = attendancePercentage;
    }

    public long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public long getPresentToday() {
        return presentToday;
    }

    public void setPresentToday(long presentToday) {
        this.presentToday = presentToday;
    }

    public long getAbsentToday() {
        return absentToday;
    }

    public void setAbsentToday(long absentToday) {
        this.absentToday = absentToday;
    }

    public double getAttendancePercentage() {
        return attendancePercentage;
    }

    public void setAttendancePercentage(double attendancePercentage) {
        this.attendancePercentage = attendancePercentage;
    }
}