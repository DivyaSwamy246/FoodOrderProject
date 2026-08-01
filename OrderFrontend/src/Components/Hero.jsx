import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";

function Home(){

return(

<>

<Navbar/>

<Hero/>

<div className="container mt-5">

<h2 className="mb-4">

🔥 Popular Categories

</h2>

<div className="row">

<div className="col-md-3">

<div className="card shadow">

<img
src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
className="card-img-top"
height="200"
/>

<div className="card-body text-center">

<h5>Pizza</h5>

</div>

</div>

</div>

<div className="col-md-3">

<div className="card shadow">

<img
src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
className="card-img-top"
height="200"
/>

<div className="card-body text-center">

<h5>Burger</h5>

</div>

</div>

</div>

<div className="col-md-3">

<div className="card shadow">

<img
src="https://images.unsplash.com/photo-1631452180519-c014fe946bc7"
className="card-img-top"
height="200"
/>

<div className="card-body text-center">

<h5>Biryani</h5>

</div>

</div>

</div>

<div className="col-md-3">

<div className="card shadow">

<img
src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
className="card-img-top"
height="200"
/>

<div className="card-body text-center">

<h5>Desserts</h5>
<h1>

Delicious Food

Delivered To Your Door

</h1>

<p>

Order from

1000+

Restaurants

</p>

<button className="btn btn-warning btn-lg">

Order Now

</button>
</div>

</div>

</div>

</div>

</div>

<Footer/>

</>

);

}

export default Home;