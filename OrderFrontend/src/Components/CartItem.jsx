function CartItem({ food, index, increase, decrease, removeItem }) {

    return (

        <div className="card mb-3 shadow">

            <div className="row g-0">

                <div className="col-md-3">

                    <img
                        src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600"
                        className="img-fluid rounded-start"
                        alt={food.foodName}
                    />

                </div>

                <div className="col-md-9">

                    <div className="card-body">

                        <h4>{food.foodName}</h4>

                        <p>{food.category}</p>

                        <h5>₹ {food.price}</h5>

                        <button
                            className="btn btn-secondary me-2"
                            onClick={() => decrease(index)}
                        >
                            -
                        </button>

                        <span className="fw-bold">
                            {food.quantity}
                        </span>

                        <button
                            className="btn btn-secondary ms-2"
                            onClick={() => increase(index)}
                        >
                            +
                        </button>

                        <button
                            className="btn btn-danger float-end"
                            onClick={() => removeItem(index)}
                        >
                            Remove
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default CartItem;
