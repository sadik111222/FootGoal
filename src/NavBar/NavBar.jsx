import React, { useState } from 'react';
import Link from './Link';
import { Menu, X } from 'lucide-react';

const navData = [
  { id: 1, name: "News Feed", path: "/news-feed" },
  { id: 2, name: "Success", path: "/success" },
  { id: 3, name: "Home", path: "/" },
  { id: 4, name: "About", path: "/about" },
  { id: 5, name: "Login", path: "/login" }
];



const NavBar = () => {
    const [open, setOpen] = useState(false)

    const links = navData.map(route => <Link key={route.id} route = {route}></Link>)

    return (
        <nav className='flex justify-between items-center md:mx-8 m-3'>

            <h1 className='md:text-4xl text-2xl font-bold'>FootGoal</h1>

            <ul className='md:flex hidden gap-8'>

                {
                    links
                }

                {/* {
                    navData.map(route => <li><a href={route.path}></a>{route.name}</li>)
                } */}


                {/* <li><a href="News Feed"></a>News Feed</li>
                <li><a href="Success"></a>Success</li>
                <li><a href="home">Home</a></li>
                <li><a href="About"></a>About</li>
                <li><a href="Login"></a>Login</li> */}

            </ul>

            <span className='flex gap-4'>
                <button>Enroll Now</button>
                <span className='mr-3' onClick={() => setOpen(!open) }>
                    {
                        open ? 
                            <X className='md:hidden'></X> : 
                            <Menu className='md:hidden'></Menu>
                    }

                    <ul className={`md:hidden duration-500 bg-gray-200 text-[14px] p-2 rounded-xl absolute left-  right-0 
                        ${open ? 'top-10': '-top-40'}
                        `}>
                        {links}
                    </ul>
                    
                </span>
                
            </span>

        </nav>
    );
};

export default NavBar;