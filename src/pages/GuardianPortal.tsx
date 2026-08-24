import React from "react";
import { AlertTriangle, Clock, ArrowRight, Plus, Phone, ArrowDown, Activity, Utensils, MessageSquare, History } from "lucide-react";

export function GuardianPortal() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Guardian Portal</h1>
          <p className="text-gray-500 text-sm mt-1">Monitoring 2 active profiles</p>
        </div>
        <button className="flex items-center px-4 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-full font-semibold transition-colors shadow-sm">
          <Plus className="w-5 h-5 mr-2" /> Add Profile
        </button>
      </div>

      <div className="bg-[#c22e2e] text-white p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between shadow-lg shadow-red-900/10 mb-8">
        <div className="flex items-start mb-4 md:mb-0">
          <AlertTriangle className="w-8 h-8 text-white mr-4 shrink-0" />
          <div>
            <h4 className="font-bold text-lg">Critical Alert: Aarav</h4>
            <p className="text-red-100 text-sm mt-1">Glucose level dropping rapidly (55 mg/dL). Immediate action required.</p>
          </div>
        </div>
        <div className="flex space-x-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center px-6 py-2.5 bg-white text-[#c22e2e] hover:bg-red-50 rounded-full font-bold transition-colors">
            <Phone className="w-4 h-4 mr-2" /> Contact
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center px-6 py-2.5 bg-white text-[#c22e2e] hover:bg-red-50 rounded-full font-bold transition-colors">
            <Plus className="w-4 h-4 mr-2" /> Protocol
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Patient 1: Aarav */}
        <div className="bg-white rounded-[2rem] p-6 border border-red-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-[100px] -z-10"></div>
          
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-sm shrink-0">
                <img src={`https://ui-avatars.com/api/?name=Aarav&background=random`} alt="Aarav" className="w-full h-full object-cover"/>
              </div>
              <div>
                <h3 className="font-bold text-2xl text-gray-900">Aarav</h3>
                <p className="text-xs font-semibold text-gray-500">Age 10 • T1D • Sensor Active</p>
              </div>
            </div>
            <div className="px-3 py-1 bg-[#c22e2e] text-white text-xs font-bold rounded-full flex items-center shadow-sm">
              <Activity className="w-3 h-3 mr-1" /> High Risk
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-[#f8f9fa] rounded-2xl p-4">
              <p className="text-xs font-semibold text-gray-500 mb-2">Current Glucose</p>
              <div className="flex items-baseline space-x-1">
                <span className="text-4xl font-extrabold text-[#c22e2e] tracking-tight">55</span>
                <span className="text-xs text-gray-500 font-medium">mg/dL</span>
              </div>
            </div>
            <div className="bg-[#f8f9fa] rounded-2xl p-4">
              <p className="text-xs font-semibold text-gray-500 mb-2">Trend Arrow</p>
              <div className="flex items-center text-[#c22e2e] font-semibold">
                <ArrowDown className="w-6 h-6 mr-2" /> Falling Fast
              </div>
            </div>
          </div>

          <div className="bg-[#f8f9fa] rounded-2xl p-4 mb-6 flex items-center">
            <Utensils className="w-6 h-6 text-primary mr-4 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-gray-500 mb-0.5">Last Meal (2 hrs ago)</p>
              <p className="font-semibold text-gray-900 text-sm">Dal & Roti (45g Carbs)</p>
              <p className="text-xs text-gray-500 mt-0.5">Insulin: 4u Rapid</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full font-semibold transition-colors text-sm">
              <MessageSquare className="w-4 h-4 mr-2" /> Message
            </button>
            <button className="flex items-center justify-center py-3 bg-primary hover:bg-primary/90 text-white rounded-full font-semibold transition-colors text-sm">
              <History className="w-4 h-4 mr-2" /> Full Log
            </button>
          </div>
        </div>

        {/* Patient 2: Diya */}
        <div className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-bl-[100px] -z-10"></div>
          
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-sm shrink-0">
                <img src={`https://ui-avatars.com/api/?name=Diya&background=random`} alt="Diya" className="w-full h-full object-cover"/>
              </div>
              <div>
                <h3 className="font-bold text-2xl text-gray-900">Diya</h3>
                <p className="text-xs font-semibold text-gray-500">Age 16 • T1D • Sensor Active</p>
              </div>
            </div>
            <div className="px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full flex items-center border border-green-200">
              <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div> Stable
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-[#f8f9fa] rounded-2xl p-4">
              <p className="text-xs font-semibold text-gray-500 mb-2">Current Glucose</p>
              <div className="flex items-baseline space-x-1">
                <span className="text-4xl font-extrabold text-primary tracking-tight">110</span>
                <span className="text-xs text-gray-500 font-medium">mg/dL</span>
              </div>
            </div>
            <div className="bg-[#f8f9fa] rounded-2xl p-4">
              <p className="text-xs font-semibold text-gray-500 mb-2">Trend Arrow</p>
              <div className="flex items-center text-green-600 font-semibold">
                <ArrowRight className="w-6 h-6 mr-2" /> Steady
              </div>
            </div>
          </div>

          <div className="bg-[#f8f9fa] rounded-2xl p-4 mb-6 flex items-center">
            <Activity className="w-6 h-6 text-primary mr-4 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-gray-500 mb-0.5">Last Activity (30 mins ago)</p>
              <p className="font-semibold text-gray-900 text-sm">Badminton (Moderate)</p>
              <p className="text-xs text-gray-500 mt-0.5">Duration: 45m</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full font-semibold transition-colors text-sm">
              <MessageSquare className="w-4 h-4 mr-2" /> Message
            </button>
            <button className="flex items-center justify-center py-3 bg-primary hover:bg-primary/90 text-white rounded-full font-semibold transition-colors text-sm">
              <History className="w-4 h-4 mr-2" /> Full Log
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
