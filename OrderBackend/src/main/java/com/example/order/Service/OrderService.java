package com.example.order.Service;



import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.order.Entity.Food;
import com.example.order.Entity.Order;
import com.example.order.Repository.FoodRepo;
import com.example.order.Repository.OrderRepo;

@Service
public class OrderService {

    @Autowired
    private OrderRepo orderRepository;

    @Autowired
    private FoodRepo foodRepository;

    public Order placeOrder(Order order) {

        Food food = foodRepository.findById(order.getFood().getId()).orElse(null);

        if (food != null) {

            double total = food.getPrice() * order.getQuantity();

            order.setTotalPrice(total);
            order.setOrderStatus("PLACED");

            return orderRepository.save(order);
        }

        return null;
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    public Order getOrderById(Integer id) {
        return orderRepository.findById(id).orElse(null);
    }

    public String deleteOrder(Integer id) {

        orderRepository.deleteById(id);

        return "Order Deleted Successfully";
    }

}
