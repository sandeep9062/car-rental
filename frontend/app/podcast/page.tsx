import React from 'react';

const Podcast = () => {
  const latestEpisode = {
    id: 1,
    title: "Revolutionizing Car Rentals: The EV Impact",
    description: "We dive deep into how electric vehicles are changing the car rental landscape, featuring insights from industry leaders and EV experts.",
    duration: "45 min",
    date: "December 18, 2024",
    host: "LetzWheelz Team",
    image: "/hero.png",
    audioUrl: "#"
  };

  const episodes = [
    {
      id: 2,
      title: "Sustainable Travel: Going Green on the Road",
      description: "Exploring eco-friendly travel options and how car rental companies are embracing sustainability.",
      duration: "38 min",
      date: "December 11, 2024",
      host: "Sarah Johnson",
      image: "/hero.png"
    },
    {
      id: 3,
      title: "Luxury on Wheels: The Premium Rental Experience",
      description: "What makes a luxury car rental truly exceptional? We break down the premium experience.",
      duration: "42 min",
      date: "December 4, 2024",
      host: "Mike Chen",
      image: "/hero.png"
    },
    {
      id: 4,
      title: "Road Trip Essentials: Planning the Perfect Journey",
      description: "Tips and tricks for planning unforgettable road trips with rental cars.",
      duration: "35 min",
      date: "November 27, 2024",
      host: "Emma Davis",
      image: "/hero.png"
    },
    {
      id: 5,
      title: "Business Travel Hacks: Making Work Trips Easier",
      description: "How frequent business travelers can optimize their car rental experience.",
      duration: "40 min",
      date: "November 20, 2024",
      host: "David Park",
      image: "/hero.png"
    },
    {
      id: 6,
      title: "Family Adventures: Choosing the Right Rental",
      description: "Family travel experts share insights on selecting the perfect vehicle for family vacations.",
      duration: "37 min",
      date: "November 13, 2024",
      host: "Lisa Thompson",
      image: "/hero.png"
    }
  ];

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">LetzWheelz Podcast</h1>
          <p className="text-lg text-gray-600">
            Your go-to source for car rental insights, travel tips, and industry trends.
            Hit the road with expert advice and entertaining stories.
          </p>
        </div>

        {/* Latest Episode */}
        <div className="mb-12">
          <h2 className="mb-8 text-2xl font-bold text-gray-900">Latest Episode</h2>
          <div className="overflow-hidden bg-white rounded-lg shadow-md">
            <div className="md:flex">
              <div className="md:flex-shrink-0">
                <img
                  src={latestEpisode.image}
                  alt={latestEpisode.title}
                  className="object-cover w-full h-48 md:w-48 md:h-full"
                />
              </div>
              <div className="flex-1 p-8">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 text-sm font-medium text-blue-600 bg-blue-100 rounded-full">
                    Latest
                  </span>
                </div>
                <h3 className="mb-3 text-2xl font-bold text-gray-900">{latestEpisode.title}</h3>
                <p className="mb-4 text-gray-600">{latestEpisode.description}</p>
                <div className="flex items-center justify-between mb-6">
                  <div className="text-sm text-gray-500">
                    <p>Hosted by {latestEpisode.host}</p>
                    <p>{latestEpisode.date} • {latestEpisode.duration}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <button className="flex-1 px-6 py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                    Listen Now
                  </button>
                  <button className="px-6 py-3 font-semibold text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50">
                    Share Episode
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* All Episodes */}
        <div className="mb-12">
          <h2 className="mb-8 text-2xl font-bold text-gray-900">All Episodes</h2>
          <div className="space-y-6">
            {episodes.map((episode) => (
              <div key={episode.id} className="flex overflow-hidden bg-white rounded-lg shadow-md">
                <img
                  src={episode.image}
                  alt={episode.title}
                  className="flex-shrink-0 object-cover w-24 h-24"
                />
                <div className="flex-1 p-6">
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">{episode.title}</h3>
                  <p className="mb-3 text-gray-600">{episode.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                      <p>Hosted by {episode.host}</p>
                      <p>{episode.date} • {episode.duration}</p>
                    </div>
                    <button className="px-4 py-2 text-sm text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50">
                      Listen
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Podcast Platforms */}
        <div className="p-8 mb-12 bg-white rounded-lg shadow-md">
          <h2 className="mb-6 text-2xl font-bold text-center text-gray-900">Listen On Your Favorite Platform</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <button className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50">
              <div className="w-8 h-8 mb-2 bg-gray-300 rounded"></div>
              <span className="text-sm font-medium text-gray-700">Spotify</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50">
              <div className="w-8 h-8 mb-2 bg-gray-300 rounded"></div>
              <span className="text-sm font-medium text-gray-700">Apple Podcasts</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50">
              <div className="w-8 h-8 mb-2 bg-gray-300 rounded"></div>
              <span className="text-sm font-medium text-gray-700">Google Podcasts</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50">
              <div className="w-8 h-8 mb-2 bg-gray-300 rounded"></div>
              <span className="text-sm font-medium text-gray-700">RSS Feed</span>
            </button>
          </div>
        </div>

        {/* Subscribe Section */}
        <div className="p-8 text-white bg-blue-600 rounded-lg">
          <div className="text-center">
            <h2 className="mb-4 text-2xl font-bold">Subscribe to Our Podcast</h2>
            <p className="mb-6 text-blue-100">
              Get notified when new episodes drop and never miss an insightful discussion
              about car rentals, travel, and mobility.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <button className="px-8 py-3 font-semibold text-blue-600 bg-white rounded-lg hover:bg-gray-100">
                Subscribe Now
              </button>
              <button className="px-8 py-3 font-semibold text-white border border-white rounded-lg hover:bg-blue-700">
                View All Episodes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Podcast;
