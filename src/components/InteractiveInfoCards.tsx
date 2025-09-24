import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronRight, Link, Satellite, Globe, Check, Clock, RotateCcw, TrendingUp, Users, MapPin, Sprout } from "lucide-react";

interface InfoCard {
  id: string;
  icon: React.ReactNode;
  title: string;
  teaser: string;
  color: string;
  glowColor: string;
  expandedContent: {
    title: string;
    illustration: React.ReactNode;
    bulletPoints: Array<{
      icon: React.ReactNode;
      text: string;
    }>;
  };
}

const infoCards: InfoCard[] = [
  {
    id: "blockchain",
    icon: <Link className="h-8 w-8" />,
    title: "Blockchain Verification",
    teaser: "Ensuring carbon credits are transparent & tamper-proof.",
    color: "text-blue-600",
    glowColor: "shadow-blue-500/30",
    expandedContent: {
      title: "Blockchain Verification",
      illustration: (
        <div className="relative h-full flex items-center justify-center">
          <div className="relative">
            {/* Animated blockchain nodes */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="w-32 h-32 border-2 border-blue-400/30 rounded-full relative">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50"></div>
                <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50"></div>
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50"></div>
                <div className="absolute left-0 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-500 rounded-full shadow-lg shadow-blue-500/50"></div>
              </div>
            </motion.div>
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-xl">
              <Link className="h-8 w-8 text-white" />
            </div>
          </div>
        </div>
      ),
      bulletPoints: [
        { icon: <Check className="h-5 w-5 text-green-500" />, text: "Immutable records for carbon credits." },
        { icon: <Link className="h-5 w-5 text-blue-500" />, text: "Every transaction verified on blockchain." },
        { icon: <Users className="h-5 w-5 text-purple-500" />, text: "Fraud-proof system for NGOs, Buyers, and Admins." },
        { icon: <Globe className="h-5 w-5 text-teal-500" />, text: "Builds transparency & trust in climate action." }
      ]
    }
  },
  {
    id: "monitoring",
    icon: <Satellite className="h-8 w-8" />,
    title: "Real-time Monitoring",
    teaser: "Live ocean & forest data streams for accuracy.",
    color: "text-teal-600",
    glowColor: "shadow-teal-500/30",
    expandedContent: {
      title: "Real-time Monitoring",
      illustration: (
        <div className="relative h-full flex items-center justify-center">
          <div className="relative">
            {/* Animated satellite with signals */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center shadow-xl">
                <Satellite className="h-8 w-8 text-white" />
              </div>
            </motion.div>
            {/* Signal waves */}
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0.2, 0.6] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 border-2 border-teal-400/40 rounded-full w-24 h-24 -m-4"
            ></motion.div>
            <motion.div
              animate={{ scale: [1, 1.8, 1], opacity: [0.4, 0.1, 0.4] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute inset-0 border-2 border-teal-400/30 rounded-full w-32 h-32 -m-8"
            ></motion.div>
          </div>
        </div>
      ),
      bulletPoints: [
        { icon: <Satellite className="h-5 w-5 text-blue-500" />, text: "IoT sensors track carbon absorption in real-time." },
        { icon: <Clock className="h-5 w-5 text-orange-500" />, text: "Data streamed directly into dashboards." },
        { icon: <RotateCcw className="h-5 w-5 text-green-500" />, text: "Instant updates for NGOs & Admins." },
        { icon: <TrendingUp className="h-5 w-5 text-purple-500" />, text: "Accurate, up-to-date insights for decisions." }
      ]
    }
  },
  {
    id: "impact",
    icon: <Globe className="h-8 w-8" />,
    title: "Global Impact",
    teaser: "See worldwide contributions to sustainability.",
    color: "text-green-600",
    glowColor: "shadow-green-500/30",
    expandedContent: {
      title: "Global Impact",
      illustration: (
        <div className="relative h-full flex items-center justify-center">
          <div className="relative">
            {/* Animated globe with eco overlay */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="relative"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center shadow-xl">
                <Globe className="h-8 w-8 text-white" />
              </div>
            </motion.div>
            {/* Floating points around globe */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="w-24 h-24 relative -m-4">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-green-400 rounded-full shadow-lg"></div>
                <div className="absolute right-0 top-1/3 transform translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-blue-400 rounded-full shadow-lg"></div>
                <div className="absolute bottom-0 right-1/3 transform translate-x-1/2 translate-y-1/2 w-2 h-2 bg-teal-400 rounded-full shadow-lg"></div>
                <div className="absolute left-0 bottom-1/3 transform -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-emerald-400 rounded-full shadow-lg"></div>
              </div>
            </motion.div>
          </div>
        </div>
      ),
      bulletPoints: [
        { icon: <MapPin className="h-5 w-5 text-red-500" />, text: "Map of NGO projects worldwide." },
        { icon: <TrendingUp className="h-5 w-5 text-blue-500" />, text: "Shows carbon saved & credits issued globally." },
        { icon: <Users className="h-5 w-5 text-purple-500" />, text: "Demonstrates collective sustainability progress." },
        { icon: <Sprout className="h-5 w-5 text-green-500" />, text: "Inspires public trust with transparent results." }
      ]
    }
  }
];

export function InteractiveInfoCards() {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const handleCardClick = (cardId: string) => {
    setSelectedCard(cardId);
  };

  const handleClose = () => {
    setSelectedCard(null);
  };

  return (
    <div className="relative">
      {/* Compact Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {infoCards.map((card) => (
          <motion.div
            key={card.id}
            whileHover={{ 
              scale: 1.02, 
              boxShadow: "0 20px 40px rgba(0, 119, 182, 0.15)" 
            }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleCardClick(card.id)}
            className="group relative bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
          >
            {/* Gradient background overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-green-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <div className="relative z-10">
              {/* Icon */}
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500/10 to-green-500/10 flex items-center justify-center mb-4 group-hover:${card.glowColor} group-hover:shadow-lg transition-all duration-300`}>
                <div className={card.color}>
                  {card.icon}
                </div>
              </div>

              {/* Content */}
              <h3 className={`mb-2 group-hover:${card.color} transition-colors duration-300`}>
                {card.title}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {card.teaser}
              </p>

              {/* Learn More Button */}
              <div className="flex items-center justify-between">
                <span className={`${card.color} group-hover:underline transition-all duration-300`}>
                  Learn More
                </span>
                <ChevronRight className={`h-5 w-5 ${card.color} group-hover:translate-x-1 transition-transform duration-300`} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Expanded Panel Modal */}
      <AnimatePresence>
        {selectedCard && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={handleClose}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white/95 backdrop-blur-lg rounded-3xl shadow-3xl border border-white/20 max-w-4xl w-full max-h-[90vh] overflow-hidden"
            >
              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-6 right-6 z-20 w-10 h-10 bg-gray-100/80 hover:bg-gray-200/80 rounded-full flex items-center justify-center transition-colors duration-200"
              >
                <X className="h-5 w-5 text-gray-600" />
              </button>

              {/* Content */}
              {(() => {
                const card = infoCards.find(c => c.id === selectedCard);
                if (!card) return null;

                return (
                  <div className="flex flex-col lg:flex-row min-h-[500px]">
                    {/* Left Side - Illustration */}
                    <div className="lg:w-1/2 bg-gradient-to-br from-blue-500/5 to-green-500/5 p-8 flex items-center justify-center">
                      <div className="w-full max-w-xs">
                        {card.expandedContent.illustration}
                      </div>
                    </div>

                    {/* Right Side - Content */}
                    <div className="lg:w-1/2 p-8 lg:p-12">
                      <h2 className={`mb-8 ${card.color}`}>
                        {card.expandedContent.title}
                      </h2>

                      <div className="space-y-6">
                        {card.expandedContent.bulletPoints.map((point, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start gap-4 group"
                          >
                            <div className="flex-shrink-0 w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center group-hover:bg-gray-100 transition-colors duration-200">
                              {point.icon}
                            </div>
                            <p className="text-gray-700 leading-relaxed pt-2">
                              {point.text}
                            </p>
                          </motion.div>
                        ))}
                      </div>

                      {/* Back Button */}
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleClose}
                        className={`mt-8 px-6 py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300`}
                      >
                        Back to Overview
                      </motion.button>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}