import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';

export function LetterCard({ ucapan }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Generate floating hearts positions
  const floatingHearts = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    delay: i * 0.1,
    x: Math.random() * 200 - 100, // Random x between -100 and 100
    rotation: Math.random() * 360,
    scale: 0.5 + Math.random() * 0.5,
  }));

  return (
    <div className="max-w-4xl mx-auto px-4">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          // Closed Envelope
          <motion.div
            key="envelope"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ 
              opacity: 0, 
              scale: 0.8,
              rotateX: 90,
              y: -50
            }}
            transition={{ duration: 0.6 }}
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Envelope */}
            <div className="relative w-full max-w-2xl mx-auto">
              {/* Envelope Body */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative bg-gradient-to-br from-pink-200 via-pink-100 to-purple-200 rounded-lg shadow-2xl p-8 md:p-16 cursor-pointer"
                onClick={() => setIsOpen(true)}
              >
                {/* Envelope Flap Shadow */}
                <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-pink-300/50 to-transparent rounded-t-lg" />
                
                {/* Envelope Lines Decoration */}
                <div className="absolute left-8 right-8 top-1/2 space-y-3 opacity-30">
                  <div className="h-0.5 bg-pink-400 w-3/4" />
                  <div className="h-0.5 bg-pink-400 w-full" />
                  <div className="h-0.5 bg-pink-400 w-5/6" />
                </div>

                {/* Heart Seal */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
                >
                  <div className="relative">
                    {/* Seal Circle */}
                    <div className="absolute inset-0 bg-gradient-to-br from-red-400 to-pink-500 rounded-full blur-xl opacity-60 animate-pulse" />
                    <div className="relative bg-gradient-to-br from-red-500 to-pink-600 rounded-full p-6 shadow-2xl">
                      <Heart className="w-12 h-12 md:w-16 md:h-16 text-white" fill="white" />
                    </div>

                    {/* Floating Hearts on Hover */}
                    <AnimatePresence>
                      {isHovered && floatingHearts.map((heart) => (
                        <motion.div
                          key={heart.id}
                          initial={{ 
                            opacity: 0, 
                            scale: 0,
                            x: 0,
                            y: 0,
                          }}
                          animate={{ 
                            opacity: [0, 1, 1, 0],
                            scale: [0, heart.scale, heart.scale, 0],
                            x: heart.x,
                            y: [-80, -120, -160],
                            rotate: heart.rotation,
                          }}
                          exit={{ opacity: 0, scale: 0 }}
                          transition={{
                            duration: 2,
                            delay: heart.delay,
                            repeat: Infinity,
                            ease: "easeOut"
                          }}
                          className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
                        >
                          <Heart 
                            className="w-4 h-4 text-pink-500" 
                            fill="currentColor" 
                          />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </motion.div>

                {/* "Click to Open" Text */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center"
                >
                  <p className="text-pink-700 font-medium text-sm md:text-base">
                    💌 Klik untuk membuka surat
                  </p>
                  <motion.div
                    animate={{ y: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-2xl mt-2"
                  >
                    👇
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Envelope Top Flap */}
              <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-br from-pink-300 to-purple-300 rounded-lg transform -translate-y-2 shadow-lg pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-pink-200/50" />
              </div>
            </div>
          </motion.div>
        ) : (
          // Opened Letter
          <motion.div
            key="letter"
            initial={{ opacity: 0, scale: 0.8, rotateX: -90 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ 
              opacity: 0, 
              scale: 0.9,
              y: 50,
              rotateX: -20
            }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            {/* Letter Content */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 p-8 md:p-12 rounded-3xl shadow-2xl border-2 border-pink-200 relative overflow-hidden"
            >
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-200 rounded-full blur-3xl opacity-30" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-200 rounded-full blur-3xl opacity-30" />
              
              {/* Letter Paper Texture */}
              <div className="absolute inset-0 opacity-5" style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 35px, rgba(0,0,0,.05) 35px, rgba(0,0,0,.05) 36px)'
              }} />

              <div className="relative">
                {/* Heart Header */}
                <div className="flex justify-center mb-6">
                  <Heart className="w-10 h-10 text-pink-500" fill="currentColor" />
                </div>

                {/* Title */}
                <h2 className="text-3xl md:text-4xl text-center text-gray-800 mb-8 font-serif">
                  {ucapan.judul}
                </h2>

                {/* Main Message */}
                <div className="prose prose-lg max-w-none mb-8">
                  <p className="text-gray-800 leading-relaxed whitespace-pre-line text-lg md:text-xl">
                    {ucapan.isiUcapan}
                  </p>
                </div>

                {/* Decorative Line */}
                <div className="flex items-center gap-2 my-8">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent" />
                  <Heart className="w-4 h-4 text-pink-400" fill="currentColor" />
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent" />
                </div>
              </div>
            </motion.div>

            {/* Quote Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-8 text-center bg-gradient-to-r from-pink-500 to-purple-500 p-8 md:p-12 rounded-3xl shadow-2xl"
            >
              <p className="text-2xl md:text-3xl text-white italic mb-4">
                "{ucapan.quote}"
              </p>
              <p className="text-xl text-pink-100">
                {ucapan.penutup}
              </p>
            </motion.div>

            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 1 }}
              onClick={() => setIsOpen(false)}
              className="mt-8 mx-auto block px-6 py-3 bg-white/80 hover:bg-white text-pink-600 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
            >
              💌 Tutup Surat
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}