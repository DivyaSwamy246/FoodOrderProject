import React, { useEffect, useState } from "react";
import axios from "axios";

function Users() {

    const API = "http://localhost:8080/users";

    const [users, setUsers] = useState([]);

    const [user, setUser] = useState({
        name: "",
        email: "",
        phone: "",
        address: ""
    });

    const [editId, setEditId] = useState(null);

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = () => {
        axios.get(API)
            .then((response) => setUsers(response.data))
            .catch((error) => console.log(error));
    };

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {

        e.preventDefault();

        if (editId == null) {

            axios.post(API, user)
                .then(() => {
                    alert("User Added Successfully");
                    loadUsers();
                    clearForm();
                });

        } else {

            axios.put(`${API}/${editId}`, user)
                .then(() => {
                    alert("User Updated Successfully");
                    loadUsers();
                    clearForm();
                    setEditId(null);
                });

        }

    };

    const editUser = (u) => {

        setUser({
            name: u.name,
            email: u.email,
            phone: u.phone,
            address: u.address
        });

        setEditId(u.id);

    };

    const deleteUser = (id) => {

        if (window.confirm("Are you sure?")) {

            axios.delete(`${API}/${id}`)
                .then(() => {
                    alert("User Deleted");
                    loadUsers();
                });

        }

    };

    const clearForm = () => {

        setUser({
            name: "",
            email: "",
            phone: "",
            address: ""
        });

    };

    return (

        <div className="container mt-4">

            <div className="card shadow">

                <div className="card-header bg-primary text-white">

                    <h3>User Registration</h3>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label>Name</label>

                            <input
                                type="text"
                                name="name"
                                value={user.name}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />

                        </div>

                        <div className="mb-3">

                            <label>Email</label>

                            <input
                                type="email"
                                name="email"
                                value={user.email}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />

                        </div>

                        <div className="mb-3">

                            <label>Phone</label>

                            <input
                                type="text"
                                name="phone"
                                value={user.phone}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />

                        </div>

                        <div className="mb-3">

                            <label>Address</label>

                            <textarea
                                name="address"
                                value={user.address}
                                onChange={handleChange}
                                className="form-control"
                                required
                            />

                        </div>

                        <button className="btn btn-success">

                            {editId == null ? "Add User" : "Update User"}

                        </button>

                    </form>

                </div>

            </div>

            <br />

            <table className="table table-bordered table-hover shadow">

                <thead className="table-dark">

                    <tr>

                        <th>Id</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Address</th>
                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        users.map((u) => (

                            <tr key={u.id}>

                                <td>{u.id}</td>
                                <td>{u.name}</td>
                                <td>{u.email}</td>
                                <td>{u.phone}</td>
                                <td>{u.address}</td>

                                <td>

                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => editUser(u)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deleteUser(u.id)}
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

export default Users;