import { Link } from "react-router-dom";

function RestaurantCard({ restaurant }) {

    return (
      
        <div className="col-md-4 mb-4">

            <div className="card shadow h-100">

                <img
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600"
                    className="card-img-top"
                    height="220"
                    alt={restaurant.restaurantName}
                />
<div className="d-flex justify-content-between">

<h5>

{restaurant.restaurantName}

</h5>

<span className="badge bg-success">

<p>
    <i className="bi bi-star-fill text-warning"></i>
    {" "}
    {restaurant.rating}
</p>

</span>

                    <Link
                        to={`/restaurant/${restaurant.id}`}
                        className="btn btn-danger"
                    >
                        View Menu
                    </Link>
</div>
               

            </div>

        </div>

    );

}

export default RestaurantCard;