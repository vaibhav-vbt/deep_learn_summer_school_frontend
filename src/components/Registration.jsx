import React from 'react';
import { AlertCircle, CreditCard, Link, Mail, Phone } from 'lucide-react';
import QRCodeImage from "../assets/image.png";
const Alert = ({ children, className = "" }) => (
  <div className={`p-4 bg-red-100 border border-red-400 text-red-700 rounded-md flex items-center ${className}`}>
    {children}
  </div>
);


const Registration = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 bg-gradient-to-b from-gray-50 to-white ">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4">
          Registration Details
        </h1>
        <p className="text-xl text-gray-600">
          1st Summer School on Deep Learning at IIITDM Jabalpur<span className='font-bold'> (online mode)</span>
        </p>
        
      </div>

      {/* Important Dates Alert */}
      <Alert className="mb-8 border-red-200 bg-red-50 transform hover:scale-102 transition-transform">
        <AlertCircle className="h-5 w-5 text-red-600 animate-pulse" />
        <div className="text-red-600 font-semibold ml-3">
          Last Date for Registration: 15th April 2025 (Hard Deadline)
        </div>
      </Alert>

      {/* Registration Fee */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-8 hover:shadow-xl transition-shadow">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          <CreditCard className="w-6 h-6 text-blue-600 mr-3" />
          Registration Fee
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { type: "Students", fee: "₹1000 INR" },
            { type: "Faculty & Others", fee: "₹1200 INR" },
            { type: "Industry Professionals", fee: "₹2000 INR" }
          ].map((item, index) => (
            <div key={index} className="p-4 bg-gray-50 rounded-lg text-center">
              <p className="font-semibold text-gray-700 mb-2">{item.type}</p>
              <p className="text-blue-600 font-bold text-lg">{item.fee}</p>
            </div>
          ))}
        </div>
      </div>



      {/* Payment Details */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-8 hover:shadow-xl transition-shadow">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Online Payment Details</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { label: "Mode of Payment", value: "Internet Banking" },
            { label: "Beneficiary Name", value: "PDPM IIITDM Jabalpur" },
            { label: "Bank Name", value: "INDIAN BANK" },
            { label: "A/C No.", value: "50018692852" },
            { label: "IFSC Code", value: "IDIB000M694" },
            { label: "UPI ID", value: "iiitdmj@indianbk" }
          ].map((item, index) => (
            <div key={index} className="bg-gray-50 p-4 rounded-lg">
              <p className="font-semibold text-gray-700 mb-1">{item.label}</p>
              <p className="text-blue-600">{item.value}</p>
            </div>
          ))}
        </div>

        {/* QR Code Image */}
        <div className="grid ml-100 mr-100 gap-6 mt-5">

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="font-semibold text-center  text-gray-700 mb-1">QR code</p>
            <div className="mt-6 flex justify-center">
              <img src={QRCodeImage} alt="QR Code for Payment" className="w-40 mt-5 h-40 rounded-lg shadow-md" />
            </div>
          </div>
        </div>

      </div>


      {/* Registration Steps */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-8 hover:shadow-xl transition-shadow">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">How to Register</h2>
        <div className="space-y-6">
          {[
            "Make the payment using the bank details provided above through Internet Banking or UPI",
            "Save the payment confirmation/receipt for reference",
            "Click the registration link below and fill out the registration form with your details and payment information"
          ].map((step, index) => (
            <div key={index} className="flex items-start group">
              <span className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 font-bold mr-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {index + 1}
              </span>
              <div className="text-gray-600 pt-2">
                {step}
                {index === 2 && (
                  <div className="mt-3">
                    <a
                      href="https://docs.google.com/forms/d/e/1FAIpQLSfVeA7-PuLFtuDKIiwuG8hlePnAtkFgaRoiriGJqOPSoLR4YA/viewform?usp=header"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Link className="w-4 h-4 mr-2" />
                      Register Now
                    </a>

                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Information */}
      <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact for Registration Queries</h2>
        <div className="space-y-4">
          {[
            { icon: <Mail className="w-5 h-5" />, info: "rakesh.s@iiitdmj.ac.in" },
            { icon: <Phone className="w-5 h-5" />, info: "8770120278" }
          ].map((item, index) => (
            <div key={index} className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
              <span className="text-blue-600 mr-3">{item.icon}</span>
              <span className="font-medium">{item.info}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Registration;