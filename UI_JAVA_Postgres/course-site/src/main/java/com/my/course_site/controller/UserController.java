package com.my.course_site.controller;


import com.my.course_site.DTO.User;
import com.my.course_site.Repository.UserRepository;
import com.my.course_site.entity.UserEntity;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/user")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ModelMapper mapper;

    @PostMapping("/createUser")
    public User createUser(@RequestBody UserEntity userEntity){
        System.out.println("create user -=----------> "+userEntity);
        return mapper.map(userRepository.save(userEntity),User.class);

    }

    @GetMapping("/findAll")
    public Object createUser(){
        List<UserEntity> userEntities = userRepository.findAll();
        if(!userEntities.isEmpty()){
            return ResponseEntity.ok(userEntities);
        }
        return ResponseEntity.notFound();
    }

    @GetMapping("/{name}/{pincode}")
    public boolean validateUser(@PathVariable String name, @PathVariable int pincode){
        if(userRepository.existsByNameAndPincode(name,pincode)){
            return true;
        }
        return false;
    }

}
