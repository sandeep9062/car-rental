import React from 'react';

const BusinessRelation = () => {
  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Business Relations</h1>
          <p className="text-lg text-gray-600">
            Building strong partnerships and fostering successful business relationships.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="p-8 bg-white rounded-lg shadow-md">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">Our Approach</h2>
            <p className="mb-4 text-gray-600">
              At LetzWheelz, we believe in building lasting relationships based on trust,
              mutual respect, and shared success. Our business relations team works
              closely with partners, suppliers, and stakeholders to create win-win
              situations for all involved parties.
            </p>
            <p className="text-gray-600">
              We prioritize transparency, clear communication, and long-term partnerships
              that drive innovation and growth in the car rental industry.
            </p>
          </div>

          <div className="p-8 bg-white rounded-lg shadow-md">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">What We Offer</h2>
            <ul className="space-y-4 text-gray-600">
              <li className="flex items-start">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900">Strategic Partnerships</h3>
                  <p>Collaborative relationships that drive mutual growth and innovation.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900">Supplier Relations</h3>
                  <p>Reliable partnerships with automotive manufacturers and service providers.</p>
                </div>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mr-3 mt-0.5">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                </span>
                <div>
                  <h3 className="font-semibold text-gray-900">Corporate Solutions</h3>
                  <p>Customized services for businesses and corporate clients.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="p-8 mt-12 bg-white rounded-lg shadow-md">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Our Partners</h2>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="flex items-center justify-center p-6 rounded-lg bg-gray-50">
              <div className="text-center">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-3 bg-blue-100 rounded-full">
                  <span className="text-2xl font-bold text-blue-600">BMW</span>
                </div>
                <p className="text-sm font-semibold text-gray-900">BMW Group</p>
              </div>
            </div>

            <div className="flex items-center justify-center p-6 rounded-lg bg-gray-50">
              <div className="text-center">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-3 bg-blue-100 rounded-full">
                  <span className="text-2xl font-bold text-blue-600">MERC</span>
                </div>
                <p className="text-sm font-semibold text-gray-900">Mercedes-Benz</p>
              </div>
            </div>

            <div className="flex items-center justify-center p-6 rounded-lg bg-gray-50">
              <div className="text-center">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-3 bg-blue-100 rounded-full">
                  <span className="text-2xl font-bold text-blue-600">TESLA</span>
                </div>
                <p className="text-sm font-semibold text-gray-900">Tesla</p>
              </div>
            </div>

            <div className="flex items-center justify-center p-6 rounded-lg bg-gray-50">
              <div className="text-center">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-3 bg-blue-100 rounded-full">
                  <span className="text-2xl font-bold text-blue-600">AUDI</span>
                </div>
                <p className="text-sm font-semibold text-gray-900">Audi</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 mt-12 text-white bg-blue-600 rounded-lg">
          <div className="text-center">
            <h2 className="mb-4 text-2xl font-bold">Interested in Partnering?</h2>
            <p className="mb-6 text-blue-100">
              Let's discuss how we can build a successful business relationship.
              Contact our business relations team to explore partnership opportunities.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <button className="px-8 py-3 font-semibold text-blue-600 bg-white rounded-lg hover:bg-gray-100">
                Contact Us
              </button>
              <button className="px-8 py-3 font-semibold text-white border border-white rounded-lg hover:bg-blue-700">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessRelation;
