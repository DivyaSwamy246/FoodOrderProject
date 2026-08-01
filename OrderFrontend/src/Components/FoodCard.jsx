function FoodCard({food,addToCart}){

return(

<div className="col-lg-4 col-md-6 mb-4">

<div className="card h-100 shadow">

<img

src={food.imageUrl}

className="card-img-top"

height="220"

alt={food.foodName}

/>

<div className="card-body">

<h4>{food.foodName}</h4>

<p>{food.category}</p>

<h5 className="text-danger">

₹ {food.price}

</h5>

<button

className="btn btn-danger w-100"

onClick={()=>addToCart(food)}

>

Add to Cart

</button>
  <button className="btn btn-outline-danger">
        <i className="bi bi-heart-fill"></i>
    </button>

</div>

</div>

</div>

);

}

export default FoodCard;