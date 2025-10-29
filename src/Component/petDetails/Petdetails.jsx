import { Star } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router';

const Petdetails = ({pet}) => {
    const {serviceName,image,price,rating,serviceId}=pet;
//   Image
// Service Name
// Rating
// Price
// “View Details” button

    return (
        <div className='flex bg-white rounded-3xl'>
            <div className='p-10 shadow-xl  flex-3 '>
            <div>
                <img src={image} className='w-full h-[300px] hover:shadow-2xl' alt="" />
            </div>
            <h1 className='text-2xl font-bold my-4'>{serviceName}</h1>
            <div className='flex justify-between'>
                <div className='flex'>
                    <p> <Star /></p>
                    <p className='text-[20px]'> <span>{rating}</span></p>
                </div>
                <p className='text-[20px]'>Price: ${price}</p>
            </div>
            <Link to={`/petDetail/${serviceId}`}><button class="w-full btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl">View details</button></Link>
        </div>
        </div>
    );
};

export default Petdetails;