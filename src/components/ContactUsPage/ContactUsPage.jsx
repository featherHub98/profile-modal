import react, { useEffect, useState } from "react";
import {Button, Form, Card, Modal, Container } from 'react-bootstrap';
import UseModal from "../Modal/Modal";
import 'bootstrap/dist/css/bootstrap.min.css';
import './ContactUsPage.css';

const ContactUsPage = ()=>{
          
          const [formData, setFormData] = useState({
            name: '',
            email: '',
            message: '',
        });
        const [showModal,setShowModal] = useState(false)
        const handleChange = (e) => {
            const { name, value } = e.target;
            setFormData({ ...formData, [name]: value });
        };

        const handleSubmit = (e) => {
            e.preventDefault();
            // Handle form submission logic here (e.g., send data to an API)
            
          setShowModal(true)
            
            
        };
        const handleCloseModal=()=>{
            setShowModal (false)
            setFormData({ name: '', email: '', message: '' }); // Clear form
        }

        return (
            <Container>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formBasicName">
                    <Form.Label>Name</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter your name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control
                        type="email"
                        placeholder="Enter your email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    <Form.Text className="text-muted">
                        We'll never share your email with anyone else.
                    </Form.Text>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicMessage">
                    <Form.Label>Message</Form.Label>
                    <Form.Control
                        as="textarea"
                        rows={3}
                        placeholder="Your message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                    />
                </Form.Group>

                <Button variant="primary" type="submit">
                    Submit
                </Button>
                
            </Form>
            <UseModal 
                show={showModal} 
                onHide={handleCloseModal} 
                formData={formData} 
            /> </Container>
        );
    };


export default ContactUsPage