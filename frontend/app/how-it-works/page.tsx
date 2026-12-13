import React from 'react';
import Image from 'next/image';

const HowItWorks = () => {
  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900 animate-fade-in">How It Works</h1>
          <p className="text-lg text-gray-600 animate-fade-in-delay">
            Renting a car has never been easier. Follow these simple steps to get started.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="p-8 transition-all duration-300 transform bg-white rounded-lg shadow-md hover:shadow-lg hover:-translate-y-1 animate-slide-up">
            <div className="flex items-center justify-center mb-4">
              <Image
                src="/model-icon.png"
                alt="Car Icon"
                width={60}
                height={60}
                className="mb-2 animate-bounce-subtle"
              />
            </div>
            <div className="mb-4 text-3xl font-bold text-blue-600">1</div>
            <h3 className="mb-4 text-xl font-semibold text-gray-900">Choose Your Car</h3>
            <p className="text-gray-600">
              Browse our extensive collection of vehicles. Use filters to find the perfect car
              for your needs, whether it's a compact car for city driving or an SUV for family trips.
            </p>
          </div>

          <div className="p-8 transition-all duration-300 transform bg-white rounded-lg shadow-md hover:shadow-lg hover:-translate-y-1 animate-slide-up-delay">
            <div className="flex items-center justify-center mb-4">
              <Image
                src="/car-logo.svg"
                alt="Booking Icon"
                width={60}
                height={60}
                className="mb-2 animate-pulse-subtle"
              />
            </div>
            <div className="mb-4 text-3xl font-bold text-blue-600">2</div>
            <h3 className="mb-4 text-xl font-semibold text-gray-900">Book Online</h3>
            <p className="text-gray-600">
              Select your dates and complete the booking process online. Our secure platform
              ensures your information is protected throughout the transaction.
            </p>
          </div>

          <div className="p-8 transition-all duration-300 transform bg-white rounded-lg shadow-md hover:shadow-lg hover:-translate-y-1 animate-slide-up-delay-2">
            <div className="flex items-center justify-center mb-4">
              <Image
                src="/steering-wheel.svg"
                alt="Steering Wheel Icon"
                width={60}
                height={60}
                className="mb-2 animate-spin-subtle"
              />
            </div>
            <div className="mb-4 text-3xl font-bold text-blue-600">3</div>
            <h3 className="mb-4 text-xl font-semibold text-gray-900">Pick Up & Drive</h3>
            <p className="text-gray-600">
              Visit our location or arrange for delivery. Get your keys and hit the road.
              Return the car at the end of your rental period and you're done!
            </p>
          </div>
        </div>

        <div className="p-8 mt-12 bg-white rounded-lg shadow-md">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Additional Information</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">Requirements</h3>
              <ul className="space-y-1 text-gray-600">
                <li>• Valid driver's license</li>
                <li>• Credit card for security deposit</li>
                <li>• Minimum age of 21 (25 for luxury vehicles)</li>
                <li>• Proof of insurance (optional)</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">What's Included</h3>
              <ul className="space-y-1 text-gray-600">
                <li>• Unlimited mileage</li>
                <li>• 24/7 roadside assistance</li>
                <li>• Comprehensive insurance coverage</li>
                <li>• GPS navigation system</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
