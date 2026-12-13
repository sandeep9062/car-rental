"use client";

import React, { useState } from "react";

const InviteFriend = () => {
  const [email, setEmail] = useState("");
  const [invitesSent, setInvitesSent] = useState(0);

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // In a real app, this would send an invitation
      setInvitesSent((prev) => prev + 1);
      setEmail("");
      alert("Invitation sent successfully!");
    }
  };

  const rewards = [
    {
      invites: 1,
      reward: "$10 off your next rental",
      description: "Get started with your first successful referral",
    },
    {
      invites: 3,
      reward: "$25 off your next rental",
      description: "Perfect for small gatherings",
    },
    {
      invites: 5,
      reward: "$50 off + Free day rental",
      description: "Great for active referrers",
    },
    {
      invites: 10,
      reward: "$100 off + Premium upgrade",
      description: "VIP status for top referrers",
    },
  ];

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">
            Invite a Friend
          </h1>
          <p className="text-lg text-gray-600">
            Share LetzWheelz with your friends and family. Both you and your
            friends get rewards when they make their first booking!
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Invite Form */}
          <div className="p-8 bg-white rounded-lg shadow-md">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              Send Invitations
            </h2>
            <form onSubmit={handleInvite} className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 text-sm font-medium text-gray-700"
                >
                  Friend's Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="friend@example.com"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                Send Invitation
              </button>
            </form>

            <div className="p-4 mt-6 rounded-lg bg-blue-50">
              <p className="text-sm text-blue-800">
                <strong>Your referral link:</strong>
                <br />
                <code className="px-2 py-1 text-xs bg-blue-100 rounded">
                  https://letzwheelz.com/ref/your-code
                </code>
              </p>
            </div>

            {invitesSent > 0 && (
              <div className="p-4 mt-4 rounded-lg bg-green-50">
                <p className="text-sm text-green-800">
                  🎉 You've sent {invitesSent} invitation
                  {invitesSent > 1 ? "s" : ""} so far!
                </p>
              </div>
            )}
          </div>

          {/* How It Works */}
          <div className="p-8 bg-white rounded-lg shadow-md">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              How It Works
            </h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex items-center justify-center flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full">
                  <span className="font-bold text-blue-600">1</span>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Share Your Link
                  </h3>
                  <p className="text-gray-600">
                    Send invitations or share your unique referral link with
                    friends and family.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex items-center justify-center flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full">
                  <span className="font-bold text-blue-600">2</span>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    They Sign Up & Book
                  </h3>
                  <p className="text-gray-600">
                    Your friends create an account and complete their first car
                    rental booking.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex items-center justify-center flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full">
                  <span className="font-bold text-blue-600">3</span>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Everyone Gets Rewarded
                  </h3>
                  <p className="text-gray-600">
                    Both you and your friend receive credits and exclusive
                    rewards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Rewards Tiers */}
        <div className="p-8 mt-12 bg-white rounded-lg shadow-md">
          <h2 className="mb-8 text-2xl font-bold text-center text-gray-900">
            Reward Tiers
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {rewards.map((tier, index) => (
              <div
                key={index}
                className="p-6 border border-gray-200 rounded-lg"
              >
                <div className="mb-4 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 mb-2 bg-blue-100 rounded-full">
                    <span className="text-lg font-bold text-blue-600">
                      {tier.invites}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {tier.invites === 1 ? "Friend" : "Friends"}
                  </p>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-gray-900">
                  {tier.reward}
                </h3>
                <p className="text-sm text-gray-600">{tier.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="p-8 mt-12 text-white bg-blue-600 rounded-lg">
          <div className="text-center">
            <h2 className="mb-4 text-2xl font-bold">Join Our Community</h2>
            <p className="mb-8 text-blue-100">
              Over 10,000 satisfied customers have already joined through our
              referral program. Help us grow and share the LetzWheelz experience!
            </p>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div>
                <div className="mb-2 text-3xl font-bold">10,000+</div>
                <div className="text-blue-100">Happy Customers</div>
              </div>
              <div>
                <div className="mb-2 text-3xl font-bold">50,000+</div>
                <div className="text-blue-100">Cars Rented</div>
              </div>
              <div>
                <div className="mb-2 text-3xl font-bold">25,000+</div>
                <div className="text-blue-100">Referrals Made</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InviteFriend;
