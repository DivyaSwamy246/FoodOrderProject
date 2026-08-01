import React, { useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Checkout() {

    const [customer, setCustomer] = useState({

        name: "",

        phone: "",

        address: ""

    });

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const total = cart.reduce(

        (sum, item) => sum + item.price * item.quantity,

        0

    );

    const change = (e) => {

        setCustomer({

            ...customer,

            [e.target.name]: e.target.value

        });

    };

    const placeOrder = () => {

        const order = {

            customer,

            items: cart,

            total

        };

        axios.post("http://localhost:8080/orders", order)

            .then(() => {

                alert("Order Placed Successfully");

                localStorage.removeItem("cart");

                window.location.href = "/orders";

            })

            .catch(() => {

                alert("Unable to Place Order");

            });

    };

    return (

        <>

            <Navbar />

            <div className="container mt-5">

                <div className="card shadow">

                    <div className="card-body">

                        <h2>

                            Checkout

                        </h2>

                        <input

                            className="form-control mb-3"

                            placeholder="Customer Name"

                            name="name"

                            value={customer.name}

                            onChange={change}

                        />

                        <input

                            className="form-control mb-3"

                            placeholder="Phone Number"

                            name="phone"

                            value={customer.phone}

                            onChange={change}

                        />

                        <textarea

                            className="form-control mb-3"

                            placeholder="Delivery Address"

                            name="address"

                            value={customer.address}

                            onChange={change}

                        />

                        <h3>

                            Grand Total : ₹ {total}

                        </h3>

                        <button

                            className="btn btn-danger w-100"

                            onClick={placeOrder}

                        >

                            Place Order

                        </button>

                    </div>

                </div>

            </div>

            <Footer />

        </>

    );

}

export default Checkout;