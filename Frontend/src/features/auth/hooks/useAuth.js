import { useContext,useEffect } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout, getMe } from "../services/auth.api.js"


export const useAuth = () => {
    const context = useContext(AuthContext);
    const { user, setUser, loading, setLoading } = context;

    const handleLogin = async ({ email, password }) => {

        setLoading(true);
        try {
            const data = await login(email, password)
            setUser(data.user)

        } catch (error) {

        }
        finally {
            setLoading(false);

        }

    }
    const handleRegister = async ({ username, email, password }) => {
        setLoading(true);
        try {
            const data = await register(username, email, password)
            setUser(data.user);
        } catch (error) {

        }
        finally {
            setLoading(false)

        }
    }
    const handleLogout = async () => {
        setLoading(true)
        try {
            const data = await logout();
            setUser(null)
        } catch (error) {
            setLoading(false)

        }
    }
        useEffect(() => {
    const getandsetuser = async() =>{
                console.log("data")

        const data = await getMe()
        console.log(data,"data")
        setUser(data.user)
        setLoading(false)
        
    }
    try {
           getandsetuser()
    } catch (error) {
        console.log(error)
    }
 
    
     
    }, [])
    // const handleGetme = async ()  => {
    //     setLoading(true);
    //     const data = await getMe();
    //     setLoading(false)
    // }

    return { user, loading, handleRegister, handleLogin, handleLogout }

}