/**
 * Agentic Pro - Tailwind Configuration
 * Consolidated for landing page performance and custom animations.
 * This file must load after the Tailwind CDN.
 */

tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Plus Jakarta Sans', 'Satoshi', 'Inter', 'sans-serif'],
                heading: ['Mona Sans', 'sans-serif'],
                display: ['Clash Display', 'Mona Sans', 'sans-serif'], // Added Clash Display for Hero
                mono: ['JetBrains Mono', 'Space Grotesk', 'monospace'],
            },
            colors: {
                brand: {
                    navy: '#0B1120',
                    teal: '#28CCCD',
                    darkTeal: '#1A8E8F',
                    highlight: '#4F46E5',
                    purple: '#A855F7',
                    surface: '#151E32',
                    red: '#FF4444',
                    green: '#00E676'
                },
                // Landing Page Specific Colors
                'teal-bright': '#28CCCD',
                'navy-charcoal': '#353B5B',
                'deep-space': '#0B0F19',
                'n8n-orange': '#FF6D5A',
                'n8n-blue': '#4082BC',
                'n8n-green': '#50C878',
            },
            animation: {
                'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'scan': 'scan 4s linear infinite',
                'float': 'float 6s ease-in-out infinite',
                'flash': 'flash 1s infinite',
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                pulseGlow: {
                    '0%, 100%': { 
                        opacity: 1, 
                        boxShadow: '0 0 10px #28CCCD' 
                    },
                    '50%': { 
                        opacity: .5, 
                        boxShadow: '0 0 20px #28CCCD' 
                    },
                },
                scan: {
                    '0%': { backgroundPosition: '0% 0%' },
                    '100%': { backgroundPosition: '0% 100%' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                flash: {
                    '0%, 100%': { opacity: 1 },
                    '50%': { opacity: 0.5 },
                }
            }
        }
    }
}