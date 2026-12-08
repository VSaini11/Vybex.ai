"use client"

import { useEffect, useRef, useState, type AnimationEvent, type CSSProperties } from "react"

function playGlitch(context: AudioContext) {
  if (context.state !== "running") return

  const now = context.currentTime
  const duration = 0.19
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate)
  const samples = buffer.getChannelData(0)
  for (let index = 0; index < samples.length; index++) {
    samples[index] = Math.random() * 2 - 1
  }

  const noise = context.createBufferSource()
  noise.buffer = buffer
  const filter = context.createBiquadFilter()
  filter.type = "highpass"
  filter.frequency.value = 1400
  const noiseGain = context.createGain()
  noiseGain.gain.setValueAtTime(0.0001, now)
  noiseGain.gain.exponentialRampToValueAtTime(0.055, now + 0.008)
  noiseGain.gain.setValueAtTime(0.025, now + 0.06)
  noiseGain.gain.setValueAtTime(0.055, now + 0.095)
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  noise.connect(filter).connect(noiseGain).connect(context.destination)
  noise.start(now)
  noise.stop(now + duration)

  const tone = context.createOscillator()
  const toneGain = context.createGain()
  tone.type = "square"
  tone.frequency.setValueAtTime(460, now)
  tone.frequency.setValueAtTime(160, now + 0.045)
  tone.frequency.setValueAtTime(720, now + 0.1)
  toneGain.gain.setValueAtTime(0.0001, now)
  toneGain.gain.exponentialRampToValueAtTime(0.018, now + 0.01)
  toneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16)
  tone.connect(toneGain).connect(context.destination)
  tone.start(now)
  tone.stop(now + 0.17)
}

export function VyanaTitle() {
  const audio = useRef<AudioContext | null>(null)
  const [delay, setDelay] = useState("0.7s")

  useEffect(() => {
    setDelay(`${0.4 + Math.random() * 0.55}s`)
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      try {
        const context = new AudioContext()
        if (context.state === "running") audio.current = context
        else void context.close()
      } catch {
        audio.current = null
      }
    }
    return () => {
      if (audio.current && audio.current.state !== "closed") void audio.current.close()
      audio.current = null
    }
  }, [])

  const handleGlitch = (event: AnimationEvent<HTMLSpanElement>) => {
    if (event.animationName === "title-glitch" && audio.current) playGlitch(audio.current)
  }

  return <h1 className="vyana-title" aria-label="Meet Vyana">Meet <span className="vyana-word" data-text="Vyana" style={{ "--glitch-delay": delay } as CSSProperties} onAnimationStart={handleGlitch} onAnimationIteration={handleGlitch}>Vyana</span></h1>
}
