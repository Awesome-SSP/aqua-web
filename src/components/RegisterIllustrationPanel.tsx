import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function RegisterIllustrationPanel() {
  return (
    <div className="hidden lg:flex lg:w-[50%] relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-emerald-50 to-blue-50" />
      
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1607369165516-0e831913b397?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjByZW5ld2FibGUlMjBlbmVyZ3klMjBzdXN0YWluYWJpbGl0eXxlbnwxfHx8fDE3NTc2NDMzMjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Forest, renewable energy and sustainability"
          className="w-full h-full object-cover opacity-35"
        />
      </div>
      
      {/* Blockchain Grid Overlay */}
      <div className="absolute inset-0 opacity-12">
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
          <defs>
            <pattern id="register-grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#00B894" strokeWidth="0.3"/>
              <polygon points="0,0 3,3 0,6" fill="#00B894" opacity="0.3"/>
              <polygon points="10,10 7,7 10,4" fill="#059669" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#register-grid)" />
        </svg>
      </div>
      
      {/* Carbon Credits Icons Overlay */}
      <div className="absolute inset-0">
        <svg className="w-full h-full" viewBox="0 0 400 400" fill="none">
          {/* Renewable Energy Symbols */}
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "100px 100px" }}
          >
            <circle cx="100" cy="100" r="3" fill="#00B894" opacity="0.6"/>
            <path d="M96 96 L104 96 L100 88 Z" fill="#059669" opacity="0.7"/>
            <path d="M96 104 L104 104 L100 112 Z" fill="#10B981" opacity="0.7"/>
          </motion.g>
          
          <motion.g
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "300px 150px" }}
          >
            <circle cx="300" cy="150" r="2.5" fill="#0077B6" opacity="0.5"/>
            <rect x="298" y="145" width="4" height="10" fill="#00B4D8" opacity="0.6"/>
          </motion.g>
          
          <motion.g
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "200px 300px" }}
          >
            <circle cx="200" cy="300" r="2" fill="#065F46" opacity="0.7"/>
            <path d="M198 298 L202 298 L200 294 Z" fill="#047857" opacity="0.8"/>
          </motion.g>
        </svg>
      </div>
      
      {/* Forest Tree Patterns */}
      <div className="absolute inset-0">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${20 + (i % 5) * 20}%`,
              top: `${20 + Math.floor(i / 5) * 25}%`,
            }}
          >
            <motion.svg
              width="20"
              height="30"
              viewBox="0 0 20 30"
              fill="none"
              animate={{
                scale: [0.8, 1.1, 0.8],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            >
              <path d="M10 5 L15 15 L5 15 Z" fill="#059669" opacity="0.6"/>
              <path d="M10 10 L14 18 L6 18 Z" fill="#047857" opacity="0.7"/>
              <rect x="9" y="18" width="2" height="8" fill="#92400E" opacity="0.8"/>
            </motion.svg>
          </motion.div>
        ))}
      </div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 8 + 3,
              height: Math.random() * 8 + 3,
              backgroundColor: i % 4 === 0 ? '#00B894' : i % 4 === 1 ? '#059669' : i % 4 === 2 ? '#10B981' : '#065F46',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.4,
            }}
            animate={{
              y: [-25, 25, -25],
              x: [-12, 12, -12],
              opacity: [0.2, 0.8, 0.2],
              scale: [0.7, 1.3, 0.7],
            }}
            transition={{
              duration: 5 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
      
      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-12 z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="max-w-lg"
        >
          <motion.h1 
            className="text-5xl text-gray-800 mb-6"
            animate={{ 
              textShadow: [
                "0 0 0px rgba(0,184,148,0)",
                "0 0 20px rgba(0,184,148,0.3)",
                "0 0 0px rgba(0,184,148,0)"
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Join the Future
          </motion.h1>
          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Create your account to access sustainable carbon credit verification and monitoring
          </p>
          <div className="flex items-center justify-center space-x-6 text-gray-600">
            <motion.div 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-4 h-4 bg-green-500 rounded-full shadow-lg"></div>
              <span>Sustainability</span>
            </motion.div>
            <motion.div 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-4 h-4 bg-emerald-500 rounded-full shadow-lg"></div>
              <span>Innovation</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}