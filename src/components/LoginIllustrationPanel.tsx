import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function LoginIllustrationPanel() {
  return (
    <div className="hidden lg:flex lg:w-[50%] relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-green-50" />
      
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1610581726652-6cf6a5f09632?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMHdhdmVzJTIwZm9yZXN0JTIwYmxvY2tjaGFpbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU3NjQyOTkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Ocean waves, coral reefs and technology"
          className="w-full h-full object-cover opacity-40"
        />
      </div>
      
      {/* Blockchain Grid Overlay */}
      <div className="absolute inset-0 opacity-15">
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
          <defs>
            <pattern id="login-grid" width="8" height="8" patternUnits="userSpaceOnUse">
              <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#0077B6" strokeWidth="0.3"/>
              <circle cx="0" cy="0" r="0.5" fill="#0077B6" opacity="0.4"/>
              <circle cx="8" cy="8" r="0.5" fill="#00B894" opacity="0.4"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#login-grid)" />
        </svg>
      </div>
      
      {/* Abstract Geometric Patterns */}
      <div className="absolute inset-0">
        <svg className="w-full h-full" viewBox="0 0 400 400" fill="none">
          <motion.path
            d="M50,100 Q150,50 250,100 T450,100"
            stroke="url(#waveGradient)"
            strokeWidth="2"
            fill="none"
            opacity="0.6"
            animate={{
              d: [
                "M50,100 Q150,50 250,100 T450,100",
                "M50,120 Q150,70 250,120 T450,120",
                "M50,100 Q150,50 250,100 T450,100"
              ]
            }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.path
            d="M50,200 Q150,150 250,200 T450,200"
            stroke="url(#waveGradient)"
            strokeWidth="2"
            fill="none"
            opacity="0.4"
            animate={{
              d: [
                "M50,200 Q150,150 250,200 T450,200",
                "M50,180 Q150,130 250,180 T450,180",
                "M50,200 Q150,150 250,200 T450,200"
              ]
            }}
            transition={{ duration: 5, repeat: Infinity, delay: 1 }}
          />
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0077B6" />
              <stop offset="50%" stopColor="#00B4D8" />
              <stop offset="100%" stopColor="#00B894" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 6 + 2,
              height: Math.random() * 6 + 2,
              backgroundColor: i % 3 === 0 ? '#0077B6' : i % 3 === 1 ? '#00B4D8' : '#00B894',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.3,
            }}
            animate={{
              y: [-30, 30, -30],
              x: [-15, 15, -15],
              opacity: [0.2, 0.7, 0.2],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>
      
      {/* Soft Wave Motion at Bottom */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-blue-200/40 via-cyan-100/20 to-transparent"
        animate={{
          opacity: [0.4, 0.7, 0.4],
          height: [120, 160, 120],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      />
      
      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-12 z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-lg"
        >
          <motion.h1 
            className="text-5xl text-gray-800 mb-6"
            animate={{ 
              textShadow: [
                "0 0 0px rgba(0,119,182,0)",
                "0 0 20px rgba(0,119,182,0.3)",
                "0 0 0px rgba(0,119,182,0)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Blue Carbon
          </motion.h1>
          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Secure Access to Ocean Carbon Monitoring, Reporting & Verification
          </p>
          <div className="flex items-center justify-center space-x-6 text-gray-600">
            <motion.div 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-4 h-4 bg-blue-500 rounded-full shadow-lg"></div>
              <span>Blockchain Verified</span>
            </motion.div>
            <motion.div 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-4 h-4 bg-green-500 rounded-full shadow-lg"></div>
              <span>Ocean Protection</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}