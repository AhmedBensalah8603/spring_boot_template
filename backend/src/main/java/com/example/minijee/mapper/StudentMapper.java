package com.example.minijee.mapper;

import com.example.minijee.dto.StudentDTO;
import com.example.minijee.entity.Student;
import org.springframework.stereotype.Component;

@Component
public class StudentMapper {

    public StudentDTO toDTO(Student student) {
        if (student == null) return null;

        return StudentDTO.builder()
                .id(student.getId())
                .firstName(student.getFirstName())
                .lastName(student.getLastName())
                .email(student.getEmail())
                .program(student.getProgram())
                .createdAt(student.getCreatedAt())
                .updatedAt(student.getUpdatedAt())
                .build();
    }

    public Student toEntity(StudentDTO dto) {
        if (dto == null) return null;

        return Student.builder()
                .id(dto.getId())
                .firstName(dto.getFirstName())
                .lastName(dto.getLastName())
                .email(dto.getEmail())
                .program(dto.getProgram())
                .build();
    }

    public void updateEntityFromDTO(StudentDTO dto, Student student) {
        if (dto.getFirstName() != null) student.setFirstName(dto.getFirstName());
        if (dto.getLastName() != null) student.setLastName(dto.getLastName());
        if (dto.getEmail() != null) student.setEmail(dto.getEmail());
        if (dto.getProgram() != null) student.setProgram(dto.getProgram());
    }
}
