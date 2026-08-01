import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function Home() {

    const [users, setUsers] = useState(0);
    const [restaurants, setRestaurants] = useState(0);
    const [foods, setFoods] = useState(0);
    const [orders, setOrders] = useState(0);

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = () => {

        axios.get("http://localhost:8080/users")
            .then(res => setUsers(res.data.length));

        axios.get("http://localhost:8080/restaurants")
            .then(res => setRestaurants(res.data.length));

        axios.get("http://localhost:8080/foods")
            .then(res => setFoods(res.data.length));

        axios.get("http://localhost:8080/orders")
            .then(res => setOrders(res.data.length));

    };

    return (

        <>

            {/* Navbar */}

            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

                <div className="container">

                    <Link className="navbar-brand" to="/">
                        🍔 Food Ordering
                    </Link>

                    <div>

                        <Link className="btn btn-outline-light me-2" to="/users">
                            Users
                        </Link>

                        <Link className="btn btn-outline-light me-2" to="/restaurants">
                            Restaurants
                        </Link>

                        <Link className="btn btn-outline-light me-2" to="/foods">
                            Foods
                        </Link>

                        <Link className="btn btn-outline-light" to="/orders">
                            Orders
                        </Link>

                    </div>

                </div>

            </nav>

            {/* Welcome */}

            <div className="container mt-5">

                <div className="p-5 mb-4 bg-primary text-white rounded">

                    <h1>🍽 Welcome to Online Food Ordering System</h1>

                    <p className="lead">

                        Manage Users, Restaurants, Foods and Orders from one dashboard.

                    </p>

                </div>

                {/* Dashboard Cards */}

                <div className="row">

                    <div className="col-md-3">

                        <div className="card text-center shadow">

                            <div className="card-body">

                                <h2>{users}</h2>

                                <h5>Total Users</h5>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card text-center shadow">

                            <div className="card-body">

                                <h2>{restaurants}</h2>

                                <h5>Total Restaurants</h5>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card text-center shadow">

                            <div className="card-body">

                                <h2>{foods}</h2>

                                <h5>Total Foods</h5>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3">

                        <div className="card text-center shadow">

                            <div className="card-body">

                                <h2>{orders}</h2>

                                <h5>Total Orders</h5>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </>

    );
}

export default Home;