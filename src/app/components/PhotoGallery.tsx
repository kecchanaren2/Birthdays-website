import { motion } from 'motion/react';
import { Heart, Camera, ArrowRight } from 'lucide-react';

export function PhotoGallery({ onOpenGallery }) {
  const photos = [
    {
      url: 'https://images.unsplash.com/photo-1701318225962-9e641e99bdc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      alt: 'Kenangan Bersama Seru-Seruan'
    },
    {
      url: 'https://images.unsplash.com/photo-1729870526122-0de9a7113dc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      alt: 'Moment Perayaan Spesial'
    },
    {
      url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
      alt: 'Perayaan Penuh Warna'
    }
  ];

  return (
    <div className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl text-center text-gray-800 mb-12"
        >
          Merayakan Hari Istimewamu 🎊
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="relative overflow-hidden rounded-2xl shadow-lg aspect-square"
            >
              <img
                src={photo.url}
                alt={photo.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pink-500/30 to-transparent" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-3xl md:text-4xl text-gray-800 mb-8">
            Happy Birthday, My Love! 🎂✨
          </p>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            tarantula dan kentang lets go
          </p>

          {/* CTA to Gallery Page */}
          <motion.button
            onClick={onOpenGallery}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-5 rounded-full shadow-2xl hover:shadow-pink-300/50 transition-shadow"
          >
            <Camera className="w-6 h-6" />
            <span className="text-lg">Lihat Galeri Kenangan Kita</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </motion.button>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="mt-4 text-sm text-pink-400 flex items-center justify-center gap-1"
          >
            <Heart className="w-3 h-3" fill="currentColor" />
            9 foto kenangan menunggumu
            <Heart className="w-3 h-3" fill="currentColor" />
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}