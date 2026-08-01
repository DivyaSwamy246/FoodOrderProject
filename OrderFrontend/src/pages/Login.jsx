import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { loginUser } from "../services/authService";

function Login(){

const navigate=useNavigate();

const[email,setEmail]=useState("");

const[password,setPassword]=useState("");

const login=(e)=>{

e.preventDefault();

loginUser(email)

.then(()=>{

alert("Login Successful");

navigate("/");

})

.catch(()=>{

alert("Invalid Email");

});

};

return(

<>

<Navbar/>

<div className="container">

<div className="row justify-content-center">

<div className="col-md-5 mt-5">

<div className="card shadow">

<div className="card-body">

<h2 className="text-center mb-4">

Login

</h2>

<form onSubmit={login}>

<input

className="form-control mb-3"

placeholder="Email"

type="email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

required

/>

<input

className="form-control mb-3"

placeholder="Password"

type="password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

required

/>

<button

className="btn btn-danger w-100">

Login

</button>

</form>

<hr/>

<p className="text-center">

New User?

<Link to="/register">

 Register Here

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

export default Login;