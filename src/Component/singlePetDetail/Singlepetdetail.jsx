import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import Navbar from '../navbar/Navbar';
import Footer from '../../pages/footer/Footer';
import Singlepet from '../singlePet/Singlepet';

const Singlepetdetail = () => {
    const pet=useLoaderData();
    const {id}=useParams();
    const [data,setData]=useState({});
    useEffect(()=>{
         const newData=pet.find(f=>f.serviceId==id)
         setData(newData)
    },[pet,id])
    // console.log(id);
    

    return (
        <div className='max-w-11/12 mx-auto'>
            <header>
                <Navbar></Navbar>
            </header>
            <main>
               <Singlepet data={data}></Singlepet>
            </main>
            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default Singlepetdetail;