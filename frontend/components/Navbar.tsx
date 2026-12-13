'use client';

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

import CustomButton from "./CustomButton";
import SignInModal from "./SignInModal";
import AddCarModal from "./AddCarModal";
import { useAuth } from "@context/AuthContext";

const NavBar = () => {
  const [isSignInModalOpen, setIsSignInModalOpen] = useState(false);
  const [isAddCarModalOpen, setIsAddCarModalOpen] = useState(false);
  const { user, logout } = useAuth();

  const handleSignInClick = () => {
    setIsSignInModalOpen(true);
  };

  const handleAddCarClick = () => {
    setIsAddCarModalOpen(true);
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <header className='absolute z-10 w-full '>
      <nav className='max-w-[1440px] mx-auto flex justify-between items-center sm:px-16 px-6 py-4 bg-transparent'>
        <Link href='/' className='flex items-center justify-center'>
          <Image
            src='/logo.svg'
            alt='logo'
            width={118}
            height={18}
            className='object-contain'
          />
        </Link>

        <div className='flex items-center gap-4'>
          {user ? (
            <>
              <span className='text-white'>Welcome, {user.name}</span>
              <CustomButton
                title='Add Car'
                btnType='button'
                containerStyles='text-primary-blue rounded-full bg-white min-w-[130px]'
                handleClick={handleAddCarClick}
              />
              <CustomButton
                title='Logout'
                btnType='button'
                containerStyles='text-primary-blue rounded-full bg-white min-w-[130px]'
                handleClick={handleLogout}
              />
            </>
          ) : (
            <CustomButton
              title='Sign in'
              btnType='button'
              containerStyles='text-primary-blue rounded-full bg-white min-w-[130px]'
              handleClick={handleSignInClick}
            />
          )}
        </div>
      </nav>

      <SignInModal isOpen={isSignInModalOpen} onClose={() => setIsSignInModalOpen(false)} />
      <AddCarModal
        isOpen={isAddCarModalOpen}
        onClose={() => setIsAddCarModalOpen(false)}
        onCarAdded={() => {
          // Refresh the page or update the car list
          window.location.reload();
        }}
      />
    </header>
  );
};

export default NavBar;
