import { Link } from "react-router-dom";

function Navbar(){
const cart=

JSON.parse(localStorage.getItem("cart"))||[];
return(

<nav className="navbar navbar-expand-lg navbar-dark bg-danger shadow">

<div className="container">

<Link className="navbar-brand fw-bold fs-3" to="/">

🍔 FoodHub

</Link>

<button
className="navbar-toggler"
data-bs-toggle="collapse"
data-bs-target="#menu">

<span className="navbar-toggler-icon"></span>

</button>

<div className="collapse navbar-collapse" id="menu">

<ul className="navbar-nav ms-auto">

<li className="nav-item">

<Link className="nav-link" to="/">Home</Link>

</li>

<li className="nav-item">

<Link className="nav-link" to="/restaurants">

Restaurants

</Link>

</li>

<li className="nav-item">

<Link className="nav-link" to="/cart">

 <i className="bi bi-cart-fill"></i>
    {" "}
    Cart

<span className="badge bg-warning ms-2">

{cart.length}

</span>

</Link>

</li>

<li className="nav-item">

<Link className="nav-link" to="/orders">

Orders

</Link>

</li>

<li className="nav-item">
    <Link className="nav-link" to="/login">
        Login
    </Link>
</li>

<li className="nav-item">
    <Link className="nav-link" to="/register">
        Register
    </Link>
</li>

</ul>

</div>

</div>

</nav>

);

}

export default Navbar;