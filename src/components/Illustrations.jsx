import { motion } from 'framer-motion'

// Professional minimal illustrations in gray and white
export const DeveloperIllustration = ({ className = "" }) => (
  <motion.svg
    viewBox="0 0 400 400"
    className={className}
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6 }}
  >
    <defs>
      <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#ffffff', stopOpacity: 0.2 }} />
        <stop offset="100%" style={{ stopColor: '#9ca3af', stopOpacity: 0.15 }} />
      </linearGradient>
    </defs>
    {/* Laptop */}
    <rect x="80" y="180" width="240" height="140" rx="8" fill="url(#grad1)" stroke="#ffffff" strokeWidth="2" opacity="0.4"/>
    <rect x="100" y="200" width="200" height="100" rx="4" fill="#1e293b" opacity="0.8"/>
    <line x1="120" y1="230" x2="280" y2="230" stroke="#ffffff" strokeWidth="2" opacity="0.3"/>
    <line x1="120" y1="250" x2="260" y2="250" stroke="#ffffff" strokeWidth="1.5" opacity="0.25"/>
    <line x1="120" y1="270" x2="240" y2="270" stroke="#ffffff" strokeWidth="1.5" opacity="0.25"/>
    {/* Code brackets */}
    <text x="110" y="245" fontSize="20" fill="#ffffff" opacity="0.4">{'{'}</text>
    <text x="290" y="245" fontSize="20" fill="#ffffff" opacity="0.4">{'}'}</text>
    {/* Person silhouette */}
    <circle cx="200" cy="120" r="40" fill="url(#grad1)" stroke="#ffffff" strokeWidth="2" opacity="0.3"/>
    <ellipse cx="200" cy="280" rx="60" ry="30" fill="url(#grad1)" opacity="0.25"/>
  </motion.svg>
)

export const ProjectIllustration = ({ className = "" }) => (
  <motion.svg
    viewBox="0 0 300 300"
    className={className}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.2 }}
  >
    <defs>
      <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#9ca3af', stopOpacity: 0.2 }} />
        <stop offset="100%" style={{ stopColor: '#ffffff', stopOpacity: 0.15 }} />
      </linearGradient>
    </defs>
    {/* Project boxes */}
    <rect x="50" y="80" width="80" height="80" rx="8" fill="url(#grad2)" stroke="#ffffff" strokeWidth="2" opacity="0.3"/>
    <rect x="170" y="80" width="80" height="80" rx="8" fill="url(#grad2)" stroke="#ffffff" strokeWidth="2" opacity="0.3"/>
    <rect x="110" y="180" width="80" height="80" rx="8" fill="url(#grad2)" stroke="#ffffff" strokeWidth="2" opacity="0.3"/>
    {/* Connecting lines */}
    <line x1="130" y1="160" x2="150" y2="180" stroke="#ffffff" strokeWidth="2" opacity="0.2" strokeDasharray="4,4"/>
    <line x1="210" y1="160" x2="150" y2="180" stroke="#ffffff" strokeWidth="2" opacity="0.2" strokeDasharray="4,4"/>
  </motion.svg>
)

export const SkillsIllustration = ({ className = "" }) => (
  <motion.svg
    viewBox="0 0 350 350"
    className={className}
    initial={{ opacity: 0, rotate: -10 }}
    animate={{ opacity: 1, rotate: 0 }}
    transition={{ duration: 0.6, delay: 0.3 }}
  >
    <defs>
      <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#ffffff', stopOpacity: 0.2 }} />
        <stop offset="100%" style={{ stopColor: '#9ca3af', stopOpacity: 0.1 }} />
      </linearGradient>
    </defs>
    {/* Skill circles */}
    <circle cx="100" cy="100" r="35" fill="url(#grad3)" stroke="#ffffff" strokeWidth="2" opacity="0.3"/>
    <circle cx="250" cy="100" r="35" fill="url(#grad3)" stroke="#ffffff" strokeWidth="2" opacity="0.3"/>
    <circle cx="175" cy="200" r="35" fill="url(#grad3)" stroke="#ffffff" strokeWidth="2" opacity="0.3"/>
    <circle cx="100" cy="250" r="35" fill="url(#grad3)" stroke="#ffffff" strokeWidth="2" opacity="0.3"/>
    <circle cx="250" cy="250" r="35" fill="url(#grad3)" stroke="#ffffff" strokeWidth="2" opacity="0.3"/>
    {/* Center connection */}
    <circle cx="175" cy="175" r="8" fill="#ffffff" opacity="0.4"/>
  </motion.svg>
)

export const ContactIllustration = ({ className = "" }) => (
  <motion.svg
    viewBox="0 0 300 300"
    className={className}
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6 }}
  >
    <defs>
      <linearGradient id="grad4" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#9ca3af', stopOpacity: 0.2 }} />
        <stop offset="100%" style={{ stopColor: '#ffffff', stopOpacity: 0.15 }} />
      </linearGradient>
    </defs>
    {/* Message bubble */}
    <path d="M50 100 Q50 80 70 80 L230 80 Q250 80 250 100 L250 180 Q250 200 230 200 L150 200 L100 250 L100 200 L70 200 Q50 200 50 180 Z" 
          fill="url(#grad4)" stroke="#ffffff" strokeWidth="2" opacity="0.3"/>
    {/* Notification dot */}
    <circle cx="240" cy="90" r="8" fill="#ffffff" opacity="0.6">
      <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite"/>
    </circle>
  </motion.svg>
)
