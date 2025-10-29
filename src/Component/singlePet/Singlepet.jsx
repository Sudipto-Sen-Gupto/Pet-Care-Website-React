import { Star } from 'lucide-react';
import React from 'react';
import { toast } from 'react-toastify';

const Singlepet = ({data}) => {
    // console.log(data);
    const{serviceId,serviceName,providerName,providerEmail,price,rating,category,description,image}=data;

    const handleSubmit=(e)=>{
        e.preventDefault();
        const name=e.target.name.value;
        const email=e.target.email.value;
        toast(`${name} & ${email} Submitted`)
        e.target.reset();
    }
    return (
        <div className=' grid grid-cols-1 md:grid-cols-12'>
            <section className='md:col-span-6 space-y-5'>
                   <div className='p-10 shadow-xl  flex-3 '>
            <div>
                <img src={image} className='w-full h-[500px] hover:shadow-2xl' alt="" />
            </div>
            <h1 className='text-2xl font-bold my-4'>{serviceName}</h1>
            <div className='flex justify-between'>
                <div className='flex'>
                    <p> <Star /></p>
                    <p className='text-[20px]'> <span>{rating}</span></p>
                </div>
                <p className='text-[20px]'>Price: ${price}</p>
            </div>
            <p className='text-2xl my-5'>{description}</p>
            <div className='text-[22px] flex justify-between max-sm:flex-col'>
                <p>Provider_Name:  {providerName}</p>
                <p>Email: {providerEmail}</p>
                 <p>Category: {category}</p>
            </div>
           
            </div>
            </section>
            <aside className="md:col-span-6 p-5 my-auto">
        <fieldset className="border border-gray-300 rounded-lg p-10 space-y-4 shadow-xl">
          <legend className="text-2xl font-semibold text-gray-700 px-2">Detail</legend>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="flex flex-col">
              <label htmlFor="name" className="text-gray-600 font-medium mb-1 text-[22px]">
                Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                className="input input-bordered border border-gray-400 rounded-md px-3 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full text-[22px]" placeholder='Write Your Name' required
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="email" className="text-gray-600 font-medium mb-1 text-[22px]">
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                className="input input-bordered border border-gray-400 rounded-md px-3 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 w-full text-[22px]" placeholder='email' required
              />
            </div>

            <button className="btn btn-neutral w-full mt-4">
              Book Now
            </button>
          </form>
        </fieldset>
      </aside>
        </div>
    );
};

export default Singlepet;