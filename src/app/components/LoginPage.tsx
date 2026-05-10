import { useState } from 'react';
import { motion } from 'motion/react';
import { Lock, Heart, Sparkles } from 'lucide-react';

export function LoginPage({ onLogin }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password === '') {
      onLogin();
    } else {
      setError(true);
      setIsShaking(true);
      setTimeout(() => {
        setIsShaking(false);
        setError(false);
      }, 500);
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex items-center justify-center px-4">
      {/* Floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-200"
            initial={{
              y: '100vh',
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000)
            }}
            animate={{
              y: '-10vh',
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000)
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
          >
            <Heart className="w-6 h-6" fill="currentColor" />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12">
          {/* Icon */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="mx-auto w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center mb-6"
          >
            <Lock className="w-10 h-10 text-white" />
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl md:text-4xl mb-3 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
              Ada Sesuatu Untukmu
            </h1>
            <div className="flex items-center justify-center gap-2 text-gray-600">
              <Sparkles className="w-5 h-5 text-yellow-500" />
              <p className="text-lg">Masukkan password spesial</p>
              <Sparkles className="w-5 h-5 text-yellow-500" />
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="mb-6">
              <motion.input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password..."
                className={`w-full px-6 py-4 rounded-2xl border-2 text-center text-xl tracking-wider transition-all ${error
                    ? 'border-red-400 bg-red-50'
                    : 'border-pink-200 bg-white/50 focus:border-pink-400 focus:bg-white'
                  } outline-none`}
                animate={isShaking ? { x: [-10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
                autoFocus
              />
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-500 text-sm text-center mt-2"
                >
                  Password salah, coba lagi! 💔
                </motion.p>
              )}
            </div>

            <motion.button
              type="submit"
              className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-4 rounded-2xl text-lg hover:from-pink-600 hover:to-purple-600 transition-all shadow-lg hover:shadow-xl"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Buka Kejutan ✨
            </motion.button>
          </motion.form>

          {/* Hint */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center text-sm text-gray-500 mt-6"
          >
            <Heart className="w-4 h-4 inline-block text-pink-400" fill="currentColor" />
            {' '}Hint: Tanggal spesial kita{' '}
            <Heart className="w-4 h-4 inline-block text-pink-400" fill="currentColor" />
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
}