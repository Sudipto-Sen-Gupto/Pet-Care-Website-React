import React from 'react';
import { createBrowserRouter } from 'react-router';
import Homelayout from '../../pages/homelayout/Homelayout';
import Authlayout from '../../pages/authlayout/Authlayout';
import Login from '../../pages/login/Login';
import Register from '../../pages/register/Register';
import Singlepetdetail from '../singlePetDetail/Singlepetdetail';
import Privateroute from '../privateroute/Privateroute';
import { Component } from 'lucide-react';
import Resetpass from '../reset/Resetpass';
import Home from '../../pages/home/Home';
import Myprofile from '../../pages/myprofile/Myprofile';
import Service from '../../pages/service/Service';
import Loader from '../loader/Loader';
import Errorpage from '../errorpage/Errorpage';
export const router = createBrowserRouter([{
       path:'/',
      
       Component:Homelayout,
       children:[
        {
            index:true,
             loader:()=>fetch('/pet.json'),
             errorElement:<h1>Error 404</h1>,
            Component:Home,
            hydrateFallbackElement:<Loader></Loader>
        },
        {
            path:'service',
            Component:Service
        },
        {
            path:'myprofile',
            Component:Myprofile
        }
       ]

},{
    path:'/petDetail/:id',
    loader:()=>fetch('/pet.json'),
    element: <Privateroute><Singlepetdetail></Singlepetdetail></Privateroute>,
     hydrateFallbackElement:<Loader></Loader>
}
,{
    path:'/auth',
    Component:Authlayout,
    children:[
        {
            index:true,
            Component: Login,
        
        },
        {
            path:'register',
            Component:Register
        },
    {
        path:'reset',
        Component:Resetpass
    }
    ]
},
    {
        path:'*',
        element:<Errorpage></Errorpage>
    }
])
    

