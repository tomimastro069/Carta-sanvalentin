import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';

export default function App() {
  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);

  const handleNo = () => {
    setNoCount(prev => prev + 1);
  };

  const handleYes = () => {
    setAccepted(true);
  };

  const handleEnvelopeClick = () => {
    setEnvelopeOpened(true);
  };

  // Calcular la opacidad basado en cuántas veces dijeron no
  const brightness = Math.max(0.3, 1 - (noCount * 0.12));
  const saturation = Math.max(0.4, 1 - (noCount * 0.1));

  if (accepted) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center overflow-hidden relative"
        style={{ 
          background: 'linear-gradient(135deg, #f5e6d3 0%, #e8d4ba 50%, #f5e6d3 100%)',
        }}
      >
        {/* Corazones flotantes de celebración */}
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{ 
              x: typeof window !== 'undefined' ? window.innerWidth / 2 : 500,
              y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400,
              scale: 0,
              opacity: 1
            }}
            animate={{
              x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 1000,
              y: typeof window !== 'undefined' ? Math.random() * window.innerHeight : Math.random() * 800,
              scale: Math.random() * 2 + 0.5,
              opacity: 0,
              rotate: Math.random() * 360,
            }}
            transition={{
              duration: 2,
              delay: i * 0.03,
              ease: "easeOut"
            }}
          >
            <Heart 
              fill={i % 2 === 0 ? "#ff6b9d" : "#ff4757"} 
              className={i % 2 === 0 ? "text-pink-400" : "text-red-500"}
              size={40}
            />
          </motion.div>
        ))}

        {/* Corazones que flotan continuamente */}
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={`float-${i}`}
            className="absolute"
            initial={{ 
              x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : Math.random() * 1000,
              y: typeof window !== 'undefined' ? window.innerHeight + 50 : 850,
              scale: Math.random() * 1 + 0.5,
            }}
            animate={{
              y: -50,
              rotate: 360,
            }}
            transition={{
              duration: Math.random() * 3 + 4,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "linear"
            }}
          >
            <Heart 
              fill={i % 3 === 0 ? "#ff6b9d" : "#ff4757"} 
              className={i % 3 === 0 ? "text-pink-400" : "text-red-500"}
              size={30}
            />
          </motion.div>
        ))}

        {/* Cartitas decorativas flotando */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`letter-${i}`}
            className="absolute bg-white rounded shadow-lg p-2"
            style={{
              width: '60px',
              height: '50px',
              left: `${5 + i * 12}%`,
              top: `${10 + (i % 3) * 30}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [-5, 5, -5],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div 
              className="w-full h-1 mb-1"
              style={{ background: '#d4a5ae' }}
            />
            <div 
              className="w-3/4 h-0.5 mb-1"
              style={{ background: '#d4a5ae' }}
            />
            <div 
              className="w-full h-0.5"
              style={{ background: '#d4a5ae' }}
            />
          </motion.div>
        ))}

        {/* La carta de celebración */}
        <motion.div 
          className="relative z-10 mx-4"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 1, delay: 0.5 }}
        >
          {/* Papel rayado */}
          <div 
            className="bg-white rounded-lg shadow-2xl relative overflow-hidden max-w-full"
            style={{
              width: '100%',
              maxWidth: '700px',
              minHeight: '600px',
              backgroundImage: `repeating-linear-gradient(
                transparent,
                transparent 39px,
                #e8c547 39px,
                #e8c547 41px
              )`,
              padding: 'clamp(40px, 10vw, 70px) clamp(30px, 8vw, 60px)',
            }}
          >
            {/* Línea roja vertical del margen */}
            <div 
              className="absolute top-0 bottom-0 w-0.5"
              style={{ 
                background: '#ff6b9d',
                left: 'clamp(50px, 10vw, 70px)'
              }}
            />

            {/* Corazones decorativos en las esquinas */}
            <Heart 
              fill="#ff6b9d" 
              className="text-pink-400 absolute top-4 left-4"
              size={typeof window !== 'undefined' && window.innerWidth < 768 ? 25 : 35}
            />
            <Heart 
              fill="#ff4757" 
              className="text-red-500 absolute top-4 right-4"
              size={typeof window !== 'undefined' && window.innerWidth < 768 ? 25 : 35}
            />
            <Heart 
              fill="#ff6b9d" 
              className="text-pink-400 absolute bottom-4 left-4"
              size={typeof window !== 'undefined' && window.innerWidth < 768 ? 25 : 35}
            />
            <Heart 
              fill="#ff4757" 
              className="text-red-500 absolute bottom-4 right-4"
              size={typeof window !== 'undefined' && window.innerWidth < 768 ? 25 : 35}
            />

            {/* Contenido */}
            <div className="relative">
              {/* Corazón bonito */}
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                }}
                className="mb-6 md:mb-8 flex justify-center"
              >
                <svg 
                  width={typeof window !== 'undefined' && window.innerWidth < 768 ? "120" : "180"} 
                  height={typeof window !== 'undefined' && window.innerWidth < 768 ? "120" : "180"} 
                  viewBox="0 0 200 200"
                  className="drop-shadow-2xl"
                >
                  {/* Brillo exterior */}
                  <defs>
                    <radialGradient id="heartGlow">
                      <stop offset="0%" stopColor="#ff6b9d" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#ff4757" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="heartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#ff6b9d" />
                      <stop offset="50%" stopColor="#ff4757" />
                      <stop offset="100%" stopColor="#e63946" />
                    </linearGradient>
                  </defs>
                  
                  {/* Resplandor */}
                  <circle cx="100" cy="95" r="80" fill="url(#heartGlow)" />
                  
                  {/* Corazón principal */}
                  <path
                    d="M 100 170 C 100 170 30 120 30 80 C 30 60 45 45 65 45 C 80 45 92 55 100 70 C 108 55 120 45 135 45 C 155 45 170 60 170 80 C 170 120 100 170 100 170 Z"
                    fill="url(#heartGradient)"
                    stroke="#ff4757"
                    strokeWidth="3"
                  />
                  
                  {/* Brillo superior izquierdo */}
                  <ellipse
                    cx="70"
                    cy="65"
                    rx="15"
                    ry="20"
                    fill="white"
                    opacity="0.4"
                  />
                  
                  {/* Pequeño brillo */}
                  <circle
                    cx="85"
                    cy="80"
                    r="8"
                    fill="white"
                    opacity="0.3"
                  />
                </svg>
              </motion.div>

              <motion.h1 
                className="text-4xl md:text-6xl font-bold text-center mb-6 md:mb-8"
                style={{ 
                  fontFamily: 'Comic Sans MS, cursive',
                  color: '#5c3317',
                  lineHeight: '1.5'
                }}
                animate={{ 
                  scale: [1, 1.05, 1],
                }}
                transition={{ 
                  duration: 1.5,
                  repeat: Infinity,
                }}
              >
                ¡SABÍA QUE DIRÍAS SÍ! 💕
              </motion.h1>

              <motion.p 
                className="text-2xl md:text-3xl mb-6 md:mb-8 text-center"
                style={{ 
                  fontFamily: 'Comic Sans MS, cursive',
                  color: '#5c3317'
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
              >
                Estás invitada a una cita conmigo el
              </motion.p>

              <motion.p 
                className="text-3xl md:text-5xl mb-8 md:mb-10 font-bold text-center"
                style={{ 
                  fontFamily: 'Comic Sans MS, cursive',
                  color: '#ff4757'
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.3, type: "spring" }}
              >
                Sábado 14 de Febrero
              </motion.p>

              {/* Dibujitos decorativos */}
              <div className="flex justify-around items-center mb-8 flex-wrap gap-4">
                {/* Estrellitas y corazones */}
                <motion.div
                  animate={{
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  <svg width={typeof window !== 'undefined' && window.innerWidth < 768 ? "40" : "50"} height={typeof window !== 'undefined' && window.innerWidth < 768 ? "40" : "50"} viewBox="0 0 50 50">
                    <circle cx="25" cy="25" r="20" fill="none" stroke="#ff6b9d" strokeWidth="3"/>
                    <path d="M 15 25 Q 15 30 25 35 Q 35 30 35 25 Q 35 20 30 20 Q 27.5 20 25 22.5 Q 22.5 20 20 20 Q 15 20 15 25 Z" fill="#ff6b9d"/>
                  </svg>
                </motion.div>

                {/* Florecita */}
                <motion.div
                  animate={{
                    rotate: [0, -10, 10, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                >
                  <svg width={typeof window !== 'undefined' && window.innerWidth < 768 ? "40" : "50"} height={typeof window !== 'undefined' && window.innerWidth < 768 ? "40" : "50"} viewBox="0 0 50 50">
                    <circle cx="25" cy="15" r="6" fill="#9b59b6"/>
                    <circle cx="35" cy="25" r="6" fill="#9b59b6"/>
                    <circle cx="25" cy="35" r="6" fill="#9b59b6"/>
                    <circle cx="15" cy="25" r="6" fill="#9b59b6"/>
                    <circle cx="25" cy="25" r="5" fill="#f39c12"/>
                  </svg>
                </motion.div>

                {/* Carita feliz */}
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  <svg width={typeof window !== 'undefined' && window.innerWidth < 768 ? "40" : "50"} height={typeof window !== 'undefined' && window.innerWidth < 768 ? "40" : "50"} viewBox="0 0 50 50">
                    <circle cx="25" cy="25" r="20" fill="#ffd93d" stroke="#5c3317" strokeWidth="2"/>
                    <circle cx="18" cy="22" r="3" fill="#5c3317"/>
                    <circle cx="32" cy="22" r="3" fill="#5c3317"/>
                    <path d="M 15 30 Q 25 38 35 30" fill="none" stroke="#5c3317" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </motion.div>

                {/* Estrella */}
                <motion.div
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  <svg width={typeof window !== 'undefined' && window.innerWidth < 768 ? "40" : "50"} height={typeof window !== 'undefined' && window.innerWidth < 768 ? "40" : "50"} viewBox="0 0 50 50">
                    <path 
                      d="M 25 5 L 30 20 L 45 20 L 33 28 L 38 43 L 25 35 L 12 43 L 17 28 L 5 20 L 20 20 Z" 
                      fill="#ffd93d" 
                      stroke="#f39c12"
                      strokeWidth="2"
                    />
                  </svg>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.8, type: "spring" }}
                className="text-3xl md:text-4xl text-center"
                style={{ 
                  fontFamily: 'Comic Sans MS, cursive',
                  color: '#5c3317'
                }}
              >
                💖 I LOVE YOU 💖
              </motion.div>
            </div>
          </div>

          {/* Bocadillo decorativo */}
          <motion.div
            className="absolute -bottom-12 md:-bottom-16 left-1/2 -translate-x-1/2"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 2.2, type: "spring" }}
          >
            <div 
              className="bg-white rounded-full px-6 py-3 md:px-8 md:py-4 shadow-lg relative"
              style={{
                border: '3px solid #5c3317',
              }}
            >
              <p 
                className="text-xl md:text-2xl font-bold whitespace-nowrap"
                style={{ 
                  fontFamily: 'Comic Sans MS, cursive',
                  color: '#5c3317'
                }}
              >
                ¡Será increíble! ✨
              </p>
              {/* Puntito del bocadillo */}
              <div 
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rounded-full"
                style={{ border: '3px solid #5c3317' }}
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  if (!envelopeOpened) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
        style={{ 
          background: 'linear-gradient(135deg, #f5e6d3 0%, #e8d4ba 50%, #f5e6d3 100%)',
        }}
      >
        {/* Corazones decorativos en el fondo */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${10 + (i * 12)}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -10, 0],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Heart 
              fill={i % 2 === 0 ? "#ff6b9d" : "#ff4757"} 
              className={i % 2 === 0 ? "text-pink-400" : "text-red-500"}
              size={i % 3 === 0 ? 40 : 30}
            />
          </motion.div>
        ))}

        {/* Sobre */}
        <motion.div
          className="relative cursor-pointer z-10 mx-4"
          whileTap={{ scale: 0.95 }}
          onClick={handleEnvelopeClick}
        >
          {/* Cuerpo del sobre */}
          <motion.div
            className="relative"
            style={{
              width: '100%',
              maxWidth: '400px',
              height: '250px',
            }}
          >
            {/* Parte trasera del sobre */}
            <div 
              className="absolute inset-0 rounded-lg shadow-2xl"
              style={{
                background: '#e8b4bc',
                borderRadius: '8px',
              }}
            />
            
            {/* Solapa del sobre */}
            <motion.div
              className="absolute left-0 right-0 top-0 origin-top"
              style={{
                height: '140px',
                background: '#d4a5ae',
                clipPath: 'polygon(0 0, 50% 55%, 100% 0)',
                borderRadius: '8px 8px 0 0',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
              }}
              animate={{
                rotateX: [0, -5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />

            {/* Corazón en el centro del sobre */}
            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
            >
              <Heart fill="#ff4757" className="text-red-500" size={60} />
            </motion.div>
          </motion.div>

          {/* Texto de instrucción */}
          <motion.p
            className="text-center mt-8 text-xl md:text-2xl px-4"
            style={{ 
              fontFamily: 'Comic Sans MS, cursive',
              color: '#5c3317'
            }}
            animate={{
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          >
            Toca el sobre para abrir 💌
          </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen flex items-center justify-center relative overflow-hidden transition-all duration-1000"
      style={{ 
        background: 'linear-gradient(135deg, #f5e6d3 0%, #e8d4ba 50%, #f5e6d3 100%)',
        filter: `brightness(${brightness}) saturate(${saturation})`,
      }}
    >
      {/* Corazones decorativos en el fondo */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, 10, -10, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        >
          <Heart 
            fill={i % 2 === 0 ? "#ff6b9d" : "#ff4757"} 
            className={i % 2 === 0 ? "text-pink-400" : "text-red-500"}
            size={30 + Math.random() * 30}
          />
        </motion.div>
      ))}

      {/* Cartitas decorativas flotando */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`letter-${i}`}
          className="absolute bg-white rounded shadow-lg p-2"
          style={{
            width: '60px',
            height: '50px',
            left: `${5 + i * 15}%`,
            top: `${10 + (i % 2) * 70}%`,
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [-5, 5, -5],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div 
            className="w-full h-1 mb-1"
            style={{ background: '#d4a5ae' }}
          />
          <div 
            className="w-3/4 h-0.5 mb-1"
            style={{ background: '#d4a5ae' }}
          />
          <div 
            className="w-full h-0.5"
            style={{ background: '#d4a5ae' }}
          />
        </motion.div>
      ))}

      {/* La carta principal */}
      <motion.div
        className="relative z-10 mx-4"
        initial={{ y: 400, opacity: 0, rotate: 0 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 1.2, bounce: 0.4 }}
      >
        {/* Papel rayado */}
        <div 
          className="bg-white rounded-lg shadow-2xl relative overflow-hidden max-w-full"
          style={{
            width: '100%',
            maxWidth: '600px',
            minHeight: '500px',
            backgroundImage: `repeating-linear-gradient(
              transparent,
              transparent 39px,
              #e8c547 39px,
              #e8c547 41px
            )`,
            padding: 'clamp(30px, 10vw, 60px) clamp(20px, 8vw, 50px)',
          }}
        >
          {/* Línea roja vertical del margen */}
          <div 
            className="absolute top-0 bottom-0 w-0.5"
            style={{ 
              background: '#ff6b9d',
              left: 'clamp(40px, 10vw, 64px)'
            }}
          />

          {/* Corazones decorativos en las esquinas */}
          <Heart 
            fill="#ff6b9d" 
            className="text-pink-400 absolute top-4 left-4"
            size={window.innerWidth < 768 ? 25 : 35}
          />
          <Heart 
            fill="#ff4757" 
            className="text-red-500 absolute top-4 right-4"
            size={window.innerWidth < 768 ? 25 : 35}
          />

          {/* Contenido */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.h1 
                key={noCount}
                className="text-3xl md:text-5xl font-bold text-center mb-8 md:mb-12"
                style={{ 
                  fontFamily: 'Comic Sans MS, cursive',
                  color: '#5c3317',
                  lineHeight: '1.5'
                }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
              >
                {noCount === 0 && "¿QUIERES SER MI\nSAN VALENTÍN?"}
                {noCount === 1 && "¿ESTÁS SEGURA?"}
                {noCount === 2 && "PIÉNSALO BIEN... 💔"}
                {noCount === 3 && "MI CORAZÓN SE ROMPE..."}
                {noCount >= 4 && "POR FAVOR... 🥺"}
              </motion.h1>
            </AnimatePresence>

            {/* Checkboxes */}
            <div className="flex justify-center gap-8 md:gap-16 mb-8 md:mb-12">
              {/* Checkbox SÍ */}
              <motion.button
                onClick={handleYes}
                className="flex items-center gap-2 md:gap-4"
                whileTap={{ scale: 0.95 }}
                animate={{
                  scale: 1 + (noCount * 0.15),
                }}
              >
                <div 
                  className="w-10 h-10 md:w-12 md:h-12 border-4 rounded transition-all"
                  style={{ 
                    borderColor: '#5c3317',
                    background: 'white'
                  }}
                />
                <span 
                  className="text-3xl md:text-4xl font-bold"
                  style={{ 
                    fontFamily: 'Comic Sans MS, cursive',
                    color: '#5c3317'
                  }}
                >
                  SÍ
                </span>
              </motion.button>

              {/* Checkbox NO */}
              <motion.button
                onClick={handleNo}
                className="flex items-center gap-2 md:gap-4"
                whileTap={{ scale: 0.95 }}
                animate={noCount > 2 ? {
                  x: [0, -3, 3, -3, 3, 0],
                } : {}}
                transition={{
                  x: { duration: 0.5, repeat: Infinity }
                }}
              >
                <div 
                  className="w-10 h-10 md:w-12 md:h-12 border-4 rounded transition-all"
                  style={{ 
                    borderColor: '#5c3317',
                    background: 'white'
                  }}
                />
                <span 
                  className="text-3xl md:text-4xl font-bold"
                  style={{ 
                    fontFamily: 'Comic Sans MS, cursive',
                    color: '#5c3317'
                  }}
                >
                  NO
                </span>
              </motion.button>
            </div>

            {/* Dibujitos decorativos */}
            <div className="flex justify-around items-center mt-8 flex-wrap gap-4">
              {/* Corazoncito de diálogo */}
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <svg width={window.innerWidth < 768 ? "40" : "50"} height={window.innerWidth < 768 ? "40" : "50"} viewBox="0 0 50 50">
                  <circle cx="25" cy="25" r="20" fill="none" stroke="#ff6b9d" strokeWidth="3"/>
                  <path d="M 15 25 Q 15 30 25 35 Q 35 30 35 25 Q 35 20 30 20 Q 27.5 20 25 22.5 Q 22.5 20 20 20 Q 15 20 15 25 Z" fill="#ff6b9d"/>
                </svg>
              </motion.div>

              {/* Florecita */}
              <motion.div
                animate={{
                  rotate: [0, -10, 10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              >
                <svg width={window.innerWidth < 768 ? "40" : "50"} height={window.innerWidth < 768 ? "40" : "50"} viewBox="0 0 50 50">
                  <circle cx="25" cy="15" r="6" fill="#9b59b6"/>
                  <circle cx="35" cy="25" r="6" fill="#9b59b6"/>
                  <circle cx="25" cy="35" r="6" fill="#9b59b6"/>
                  <circle cx="15" cy="25" r="6" fill="#9b59b6"/>
                  <circle cx="25" cy="25" r="5" fill="#f39c12"/>
                </svg>
              </motion.div>

              {/* Carita feliz */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <svg width={window.innerWidth < 768 ? "40" : "50"} height={window.innerWidth < 768 ? "40" : "50"} viewBox="0 0 50 50">
                  <circle cx="25" cy="25" r="20" fill="#ffd93d" stroke="#5c3317" strokeWidth="2"/>
                  <circle cx="18" cy="22" r="3" fill="#5c3317"/>
                  <circle cx="32" cy="22" r="3" fill="#5c3317"/>
                  <path d="M 15 30 Q 25 38 35 30" fill="none" stroke="#5c3317" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </motion.div>

              {/* Garabato de amor */}
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <svg width={window.innerWidth < 768 ? "40" : "50"} height={window.innerWidth < 768 ? "40" : "50"} viewBox="0 0 50 50">
                  <path 
                    d="M 10 25 Q 15 10 25 15 Q 35 20 40 10" 
                    fill="none" 
                    stroke="#5c3317" 
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path 
                    d="M 10 35 Q 15 20 25 25 Q 35 30 40 20" 
                    fill="none" 
                    stroke="#5c3317" 
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>
            </div>

            {/* Mensaje adicional */}
            {noCount > 0 && (
              <motion.p 
                className="text-center mt-6 md:mt-8 text-lg md:text-xl px-4"
                style={{ 
                  fontFamily: 'Comic Sans MS, cursive',
                  color: '#5c3317'
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {noCount === 1 && "El botón SÍ está creciendo... 👀"}
                {noCount === 2 && "Todo se está poniendo oscuro... 😢"}
                {noCount === 3 && "No me rompas el corazón..."}
                {noCount >= 4 && "Ya casi no puedo ver nada... 💔"}
              </motion.p>
            )}
          </div>
        </div>

        {/* Bocadillo "I LOVE YOU" abajo */}
        <motion.div
          className="absolute -bottom-12 md:-bottom-16 left-1/2 -translate-x-1/2"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
        >
          <div 
            className="bg-white rounded-full px-6 py-3 md:px-8 md:py-4 shadow-lg relative"
            style={{
              border: '3px solid #5c3317',
            }}
          >
            <p 
              className="text-xl md:text-2xl font-bold whitespace-nowrap"
              style={{ 
                fontFamily: 'Comic Sans MS, cursive',
                color: '#5c3317'
              }}
            >
              I LOVE YOU
            </p>
            {/* Puntito del bocadillo */}
            <div 
              className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rounded-full"
              style={{ border: '3px solid #5c3317' }}
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}