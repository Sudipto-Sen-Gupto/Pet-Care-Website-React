import React, { use, useRef } from 'react';
import Navbar from '../navbar/Navbar';
import Footer from '../../pages/footer/Footer';
import { AuthContext } from '../Authprovider/Authprovider';
import { toast } from 'react-toastify';

const Resetpass = () => {

    const {changePass}=use(AuthContext)
     const emailReset=useRef();
        const handlePassChange=(e)=>{
            e.preventDefault()
            const email=emailReset.current.value;
             changePass(email).then(res=>toast("Please check your email")).catch(err=>toast(err))
        }
    return (
        <div className='p-10'>
           <form >
            <label htmlFor="" className='text-2xl font-bold '>Email</label>
            <input type="email" name='email' className='border-2 w-full p-3'  ref={emailReset} placeholder='Write your emial'/>
            <button className='btn btn-primary w-full p-6 text-[20px]' onClick={handlePassChange}>Reset</button>
           </form>
        </div>
    );
};

export default Resetpass;