import React, { Suspense } from 'react';
import Navbar from '../../Component/navbar/Navbar';
import Footer from '../footer/Footer';
import Banner from '../banner/Banner';
import { Outlet } from 'react-router';



const Homelayout = () => {
    
    // console.log(data);
    return (
        <div className='max-w-11/12 mx-auto'>
            <header>
                <Navbar></Navbar>
                <Banner></Banner>
               
            </header>
            <main>
                
                <Suspense>
                    <Outlet></Outlet>
                </Suspense>
            </main>
            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default Homelayout;