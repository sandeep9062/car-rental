import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-4xl px-4 mx-auto sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold text-gray-900">Privacy Policy</h1>
          <p className="text-lg text-gray-600">
            Last updated: December 25, 2024
          </p>
        </div>

        <div className="p-8 bg-white rounded-lg shadow-md">
          <div className="prose prose-lg max-w-none">
            <h2 className="mb-4 text-2xl font-bold text-gray-900">Introduction</h2>
            <p className="mb-6 text-gray-600">
              At LetzWheelz, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our car rental services and website.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-gray-900">Information We Collect</h2>

            <h3 className="mb-3 text-xl font-semibold text-gray-900">Personal Information</h3>
            <p className="mb-4 text-gray-600">
              We may collect personal information that you provide directly to us, including:
            </p>
            <ul className="mb-6 space-y-2 text-gray-600 list-disc list-inside">
              <li>Name, email address, phone number, and mailing address</li>
              <li>Driver's license information and identification documents</li>
              <li>Payment information and billing details</li>
              <li>Booking and rental history</li>
              <li>Communication preferences</li>
            </ul>

            <h3 className="mb-3 text-xl font-semibold text-gray-900">Automatically Collected Information</h3>
            <p className="mb-4 text-gray-600">
              When you use our services, we may automatically collect:
            </p>
            <ul className="mb-6 space-y-2 text-gray-600 list-disc list-inside">
              <li>Device information and IP address</li>
              <li>Browser type and version</li>
              <li>Pages visited and time spent on our site</li>
              <li>Referral sources</li>
              <li>Location data (with your permission)</li>
            </ul>

            <h2 className="mb-4 text-2xl font-bold text-gray-900">How We Use Your Information</h2>
            <p className="mb-4 text-gray-600">
              We use the information we collect for various purposes, including:
            </p>
            <ul className="mb-6 space-y-2 text-gray-600 list-disc list-inside">
              <li>Processing and fulfilling your car rental bookings</li>
              <li>Providing customer support and responding to inquiries</li>
              <li>Sending important updates about your reservations</li>
              <li>Improving our services and developing new features</li>
              <li>Marketing communications (with your consent)</li>
              <li>Legal compliance and fraud prevention</li>
            </ul>

            <h2 className="mb-4 text-2xl font-bold text-gray-900">Information Sharing and Disclosure</h2>
            <p className="mb-4 text-gray-600">
              We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:
            </p>
            <ul className="mb-6 space-y-2 text-gray-600 list-disc list-inside">
              <li><strong>Service Providers:</strong> With trusted partners who help us operate our business</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              <li><strong>Consent:</strong> With your explicit permission</li>
            </ul>

            <h2 className="mb-4 text-2xl font-bold text-gray-900">Data Security</h2>
            <p className="mb-6 text-gray-600">
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption of sensitive data, secure servers, and regular security assessments.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-gray-900">Your Rights and Choices</h2>
            <p className="mb-4 text-gray-600">
              You have the following rights regarding your personal information:
            </p>
            <ul className="mb-6 space-y-2 text-gray-600 list-disc list-inside">
              <li><strong>Access:</strong> Request a copy of the personal information we hold about you</li>
              <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
              <li><strong>Deletion:</strong> Request deletion of your personal information</li>
              <li><strong>Portability:</strong> Request transfer of your data to another service</li>
              <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
            </ul>

            <h2 className="mb-4 text-2xl font-bold text-gray-900">Cookies and Tracking Technologies</h2>
            <p className="mb-6 text-gray-600">
              We use cookies and similar technologies to enhance your experience on our website, analyze usage patterns, and provide personalized content. You can control cookie preferences through your browser settings.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-gray-900">Children's Privacy</h2>
            <p className="mb-6 text-gray-600">
              Our services are not intended for children under 18 years of age. We do not knowingly collect personal information from children under 18. If we become aware that we have collected such information, we will take steps to delete it.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-gray-900">International Data Transfers</h2>
            <p className="mb-6 text-gray-600">
              Your information may be transferred to and processed in countries other than your own. We ensure that such transfers comply with applicable data protection laws and implement appropriate safeguards.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-gray-900">Changes to This Privacy Policy</h2>
            <p className="mb-6 text-gray-600">
              We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on our website and updating the "Last updated" date.
            </p>

            <h2 className="mb-4 text-2xl font-bold text-gray-900">Contact Us</h2>
            <p className="mb-4 text-gray-600">
              If you have any questions about this Privacy Policy or our privacy practices, please contact us:
            </p>
            <div className="p-4 rounded-lg bg-gray-50">
              <p className="text-gray-600">
                <strong>Email:</strong> privacy@letzwheelz.com<br />
                <strong>Phone:</strong> 1-800-LETZWHEELZ<br />
                <strong>Address:</strong> 123 Car Rental Street, Auto City, AC 12345
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
