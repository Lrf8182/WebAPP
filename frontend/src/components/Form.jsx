import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../constants";
import "../styles/Form.css"
import LoadingIndicator from "./LoadingIndicator";

// How to use: On Login page: <Form route="api/token/" method="login"/>
//take in route and method as props
function Form({ route, method }) {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const name = method === "login" ? "Login" : "Register"

    const handleSubmit = async (e) => {
        setLoading(true)
        e.preventDefault()

        try {
            //Axios takes this JavaScript object, converts it into a JSON string ({"username": "...", "password": "..."}), and puts it in the body of the HTTP request.
            const res = await api.post(route, {
                username,
                password
            })
            if (method === "login") {
                localStorage.setItem(ACCESS_TOKEN, res.data.access)
                localStorage.setItem(REFRESH_TOKEN, res.data.refresh)
                // navigate to home page
                navigate("/")
            } else {
                // IN register, we need to login to get tokens
                navigate("/login")
            }

        }
        catch (error) {
            alert(error)
        } finally {
            setLoading(false)
        }

    }

    return (<form onSubmit={handleSubmit} className="form-container">
        <h1>{name}</h1>
        <input
            className="form-input"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
        />
        <input
            className="form-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
        />
        {loading && <LoadingIndicator />}
        <button className="form-button" type="submit">
            {name}
        </button>

    </form>)
}

export default Form
// type="submit" It tells the browser: "When the user clicks me, fire the onSubmit event on the parent <form> tag