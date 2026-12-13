import { Fragment } from "react";
import Image from "next/image";

import { Dialog, Transition } from "@headlessui/react";
import { CarProps } from "@types";
import { generateCarImageUrl } from "@utils";
import CustomButton from "./CustomButton";

interface CarDetailsProps {
  isOpen: boolean;
  closeModal: () => void;
  car: CarProps;
}

const CarDetails = ({ isOpen, closeModal, car }: CarDetailsProps) => {
  const mainImage = car.images?.[0] || generateCarImageUrl(car);
  const image2 = car.images?.[1] || generateCarImageUrl(car, "29");
  const image3 = car.images?.[2] || generateCarImageUrl(car, "33");
  const image4 = car.images?.[3] || generateCarImageUrl(car, "13");

  return (
    <>
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as='div' className='relative z-10' onClose={closeModal}>
        <Transition.Child
          as={Fragment}
          enter='ease-out duration-300'
          enterFrom='opacity-0'
          enterTo='opacity-100'
          leave='ease-in duration-200'
          leaveFrom='opacity-100'
          leaveTo='opacity-0'
        >
          <div className='fixed inset-0 bg-black bg-opacity-25' />
        </Transition.Child>

        <div className='fixed inset-0 overflow-y-auto'>
          <div className='flex items-center justify-center min-h-full p-4 text-center'>
            <Transition.Child
              as={Fragment}
              enter='ease-out duration-300'
              enterFrom='opacity-0 scale-95'
              enterTo='opacity-100 scale-100'
              leave='ease-out duration-300'
              leaveFrom='opacity-100 scale-100'
              leaveTo='opacity-0 scale-95'
            >
              <Dialog.Panel className='relative w-full max-w-2xl max-h-[90vh] overflow-y-auto transform rounded-3xl bg-gradient-to-br from-white to-primary-blue-100 shadow-2xl transition-all flex flex-col'>
                {/* Header with car logo */}
                <div className='relative p-6 bg-primary-blue rounded-t-3xl'>
                  <div className='flex items-center justify-center mb-4'>
                    <div className='p-3 bg-white rounded-full shadow-lg'>
                      <Image
                        src='/car-logo.svg'
                        alt='Car Rental Logo'
                        width={32}
                        height={32}
                        className='w-8 h-8'
                      />
                    </div>
                  </div>
                  <h2 className='mb-2 text-2xl font-bold text-center text-white'>
                    Car Details
                  </h2>
                  <p className='text-sm text-center text-white/80'>
                    Discover everything about this vehicle
                  </p>
                </div>

                {/* Close button */}
                <button
                  type='button'
                  className='absolute z-10 p-2 transition-colors rounded-full top-4 right-4 bg-white/20 backdrop-blur-sm hover:bg-white/30'
                  onClick={closeModal}
                >
                  <svg className='w-5 h-5 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                  </svg>
                </button>

                {/* Main content */}
                <div className='p-6'>
                  {/* Car title and price */}
                  <div className='mb-6 text-center'>
                    <h3 className='mb-2 text-3xl font-bold capitalize text-black-100'>
                      {car.make} {car.model}
                    </h3>
                    <div className='flex items-center justify-center gap-2'>
                      <span className='text-[14px] leading-[17px] font-semibold text-primary-blue'>₹</span>
                      <span className='text-4xl font-extrabold text-primary-blue'>
                        {car.price}
                      </span>
                    </div>
                  </div>

                  {/* Main car image */}
                  <div className='relative w-full h-64 mb-6 bg-center bg-cover shadow-lg rounded-2xl bg-pattern'>
                    <Image
                      src={mainImage}
                      alt={`${car.make} ${car.model}`}
                      fill
                      priority
                      className='object-contain rounded-2xl'
                    />
                  </div>

                  {/* Car specifications grid */}
                  <div className='grid grid-cols-2 gap-4 mb-6 md:grid-cols-4'>
                    <div className='flex flex-col items-center p-4 bg-white shadow-sm rounded-xl'>
                      <svg className='w-8 h-8 mb-2 text-primary-blue' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M13 10V3L4 14h7v7l9-11h-7z' />
                      </svg>
                      <span className='text-xs font-medium text-gray-500 uppercase'>Fuel Type</span>
                      <span className='text-sm font-bold capitalize text-black-100'>{car.fuel_type}</span>
                    </div>

                    <div className='flex flex-col items-center p-4 bg-white shadow-sm rounded-xl'>
                      <svg className='w-8 h-8 mb-2 text-primary-blue' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4' />
                      </svg>
                      <span className='text-xs font-medium text-gray-500 uppercase'>Transmission</span>
                      <span className='text-sm font-bold capitalize text-black-100'>{car.transmission}</span>
                    </div>

                    <div className='flex flex-col items-center p-4 bg-white shadow-sm rounded-xl'>
                      <svg className='w-8 h-8 mb-2 text-primary-blue' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' />
                      </svg>
                      <span className='text-xs font-medium text-gray-500 uppercase'>MPG City</span>
                      <span className='text-sm font-bold text-black-100'>{car.city_mpg}</span>
                    </div>

                    <div className='flex flex-col items-center p-4 bg-white shadow-sm rounded-xl'>
                      <svg className='w-8 h-8 mb-2 text-primary-blue' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1' />
                      </svg>
                      <span className='text-xs font-medium text-gray-500 uppercase'>Year</span>
                      <span className='text-sm font-bold text-black-100'>{car.year}</span>
                    </div>
                  </div>

                  {/* Additional car images */}
                  <div className='grid grid-cols-3 gap-3 mb-6'>
                    <div className='relative w-full h-24 rounded-lg shadow-sm bg-primary-blue-100'>
                      <Image
                        src={image2}
                        alt={`${car.make} ${car.model} view 1`}
                        fill
                        priority
                        className='object-contain rounded-lg'
                      />
                    </div>
                    <div className='relative w-full h-24 rounded-lg shadow-sm bg-primary-blue-100'>
                      <Image
                        src={image3}
                        alt={`${car.make} ${car.model} view 2`}
                        fill
                        priority
                        className='object-contain rounded-lg'
                      />
                    </div>
                    <div className='relative w-full h-24 rounded-lg shadow-sm bg-primary-blue-100'>
                      <Image
                        src={image4}
                        alt={`${car.make} ${car.model} view 3`}
                        fill
                        priority
                        className='object-contain rounded-lg'
                      />
                    </div>
                  </div>

                  {/* Detailed specifications */}
                  <div className='p-4 mb-6 bg-white shadow-sm rounded-xl'>
                    <h4 className='mb-4 text-lg font-semibold text-black-100'>Detailed Specifications</h4>
                    <div className='grid grid-cols-1 gap-3 md:grid-cols-2'>
                      <div className='flex justify-between'>
                        <span className='text-gray-600 capitalize'>Class:</span>
                        <span className='font-medium capitalize text-black-100'>{car.class}</span>
                      </div>
                      <div className='flex justify-between'>
                        <span className='text-gray-600'>Cylinders:</span>
                        <span className='font-medium text-black-100'>{car.cylinders}</span>
                      </div>
                      <div className='flex justify-between'>
                        <span className='text-gray-600'>Displacement:</span>
                        <span className='font-medium text-black-100'>{car.displacement}L</span>
                      </div>
                      <div className='flex justify-between'>
                        <span className='text-gray-600 capitalize'>Drive:</span>
                        <span className='font-medium capitalize text-black-100'>{car.drive}</span>
                      </div>
                      <div className='flex justify-between'>
                        <span className='text-gray-600'>Highway MPG:</span>
                        <span className='font-medium text-black-100'>{car.highway_mpg}</span>
                      </div>
                      <div className='flex justify-between'>
                        <span className='text-gray-600'>Combined MPG:</span>
                        <span className='font-medium text-black-100'>{car.combination_mpg}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className='flex gap-3'>
                    <CustomButton
                      title='Rent This Car'
                      containerStyles='flex-1 bg-primary-blue text-white rounded-xl hover:bg-primary-blue-600 transition-all duration-200'
                      handleClick={() => {
                        // Add rental logic here
                        closeModal();
                      }}
                    />
                    <CustomButton
                      title='Close'
                      containerStyles='flex-1 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all duration-200'
                      handleClick={closeModal}
                    />
                  </div>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  </>
  );
};

export default CarDetails;
