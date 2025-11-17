import axios from "axios"
import { ACCESS_TOKEN } from "./constants"

// create a resuable api instance with a base url
const api=axios.create({
    baseURL:import.meta.env.VITE_API_URL
})

//A middleware that runs before every request(from your browser) is sent out 
// to the server.
api.interceptors.request.use(
    (config)=>{
        const token=localStorage.getItem(ACCESS_TOKEN);
        if(token){
            // Attach to the headers
            config.headers.Authorization=`Bearer ${token}`;
        }
        return config;
    },
    (error)=>{
        return Promise.reject(error);
    }

)

export default api

