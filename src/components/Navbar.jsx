import {Menu, X} from 'lucide-react'
import React from 'react'
import { useState } from 'react'
import logos from '../assets/logos.png'
import { navItems } from '../constants'

const Navbar = () => {
    const [MobileDrawerOpen, setMobileDrawerOpen] = useState(false);
    const toggleNavbar = () => {
        setMobileDrawerOpen(!MobileDrawerOpen);
    };

    
  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/88">
        <div className="container px-4 mx-auto relative text-sm">
            <div className="flex justify-between item-center">
                <div className="flex item-center flex-shrink-0">
                    <img className='h-10 w-10 mr-2' src={logos} alt="logos" />
                    <span className="text-xl tracking-tight"></span>

                </div>
                    <ul className='hidden lg:flex ml-14 py-3 space-x-12'>
                        {navItems.map((item, index) => (
                            <li key={index}>
                                <a href="item.href">{item.label}</a>
                            </li>
                        ))}
                    </ul>

                        <div className="hidden lg:flex justify-center space-x-12 item-center">
                            <a href="#" className='py-3 px-3 border rounded-md'> Sign In </a>
                            <a href="#" className='bg-gradient-to-r from-orange-500 to-orange-800 py-3 px-3 rounded-md text-white'>
                                Create an account
                            </a>
                        </div>

                        <div className="lg:hidden md:flex flex-col py-3 justify-end">
                        <button onClick={toggleNavbar}>
                            {MobileDrawerOpen ? <X /> : <Menu />}
                        </button>
                        </div>

            </div>
            {MobileDrawerOpen && (
                <div className="fixed right-0 z-20 bg-neutral-900 w-full p-12 flex flex-col justify-center item-center lg:hidden">
                    <ul>
                            {navItems.map((item, index) => (
                               <li key={index} className='py-4 text-white text-center text-lg'>
                                <a href="{item.href}">{item.label}</a>
                               </li> 
                            ))};
                        </ul>
                        <div className="flex space-x-6 justify-center">
                            <a href="#" className='py-2 px-3 border rounded-md text-white'>Sign In</a>
                            <a href="#" className='bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md text-white'>Create an account</a>
                        </div>
                </div>
            )}
        </div>
    </nav>
  );
}

export default Navbar