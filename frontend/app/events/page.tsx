import React from 'react';

const Events = () => {
  const upcomingEvents = [
    {
      id: 1,
      title: "Car Rental Industry Summit 2025",
      date: "March 15, 2025",
      location: "San Francisco, CA",
      description: "Join industry leaders to discuss the future of mobility and car rental innovations.",
      image: "/hero.png"
    },
    {
      id: 2,
      title: "Electric Vehicle Showcase",
      date: "April 22, 2025",
      location: "Los Angeles, CA",
      description: "Experience the latest electric vehicles and sustainable transportation solutions.",
      image: "/hero.png"
    },
    {
      id: 3,
      title: "Customer Experience Workshop",
      date: "May 10, 2025",
      location: "New York, NY",
      description: "Learn strategies to enhance customer satisfaction and loyalty in car rental services.",
      image: "/hero.png"
    }
  ];

  const pastEvents = [
    {
      id: 4,
      title: "Holiday Travel Planning",
      date: "December 1, 2024",
      location: "Virtual Event",
      description: "Tips and strategies for holiday season car rentals.",
      image: "/hero.png"
    },
    {
      id: 5,
      title: "Luxury Car Expo",
      date: "November 18, 2024",
      location: "Miami, FL",
      description: "Showcasing premium and luxury vehicle rental options.",
      image: "/hero.png"
    }
  ];

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Events</h1>
          <p className="text-lg text-gray-600">
            Stay connected with industry trends, network with professionals, and discover
            the latest innovations in car rental and mobility services.
          </p>
        </div>

        <div className="mb-12">
          <h2 className="mb-8 text-3xl font-bold text-gray-900">Upcoming Events</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="overflow-hidden bg-white rounded-lg shadow-md">
                <img
                  src={event.image}
                  alt={event.title}
                  className="object-cover w-full h-48"
                />
                <div className="p-6">
                  <h3 className="mb-2 text-xl font-semibold text-gray-900">{event.title}</h3>
                  <div className="mb-3 text-sm text-gray-600">
                    <p className="mb-1"><strong>Date:</strong> {event.date}</p>
                    <p><strong>Location:</strong> {event.location}</p>
                  </div>
                  <p className="mb-4 text-gray-600">{event.description}</p>
                  <button className="w-full px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                    Register Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <h2 className="mb-8 text-3xl font-bold text-gray-900">Past Events</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {pastEvents.map((event) => (
              <div key={event.id} className="flex overflow-hidden bg-white rounded-lg shadow-md">
                <img
                  src={event.image}
                  alt={event.title}
                  className="flex-shrink-0 object-cover w-32 h-32"
                />
                <div className="flex-1 p-6">
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">{event.title}</h3>
                  <div className="mb-2 text-sm text-gray-600">
                    <p className="mb-1"><strong>Date:</strong> {event.date}</p>
                    <p><strong>Location:</strong> {event.location}</p>
                  </div>
                  <p className="text-gray-600">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-8 bg-white rounded-lg shadow-md">
          <div className="text-center">
            <h2 className="mb-4 text-2xl font-bold text-gray-900">Host Your Event With Us</h2>
            <p className="mb-6 text-gray-600">
              Looking for a venue or transportation solutions for your next event?
              LetzWheelz offers comprehensive event support services including vehicle fleets,
              chauffeur services, and special event packages.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <button className="px-6 py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                Event Services
              </button>
              <button className="px-6 py-3 font-semibold text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Events;
