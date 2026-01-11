import { useContext } from "react"
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"

export default function RootLayout () {
    const {user, logOut} = useContext(AuthContext);
    const navigate = useNavigate();

    const handleAuthClick = () => {
        if(user) {
            logOut();
            navigate('/');
        } else {
            navigate('/login')
        }
    };

    return (
        <div>
           <nav className="home-navbar">
                <h2>My App</h2>

                <ul className="link-buttons">
                    <li>
                        < NavLink 
                            to= '/'
                            end
                            className={({isActive}) => (
                                isActive ? "nav-link active" : "nav-link"
                            )}
                        >
                            HomePage
                        </NavLink>
                    </li>
                    <li>
                        < NavLink 
                            to= '/login'
                            className={({isActive}) => {
                               return isActive ? "nav-link active" : "nav-link"
                            }}
                        >
                            login page
                        </NavLink>
                    </li>
                    <li>
                        < NavLink 
                            to= '/profile'
                            className={({isActive}) => (
                                isActive ? "nav-link active" : "nav-link"
                            )}
                        >
                            profile page
                        </NavLink>
                    </li>
                    <li>
                       <button className="nav-link" onClick={handleAuthClick}>
                        {user ? 'Logout' : 'Login'}
                       </button>
                    </li>
                </ul>
            </nav>

            <main>
              <Outlet/>
            </main>
        </div>
    )
}