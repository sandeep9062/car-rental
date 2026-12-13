import React from 'react';

const Featured = () => {
  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Featured Cars</h1>
          <p className="text-lg text-gray-600">
            Discover our handpicked selection of premium and popular vehicles available for rent.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="mb-4">
              <img
                src="/hero.png"
                alt="Luxury Sedan"
                className="object-cover w-full h-48 rounded-lg"
              />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-gray-900">BMW 7 Series</h3>
            <p className="mb-4 text-gray-600">
              Experience ultimate luxury and comfort with our flagship BMW 7 Series.
              Perfect for business trips or special occasions.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-blue-600">$299/day</span>
              <button className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                Book Now
              </button>
            </div>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="mb-4">
              <img
                src="/hero.png"
                alt="SUV"
                className="object-cover w-full h-48 rounded-lg"
              />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-gray-900">Tesla Model X</h3>
            <p className="mb-4 text-gray-600">
              Go electric with the revolutionary Tesla Model X. Zero emissions,
              incredible performance, and cutting-edge technology.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-blue-600">$349/day</span>
              <button className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                Book Now
              </button>
            </div>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="mb-4">
              <img
                src="/hero.png"
                alt="Sports Car"
                className="object-cover w-full h-48 rounded-lg"
              />
            </div>
            <h3 className="mb-2 text-xl font-semibold text-gray-900">Porsche 911</h3>
            <p className="mb-4 text-gray-600">
              Unleash your inner speed demon with the iconic Porsche 911.
              Precision engineering meets breathtaking performance.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-blue-600">$499/day</span>
              <button className="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                Book Now
              </button>
            </div>
          </div>
        </div>

        <div className="p-8 mt-12 bg-white rounded-lg shadow-md">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Why Choose Our Featured Cars?</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">Premium Quality</h3>
              <p className="text-gray-600">
                All our featured vehicles undergo rigorous maintenance and quality checks
                to ensure you get the best experience possible.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">Latest Technology</h3>
              <p className="text-gray-600">
                From advanced safety features to cutting-edge infotainment systems,
                our cars come equipped with the latest technology.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">Flexible Booking</h3>
              <p className="text-gray-600">
                Book for as short as a day or as long as you need. Our flexible
                pricing makes it easy to get the car you want.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">24/7 Support</h3>
              <p className="text-gray-600">
                Our customer support team is available around the clock to assist
                you with any questions or concerns.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Featured;
