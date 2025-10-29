import React from 'react';
import cover from '../../assets/banner.jpg';
import mision1 from '../../assets/mission-1.png'
import mision2 from '../../assets/mission1-1.png'
import mision3 from '../../assets/values-1.png'
const Banner2 = () => {
    return (
        <div className='grid grid-cols-1 md:grid-cols-12 my-10 p-5'>
            <div className='col-span-5'>
                <img src={cover}  alt="" />
            </div>
            <div className='gap-12 col-span-7'>
            <div className=' md:flex  items-center'>
               
                     <img  src={mision1} alt="" />
                      <div className='p-4'>
                        <h1 className='text-3xl font-bold '>Our vision</h1>
                        <p className='text-justify'> At Warm paw pet care, our vision is to create a world where every pet receives the love, care, and respect they truly deserve. We believe pets are not just animals — they are family, companions, and a source of unconditional joy. Our goal is to build a community that supports responsible pet ownership by providing trustworthy information, quality services, and compassionate care. Through innovation, education, and empathy, we strive to make pet parenting easier and more fulfilling, ensuring every furry friend lives a happy, healthy, and loved life.</p></div>
                </div>
                <div className=' md:flex  items-center'>
               
                     <img  src={mision2} alt="" />
                      <div className='p-4'>
                        <h1 className='text-3xl font-bold'>Our Mission</h1>
                        <p  className='text-justify'> At Warm paw, our mission is to make pet care simple, accessible, and full of love. We are dedicated to connecting pet owners with the best resources, services, and expert guidance to ensure every pet enjoys a healthy and happy life. From promoting proper nutrition and regular grooming to offering trusted advice and compassionate support, we aim to empower pet parents to care for their furry, feathery, or scaly friends with confidence. Our mission is to become a trusted companion in every pet owner’s journey — spreading kindness, knowledge, and care to strengthen the bond between humans and their beloved pets.</p></div>
                </div>
                <div className=' md:flex  items-center'>
               
                     <img  src={mision3} alt="" />
                      <div className='p-4'>
                        <h1 className='text-3xl font-bold'>Our values</h1>
                        <p  className='text-justify'> At Warm paw, our values are rooted in love, trust, and dedication to every pet’s wellbeing. We believe in showing genuine compassion to all animals, treating them as cherished members of our family. Trust is at the heart of what we do — we strive to build honest and lasting relationships with pet owners through care and transparency. We are committed to delivering quality in every service, ensuring that each pet feels safe, happy, and healthy. By sharing knowledge and expert advice, we empower pet parents to make confident decisions about their companions’ health and happiness.</p></div>
                </div>
               </div>
            </div>
       
    );
};

export default Banner2;