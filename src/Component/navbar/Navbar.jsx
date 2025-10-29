import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../Authprovider/Authprovider';
import { toast } from 'react-toastify';
import './nav.css'
import profile from '../../assets/user.png'
const Navbar = () => {
    //  console.log(import.meta.env.VITE_name);
      const{user,userLogOut}=use(AuthContext);
      const handleLogOut=()=>{
        userLogOut().then(res=>{
            toast("Log out successfully");
        }).catch(err=>console.log(err.message))
      }
  

    const list=<nav className='space-x-5 max-sm:flex flex-col text-[22px]'>
        <NavLink to={'/'} >Home</NavLink>
        <NavLink to={'service'}>Service</NavLink>
        <NavLink to={'myprofile'}>My Profile</NavLink>
    </nav>
    return (
        <div>
            <div class="navbar bg-base-100 shadow-lg p-8 bg-gray-400 text-white">
  <div class="navbar-start">
    <div class="dropdown">
      <div tabindex="0" role="button" class="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabindex="-1"
        class="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow ">
        {
            list
        }
      </ul>
    </div>
    <a class="btn btn-ghost text-xl" className='bg-linear-to-r from-blue-700 via-blue-900 via-purple-500 to-purple-800 bg-clip-text text-transparent text-3xl '>Warm Paw-Pet Care</a>
  </div>
  <div class="navbar-center hidden lg:flex">
    <ul class="menu menu-horizontal px-1">
      {
        list
      }
    </ul>
  </div>
  <div class="navbar-end">
    <img src={user? user.photoURL:profile } className={`w-[50px] h-[50px] rounded-full mx-2`} title={user?user.displayName:''} alt="" />
   {
    user? 
    <button className='btn btn-outline btn-ghost' onClick={handleLogOut}>Log out</button>:  <Link to={'/auth'}><button className='btn btn-outline btn-ghost'>Log In</button></Link>
   }
   <Link to={'/auth/register'}><button className='btn'>sign Up</button></Link>
  </div>
</div>
        </div>
    );
};

export default Navbar;