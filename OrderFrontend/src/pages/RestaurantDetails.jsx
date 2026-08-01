import { useEffect,useState } from "react";

import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";

import Footer from "../components/Footer";

import FoodCard from "../components/FoodCard";

import { getFoodsByRestaurant } from "../services/foodService";

function RestaurantDetails(){

const{id}=useParams();

const[foods,setFoods]=useState([]);

const [search,setSearch]=useState("");
useEffect(()=>{

getFoodsByRestaurant(id)

.then(res=>{

setFoods(res.data);

});

},[id]);

const addToCart=(food)=>{

let cart=

JSON.parse(localStorage.getItem("cart"))||[];

cart.push(food);

localStorage.setItem(

"cart",

JSON.stringify(cart)

);

alert("Added To Cart");

};

return(

<>
<h2>Restaurant Menu</h2>

<div className="input-group mb-4">

    <span className="input-group-text">

        <i className="bi bi-search"></i>

    </span>

    <input
        type="text"
        className="form-control"
        placeholder="Search Food"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
    />

</div>

<div className="row">

    {/* Food Cards */}

</div>
<Navbar/>

<div className="container mt-5">

<h2>

Restaurant Menu

</h2>

<div className="row mt-4">

{
foods
.filter(food =>
    food.foodName
        .toLowerCase()
        .includes(search.toLowerCase())
)
.map(food => (

    <FoodCard
        key={food.id}
        food={food}
        addToCart={addToCart}
    />

))

}

</div>

</div>

<Footer/>

</>

);

}

export default RestaurantDetails;