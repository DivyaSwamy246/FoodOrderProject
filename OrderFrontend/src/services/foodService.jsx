import axios from "axios";

const API="http://localhost:8080/foods";

export const getFoodsByRestaurant=(id)=>{

return axios.get(API+"/restaurant/"+id);

};