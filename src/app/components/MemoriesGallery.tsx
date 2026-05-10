import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, X, ArrowLeft, Camera, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './ui2/ImageWithFallback';

// ============================================================
// 📸 EDIT FOTO KENANGAN DI SINI!
// Ganti URL dan caption sesuai kenangan kalian berdua
// ============================================================
const memories = [
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1648887233981-3d811bb838cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    caption: "Love Sign  💕",
    date: "Momen Spesial",
    span: 'featured',
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1763713512958-222e03cdbe92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    caption: "Bersama di Acara Spesial — Siang",
    date: "Acara Spesial",
    span: 'tall',
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1663615887751-f1e97dd788a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    caption: "Momen Romantis 😘",
    date: "Kenangan Manis",
    span: 'normal',
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1753392785049-1bf269637ecc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    caption: "Masak Bareng di Dapur",
    date: "Hari Seru",
    span: 'wide',
  },
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1739289671650-622eaee2d480?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    caption: "Pelukan Hangat 💗",
    date: "Moment Bahagia",
    span: 'normal',
  },
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1613392720864-d127d06d66a8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    caption: "Jalan-Jalan Berdua 🥰",
    date: "Kenangan Indah",
    span: 'normal',
  },
  {
    id: 7,
    url: 'https://images.unsplash.com/photo-1701318225962-9e641e99bdc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    caption: "Seru-Seruan Bareng",
    date: "Hari Ceria",
    span: 'wide',
  },
  {
    id: 8,
    url: 'https://images.unsplash.com/photo-1729870526122-0de9a7113dc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    caption: "Perayaan Ulang Tahun",
    date: "Hari Bahagia",
    span: 'tall',
  },
  {
    id: 9,
    url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    caption: "Balon dan Keceriaan 🎈",
    date: "Perayaan",
    span: 'featured',
  },
];

export function MemoriesGallery({ onBack }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [visiblePhotos, setVisiblePhotos] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  // Staggered reveal animation
  useEffect(() => {
    const timer = setInterval(() => {
      setVisiblePhotos((prev) => {
        if (prev >= memories.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 120);
    return () => clearInterval(timer);
  }, []);

  const openLightbox = (photo) => {
    setSelectedPhoto(photo);
    setLightboxIndex(memories.findIndex((m) => m.id === photo.id));
  };

  const closeLightbox = () => setSelectedPhoto(null);

  const goNext = () => {
    const nextIndex = (lightboxIndex + 1) % memories.length;
    setLightboxIndex(nextIndex);
    setSelectedPhoto(memories[nextIndex]);
  };

  const goPrev = () => {
    const prevIndex = (lightboxIndex - 1 + memories.length) % memories.length;
    setLightboxIndex(prevIndex);
    setSelectedPhoto(memories[prevIndex]);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedPhoto) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto, lightboxIndex]);

  const getSpanClass = (span) => {
    switch (span) {
      case 'featured':
        return 'col-span-1 sm:col-span-2 row-span-2';
      case 'tall':
        return 'col-span-1 row-span-2';
      case 'wide':
        return 'col-span-1 sm:col-span-2 row-span-1';
      default:
        return 'col-span-1 row-span-1';
    }
  };

  const getAspectClass = (span) => {
    switch (span) {
      case 'featured':
        return 'aspect-square';
      case 'tall':
        return 'aspect-[3/5]';
      case 'wide':
        return 'aspect-video';
      default:
        return 'aspect-square';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Floating hearts background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-200/40"
            initial={{
              y: '110vh',
              x: `${Math.random() * 100}%`,
            }}
            animate={{
              y: '-10vh',
              x: `${Math.random() * 100}%`,
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 8,
              ease: 'linear',
            }}
          >
            <Heart className="w-5 h-5" fill="currentColor" />
          </motion.div>
        ))}
      </div>

      {/* Sticky Header */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, type: 'spring' }}
        className="sticky top-0 z-40 bg-white/70 backdrop-blur-xl border-b border-pink-100"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <motion.button
            onClick={onBack}
            className="flex items-center gap-2 text-pink-600 hover:text-purple-600 transition-colors group"
            whileHover={{ x: -4 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            <span className="hidden sm:inline">Kembali</span>
          </motion.button>

          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-pink-500" />
            <h1 className="text-lg sm:text-xl text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
              Galeri Kenangan
            </h1>
          </div>

          <div className="flex items-center gap-1 text-sm text-gray-400">
            <Heart className="w-4 h-4 text-pink-400" fill="currentColor" />
            <span className="hidden sm:inline">{memories.length} Kenangan</span>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <div className="relative py-16 sm:py-24 px-4 text-center overflow-hidden">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="relative z-10"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-block mb-6"
          >
            <div className="bg-gradient-to-br from-pink-500 to-purple-500 rounded-full p-5 shadow-2xl shadow-pink-300/50">
              <Camera className="w-10 h-10 sm:w-12 sm:h-12 text-white" />
            </div>
          </motion.div>

          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 mb-4"
          >
            Galeri Kenangan Kita
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-3"
          >
            Setiap foto menyimpan cerita indah yang nggak akan pernah terlupakan
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex items-center justify-center gap-2 text-pink-400"
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm">Klik foto untuk melihat lebih dekat</span>
            <Sparkles className="w-4 h-4" />
          </motion.div>
        </motion.div>

        {/* Decorative blurs */}
        <div className="absolute top-10 left-10 w-40 h-40 bg-pink-300 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-10 right-10 w-56 h-56 bg-purple-300 rounded-full blur-3xl opacity-20" />
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 auto-rows-[200px] sm:auto-rows-[220px]">
          {memories.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={
                index < visiblePhotos
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 40, scale: 0.9 }
              }
              transition={{
                duration: 0.5,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className={`relative group cursor-pointer overflow-hidden rounded-2xl ${getSpanClass(photo.span)}`}
              onClick={() => openLightbox(photo)}
            >
              {/* Photo */}
              <div className="absolute inset-0">
                <ImageWithFallback
                  src={photo.url}
                  alt={photo.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

              {/* Hover heart animation */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                className="absolute top-4 right-4 bg-white/90 rounded-full p-2 shadow-lg z-10"
              >
                <Heart className="w-4 h-4 text-pink-500" fill="currentColor" />
              </motion.div>

              {/* Caption overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <span className="inline-block text-[10px] sm:text-xs text-pink-300 bg-pink-500/30 px-2 py-0.5 rounded-full mb-2 backdrop-blur-sm">
                  {photo.date}
                </span>
                <h3 className="text-white text-sm sm:text-base drop-shadow-lg">
                  {photo.caption}
                </h3>
              </div>

              {/* Corner decoration on hover */}
              <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/30 rounded-2xl transition-all duration-500 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-16 sm:mt-20"
        >
          <div className="inline-block bg-gradient-to-r from-pink-500 to-purple-500 p-[2px] rounded-3xl">
            <div className="bg-white rounded-3xl px-8 sm:px-12 py-8 sm:py-10">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-4xl sm:text-5xl mb-4"
              >
                💕
              </motion.div>
              <p className="text-xl sm:text-2xl text-gray-800 mb-2">
                Masih banyak kenangan yang akan kita buat bersama
              </p>
              <p className="text-gray-500">
                Setiap hari bersamamu adalah halaman baru dalam cerita kita
              </p>
            </div>
          </div>

          {/* Back button */}
          <motion.button
            onClick={onBack}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
          >
            <ArrowLeft className="w-5 h-5" />
            Kembali ke Halaman Utama
          </motion.button>
        </motion.div>
      </div>

      {/* ============ LIGHTBOX ============ */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-lg flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <motion.button
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-[70] bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full p-2.5 transition-colors"
              onClick={closeLightbox}
            >
              <X className="w-6 h-6" />
            </motion.button>

            {/* Photo counter */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-4 left-4 sm:top-6 sm:left-6 z-[70] bg-white/10 backdrop-blur-sm text-white/80 rounded-full px-4 py-1.5 text-sm"
            >
              {lightboxIndex + 1} / {memories.length}
            </motion.div>

            {/* Navigation Arrows */}
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="absolute left-2 sm:left-6 z-[70] bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full p-2 sm:p-3 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>

            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="absolute right-2 sm:right-6 z-[70] bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full p-2 sm:p-3 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>

            {/* Lightbox Content */}
            <motion.div
              key={selectedPhoto.id}
              initial={{ scale: 0.8, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 30 }}
              transition={{ duration: 0.4, type: 'spring' }}
              className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <div className="relative w-full overflow-hidden rounded-t-2xl sm:rounded-2xl">
                <ImageWithFallback
                  src={selectedPhoto.url}
                  alt={selectedPhoto.caption}
                  className="w-full max-h-[55vh] sm:max-h-[60vh] object-cover"
                />
                {/* Gradient overlay at bottom of image */}
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              {/* Caption Card */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="w-full bg-white/10 backdrop-blur-xl rounded-b-2xl sm:rounded-2xl sm:-mt-6 relative z-10 p-5 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-pink-500 to-purple-500 rounded-full p-1.5 shrink-0">
                    <Heart className="w-3.5 h-3.5 text-white" fill="white" />
                  </div>
                  <div>
                    <span className="text-pink-300 text-xs">{selectedPhoto.date}</span>
                    <h3 className="text-white text-lg sm:text-xl mt-0.5">
                      {selectedPhoto.caption}
                    </h3>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}