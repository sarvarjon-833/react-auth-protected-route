import { useContext, useState } from "react"
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login () {
    const [username, setName] = useState('');

    const [id, setId] = useState('');

    function onChangeUsername (event : React.ChangeEvent<HTMLInputElement> ) {
        setName(event.target.value);
    }

    function onChangePassword (event : React.ChangeEvent<HTMLInputElement> ) {
        setId(event.target.value);
    }

    const {logIn} = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogin = () => {
        const name = username.trim();
        const pass = id.trim();

        if (name && pass) {
            logIn(username, id);
            navigate('/profile');
        } else {
            navigate('/');
            setTimeout(() => {
                alert('please fill in the empty field')
            }, 500);
        }
    };

    return (
        <div>
            <h1 className="page-header">Login page</h1>
            <div className="login-input">
                <div className="input-section">
                    <label> Username</label>
                    <input 
                        className="login-page_input"
                        type="text" 
                        value={username}
                        onChange={onChangeUsername}
                    />
                </div>
                <div className="input-section">
                    <label> Password</label>
                    <input
                       className="login-page_input"
                       type="number" 
                       value={id}
                       onChange={onChangePassword}
                    />
                </div>
                <div className="login-page_button">
                    <button type="submit" className="btn" onClick={handleLogin}>Login</button>
                </div>
            </div>
        </div>
    )
}