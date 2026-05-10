import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { LetterCard } from './LetterCard';

export function MessageSection() {

  const ucapan = {
    judul: "",
    isiUcapan: `Haii ,

Selamat ulang tahun  🎂✨

isi Disini Pesannya 


I love you so much! ❤️`,

    quote: "Tarantula dan kentang lets goo",
    penutup: "kita lakuin bareng bareng ya"
  };

  return (
    <div className="py-20 px-4 bg-white/50 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <Heart className="w-12 h-12 mx-auto mb-4 text-pink-500" fill="currentColor" />
          <h2 className="text-4xl md:text-5xl text-gray-800 mb-8">
            Surat Spesial Untukmu
          </h2>
        </motion.div>

        {/* Letter Card with Envelope Animation */}
        <LetterCard ucapan={ucapan} />
      </div>
    </div>
  );
}