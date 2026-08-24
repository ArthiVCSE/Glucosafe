import React, { useState } from "react";
import { DataCard } from "../components/ui/DataCard";
import { useFoodRecognition } from "../hooks/useFoodRecognition";
import { Search, Camera, Activity, AlertTriangle, PlusCircle } from "lucide-react";

export function FoodRecognition() {
  const { recognizing, result, searchFood, simulateScan } = useFoodRecognition();
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value.length > 2) searchFood(value);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Food Recognition</h1>
        <p className="text-gray-500 text-sm mt-1">Log your meals accurately with AI-powered carb estimation.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <DataCard className="p-6">
          <p className="text-sm font-semibold text-gray-700 mb-4">Search Database</p>
          <div className="relative mb-6">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="e.g., Aloo Paratha, Biryani..." 
              value={searchTerm}
              onChange={handleSearch}
              className="w-full pl-12 pr-4 py-3 bg-gray-100 border-none rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 text-gray-700"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {['Idli', 'Masala Dosa', 'Roti'].map(tag => (
              <button 
                key={tag}
                onClick={() => { setSearchTerm(tag); searchFood(tag); }}
                className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-xs font-semibold text-gray-600 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </DataCard>

        <DataCard className="flex flex-col items-center justify-center p-8 border-dashed border-2 border-gray-200 bg-white hover:bg-gray-50 transition-colors shadow-none cursor-pointer" onClick={simulateScan}>
          {recognizing ? (
            <Activity className="w-12 h-12 text-primary animate-spin mb-4" />
          ) : (
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mb-4">
              <Camera className="w-8 h-8 text-white" />
            </div>
          )}
          <h3 className="text-xl font-bold text-gray-900 mb-2">Scan Meal</h3>
          <p className="text-sm text-gray-500 text-center">Use AI to instantly identify<br/>dish and estimate carbs.</p>
        </DataCard>
      </div>

      {result && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col md:flex-row animate-in fade-in slide-in-from-bottom-4">
          <div className="md:w-1/2 relative">
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 flex items-center z-10 shadow-sm">
              <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div> High Confidence
            </div>
            <img src="/aloo_paratha.jpg" alt="Aloo Paratha" className="w-full h-full object-cover min-h-[300px]" />
          </div>
          <div className="md:w-1/2 p-8 flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">{result.name}</h2>
                <p className="text-gray-500 text-sm mt-1">Standard serving (2 pieces, medium)</p>
              </div>
              <div className="text-right">
                <span className="text-4xl font-extrabold text-primary leading-none tracking-tighter">64g</span>
                <p className="text-xs font-semibold text-gray-500 mt-1">Est. Carbs</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 my-8">
              <div className="bg-gray-100 p-4 rounded-xl text-center flex flex-col justify-center">
                <p className="text-xl font-bold text-gray-900">12g</p>
                <p className="text-[10px] font-semibold text-gray-500 uppercase mt-1">Protein</p>
              </div>
              <div className="bg-gray-100 p-4 rounded-xl text-center flex flex-col justify-center">
                <p className="text-xl font-bold text-gray-900">18g</p>
                <p className="text-[10px] font-semibold text-gray-500 uppercase mt-1">Fats</p>
              </div>
              <div className="bg-gray-100 p-4 rounded-xl text-center flex flex-col justify-center relative overflow-hidden">
                <p className="text-xl font-bold text-gray-900">65</p>
                <p className="text-[10px] font-semibold text-gray-500 uppercase mt-1">GI (Med)</p>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 via-amber-400 to-red-500"></div>
              </div>
            </div>

            <div className="flex items-start p-4 bg-[#fff8eb] rounded-xl border border-[#ffe4b5] mb-6">
              <AlertTriangle className="w-5 h-5 text-amber-500 mr-3 shrink-0" />
              <p className="text-sm text-amber-800 leading-relaxed">
                Moderate glycemic impact expected. Consider pairing with a fiber-rich side to slow absorption.
              </p>
            </div>

            <button className="w-full mt-auto bg-primary hover:bg-primary/90 text-white font-semibold py-4 rounded-xl transition-colors flex items-center justify-center">
              <PlusCircle className="w-5 h-5 mr-2" /> Add to Log
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
