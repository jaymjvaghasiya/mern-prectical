import React, { use, useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom';
import { Login } from '../components/Login';
import { Loader } from '../components/Loader';
import { Navbar } from '../components/Navbar';

const useAuth = () => {

    const [authState, setAuthState] = useState({isLogedin: false});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const accessToken = localStorage.getItem('accessToken');
        if(accessToken) {
            setAuthState({isLogedin: true});
        }
        setLoading(false);
    }, [])

    return {...authState, loading};
}

const ProtectedRoutes = () => {
    const auth = useAuth();
    if(auth.loading) {
        <Loader />
    }
    return auth.isLogedin ? <><Navbar/><Outlet/></> : <Login />
}

export default ProtectedRoutes;