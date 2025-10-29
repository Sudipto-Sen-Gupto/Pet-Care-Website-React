import React from 'react';
import Navbar from '../../Component/navbar/Navbar';
import Footer from '../footer/Footer';
import { Outlet } from 'react-router';
const Authlayout = () => {
    return (
        <div className='max-w-11/12 mx-auto'>
            <header >
                <Navbar></Navbar>
            </header>
            <main>
               <Outlet></Outlet>
            </main>
            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default Authlayout;