import React, { use, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../Component/Authprovider/Authprovider';
import { toast } from 'react-toastify';
import { Eye, EyeOff } from 'lucide-react';
import { GoogleAuthProvider } from 'firebase/auth';

const Login = () => {
    const {userLogIn,googleSign}=use(AuthContext);
    const[show,setShow]=useState(false);
    const location=useLocation();
   
    const navigate=useNavigate();
    
    const handleLogin=(e)=>{
             e.preventDefault();
             const email=e.target.email.value;
             const pass=e.target.pass.value;
           userLogIn(email,pass).then(res=>{
            console.log(res.user);
            toast("Log in successfully!");
            navigate(`${location.state?location.state:'/'}`)
           }).catch(err=>toast(err.message))
    }
       const googleProvider=new GoogleAuthProvider
    const handleGoogleSign=()=>{
                  googleSign(googleProvider).then(res=>
                    {toast("Sign in with google")
                       navigate(`${location.state?location.state:'/'}`)
                    }).catch(err=>toast(err.message))
    }
    return (
        <div>
            <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="text-center lg:text-left">
      <h1 className="text-5xl font-bold">Login now!</h1>
      
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={handleLogin}>
            <fieldset className="fieldset">
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" name='email' />
          <label className="label">Password</label>
          <div className='relative'>
            <input type={show?'text':'password'}className="input" placeholder="Password" name='pass'/>
            <p className='absolute top-[10px] right-[18px]' onClick={()=>setShow(!show)}>
                {
                    show?<Eye />:<EyeOff/>
                }
            </p>
          </div>
          <div><Link className="link link-hover" to={'/auth/reset'} >Forgot password?</Link></div>
          <button className="btn btn-neutral mt-4">Login</button>
          <button className="btn btn-neutral mt-4" onClick={handleGoogleSign}>Sign in with google</button>
        </fieldset>
        <p className='text-[18px]'>Create a new account.
           <Link to={'register'}> <span className='text-blue-500 hover:underline'>Register</span></Link>
        </p>
        </form>
      </div>
    </div>
  </div>
</div>
        </div>
    );
};

export default Login;