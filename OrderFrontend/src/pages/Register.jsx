import { useState } from "react";

import { Link,useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

import Footer from "../components/Footer";

import { registerUser } from "../services/authService";

function Register(){

const navigate=useNavigate();

const[user,setUser]=useState({

name:"",

email:"",

phone:"",

address:""

});

const change=(e)=>{

setUser({

...user,

[e.target.name]:e.target.value

});

};

const register=(e)=>{

e.preventDefault();

registerUser(user)

.then(()=>{

alert("Registration Successful");

navigate("/login");

});

};

return(

<>

<Navbar/>

<div className="container">

<div className="row justify-content-center">

<div className="col-md-6 mt-5">

<div className="card shadow">

<div className="card-body">

<h2 className="text-center mb-4">

Create Account

</h2>

<form onSubmit={register}>

<input

className="form-control mb-3"

placeholder="Name"

name="name"

value={user.name}

onChange={change}

required

/>

<input

className="form-control mb-3"

placeholder="Email"

name="email"

type="email"

value={user.email}

onChange={change}

required

/>

<input

className="form-control mb-3"

placeholder="Phone"

name="phone"

value={user.phone}

onChange={change}

required

/>

<textarea

className="form-control mb-3"

placeholder="Address"

name="address"

value={user.address}

onChange={change}

required

/>

<button

className="btn btn-success w-100">

Register

</button>

</form>

<hr/>

<p className="text-center">

Already Registered?

<Link to="/login">

 Login

</Link>

</p>

</div>

</div>

</div>

</div>

</div>

<Footer/>

</>

);

}

export default Register;