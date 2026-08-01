import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

import Footer from "../components/Footer";

import CartItem from "../components/CartItem";

import {

getCart,

saveCart,

getTotal

} from "../services/cartService";

function Cart(){

const navigate=useNavigate();

const[cart,setCart]=useState([]);

useEffect(()=>{

setCart(getCart());

},[]);

const increase=(index)=>{

const temp=[...cart];

temp[index].quantity++;

saveCart(temp);

setCart(temp);

};

const decrease=(index)=>{

const temp=[...cart];

if(temp[index].quantity>1){

temp[index].quantity--;

saveCart(temp);

setCart(temp);

}

};

const removeItem=(index)=>{

const temp=[...cart];

temp.splice(index,1);

saveCart(temp);

setCart(temp);

};

return(

<>

<Navbar/>

<div className="container mt-5">

<h2>

My Cart

</h2>

{

cart.length===0?

<div className="alert alert-warning">

Cart Empty

</div>

:

cart.map((food,index)=>

<CartItem

key={food.id}

food={food}

index={index}

increase={increase}

decrease={decrease}

removeItem={removeItem}

/>

)

}

<div className="text-end mt-4">

<h3>

Grand Total : ₹ {getTotal()}

</h3>

<button

className="btn btn-success"

onClick={()=>navigate("/checkout")}

>

Checkout

</button>

</div>

</div>

<Footer/>

</>

);

}

export default Cart;