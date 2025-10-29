import React, { use, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { AuthContext } from '../../Component/Authprovider/Authprovider';
import { toast } from 'react-toastify';
import { Eye } from 'lucide-react';
import { EyeOff } from 'lucide-react';
const Register = () => {
    const {userRegister,setUser,updateUser}=use(AuthContext);
    const [show,setShow]=useState(false);
    const navigate=useNavigate();
    const location=useLocation();
    const [error,setError]=useState("");
    const handleRegister=(e)=>{
       e.preventDefault();
       const email=e.target.email.value;
       const pass=e.target.pass.value;
       const name=e.target.name.value;
       const photo=e.target.photo.value;
       let upperCase=false;
       let lowerCase=false;
       for(let i=1; i<=pass.length;i++){
        let char=pass[i];
        if(char>="A" && char<="Z")
          upperCase=true;  
        if(char>="a" && char<="z")
          lowerCase=true;       
       }
       
      
       if(pass.length<6){
        const message="Your password should altleast 6 character";
        setError(message);
       }
       if(!upperCase){
        const message="Password must include at least one uppercase letter"
        setError(message);
       return
      }
         
        if(!lowerCase){
          const message="Pass must include at least one lowercase letter"
          setError(message==false);
          return
        }
        setError("");


       userRegister(email,pass).then(res=>{ 
        const result=res.user
        console.log(result);
        toast("Register complete");
         navigate(location.state?.from?.pathname || '/')
         updateUser({displayName:name,photoURL:photo}).then(res=>
         {
          const response=res.user;
          setUser(...response,{displayName:name,photoURL:photo})
         }
         )
       }).catch(err=>toast(err.message))
    }
    return (
        <div>
            <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="text-center lg:text-left">
      <h1 className="text-5xl font-bold">Sign Up now!</h1>
      
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={handleRegister}>
            <fieldset className="fieldset">
            <label className="label">Name</label>
          
          <input type="text" className="input" required placeholder="Write you name" name='name'/>
          <label className="label">Photo_URL</label>
          
          <input type="text" className="input" placeholder="photo-url" name='photo'/>
          <label className="label">Email</label>
          
          <input type="email" className="input" required placeholder="Email" name='email'/>
          <label className="label">Password</label>
          <div className='relative'>
            <input type={show?'text':'password'} required className="input" placeholder="Password" name='pass' />
            <p className='absolute top-[10px] right-[18px]' onClick={()=>setShow(!show)}>
              {
                show? <Eye/> :<EyeOff/> 
              }     
            </p>
          </div>
         
          <button className="btn btn-neutral mt-4">Register</button>
        </fieldset>
        <p className='text-[18px]'>Have already an account?
                   <Link to={'/auth'}> <span className='text-blue-500 hover:underline'>Log In</span></Link>
                </p>
                <p className='text-red-700 '>{error}</p>
        </form>
      </div>
    </div>
  </div>
</div>
        </div>
    );
};

export default Register;