import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

export default function Profile () {
    const {user} = useContext(AuthContext);
    return (
        <div>
            <h1 className="page-header">Profile Page</h1>
            <div>
                <h2>This is profile page.</h2>
            </div>
            <div>
                <h2>Hello , {user ? user.name : null}!</h2>
            </div>
        </div>
    )
}