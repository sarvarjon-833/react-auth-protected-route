import { createContext } from "react";
import type { User } from "../../Types/Types";

interface Icontext {
    user : null | User;
    logIn : (name: string, id: string) => void;
    logOut : () => void;
}

export const AuthContext = createContext<Icontext>({
    user : null,
    logIn : (name: string, id : string) => {},
    logOut : () => {}
});