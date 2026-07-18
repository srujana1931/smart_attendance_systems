package com.smartattendance.service;

import com.smartattendance.model.Student;
import com.smartattendance.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    // Add Student
    public Student addStudent(Student student) {
        return studentRepository.save(student);
    }

    // Get All Students
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    // Get Student By ID
    public Student getStudentById(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student not found with id: " + id));
    }

    // Update Student
    public Student updateStudent(Long id, Student updatedStudent) {

        Student student = getStudentById(id);

        student.setRollNumber(updatedStudent.getRollNumber());
        student.setName(updatedStudent.getName());
        student.setDepartment(updatedStudent.getDepartment());
        student.setSection(updatedStudent.getSection());
        student.setStatus(updatedStudent.getStatus());
        student.setPhoto(updatedStudent.getPhoto());

        return studentRepository.save(student);
    }

    // Delete Student
    public void deleteStudent(Long id) {

        Student student = getStudentById(id);

        studentRepository.delete(student);
    }
}