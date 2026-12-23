package com.my.course_site.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;


@Data//
@AllArgsConstructor
@NoArgsConstructor
public class User {

    private int id;

    private String name;

    private String gender;

    private String phone;

    private String email;

    private String street;

    private String city;

    private String state;

    private String country;

    private int pincode;

    private LocalDate DOB;


}
