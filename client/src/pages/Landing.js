// pages/Landing.js
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import HeroSection from '../components/HeroSection';
import AnimatedCrescent from '../components/AnimatedCrescent';
import TypewriterText from '../components/TypewriterText';

const Landing = () => {
  const { isAuthenticated } = useAuth();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Section 1 - The Problem
  const ProblemSection = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress: sectionProgress } = useScroll({
      target: sectionRef,
      offset: ['start end', 'end start'],
    });

    const blur = useTransform(sectionProgress, [0, 0.5, 1], [20, 10, 0]);
    const opacity = useTransform(sectionProgress, [0, 0.3, 0.7, 1], [0, 0.5, 0.8, 1]);

    return (
      <section
        ref={sectionRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-night-sky-900"
      >
        {/* Blurred Background */}
        <motion.div
          style={{ filter: `blur(${blur}px)` }}
          className="absolute inset-0 bg-gradient-to-r from-red-900/30 via-orange-900/30 to-yellow-900/30"
        />
        
        {/* Calm Background Overlay */}
        <motion.div
          style={{ opacity }}
          className="absolute inset-0 bg-gradient-to-br from-night-sky-800/80 to-deep-green-900/80"
        />

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-arabic-heading font-bold text-white mb-8 leading-tight">
            Social media is loud. Hearts are tired.
          </h2>
          <p className="text-2xl md:text-4xl text-beige-gold-300 font-light">
            We wanted peace again.
          </p>
        </motion.div>
      </section>
    );
  };

  // Section 2 - The Vision
  const VisionSection = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress: sectionProgress } = useScroll({
      target: sectionRef,
      offset: ['start end', 'end start'],
    });

    const sunriseY = useTransform(sectionProgress, [0, 1], [100, -100]);
    const iconY = useTransform(sectionProgress, [0, 1], [0, -50]);

    return (
      <section
        ref={sectionRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-night-sky-900 via-deep-green-900 to-deep-green-800"
      >
        {/* Sunrise Animation */}
        <motion.div
          style={{ y: sunriseY }}
          className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-beige-gold-400/20 via-beige-gold-300/10 to-transparent"
        />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-arabic-heading font-bold text-white mb-8"
          >
            Digital Barkah brings light back to your feed.
          </motion.h2>

          {/* Floating Icons */}
          <motion.div
            style={{ y: iconY }}
            className="flex justify-center items-center space-x-8 md:space-x-16 mt-16"
          >
            {[
              { icon: '📖', label: 'Posts' },
              { icon: '🤲', label: 'Duas' },
              { icon: '📿', label: 'Quran' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 3 + index,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: index * 0.5,
                }}
                className="text-center"
              >
                <div className="text-6xl md:text-8xl mb-2">{item.icon}</div>
                <div className="text-white/80 text-sm md:text-base">{item.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    );
  };

  // Section 3 - How It Works
  const HowItWorksSection = () => {
    const features = [
      {
        icon: '🌿',
        title: 'Share daily ayahs',
        description: 'Post verses and reminders that inspire',
        color: 'from-deep-green-500 to-deep-green-700',
      },
      {
        icon: '🤲',
        title: 'React with duas',
        description: 'Send prayers instead of likes',
        color: 'from-beige-gold-500 to-beige-gold-700',
      },
      {
        icon: '👥',
        title: 'Follow scholars or friends',
        description: 'Connect with those who share your values',
        color: 'from-crescent-blue-500 to-crescent-blue-700',
      },
      {
        icon: '📈',
        title: 'Track your spiritual growth',
        description: 'Reflect on your journey and progress',
        color: 'from-night-sky-600 to-night-sky-800',
      },
    ];

    return (
      <section className="relative min-h-screen py-20 bg-gradient-to-b from-deep-green-800 via-desert-beige-100 to-crescent-blue-50 dark:from-night-sky-900 dark:via-night-sky-800 dark:to-night-sky-900">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-arabic-heading font-bold text-center text-night-sky-800 dark:text-white mb-16"
          >
            How It Works
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                className="group cursor-pointer"
              >
                <div className={`bg-gradient-to-br ${feature.color} rounded-2xl p-8 h-full shadow-xl transition-all duration-300 group-hover:shadow-2xl`}>
                  <motion.div
                    animate={{
                      rotate: [0, 10, -10, 0],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.5,
                    }}
                    className="text-6xl mb-4 text-center"
                  >
                    {feature.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-3 text-center">
                    {feature.title}
                  </h3>
                  <p className="text-white/90 text-center">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  // Section 4 - Stories that Uplift
  const StoriesSection = () => {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
      target: sectionRef,
      offset: ['start end', 'end start'],
    });

    const sampleVerses = [
      {
        arabic: 'وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا',
        english: 'And whoever fears Allah, He will make for him a way out.',
        surah: 'At-Talaq 65:2',
      },
      {
        arabic: 'وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مِنْ أَمْرِهِ يُسْرًا',
        english: 'And whoever fears Allah, He will make his matter easy for him.',
        surah: 'At-Talaq 65:4',
      },
      {
        arabic: 'وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ',
        english: 'And my success is not but through Allah.',
        surah: 'Hud 11:88',
      },
    ];

    // Create parallax transforms for each verse (must be at top level, not in map)
    const verseTransform0 = useTransform(scrollYProgress, [0, 1], [0, 0]);
    const verseTransform1 = useTransform(scrollYProgress, [0, 1], [50, -50]);
    const verseTransform2 = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const verseTransforms = [verseTransform0, verseTransform1, verseTransform2];

    return (
      <section
        ref={sectionRef}
        className="relative min-h-screen py-20 bg-gradient-to-b from-crescent-blue-50 via-desert-beige-50 to-beige-gold-50 dark:from-night-sky-900 dark:via-night-sky-800 dark:to-night-sky-900 overflow-hidden"
      >
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-arabic-heading font-bold text-center text-night-sky-800 dark:text-white mb-16"
          >
            Stories that Uplift
          </motion.h2>

          {/* Parallax Quran Verses */}
          <div className="space-y-12">
            {sampleVerses.map((verse, index) => (
              <motion.div
                key={index}
                style={{ y: verseTransforms[index] }}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`max-w-4xl mx-auto p-8 rounded-2xl bg-white/80 dark:bg-night-sky-800/80 backdrop-blur-sm shadow-xl ${
                  index % 2 === 0 ? 'text-right' : 'text-left'
                }`}
              >
                <p className="text-2xl md:text-3xl font-arabic mb-4 text-night-sky-800 dark:text-beige-gold-200 leading-relaxed">
                  {verse.arabic}
                </p>
                <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-2">
                  {verse.english}
                </p>
                <p className="text-sm text-deep-green-600 dark:text-deep-green-400 font-semibold">
                  {verse.surah}
                </p>
              </motion.div>
            ))}
          </div>

          {/* User Stories Preview */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-20 text-center"
          >
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8">
              Join thousands sharing reminders, duas, and reflections daily.
            </p>
            <div className="flex justify-center space-x-4">
              {['Ahmad', 'Fatima', 'Omar', 'Aisha'].map((name, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.1 }}
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-deep-green-400 to-deep-green-600 flex items-center justify-center text-white font-bold text-lg shadow-lg"
                >
                  {name[0]}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    );
  };

  // Section 5 - Join the Movement
  const JoinSection = () => {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-night-sky-900 via-deep-green-900 to-night-sky-900">
        {/* Glowing Crescent Background */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative"
          >
            <AnimatedCrescent size={400} />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-arabic-heading font-bold text-white mb-8 leading-tight">
            Be among the first to build a space of peace.
          </h2>
          <p className="text-xl md:text-2xl text-beige-gold-200 mb-12 font-light">
            Join Digital Barkah and help create a community where hearts find rest.
          </p>
          
          {!isAuthenticated ? (
            <Link to="/register">
              <motion.button
                className="relative px-16 py-6 bg-beige-gold-500 text-night-sky-900 font-bold text-xl md:text-2xl rounded-full overflow-hidden group"
                animate={{
                  boxShadow: [
                    '0 0 30px rgba(212, 175, 55, 0.6)',
                    '0 0 60px rgba(212, 175, 55, 1)',
                    '0 0 30px rgba(212, 175, 55, 0.6)',
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-beige-gold-400 to-beige-gold-600"
                  animate={{
                    opacity: [0.8, 1, 0.8],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
                <span className="relative z-10">Join the Movement</span>
              </motion.button>
            </Link>
          ) : (
            <Link to="/feed">
              <motion.button
                className="px-16 py-6 bg-beige-gold-500 text-night-sky-900 font-bold text-xl md:text-2xl rounded-full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Go to Feed
              </motion.button>
            </Link>
          )}
        </motion.div>
      </section>
    );
  };

  return (
    <div ref={containerRef} className="relative">
      <HeroSection />
      <ProblemSection />
      <VisionSection />
      <HowItWorksSection />
      <StoriesSection />
      <JoinSection />

      {/* Footer */}
      <footer className="bg-night-sky-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400 text-lg mb-4">
            © 2024 Digital Barkah. Built with ❤️ for the Ummah.
          </p>
          <p className="text-gray-500 text-sm">
            A community of light, faith, and peace.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
