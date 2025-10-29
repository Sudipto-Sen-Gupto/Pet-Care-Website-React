import React from 'react';
import error from '../../assets/error-404.png'
import Navbar from '../navbar/Navbar';
import Footer from '../../pages/footer/Footer';
const Errorpage = () => {
    return (
        <>
        <Navbar></Navbar>
        <div className='flex justify-center items-center'>
            <img src={error} alt="" />
        </div>
         <Footer></Footer>
        </>
    );
};

export default Errorpage;