'use client'

import { Orbitron } from 'next/font/google'

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
})

interface VyanaShowcaseHeroProps {
  onStartBuilding?: () => void
  onOpenVibeCoding?: () => void
}

export default function VyanaShowcaseHero({ }: VyanaShowcaseHeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center lg:justify-end px-6 sm:px-12 lg:px-20 overflow-hidden bg-[#05070a]">
      <img
        src="/Neon Horizon VR Profile.png"
        alt="Vyana AI — Neon Horizon"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-52 bg-gradient-to-b from-[#05070a] via-[#05070a]/75 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#05070a]" />

      {/* Right-side Cinematic Title */}
      <div className="relative z-10 text-center lg:text-right max-w-2xl space-y-2.5 select-none">
        <p className="text-xs sm:text-sm font-light uppercase tracking-[0.35em] text-zinc-300/85">
          Agent Name
        </p>

        <h1
          className={`${orbitron.className} text-lg sm:text-2xl lg:text-[26px] font-semibold uppercase tracking-[0.18em] text-white drop-shadow-[0_2px_18px_rgba(255,255,255,0.25)] break-all sm:break-normal`}
        >
          vyanaizyphroautoflowtic
        </h1>

        <p className="text-sm sm:text-base font-light tracking-[0.28em] text-zinc-300/90 drop-shadow">
          aka <span className="vyana-glitch text-white font-normal inline-block lowercase">vyana</span>
        </p>
      </div>

      <style jsx>{`
        .vyana-glitch {
          animation: vyanaGlitch 1.6s cubic-bezier(0.22, 1, 0.36, 1) 1;
        }
        @keyframes vyanaGlitch {
          0% {
            opacity: 0;
            transform: translateX(-8px) skewX(-12deg);
            text-shadow: -5px 0 rgba(0, 255, 170, 0.9), 5px 0 rgba(255, 0, 85, 0.9);
            filter: blur(2px);
          }
          25% {
            opacity: 1;
            transform: translateX(4px) skewX(6deg);
            text-shadow: 4px 0 rgba(0, 229, 255, 0.85), -4px 0 rgba(255, 0, 85, 0.85);
            filter: blur(0.5px);
          }
          50% {
            transform: translateX(-2px) skewX(-3deg);
            text-shadow: -3px 0 rgba(0, 255, 170, 0.7), 3px 0 rgba(255, 0, 85, 0.7);
            filter: blur(0px);
          }
          75% {
            transform: translateX(1px) skewX(1deg);
            text-shadow: 1px 0 rgba(0, 229, 255, 0.4), -1px 0 rgba(255, 0, 85, 0.4);
          }
          100% {
            opacity: 1;
            transform: translateX(0) skewX(0deg);
            text-shadow: none;
            filter: blur(0px);
          }
        }
      `}</style>
    </section>
  )
}
