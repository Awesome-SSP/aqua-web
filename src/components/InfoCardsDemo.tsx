import { PageType } from "../App";
import { InteractiveInfoCards } from "./InteractiveInfoCards";
import { ArrowLeft, Waves, Leaf } from "lucide-react";

interface InfoCardsDemoProps {
  onNavigate: (page: PageType) => void;
}

export function InfoCardsDemo({ onNavigate }: InfoCardsDemoProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-green-600">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10 container mx-auto px-6 py-16">
          {/* Navigation */}
          <button
            onClick={() => onNavigate("landing")}
            className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors duration-200 mb-8"
          >
            <ArrowLeft className="h-5 w-5" />
            Back to Home
          </button>

          {/* Hero Content */}
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                <Waves className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-white mb-2">Interactive Feature Cards</h1>
                <p className="text-white/90 max-w-2xl leading-relaxed">
                  Discover the key technologies and features that power the Blue Carbon MRV Portal. 
                  Click on each card to explore detailed information about our innovative approach to carbon credit verification.
                </p>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-1/2 right-10 transform -translate-y-1/2 opacity-10">
            <Leaf className="h-32 w-32 text-white" />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-16">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-gray-800 mb-4">Core Platform Features</h2>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our platform combines cutting-edge technology with environmental science to create 
            a transparent, reliable, and scalable solution for blue carbon credit verification and monitoring.
          </p>
        </div>

        {/* Interactive Cards */}
        <div className="mb-16">
          <InteractiveInfoCards />
        </div>

        {/* Additional Info Section */}
        <div className="bg-white/60 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-lg">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-gray-800 mb-4">Ready to Get Started?</h3>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Experience the future of carbon credit verification with our comprehensive platform. 
              Join NGOs, organizations, and individuals worldwide in the fight against climate change.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate("register")}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
              >
                Create Account
              </button>
              <button
                onClick={() => onNavigate("about")}
                className="px-8 py-3 bg-white/80 text-gray-700 rounded-xl border border-gray-200 hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}