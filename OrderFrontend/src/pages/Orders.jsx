import React, { useEffect, useState } from "react";
import axios from "axios";

function Orders() {

    const USER_API = "http://localhost:8080/users";
    const FOOD_API = "http://localhost:8080/foods";
    const ORDER_API = "http://localhost:8080/orders";

    const [users, setUsers] = useState([]);
    const [foods, setFoods] = useState([]);
    const [orders, setOrders] = useState([]);

    const [order, setOrder] = useState({
        user: { id: "" },
        food: { id: "" },
        quantity: ""
    });

    const [total, setTotal] = useState(0);
useEffect(()=>{

axios

.get("http://localhost:8080/orders")

.then(res=>{

setOrders(res.data);

});

},[]);
    // useEffect(() => {
    //     loadUsers();
    //     loadFoods();
    //     loadOrders();
    // }, []);

    const loadUsers = () => {
        axios.get(USER_API)
            .then(res => setUsers(res.data));
    };

    const loadFoods = () => {
        axios.get(FOOD_API)
            .then(res => setFoods(res.data));
    };

    const loadOrders = () => {
        axios.get(ORDER_API)
            .then(res => setOrders(res.data));
    };

    const handleChange = (e) => {

        const { name, value } = e.target;

        if (name === "userId") {

            setOrder({
                ...order,
                user: {
                    id: value
                }
            });

        }
        else if (name === "foodId") {

            const selectedFood = foods.find(f => f.id == value);

            setOrder({
                ...order,
                food: {
                    id: value
                }
            });

            if (selectedFood) {
                setTotal(selectedFood.price * (order.quantity || 0));
            }

        }
        else if (name === "quantity") {

            const selectedFood = foods.find(f => f.id == order.food.id);

            if (selectedFood) {
                setTotal(selectedFood.price * value);
            }

            setOrder({
                ...order,
                quantity: value
            });

        }

    };

    const placeOrder = (e) => {

        e.preventDefault();

        axios.post(ORDER_API, order)
            .then(() => {
{

order.orderStatus==="PLACED" ?

<span className="badge bg-primary">

Placed

</span>

:

order.orderStatus==="PREPARING"?

<span className="badge bg-warning">

Preparing

</span>

:

order.orderStatus==="DELIVERED"?

<span className="badge bg-success">

Delivered

</span>

:

<span className="badge bg-danger">

Cancelled

</span>

}
                // alert("Order Placed Successfully");

                // loadOrders();

                // setOrder({
                //     user: { id: "" },
                //     food: { id: "" },
                //     quantity: ""
                // });

                // setTotal(0);

            });

    };

    const deleteOrder = (id) => {

        if (window.confirm("Delete Order?")) {

            axios.delete(ORDER_API + "/" + id)
                .then(() => {

                    alert("Order Deleted");

                    loadOrders();

                });

        }

    };

    return (

        <div className="container mt-4">

            <div className="card shadow">

                <div className="card-header bg-success text-white">

                    <h3>Place Order</h3>

                </div>

                <div className="card-body">

                    <form onSubmit={placeOrder}>

                        <select
                            className="form-select mb-3"
                            name="userId"
                            value={order.user.id}
                            onChange={handleChange}
                            required>

                            <option value="">Select User</option>

                            {
                                users.map(user => (
                                    <option key={user.id} value={user.id}>
                                        {user.name}
                                    </option>
                                ))
                            }

                        </select>

                        <select
                            className="form-select mb-3"
                            name="foodId"
                            value={order.food.id}
                            onChange={handleChange}
                            required>

                            <option value="">Select Food</option>

                            {
                                foods.map(food => (
                                    <option key={food.id} value={food.id}>
                                        {food.foodName} - ₹{food.price}
                                    </option>
                                ))
                            }

                        </select>

                        <input
                            type="number"
                            className="form-control mb-3"
                            placeholder="Quantity"
                            name="quantity"
                            value={order.quantity}
                            onChange={handleChange}
                            required
                        />

                        <h4>Total Price : ₹ {total}</h4>

                        <button className="btn btn-success">
                            Place Order
                        </button>

                    </form>

                </div>

            </div>

            <br />

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>
                        <th>User</th>
                        <th>Food</th>
                        <th>Quantity</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        orders.map(order => (

                            <tr key={order.id}>

                                <td>{order.id}</td>
                                <td>{order.user?.name}</td>
                                <td>{order.food?.foodName}</td>
                                <td>{order.quantity}</td>
                                <td>₹ {order.totalPrice}</td>
                                <td>{order.orderStatus}</td>

                                <td>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deleteOrder(order.id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

        </div>

    );

}

export default Orders;