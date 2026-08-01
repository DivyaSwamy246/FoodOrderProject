import axios from "axios";

const API = "http://localhost:8080/restaurants";

export const getRestaurants = () => axios.get(API);

export const getRestaurantById = (id) => axios.get(`${API}/${id}`);

export const addRestaurant = (restaurant) =>
    axios.post(API, restaurant);

export const updateRestaurant = (id, restaurant) =>
    axios.put(`${API}/${id}`, restaurant);

export const deleteRestaurant = (id) =>
    axios.delete(`${API}/${id}`);