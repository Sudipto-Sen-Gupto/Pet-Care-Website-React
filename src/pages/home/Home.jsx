import React from 'react';
import { useLoaderData } from 'react-router';
import Petdetails from '../../Component/petDetails/Petdetails';
import Banner2 from '../../Component/Banner2/Banner2';
import cover from '../../assets/img (11).avif'
import Petcare from '../../Component/petcare/Petcare';
import ExpertSection from '../../Component/Expert/Expert';
const Home = () => {
    const data=useLoaderData();
    return (
        <div className='bg-gray-100'>
            <section>
                  <Banner2></Banner2>
            </section>
            <div>
                <h1 className='text-4xl font-bold text-center my-4'>Our Services</h1>
                <div className='md:flex p-5 items-center'>
                   
                    <section className='bg-gray-400 grid grid-cols-1 md:grid-cols-3 gap-10 my-5 rounded-3xl p-4 '>
                    {
                    data.map(pet=><Petdetails pet={pet} key={pet.serviceId}></Petdetails>)
                }
                </section>
                 <section>
                    <img src={cover} className="h-[800px] p-5 hidden md:block w-[700px] "  alt="" />
                 </section>
                </div>
            </div>
               <section>
                <Petcare></Petcare>
               </section>
               <section>
                <ExpertSection></ExpertSection>
               </section>
        </div>
    );
};

export default Home;