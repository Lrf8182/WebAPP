//if we wrap something in ProtectedRoute, then we need to have an authorization before we will be able to actually access this route

import {Navigate} from "react-router-dom";
import {jwtDecode} from "jwt-decode"
import api from "../api";
import { REFRESH_TOKEN, ACCESS_TOKEN } from "../constants";
import { useState, useEffect } from "react";


function ProtectedRoute({children}) {
    //When you call setIsAuthorized(true) or setIsAuthorized(false), you are telling React: "Please update the value of isAuthorized."
    const [isAuthorized, setIsAuthorized] = useState(null)

    //tells your React component to run the auth() function once, right after the component first loads.
    //.catch(() => setIsAuthorized(false))is an error handler, when catches an error, it sets isAuthorized to false.
    useEffect(() => {
        auth().catch(() => setIsAuthorized(false));
    }, []);

    const refreshToken =async () => {
        const refreshToken=localStorage.getItem(REFRESH_TOKEN)
        try{
            // send response to this route to get new access token   //res is the object recieved from the server after you make an api request.
            const res=await api.post("api/token/refresh/", {refresh: refreshToken}  );
            if (res.status === 200) {
                // save the new access token to local storage
                localStorage.setItem(ACCESS_TOKEN, res.data.access);
                setIsAuthorized(true)
            }
            else {
                setIsAuthorized(false)
            }
        }
        catch (error) {
            console.log(error)
            setIsAuthorized(false)
        }
    }

    const auth=async () => {
        const token=localStorage.getItem(ACCESS_TOKEN)
        if (!token) {
            setIsAuthorized(false)
            return
        }
        const decoded= jwtDecode(token)
        const tokenExp=decoded.exp
        const now=Date.now()/1000
        if (tokenExp < now) {
            await refreshToken()}
        else {
            setIsAuthorized(true)
        }
    }

    if (isAuthorized === null) {
        return <div>Loading...</div>;
    }

    //children is a special prop in React. It refers to whatever components you nest inside your ProtectedRoute component when you use it.
    return isAuthorized ? children : <Navigate to="/login" />

}


// makes your ProtectedRoute component available for other files in your project to use.   
// like  import ProtectedRoute from "./components/ProtectedRoute"
export default ProtectedRoute;