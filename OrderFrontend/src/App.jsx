
import {BrowserRouter,Routes,Route} from "react-router-dom";

import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RestaurantDetails from "./pages/RestaurantDetails";
import Checkout from "./pages/Checkout";
import Users from "./pages/Users";
import Foods from "./pages/Foods";
function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Home/>}/>

<Route path="/restaurants" element={<Restaurants/>}/>

<Route path="/restaurant/:id" element={<RestaurantDetails/>}/>

<Route path="/cart" element={<Cart/>}/>

<Route path="/checkout" element={<Checkout/>}/>

<Route path="/orders" element={<Orders/>}/>

<Route path="/login" element={<Login/>}/>

<Route path="/register" element={<Register/>}/>
<Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/foods" element={<Foods />} />

</Routes>
</BrowserRouter>

);

}

export default App;