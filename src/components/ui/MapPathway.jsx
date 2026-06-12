import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '@/utils/gsap-config'
import { useReducedMotion } from '@/hooks/useReducedMotion'

export function MapPathway({ className = '' }) {
  const svgRef = useRef(null)
  const pathRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const africaTransform = 'translate(-50, -30) scale(1.35)'
  const australiaTransform = 'translate(-58, -6) scale(1.25)'
  const southAfricaNode = { x: 274, y: 429 }
  const australiaNode = { x: 452, y: 594 }

  useEffect(() => {
    if (!pathRef.current || reducedMotion) return

    const path = pathRef.current
    const length = path.getTotalLength()

    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
    })

    gsap.to(path, {
      strokeDashoffset: 0,
      duration: 2.5,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: svgRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        scrub: 1.5,
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach(st => {
        if (st.trigger === svgRef.current) st.kill()
      })
    }
  }, [reducedMotion])

  const palette = {
    africa: {
      sea: '#173B39',
      seaDeep: '#081311',
      land: '#4A7C5C',
      landDeep: '#102217',
      ridge: '#D7E9DC',
      accent: '#A8C9B3',
    },
    australia: {
      sea: '#264A77',
      seaDeep: '#0A1320',
      land: '#D2A06A',
      landDeep: '#4A3421',
      ridge: '#FFE7CC',
      accent: '#F2C793',
    },
  }

  // More detailed paths for Africa and Australia
  const africaPath = "M210,80 C215,75 225,70 235,70 C255,70 270,75 285,90 C300,105 310,125 315,145 C320,165 315,190 300,215 C285,240 280,265 285,290 C290,315 280,335 260,350 C240,365 220,360 210,345 C200,330 190,315 185,295 C180,275 165,255 155,235 C145,215 150,195 160,175 C170,155 175,135 170,115 C165,95 175,80 195,75 Z"
  const australiaPath = "M340,400 C360,390 390,395 420,405 C450,415 470,430 485,450 C500,470 495,495 475,510 C455,525 430,535 410,540 C390,545 365,540 345,525 C325,510 315,490 320,465 C325,440 320,420 310,410 C300,400 315,395 340,400 Z"

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 550 700"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      overflow="visible"
      className={`w-full h-auto overflow-visible ${className}`}
      aria-hidden="true"
    >
      <defs>
        {/* Advanced Gradients */}
        <radialGradient id="africaSea" cx="210" cy="205" r="205" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.africa.sea} stopOpacity="0.45" />
          <stop offset="100%" stopColor={palette.africa.seaDeep} stopOpacity="0" />
        </radialGradient>

        <radialGradient id="africaLand" cx="230" cy="200" r="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.africa.land} stopOpacity="0.95" />
          <stop offset="60%" stopColor="#1A3324" stopOpacity="0.8" />
          <stop offset="100%" stopColor={palette.africa.landDeep} stopOpacity="0.55" />
        </radialGradient>

        <radialGradient id="australiaSea" cx="405" cy="470" r="160" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.australia.sea} stopOpacity="0.42" />
          <stop offset="100%" stopColor={palette.australia.seaDeep} stopOpacity="0" />
        </radialGradient>

        <radialGradient id="australiaLand" cx="400" cy="480" r="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.australia.land} stopOpacity="0.95" />
          <stop offset="70%" stopColor="#8E633E" stopOpacity="0.78" />
          <stop offset="100%" stopColor={palette.australia.landDeep} stopOpacity="0.55" />
        </radialGradient>

        <linearGradient id="pathGradient" x1="242" y1="364" x2="408" y2="497" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4A7C5C">
            <animate attributeName="stop-color" values="#4A7C5C;#88B490;#4A7C5C" dur="4s" repeatCount="indefinite" />
          </stop>
          <stop offset="100%" stopColor="#C4956A">
            <animate attributeName="stop-color" values="#C4956A;#E8C5A0;#C4956A" dur="4s" repeatCount="indefinite" />
          </stop>
        </linearGradient>

        <filter id="ultraGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        <filter id="topographyShadow">
          <feDropShadow dx="0" dy="1" stdDeviation="1" floodColor="black" floodOpacity="0.5" />
        </filter>
      </defs>

      {/* Grid Pattern in Background (Subtle) */}
      <g opacity="0.05">
        {[...Array(10)].map((_, i) => (
          <line key={`v-${i}`} x1={i * 60} y1="0" x2={i * 60} y2="700" stroke="#B8C4BC" strokeWidth="0.5" />
        ))}
        {[...Array(12)].map((_, i) => (
          <line key={`h-${i}`} x1="0" y1={i * 60} x2="550" y2={i * 60} stroke="#B8C4BC" strokeWidth="0.5" />
        ))}
      </g>

      {/* Africa Region - Enhanced Visuals */}
      <g transform={africaTransform}>
        <ellipse cx="220" cy="210" rx="145" ry="190" fill="url(#africaSea)" opacity="0.9" />

        {/* Glow backdrop */}
        <path d={africaPath} fill={palette.africa.land} opacity="0.2" filter="url(#ultraGlow)" />
        
        {/* Topographic layers (nested shapes) */}
        <path d={africaPath} fill="url(#africaLand)" stroke={palette.africa.accent} strokeWidth="1" />
        
        {/* Inner detail lines (Inverted/Subtle) */}
        <g opacity="0.25" filter="url(#topographyShadow)">
          <path d="M190,100 Q220,110 240,90 M230,130 Q260,150 240,180 M180,200 Q200,230 190,260 M230,220 Q250,250 240,280" stroke={palette.africa.ridge} strokeWidth="0.8" fill="none" />
          <circle cx="210" cy="150" r="30" stroke={palette.africa.ridge} strokeWidth="0.5" fill="none" opacity="0.4" />
          <circle cx="210" cy="150" r="15" stroke={palette.africa.ridge} strokeWidth="0.5" fill="none" opacity="0.2" />
        </g>

        {/* Highlight Dots (Grid nodes) */}
        <circle cx="200" cy="120" r="1" fill={palette.africa.accent} opacity="0.75" />
        <circle cx="240" cy="160" r="1" fill={palette.africa.accent} opacity="0.75" />
        <circle cx="220" cy="240" r="1" fill={palette.africa.accent} opacity="0.75" />
      </g>

      {/* Australia Region - Enhanced Visuals */}
      <g transform={australiaTransform}>
        <ellipse cx="405" cy="470" rx="120" ry="92" fill="url(#australiaSea)" opacity="0.95" />

        {/* Glow backdrop */}
        <path d={australiaPath} fill={palette.australia.land} opacity="0.22" filter="url(#ultraGlow)" />
        
        {/* Topographic layers */}
        <path d={australiaPath} fill="url(#australiaLand)" stroke={palette.australia.accent} strokeWidth="1" />
        
        {/* Inner detail lines */}
        <g opacity="0.25" filter="url(#topographyShadow)">
          <path d="M360,430 Q400,420 440,440 M380,480 Q420,500 460,470 M400,450 Q410,460 405,475" stroke={palette.australia.ridge} strokeWidth="0.8" fill="none" />
          <circle cx="410" cy="460" r="25" stroke={palette.australia.ridge} strokeWidth="0.5" fill="none" opacity="0.4" />
        </g>

        {/* Highlight Dots */}
        <circle cx="380" cy="440" r="1" fill={palette.australia.accent} opacity="0.75" />
        <circle cx="450" cy="480" r="1" fill={palette.australia.accent} opacity="0.75" />
      </g>

      {/* Connection Points (Animated) */}
      <g transform={africaTransform}>
        <circle cx="240" cy="340" r="12" fill={palette.africa.land} opacity="0.8">
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="240" cy="340" r="18" fill="none" stroke={palette.africa.accent} strokeWidth="1.5" opacity="0.4">
          <animate attributeName="r" values="18;30;18" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.4;0;0.4" dur="2s" repeatCount="indefinite" />
        </circle>
      </g>

      <g transform={australiaTransform}>
        <circle cx="408" cy="480" r="12" fill={palette.australia.land} opacity="0.8">
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite" begin="1s" />
        </circle>
        <circle cx="408" cy="480" r="18" fill="none" stroke={palette.australia.accent} strokeWidth="1.5" opacity="0.4">
          <animate attributeName="r" values="18;30;18" dur="2s" repeatCount="indefinite" begin="1s" />
          <animate attributeName="opacity" values="0.4;0;0.4" dur="2s" repeatCount="indefinite" begin="1s" />
        </circle>
      </g>

      {/* The Pathway Line */}
      {/* 
        Africa Point (SA): (240 * 1.35) - 50 = 324 - 50 = 274, (340 * 1.35) - 30 = 459 - 30 = 429
        Australia Point: (408 * 1.25) - 58 = 510 - 58 = 452, (480 * 1.25) - 6 = 594
      */}
      <path
        ref={pathRef}
        d={`M${southAfricaNode.x},${southAfricaNode.y} C320,480 390,525 ${australiaNode.x},${australiaNode.y}`}
        fill="none"
        stroke="url(#pathGradient)"
        strokeWidth="4"
        strokeLinecap="round"
        style={reducedMotion ? {} : undefined}
      />

      {/* Rich Labels */}
      <g>
        <text x="240" y="520" fill="white" fontSize="16" fontWeight="600" fontFamily="Satoshi, sans-serif" textAnchor="middle" letterSpacing="0.05em">
          SOUTH AFRICA
        </text>
        <text x="240" y="540" fill="#4A7C5C" fontSize="10" fontWeight="500" fontFamily="Satoshi, sans-serif" textAnchor="middle" letterSpacing="0.2em" opacity="0.8">
          PRIME ORIGIN
        </text>

        <text x="470" y="648" fill="white" fontSize="16" fontWeight="600" fontFamily="Satoshi, sans-serif" textAnchor="right" letterSpacing="0.05em">
          AUSTRALIA
        </text>
        <text x="470" y="668" fill="#C4956A" fontSize="10" fontWeight="500" fontFamily="Satoshi, sans-serif" textAnchor="right" letterSpacing="0.2em" opacity="0.8">
          PREMIUM MARKET
        </text>
      </g>
    </svg>
  )
}

