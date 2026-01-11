import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function HomePage () {
    const navigate = useNavigate();
    return (
        <div>
            <h1 className="page-header">Home page</h1>
            <h3>Welcome! This is the public home page</h3>
            <div className="input-container">
                <input type="text" className="status-input" placeholder= 'Guest : (not logged in)'/>
            </div>
            <div className="action-container">
                <h3>Actions:</h3>
                <div>
                    <button onClick={() => navigate('/login')}>Go to login</button>
                </div>
                <div>
                    <button onClick={() => navigate('/profile')}>Try Profile</button>
                </div>
            </div>
        </div>
    )
}