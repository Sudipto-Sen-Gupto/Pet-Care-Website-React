import React, { use } from 'react';
import { AuthContext } from '../Authprovider/Authprovider';
import { Navigate, useLocation } from 'react-router';

const Privateroute = ({children}) => {
    const{user}=use(AuthContext);
    const location=useLocation();
    // console.log(location);
  
    if(user && user.email ){
       return children
    }
    return <Navigate state={location.pathname} to={'/auth'}></Navigate>
 
};

export default Privateroute;