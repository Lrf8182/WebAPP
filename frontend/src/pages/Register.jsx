import Form from "../components/Form";

function Register(){
    // set the route we want to request to and the method we want to use
    return <Form route="api/user/register/" method="register" />
}

export default Register;