'use client'

import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import Navbar from '@/components/navbar'
import VyanaShowcaseHero from '@/components/vyana-showcase-hero'
import HeroSection from '@/components/hero-section'
import VyanaChatUI from '@/components/vyana-chat-ui'
import VideoShowcase from '@/components/video-showcase'
import DemoPreview from '@/components/demo-preview'
import PricingSection from '@/components/pricing-section'
import FinalCTA from '@/components/final-cta'
import BuilderLayout from '@/components/builder/builder-layout'
import { useBuilder } from '@/hooks/use-builder'

export default function Home() {
  const {
    project,
    activeFilePath,
    openTabs,
    isLoading,
    status,
    error,
    generate,
    setActiveFile,
    closeTab,
    regenerate,
    downloadZip,
    reset,
    refine,
    refinementCount
  } = useBuilder()

  const [vibeCoding, setVibeCoding] = useState(false)
  const showBuilder = isLoading || project !== null || error !== null

  return (
    <>
      {vibeCoding ? (
        <VyanaChatUI
          onGenerate={generate}
          onExitVibeCoding={() => setVibeCoding(false)}
        />
      ) : (
        /* Landing page */
        <main className="bg-background text-foreground relative">
          <Navbar />
          <div className="fixed top-[34px] right-3 sm:right-6 z-50">
            <button
              type="button"
              onClick={() => setVibeCoding(true)}
              className="group relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium tracking-wide bg-zinc-950/80 backdrop-blur-xl border border-white/10 text-zinc-200 shadow-[0_4px_20px_rgb(0,0,0,0.4)] hover:border-emerald-400/50 hover:text-white transition-all duration-300"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
              </span>
              <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent font-semibold">
                Vibe Coding
              </span>
              <span className="px-1.5 py-0.5 rounded-full text-[9px] font-semibold bg-white/5 border border-white/10 text-zinc-400 group-hover:text-emerald-300 group-hover:border-emerald-400/30 transition-colors">
                OFF
              </span>
            </button>
          </div>
          <VyanaShowcaseHero
            onStartBuilding={() => {
              document.getElementById('builder-hero')?.scrollIntoView({ behavior: 'smooth' })
            }}
            onOpenVibeCoding={() => setVibeCoding(true)}
          />
          <div id="builder-hero">
            <HeroSection onGenerate={generate} />
          </div>
          <VideoShowcase />
          <DemoPreview />
          <PricingSection />
          <FinalCTA />
        </main>
      )}


      {/* Builder overlay */}
      <AnimatePresence>
        {showBuilder && (
          <BuilderLayout
            project={project}
            activeFilePath={activeFilePath}
            openTabs={openTabs}
            isLoading={isLoading}
            status={status}
            error={error}
            refinementCount={refinementCount}
            onSelectFile={setActiveFile}
            onTabClick={setActiveFile}
            onTabClose={closeTab}
            onBack={reset}
            onRegenerate={regenerate}
            onDownloadZip={downloadZip}
            onRefine={refine}
          />
        )}
      </AnimatePresence>
    </>
  )
}
