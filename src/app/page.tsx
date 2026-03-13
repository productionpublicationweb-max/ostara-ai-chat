'use client';

import { motion } from 'framer-motion';
import OstaraChatWidget from '@/components/ostara/OstaraChatWidget';
import { Sparkles, Sun, Moon, Heart } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          background: 'linear-gradient(135deg, #523951 0%, #B8A0C6 33%, #6c4e8b 66%, #392948 100%)',
          backgroundSize: '400% 400%',
          animation: 'gradientShift 12s ease infinite'
        }}
      />

      {/* Animated stars */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              background: '#F2C66D',
              borderRadius: '50%',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              boxShadow: '0 0 6px rgba(242, 198, 109, 0.8)'
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.4, 1]
            }}
            transition={{
              duration: Math.random() * 2 + 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      {/* Gradient overlay */}
      <div 
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse at 20% 80%, rgba(57, 41, 72, 0.5) 0%, transparent 50%),
            radial-gradient(ellipse at 80% 20%, rgba(184, 160, 198, 0.3) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(108, 78, 139, 0.2) 0%, transparent 70%)
          `
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-16">
        
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center max-w-4xl mx-auto"
        >
          {/* Avatar NyXia */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
            className="mb-8 inline-block"
          >
            <div 
              className="relative w-28 h-28 rounded-full flex items-center justify-center overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(201, 162, 74, 0.3), rgba(108, 78, 139, 0.4))',
                backdropFilter: 'blur(12px)',
                border: '2px solid rgba(201, 162, 74, 0.5)',
                boxShadow: '0 0 40px rgba(201, 162, 74, 0.3), 0 0 80px rgba(108, 78, 139, 0.2)'
              }}
            >
              <Image 
                src="/ostara-avatar.png" 
                alt="Ostara NyXia" 
                width={110} 
                height={110}
                className="rounded-full object-cover"
              />
              <motion.div
                className="absolute -top-2 -right-2"
                animate={{ 
                  scale: [1, 1.3, 1],
                  rotate: [0, 15, 0],
                  opacity: [1, 0.7, 1]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="w-6 h-6 text-[#F2C66D]" />
              </motion.div>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold mb-6"
            style={{
              background: 'linear-gradient(135deg, #2F5E63 0%, #6c4e8b 50%, #B8A0C6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: '0 0 60px rgba(108, 78, 139, 0.5)',
              filter: 'drop-shadow(0 0 20px rgba(201, 162, 74, 0.3))'
            }}
          >
            Ostara
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl md:text-2xl text-white/90 mb-4 font-light"
            style={{ textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}
          >
            NyXia — Guide Spirituel du Livre
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-lg text-[#B8A0C6] mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Votre assistante IA pour explorer les enseignements du livre 
            <strong className="text-white"> Ostara - La Magie du Printemps</strong>. 
            Posez vos questions sur les rituels, symboles et chapitres.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 rounded-full font-semibold text-lg relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(184, 160, 198, 0.5), rgba(108, 78, 139, 0.6))',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(201, 162, 74, 0.5)',
                boxShadow: '0 0 30px rgba(201, 162, 74, 0.3), 0 10px 40px rgba(0,0,0,0.2)',
                color: 'white'
              }}
            >
              <span className="relative z-10 flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                Discuter avec NyXia
                <Sparkles className="w-5 h-5" />
              </span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {[
            { icon: Sun, title: '36 Chapitres', desc: 'Explications sur chaque chapitre du livre' },
            { icon: Moon, title: 'Rituels', desc: 'Guide pratique des rituels d\'Ostara' },
            { icon: Heart, title: 'Accompagnement', desc: 'Aide personnalisée pour votre pratique' }
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, y: -5 }}
              className="p-6 rounded-2xl text-center"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(201, 162, 74, 0.3)'
              }}
            >
              <div 
                className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{
                  background: 'linear-gradient(135deg, rgba(201, 162, 74, 0.3), rgba(108, 78, 139, 0.3))'
                }}
              >
                <item.icon className="w-7 h-7 text-[#F2C66D]" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-[#B8A0C6] text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-[#B8A0C6]/70 text-sm flex items-center justify-center gap-2">
            <span className="animate-pulse">✨</span>
            Cliquez sur l&apos;icône en bas à droite pour discuter avec NyXia
            <span className="animate-pulse">✨</span>
          </p>
        </motion.div>
      </div>

      {/* Chat Widget */}
      <OstaraChatWidget />

      {/* Global styles */}
      <style jsx global>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </main>
  );
}
