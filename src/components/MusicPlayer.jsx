import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, Volume2, VolumeX, Disc3 } from 'lucide-react'
import { invitationData } from '../data/invitationData'

/**
 * Dreamy celesta / music-box arrangement of the traditional
 * "Happy Birthday to You" melody in F Major (public domain).
 * Plays automatically after guest interaction when no custom MP3 is present.
 */
function createHappyBirthdaySynth(targetVolume = 0.26) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return null

  const ctx = new AudioCtx()
  const master = ctx.createGain()
  master.gain.value = targetVolume
  master.connect(ctx.destination)

  // Frequencies (Hz) in F Major
  const N = {
    F3: 174.61, G3: 196.0, A3: 220.0, Bb3: 233.08, C4: 261.63, D4: 293.66, E4: 329.63,
    F4: 349.23, G4: 392.0, A4: 440.0, Bb4: 466.16, C5: 523.25, D5: 587.33, E5: 659.25,
    F5: 698.46,
  }

  // [melodyFreq, beats, optionalHarmonyFreq]
  const score = [
    // "Happy birthday to you"
    [N.C4, 0.75], [N.C4, 0.25], [N.D4, 1, N.F3], [N.C4, 1, N.A3], [N.F4, 1, N.C4], [N.E4, 2, N.G3],
    // "Happy birthday to you"
    [N.C4, 0.75], [N.C4, 0.25], [N.D4, 1, N.G3], [N.C4, 1, N.Bb3], [N.G4, 1, N.E4], [N.F4, 2, N.A3],
    // "Happy birthday dear [Name]"
    [N.C4, 0.75], [N.C4, 0.25], [N.C5, 1, N.F3], [N.A4, 1, N.C4], [N.F4, 1, N.A3], [N.E4, 1, N.Bb3], [N.D4, 1.8, N.G3],
    // "Happy birthday to you"
    [N.Bb4, 0.75, N.G3], [N.Bb4, 0.25], [N.A4, 1, N.F3], [N.F4, 1, N.C4], [N.G4, 1, N.C4], [N.F4, 2.8, N.A3],
  ]

  const beatMs = 470 // warm, graceful waltz tempo (~128 BPM 3/4 feel)
  let index = 0
  let timer = null
  let isPlaying = false

  const triggerTone = (freq, durationSec, gainLevel, isHarmony = false) => {
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const sparkle = ctx.createOscillator()
    const env = ctx.createGain()

    osc.type = isHarmony ? 'triangle' : 'sine'
    osc.frequency.setValueAtTime(freq, now)

    sparkle.type = 'sine'
    sparkle.frequency.setValueAtTime(freq * 2, now)
    const sparkleGain = ctx.createGain()
    sparkleGain.gain.value = isHarmony ? 0.03 : 0.14

    env.gain.setValueAtTime(0.0001, now)
    env.gain.exponentialRampToValueAtTime(gainLevel, now + 0.028)
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec)

    osc.connect(env)
    sparkle.connect(sparkleGain)
    sparkleGain.connect(env)
    env.connect(master)

    osc.start(now)
    sparkle.start(now)
    osc.stop(now + durationSec + 0.08)
    sparkle.stop(now + durationSec + 0.08)
  }

  const scheduleNext = () => {
    if (!isPlaying) return
    const [melody, beats, harmony] = score[index]
    const durSec = Math.max(0.75, beats * (beatMs / 1000) * 1.45)

    triggerTone(melody, durSec, 0.34, false)
    if (harmony) {
      triggerTone(harmony, durSec * 1.35, 0.12, true)
    }

    index++
    let waitMs = beats * beatMs
    if (index >= score.length) {
      index = 0
      waitMs += 1100 // gentle breath before repeating
    }

    timer = window.setTimeout(scheduleNext, waitMs)
  }

  return {
    start() {
      if (isPlaying) return
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {})
      }
      isPlaying = true
      scheduleNext()
    },
    pause() {
      isPlaying = false
      if (timer) {
        window.clearTimeout(timer)
        timer = null
      }
    },
    setMuted(muted) {
      master.gain.setTargetAtTime(muted ? 0 : targetVolume, ctx.currentTime, 0.08)
    },
    dispose() {
      this.pause()
      ctx.close().catch(() => {})
    },
  }
}

export default function MusicPlayer({ shouldStart, visible = true }) {
  const audioRef = useRef(null)
  const synthRef = useRef(null)
  const usingSynthRef = useRef(false)
  const hasStartedRef = useRef(false)

  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current
    if (!usingSynthRef.current && audio) {
      try {
        audio.volume = invitationData.music.volume
        audio.muted = isMuted
        await audio.play()
        setIsPlaying(true)
        return
      } catch {
        // Fallback to Happy Birthday music-box synth if MP3 is missing
        usingSynthRef.current = true
      }
    }

    if (!synthRef.current) {
      synthRef.current = createHappyBirthdaySynth(0.28)
    }
    if (synthRef.current) {
      synthRef.current.setMuted(isMuted)
      synthRef.current.start()
      setIsPlaying(true)
    }
  }, [isMuted])

  const pausePlayback = useCallback(() => {
    if (usingSynthRef.current) {
      synthRef.current?.pause()
    } else if (audioRef.current) {
      audioRef.current.pause()
    }
    setIsPlaying(false)
  }, [])

  // Start once when guest interacts with the opening invitation
  useEffect(() => {
    if (shouldStart && !hasStartedRef.current) {
      hasStartedRef.current = true
      startPlayback()
    }
  }, [shouldStart, startPlayback])

  // Pause gracefully when guest leaves tab/app
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && isPlaying) {
        pausePlayback()
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)
    return () => document.removeEventListener('visibilitychange', handleVisibility)
  }, [isPlaying, pausePlayback])

  // Cleanup synth on unmount
  useEffect(() => {
    return () => {
      synthRef.current?.dispose()
    }
  }, [])

  const togglePlay = () => {
    if (isPlaying) {
      pausePlayback()
    } else {
      startPlayback()
    }
  }

  const toggleMute = () => {
    const nextMuted = !isMuted
    setIsMuted(nextMuted)
    if (audioRef.current) audioRef.current.muted = nextMuted
    if (synthRef.current) synthRef.current.setMuted(nextMuted)
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={invitationData.music.src}
        loop
        preload="none"
        onError={() => {
          usingSynthRef.current = true
        }}
      />

      <AnimatePresence>
        {visible && (
          <motion.div
            className={`music-player ${isExpanded ? 'is-expanded' : ''}`}
            initial={{ opacity: 0, y: 24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setIsExpanded(true)}
            onMouseLeave={() => setIsExpanded(false)}
          >
            <button
              type="button"
              className="music-disc-btn"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause Happy Birthday music' : 'Play Happy Birthday music'}
              title={isPlaying ? 'Pause music' : 'Play music'}
            >
              <span className={`music-disc ${isPlaying ? 'is-spinning' : ''}`}>
                <Disc3 size={22} strokeWidth={1.6} />
              </span>
            </button>

            <div className="music-controls">
              <div className="music-meta">
                <span className="music-title">{invitationData.music.title}</span>
                <span className="music-status">
                  {isPlaying ? (isMuted ? 'Muted' : 'Playing') : 'Paused'}
                </span>
              </div>

              <div className="music-btn-row">
                <button
                  type="button"
                  className="music-icon-btn"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause music' : 'Play music'}
                >
                  {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                </button>
                <button
                  type="button"
                  className="music-icon-btn"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute music' : 'Mute music'}
                >
                  {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
