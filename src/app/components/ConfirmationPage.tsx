import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

export function ConfirmationPage({ onConfirm, onCancel, confirmationCount }) {
  const [cancelClicked, setCancelClicked] = useState(false);

  // Reset cancelClicked when confirmationCount changes
  useEffect(() => {
    setCancelClicked(false);
  }, [confirmationCount]);

  const messages = [
    {
      title: "Yakin Mau Buka?",
      subtitle: "Nanti ada kejutannya lho... 🎁",
      emoji: "🤔"
    },
    {
      title: "Yakin Banget?",
      subtitle: "Sekali buka nggak bisa ditutup lagi... 😊",
      emoji: "🎀"
    },
    {
      title: "Yakin Banget Banget?",
      subtitle: "Ini terakhir nih, siap-siap ya! 💖",
      emoji: "😍"
    }
  ];

  const currentMessage = messages[confirmationCount];

  const handleCancelClick = () => {
    if (cancelClicked) {
      // If already clicked once, treat it as confirm
      onConfirm();
    } else {
      // First click, just change the button
      setCancelClicked(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex items-center justify-center px-4">
      {/* Floating sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-yellow-300"
            initial={{ 
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              opacity: 0
            }}
            animate={{
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          >
            <Sparkles className="w-6 h-6" />
          </motion.div>
        ))}
      </div>

      <motion.div
        key={confirmationCount} // Re-animate when count changes
        initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.5, type: 'spring' }}
        className="relative z-10 w-full max-w-lg"
      >
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12">
          {/* Emoji */}
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, -10, 10, -10, 0]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1
            }}
            className="text-center text-8xl mb-6"
          >
            {currentMessage.emoji}
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600"
          >
            {currentMessage.title}
          </motion.h1>

          <motion.p
            initial={{ y: -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-center text-gray-600 mb-8"
          >
            {currentMessage.subtitle}
          </motion.p>

          {/* Progress indicator */}
          <div className="flex justify-center gap-2 mb-8">
            {[0, 1, 2].map((index) => (
              <motion.div
                key={index}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className={`w-3 h-3 rounded-full ${
                  index <= confirmationCount 
                    ? 'bg-gradient-to-r from-pink-500 to-purple-500' 
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          {/* Buttons */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.button
              onClick={handleCancelClick}
              className={`flex-1 py-4 px-6 rounded-2xl text-lg transition-all shadow-md ${
                cancelClicked
                  ? 'bg-gradient-to-r from-pink-400 to-purple-400 text-white hover:from-pink-500 hover:to-purple-500 shadow-lg'
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              key={cancelClicked ? 'yakin' : 'nggak'}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              {cancelClicked ? (
                <>Yakin! <Heart className="inline-block w-5 h-5 ml-1" fill="currentColor" /></>
              ) : (
                'Nggak Jadi 😅'
              )}
            </motion.button>
            
            <motion.button
              onClick={onConfirm}
              className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 px-6 rounded-2xl text-lg hover:from-pink-600 hover:to-purple-600 transition-all shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              animate={{
                boxShadow: [
                  '0 10px 25px rgba(236, 72, 153, 0.3)',
                  '0 10px 35px rgba(168, 85, 247, 0.4)',
                  '0 10px 25px rgba(236, 72, 153, 0.3)',
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Yakin! <Heart className="inline-block w-5 h-5 ml-1" fill="currentColor" />
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}