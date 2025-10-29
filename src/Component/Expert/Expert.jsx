import React from 'react';
import { Star } from 'lucide-react';
import expert1 from '../../assets/expert1.jpg';
import expert2 from '../../assets/expert2.jpg';
import expert3 from '../../assets/expert3.jpg';

const ExpertSection = () => {
  return (
    <div className="bg-gray-50 py-10 px-5">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Meet Our Pet Care Experts 🐶
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300">
          <img src={expert1} alt="Dr. Sarah Thompson" className="w-full h-60 object-cover" />
          <div className="p-5">
            <h3 className="text-xl font-semibold text-gray-800">Dr. Sarah Thompson</h3>
            <p className="text-blue-600 font-medium">Veterinary Specialist</p>
            <div className="flex items-center gap-1 mt-2">
              <Star className="text-yellow-500 fill-yellow-400" size={18} />
              <span className="text-sm text-gray-600">8 Years Experience</span>
            </div>
            <p className="text-gray-600 mt-3 text-sm leading-relaxed">
              Dr. Sarah is a certified veterinarian passionate about pet health,
              preventive care, and nutrition guidance.
            </p>
            <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl transition-all duration-200">
              Contact Now
            </button>
          </div>
        </div>

      
        <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300">
          <img src={expert2} alt="Michael Green" className="w-full h-60 object-cover" />
          <div className="p-5">
            <h3 className="text-xl font-semibold text-gray-800">Michael Green</h3>
            <p className="text-blue-600 font-medium">Pet Trainer</p>
            <div className="flex items-center gap-1 mt-2">
              <Star className="text-yellow-500 fill-yellow-400" size={18} />
              <span className="text-sm text-gray-600">6 Years Experience</span>
            </div>
            <p className="text-gray-600 mt-3 text-sm leading-relaxed">
              Michael specializes in behavior training and obedience programs 
              that help pets live happily with their families.
            </p>
            <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl transition-all duration-200">
              Contact Now
            </button>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300">
          <img src={expert3} alt="Emily Davis" className="w-full h-60 object-cover" />
          <div className="p-5">
            <h3 className="text-xl font-semibold text-gray-800">Emily Davis</h3>
            <p className="text-blue-600 font-medium">Pet Grooming Expert</p>
            <div className="flex items-center gap-1 mt-2">
              <Star className="text-yellow-500 fill-yellow-400" size={18} />
              <span className="text-sm text-gray-600">5 Years Experience</span>
            </div>
            <p className="text-gray-600 mt-3 text-sm leading-relaxed">
              Emily ensures every pet looks and feels their best through professional 
              grooming, styling, and coat care.
            </p>
            <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl transition-all duration-200">
              Contact Now
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ExpertSection;


