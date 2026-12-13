import React from 'react';

const Partnership = () => {
  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Partnership Program</h1>
          <p className="text-lg text-gray-600">
            Join our network of partners and grow your business with LetzWheelz.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="p-8 bg-white rounded-lg shadow-md">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">Become a Partner</h2>
            <p className="mb-4 text-gray-600">
              Join our growing network of partners and unlock new revenue streams.
              Whether you're a business owner, travel agent, or hospitality provider,
              we have partnership opportunities that can benefit your organization.
            </p>
            <ul className="mb-6 space-y-2 text-gray-600">
              <li>• Competitive commission rates</li>
              <li>• Dedicated partner support</li>
              <li>• Marketing materials and training</li>
              <li>• Real-time booking management</li>
            </ul>
            <button className="px-6 py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700">
              Apply Now
            </button>
          </div>

          <div className="p-8 bg-white rounded-lg shadow-md">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">Partner Benefits</h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex items-center justify-center flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full">
                  <span className="font-bold text-blue-600">1</span>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">Increased Revenue</h3>
                  <p className="text-gray-600">
                    Generate additional income by offering car rental services to your customers.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex items-center justify-center flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full">
                  <span className="font-bold text-blue-600">2</span>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">Enhanced Services</h3>
                  <p className="text-gray-600">
                    Provide comprehensive travel solutions by adding car rentals to your offerings.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex items-center justify-center flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full">
                  <span className="font-bold text-blue-600">3</span>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">Marketing Support</h3>
                  <p className="text-gray-600">
                    Access our marketing resources and joint promotional campaigns.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 mt-12 bg-white rounded-lg shadow-md">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Partnership Types</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="p-6 border border-gray-200 rounded-lg">
              <h3 className="mb-2 text-xl font-semibold text-gray-900">Travel Agencies</h3>
              <p className="text-gray-600">
                Integrate car rental services into your travel packages and earn commissions
                on every booking.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg">
              <h3 className="mb-2 text-xl font-semibold text-gray-900">Hotels & Resorts</h3>
              <p className="text-gray-600">
                Offer convenient transportation solutions to your guests and create
                seamless travel experiences.
              </p>
            </div>

            <div className="p-6 border border-gray-200 rounded-lg">
              <h3 className="mb-2 text-xl font-semibold text-gray-900">Corporate Clients</h3>
              <p className="text-gray-600">
                Provide fleet management solutions for your employees and business partners.
              </p>
            </div>
          </div>
        </div>

        <div className="p-8 mt-12 text-white bg-blue-600 rounded-lg">
          <div className="text-center">
            <h2 className="mb-4 text-2xl font-bold">Ready to Partner With Us?</h2>
            <p className="mb-6 text-blue-100">
              Contact our partnership team today to discuss how we can work together
              to create mutual success.
            </p>
            <button className="px-8 py-3 font-semibold text-blue-600 bg-white rounded-lg hover:bg-gray-100">
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Partnership;
