import React from 'react';

const Blog = () => {
  const featuredPost = {
    id: 1,
    title: "The Future of Electric Vehicle Rentals",
    excerpt: "Explore how electric vehicles are transforming the car rental industry and what it means for consumers and businesses alike.",
    author: "Sarah Johnson",
    date: "December 20, 2024",
    readTime: "5 min read",
    image: "/hero.png",
    category: "Industry Trends"
  };

  const blogPosts = [
    {
      id: 2,
      title: "Top 10 Tips for Road Trip Success",
      excerpt: "Make your next road trip unforgettable with these expert tips for planning, packing, and enjoying the journey.",
      author: "Mike Chen",
      date: "December 15, 2024",
      readTime: "4 min read",
      image: "/hero.png",
      category: "Travel Tips"
    },
    {
      id: 3,
      title: "Luxury Car Rentals: When to Choose Them",
      excerpt: "Discover when renting a luxury vehicle makes sense and how to get the most out of your premium rental experience.",
      author: "Emma Davis",
      date: "December 10, 2024",
      readTime: "6 min read",
      image: "/hero.png",
      category: "Luxury Travel"
    },
    {
      id: 4,
      title: "Sustainable Travel: Eco-Friendly Car Options",
      excerpt: "Learn about our green initiatives and how choosing eco-friendly vehicles can reduce your carbon footprint.",
      author: "Alex Rodriguez",
      date: "December 5, 2024",
      readTime: "3 min read",
      image: "/hero.png",
      category: "Sustainability"
    },
    {
      id: 5,
      title: "Business Travel: Maximizing Your Rental Experience",
      excerpt: "Essential tips for business travelers to make the most of their car rental experience.",
      author: "David Park",
      date: "November 28, 2024",
      readTime: "4 min read",
      image: "/hero.png",
      category: "Business Travel"
    },
    {
      id: 6,
      title: "Family Car Rentals: Choosing the Right Vehicle",
      excerpt: "Guide to selecting the perfect rental car for family vacations and trips.",
      author: "Lisa Thompson",
      date: "November 20, 2024",
      readTime: "5 min read",
      image: "/hero.png",
      category: "Family Travel"
    }
  ];

  const categories = [
    "All Posts",
    "Industry Trends",
    "Travel Tips",
    "Luxury Travel",
    "Sustainability",
    "Business Travel",
    "Family Travel"
  ];

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Blog</h1>
          <p className="text-lg text-gray-600">
            Insights, tips, and stories from the world of car rentals and travel.
          </p>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white rounded-full shadow-sm hover:bg-blue-50 hover:text-blue-600"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Post */}
        <div className="mb-12">
          <div className="overflow-hidden bg-white rounded-lg shadow-md">
            <img
              src={featuredPost.image}
              alt={featuredPost.title}
              className="object-cover w-full h-64"
            />
            <div className="p-8">
              <div className="mb-4">
                <span className="inline-block px-3 py-1 text-sm font-medium text-blue-600 bg-blue-100 rounded-full">
                  {featuredPost.category}
                </span>
              </div>
              <h2 className="mb-4 text-3xl font-bold text-gray-900">{featuredPost.title}</h2>
              <p className="mb-6 text-lg text-gray-600">{featuredPost.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">{featuredPost.author}</p>
                    <p className="text-sm text-gray-500">
                      {featuredPost.date} • {featuredPost.readTime}
                    </p>
                  </div>
                </div>
                <button className="px-6 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                  Read More
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <div key={post.id} className="overflow-hidden bg-white rounded-lg shadow-md">
              <img
                src={post.image}
                alt={post.title}
                className="object-cover w-full h-48"
              />
              <div className="p-6">
                <div className="mb-3">
                  <span className="inline-block px-2 py-1 text-xs font-medium text-blue-600 bg-blue-100 rounded-full">
                    {post.category}
                  </span>
                </div>
                <h3 className="mb-3 text-xl font-semibold text-gray-900">{post.title}</h3>
                <p className="mb-4 text-gray-600">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{post.author}</p>
                    <p className="text-sm text-gray-500">
                      {post.date} • {post.readTime}
                    </p>
                  </div>
                </div>
                <button className="w-full px-4 py-2 mt-4 text-sm text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50">
                  Read Article
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="p-8 mt-12 text-white bg-blue-600 rounded-lg">
          <div className="text-center">
            <h2 className="mb-4 text-2xl font-bold">Stay Updated</h2>
            <p className="mb-6 text-blue-100">
              Subscribe to our newsletter for the latest travel tips, industry insights,
              and exclusive offers.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center sm:max-w-md sm:mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 text-gray-900 rounded-lg"
              />
              <button className="px-6 py-2 font-semibold text-blue-600 bg-white rounded-lg hover:bg-gray-100">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
