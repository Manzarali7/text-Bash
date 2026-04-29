'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Clock,
  ShieldCheck,
  Zap,
  MapPin,
  Phone,
} from 'lucide-react';

const RONALD_DATA = {
  title: 'Ronald Goyne',
  subtitle: 'President/CEO · Texas Master Plumber, LLC.',
  description: `Hello! My name is Ronald Goyne. I am the owner of Texas Master Plumber. LLC. I started this business in 2005 and I have been in the plumbing service, repair, and drain cleaning business since 1989.`,
  image: './images/remove_this_2K_202604262303.jpeg',
  colors: {
    gradient: 'from-blue-50 to-white',
    glow: 'bg-blue-500',
    ring: 'border-blue-500/20',
    accent: '#1a56db',
  },
  stats: {
    experience: '35+ Years',
    license: 'TX MPL: 36151',
  },
  features: [
    { label: 'Master Plumber Experience', value: 100, icon: Award },
    { label: 'Troubleshooting Speed', value: 95, icon: Zap },
    { label: 'Customer Loyalty Rate', value: 98, icon: ShieldCheck },
  ],
  story: [
    {
      title: "The Grind",
      text: "I was a 'grunt' and a 'gofer' for the first year of my career. I was digging ditches, crawling under houses, and working 12-hour days. I wanted more than just to be a service technician."
    },
    {
      title: "The Epiphany",
      text: "One evening I asked my mother, 'What am I going to do with my life?' She handed me a phone number and said, 'Call your uncle.' My whole family was in the industry. I started that following Monday morning."
    },
    {
      title: "Mastery",
      text: "In 2002, I was offered a promotion as plumbing manager. There was one stipulation: I had to get my Master Plumber License. I passed on the first try. Behold, I was a Texas Master Plumber."
    }
  ]
};

const ANIMATIONS = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  },
  item: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 20 },
    },
  },
  image: {
    initial: { opacity: 0, scale: 0.9, x: -20 },
    animate: { 
      opacity: 1, 
      scale: 1, 
      x: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 } 
    },
  }
};

export default function RonaldShowcase() {
  return (
    <div className="relative min-h-screen w-full bg-white text-zinc-900 overflow-hidden selection:bg-blue-100 flex flex-col items-center">
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_50%,rgba(59,130,246,0.08),transparent_50%)]" />
      </div>

      <main className="relative z-10 w-full px-6 py-20 flex flex-col justify-center max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-start justify-center gap-16 lg:gap-32 w-full">
          
          {/* Left Column: Sticky Visuals */}
          <div className="w-full lg:w-1/2 lg:sticky lg:top-32 self-start flex flex-col items-center lg:items-start">
            <motion.div layout className="relative group shrink-0 w-full max-w-[500px]">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className={`absolute inset-[-10%] rounded-full border border-dashed border-blue-500/10 ${RONALD_DATA.colors.ring}`}
              />
              
              <div className="relative aspect-[3/4] w-full rounded-[48px] border border-zinc-100 shadow-2xl flex items-center justify-center overflow-hidden bg-white/40 backdrop-blur-sm">
                <motion.img
                  src={RONALD_DATA.image}
                  alt={RONALD_DATA.title}
                  variants={ANIMATIONS.image}
                  initial="initial"
                  animate="animate"
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-3xl bg-white/80 backdrop-blur-md border border-white/20 shadow-lg flex items-center gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-blue-200 shadow-lg">
                    <ShieldCheck size={24} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Status</div>
                    <div className="text-sm font-bold text-zinc-900">Texas Master Plumber</div>
                  </div>
                </div>
              </div>

              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute -right-8 top-12 bg-white p-6 rounded-3xl shadow-xl border border-zinc-100 hidden xl:block"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="text-blue-600" size={20} />
                  <span className="text-sm font-bold">{RONALD_DATA.stats.experience}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="text-blue-600" size={20} />
                  <span className="text-sm font-bold">Houston, TX</span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column: Scrolling Content */}
          <motion.div 
            variants={ANIMATIONS.container}
            initial="hidden"
            animate="visible"
            className="w-full lg:w-1/2 flex flex-col space-y-12"
          >
            <section>
              <motion.h2 variants={ANIMATIONS.item} className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600 mb-4">
                The Story Behind
              </motion.h2>
              <motion.h1 variants={ANIMATIONS.item} className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-zinc-900">
                {RONALD_DATA.title}
              </motion.h1>
              <motion.p variants={ANIMATIONS.item} className="text-xl text-zinc-600 leading-relaxed max-w-lg">
                {RONALD_DATA.description}
              </motion.p>
            </section>

            <motion.div variants={ANIMATIONS.item} className="space-y-6 bg-blue-50/50 p-8 rounded-[32px] border border-blue-100/50">
              {RONALD_DATA.features.map((feature, idx) => (
                <div key={feature.label}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 text-zinc-900 font-bold">
                      <feature.icon size={18} className="text-blue-600" />
                      <span>{feature.label}</span>
                    </div>
                    <span className="text-blue-600 font-bold">{feature.value}%</span>
                  </div>
                  <div className="h-2 w-full bg-blue-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${feature.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, delay: idx * 0.2 }}
                      className="h-full bg-blue-600"
                    />
                  </div>
                </div>
              ))}
            </motion.div>

            <div className="space-y-16 py-10">
              {RONALD_DATA.story.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="relative pl-12 border-l-2 border-blue-100"
                >
                  <div className="absolute left-[-9px] top-0 h-4 w-4 rounded-full bg-blue-600 ring-4 ring-blue-50" />
                  <h3 className="text-2xl font-bold mb-4 text-zinc-900">{item.title}</h3>
                  <p className="text-lg text-zinc-600 leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>

            <motion.div variants={ANIMATIONS.item} className="p-8 rounded-[40px] bg-zinc-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <div className="text-zinc-400 text-sm font-bold uppercase tracking-widest mb-1">Ready to work with Ronald?</div>
                <div className="text-2xl font-bold">Call for a free estimate</div>
              </div>
              <a href="tel:8327369561" className="flex items-center gap-3 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-blue-500/20">
                <Phone size={20} />
                (832) 736-9561
              </a>
            </motion.div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
