import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom"
import { AuthContext } from "../context/AuthContext";


const ProtectRoute = () => {
    const {user} = useContext(AuthContext);
    if (!user) {
        return <Navigate to= '/' replace />
    }
    return <Outlet/>;
};

export default ProtectRoute;