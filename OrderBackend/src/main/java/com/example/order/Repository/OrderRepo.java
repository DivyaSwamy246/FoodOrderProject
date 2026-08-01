package com.example.order.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.order.Entity.*;

public interface OrderRepo extends JpaRepository<Order, Integer>  {

}
