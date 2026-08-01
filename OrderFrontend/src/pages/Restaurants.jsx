import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";

import Footer from "../components/Footer";

import RestaurantCard from "../components/RestaurantCard";

import { getRestaurants } from "../services/restaurantService";

function Restaurants(){

const[restaurants,setRestaurants]=useState([]);

const[search,setSearch]=useState("");

useEffect(()=>{

loadRestaurants();

},[]);

const loadRestaurants=()=>{

getRestaurants()

.then(res=>{

setRestaurants(res.data);

});

};

return(

<>

<Navbar/>

<div className="container mt-5">

<h2>

Popular Restaurants

</h2>



<div className="input-group mb-4">

    <span className="input-group-text">

        <i className="bi bi-search"></i>

    </span>

    <input
        type="text"
        className="form-control"
        placeholder="Search Restaurant"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
    />

</div>

<div className="row">

{

restaurants

.filter(r=>

r.restaurantName

.toLowerCase()

.includes(search.toLowerCase())

)

.map(r=>

<RestaurantCard

key={r.id}

restaurant={r}

/>

)

}

</div>

</div>

<Footer/>

</>

);

}

export default Restaurants;