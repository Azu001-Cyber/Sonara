
import {createBrowserRouter} from 'react-router'


import MainLayout from '../layouts/Main';

// import './App.css'
import LandingPage from '../pages/Landing/Home';
import Support from '../pages/Support';
import Pricing from '../pages/Pricing';
import About from '../pages/About/index';
import JoinTheWaitlist from '../Form';

const router = createBrowserRouter([
    {
        element:<MainLayout/>,
        children:[
        {path:'/', element:<LandingPage/>},
        {path:'/about', element:<About/>},
        {path:'/support', element:<Support/>},
        {path:'/pricing', element:<Pricing/>},
        {path:'/waitlist', element: <JoinTheWaitlist/>}
        ],
    },
])

export default router;