package com.smartattendance.dto;

public class DashboardDTO {

    private long totalStudents;
    private long presentStudents;
    private long absentStudents;
    private long totalLeaves;

    public DashboardDTO() {
    }

    public DashboardDTO(long totalStudents, long presentStudents,
                        long absentStudents, long totalLeaves) {
        this.totalStudents = totalStudents;
        this.presentStudents = presentStudents;
        this.absentStudents = absentStudents;
        this.totalLeaves = totalLeaves;
    }

    public long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public long getPresentStudents() {
        return presentStudents;
    }

    public void setPresentStudents(long presentStudents) {
        this.presentStudents = presentStudents;
    }

    public long getAbsentStudents() {
        return absentStudents;
    }

    public void setAbsentStudents(long absentStudents) {
        this.absentStudents = absentStudents;
    }

    public long getTotalLeaves() {
        return totalLeaves;
    }

    public void setTotalLeaves(long totalLeaves) {
        this.totalLeaves = totalLeaves;
    }
}