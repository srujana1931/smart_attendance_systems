package com.smartattendance.service;

import com.smartattendance.model.Leave;
import com.smartattendance.repository.LeaveRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LeaveService {

    @Autowired
    private LeaveRepository LeaveRepository;

    public Leave applyLeave(Leave leave) {
        leave.setStatus("Pending");
        return LeaveRepository.save(leave);
    }

    public List<Leave> getAllLeaves() {
        return LeaveRepository.findAll();
    }

    public void deleteLeave(Long id) {
        LeaveRepository.deleteById(id);
    }
}