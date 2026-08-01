import React,{useEffect,useState} from "react";
import axios from "axios";

function Foods(){

const FOOD_API="http://localhost:8080/foods";
const REST_API="http://localhost:8080/restaurants";

const[foods,setFoods]=useState([]);
const[restaurants,setRestaurants]=useState([]);

const[food,setFood]=useState({
foodName:"",
category:"",
price:"",
restaurant:{
id:""
}
});

const[editId,setEditId]=useState(null);

useEffect(()=>{

loadFoods();
loadRestaurants();

},[]);

const loadFoods=()=>{

axios.get(FOOD_API)
.then(res=>setFoods(res.data));

};

const loadRestaurants=()=>{

axios.get(REST_API)
.then(res=>setRestaurants(res.data));

};

const handleChange=(e)=>{

const{name,value}=e.target;

if(name==="restaurantId"){

setFood({

...food,

restaurant:{
id:value
}

});

}
else{

setFood({

...food,

[name]:value

});

}

};

const handleSubmit=(e)=>{

e.preventDefault();

if(editId==null){

axios.post(FOOD_API,food)
.then(()=>{

alert("Food Added");

loadFoods();

clearForm();

});

}
else{

axios.put(FOOD_API+"/"+editId,food)
.then(()=>{

alert("Food Updated");

loadFoods();

clearForm();

setEditId(null);

});

}

};

const editFood=(f)=>{

setFood({

foodName:f.foodName,

category:f.category,

price:f.price,

restaurant:{
id:f.restaurant.id
}

});

setEditId(f.id);

};

const deleteFood=(id)=>{

if(window.confirm("Delete Food?")){

axios.delete(FOOD_API+"/"+id)
.then(()=>loadFoods());

}

};

const clearForm=()=>{

setFood({

foodName:"",
category:"",
price:"",
restaurant:{
id:""
}

});

};

return(

<div className="container mt-4">

<div className="card shadow">

<div className="card-header bg-primary text-white">

<h3>Food Details</h3>

</div>

<div className="card-body">

<form onSubmit={handleSubmit}>

<input
className="form-control mb-3"
placeholder="Food Name"
name="foodName"
value={food.foodName}
onChange={handleChange}
required
/>

<input
className="form-control mb-3"
placeholder="Category"
name="category"
value={food.category}
onChange={handleChange}
required
/>

<input
type="number"
className="form-control mb-3"
placeholder="Price"
name="price"
value={food.price}
onChange={handleChange}
required
/>

<select
className="form-select mb-3"
name="restaurantId"
value={food.restaurant.id}
onChange={handleChange}
required>

<option value="">Select Restaurant</option>

{
restaurants.map(r=>(
<option key={r.id} value={r.id}>
{r.restaurantName}
</option>
))
}

</select>

<button className="btn btn-primary">

{editId==null?"Add Food":"Update Food"}

</button>

</form>

</div>

</div>

<br/>

<table className="table table-bordered table-hover">

<thead className="table-dark">

<tr>

<th>ID</th>
<th>Food</th>
<th>Category</th>
<th>Price</th>
<th>Restaurant</th>
<th>Action</th>

</tr>

</thead>

<tbody>

{
foods.map(f=>(

<tr key={f.id}>

<td>{f.id}</td>
<td>{f.foodName}</td>
<td>{f.category}</td>
<td>{f.price}</td>
<td>{f.restaurant?.restaurantName}</td>

<td>

<button
className="btn btn-warning me-2"
onClick={()=>editFood(f)}
>
Edit
</button>

<button
className="btn btn-danger"
onClick={()=>deleteFood(f.id)}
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

export default Foods;