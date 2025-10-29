import React, { use, useState } from 'react';
import { AuthContext } from '../../Component/Authprovider/Authprovider';
import { toast } from 'react-toastify';

const Myprofile = () => {
    const{user,updateUser}=use(AuthContext)
    const[update,setUpdate]=useState(false)

    const handleUpdate=(e)=>{
      e.preventDefault();
      const name=e.target.name.value;
      const photo=e.target.image.value
      e.target.reset()
      updateUser({displayName:name,photoURL:photo}).then(res=>
        {toast("Update successfully")
           
        }).catch(err=>console.log(err.message))
     
    }
    return (
       <div className="flex flex-col items-center justify-center  bg-base-200 p-10">
      <div className="card bg-base-100 shadow-xl p-6 w-80 text-center">
        {
          user ? (
            <>
              <img
                src={user.photoURL || 'https://i.ibb.co/4pDNDk1/avatar.png'}
                alt="User"
                className="w-24 h-24 rounded-full mx-auto mb-4"
              />
              <h2 className="text-2xl font-bold">{user.displayName || 'No Name Available'}</h2>
              <p className="text-gray-500">{user.email}</p>
              <button className='btn border-cyan-600 my-3' onClick={()=>setUpdate(!update)}>Edit Profile</button>
              <form onSubmit={handleUpdate} className={update?'block':'hidden'}>
                <label htmlFor="">Name</label><br />
                <input type="text" className='border-1 border-amber-950 w-full p-2' name="name" id="" defaultValue={user.displayName} /><br />
                <label htmlFor="">Image</label><br />
                <input type="text" name='image' className='border-1 border-b-amber-900 w-full p-2' defaultValue={user.photoURL}/><br />
                <button className='btn  btn-primary w-full my-4'>Save</button>
              </form>
            </>
          ) : (
            <p className="text-red-500">No user is logged in</p>
          )
        }
      </div>
    </div>
    );
};

export default Myprofile;