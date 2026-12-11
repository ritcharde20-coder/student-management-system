
package com.studentmanagement.student;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.Pattern;

@Entity
@Table(name = "students")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    @Pattern(regexp = "^[A-Za-z][A-Za-z' -]*$", message = "Name must contain letters only")
    @NotBlank(message = "First name is required") 
    @Size(max = 80, message = "First name must be 80 characters or fewer")
    private String firstName;

    @Column(nullable = false)
    @Pattern(regexp = "^[A-Za-z][A-Za-z' -]*$", message = "Name must contain letters only")
    @NotBlank(message = "Last name is required")
    @Size(max = 80, message = "Last name must be 80 characters or fewer")
    private String lastName;

    @Column(nullable = false, unique = true)
    @NotBlank(message = "Email is required")
    @Email(message = "Please enter a valid email address")
    @Size(max = 120, message = "Email must be 120 characters or fewer")
    private String email;

    @NotBlank(message = "Phone number is required") 
    @Pattern(regexp = "^[0-9+()\\-\\s]{7,20}$", message = "Enter a valid phone number")
    @Size(max = 30, message = "Phone number must be 30 characters or fewer")
    private String phone;

    @Pattern(regexp = "^[A-Za-z0-9 .&\\-]{2,120}$", message = "Course contains invalid characters")
    @NotBlank(message = "Course is required") 
    @Size(max = 120, message = "Course must be 120 characters or fewer")
    private String course;

    // Default constructor
    public Student() {
    }

    // Getters and setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getCourse() {
        return course;
    }

    public void setCourse(String course) {
        this.course = course;
    }
}
