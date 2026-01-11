
import type { User } from "../../Types/Types";
import { AuthContext } from "./AuthContext";
import { useEffect, useState, type ReactNode } from "react";

interface Iprovider {
    children : ReactNode;
}

export function AuthProvider ({children} : Iprovider) {

    const [user, setUser] = useState<User | null>(null);

    function logIn (name : string, id : string) {
        setUser({name, id});
    }

    function logOut () {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{user, logIn, logOut}}>
            {children}
        </AuthContext.Provider>
    );
}