import react, { useEffect, useState } from "react";
import "./LoginPage.css"
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Card from 'react-bootstrap/Card';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useContext } from 'react';
import { UserContext } from "../Context/Context";
const LoginPage = () => {
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState('');
    const {isLogged, setIsLogged} = useContext(UserContext);
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate()
    const db = [{
        "email": "gomyexample@gmail.com",
        "pass": "123"
    }]
    const onSubmit = (data, e) => {
        e.preventDefault();
        if (data.email === db[0].email && data.password === db[0].pass) {
            setIsLogged(true);
            
            navigate("/ProfilePage")
        } else {
            alert("Wrong info inserted");
        }
    }

    return (
        <div className="loginContainer">
            <Card className="loginCard">
                <Card.Body>
                    <form onSubmit={handleSubmit(onSubmit)}>

                        <Form.Group className="mb-3" controlId="formBasicEmail">
                            <Form.Label>Email address</Form.Label>
                            <Form.Control type="email" placeholder="Enter email" {...register("email")} required />

                        </Form.Group>

                        <Form.Group className="mb-3" controlId="formBasicPassword">
                            <Form.Label>Password</Form.Label>
                            <Form.Control type="password" placeholder="Password" {...register("password")} required />
                        </Form.Group>
                        <Form.Group className="mb-3" controlId="formBasicCheckbox">
                            <Form.Check type="checkbox" label="Check me out" />
                        </Form.Group>
                        <Button variant="primary" type="submit">
                            Submit
                        </Button>
                    </form></Card.Body></Card>
        </div>


    )

}



export default LoginPage