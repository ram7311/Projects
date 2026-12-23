package com.my.course_site.Repository;


import com.my.course_site.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<UserEntity, Long> {
    boolean existsByNameAndPincode(String name, int pincode);
}
