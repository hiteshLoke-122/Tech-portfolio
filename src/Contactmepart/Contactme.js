import bootstrap from "bootstrap/dist/css/bootstrap.min.css";
import React from "react";
import './Contactme.css';

function Contactme() {
    return ( 
        <div className="container mt-5"> 
            <h1 className="text-center mb-4"><b>Contact Now</b></h1> 
            <form className="p-4 border rounded"> 
                <div className="mb-3"> 
                    <label className="form-label">Name</label> 
                    <input type="text" className="form-control" placeholder="Enter your name" /> 
                </div> 
                <div className="mb-3"> 
                    <label className="form-label">Email</label> 
                    <input type="email" className="form-control" placeholder="Enter your email" /> 
                </div> 
                <div className="mb-3"> 
                    <label className="form-label">Message</label> 
                    <textarea className="form-control" rows="4" placeholder="Write your message"></textarea> 
                </div> 
                <div className="d-flex justify-content-center">
                    <button className="btn btn-primary">Send Message</button>
                </div>
            </form> 
        </div> 
    );
};

export default Contactme;