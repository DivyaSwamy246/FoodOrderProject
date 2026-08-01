package com.example.order.Service;



import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.order.Entity.User;
import com.example.order.Repository.UserRepo;

@Service
public class UserService {

    @Autowired
    private UserRepo repository;

    public User saveUser(User user) {
        return repository.save(user);
    }

    public List<User> getAllUsers() {
        return repository.findAll();
    }

    public User getUserById(Integer id) {
        return repository.findById(id).orElse(null);
    }

    public User updateUser(Integer id, User user) {

        User existing = repository.findById(id).orElse(null);

        if (existing != null) {
            existing.setName(user.getName());
            existing.setEmail(user.getEmail());
            existing.setPhone(user.getPhone());
            existing.setAddress(user.getAddress());

            return repository.save(existing);
        }

        return null;
    }

    public String deleteUser(Integer id) {
        repository.deleteById(id);
        return "User Deleted Successfully";
    }
}
