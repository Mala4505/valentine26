"use client"

import { useEffect, useRef, useCallback } from "react"
import { motion } from "framer-motion"
import confetti from "canvas-confetti"

interface CelebrationProps {
  onComplete: () => void
}

export function Celebration({ onComplete }: CelebrationProps) {
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  // Fire confetti animation
  const fireConfetti = useCallback(() => {
    const duration = 2000 // reduced duration
    const end = Date.now() + duration
    const colors = ["#e11d6d", "#ff6b6b", "#ffa07a", "#fff0f5", "#ff1493"]

    const frame = () => {
      confetti({
        particleCount: 2, // lighter bursts
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.6 },
        colors,
      })
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.6 },
        colors,
      })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    frame()

    // Big central burst
    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { x: 0.5, y: 0.5 },
        colors,
      })
    }, 400)
  }, [])

  useEffect(() => {
    fireConfetti()
    // Page stays longer before moving to next
    const timeout = setTimeout(() => {
      onCompleteRef.current()
    }, 8000) // 8 seconds
    return () => clearTimeout(timeout)
  }, [fireConfetti])

  return (
    <motion.div
      className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background subtle animation */}
      <motion.div
        className="absolute inset-0 bg-primary/5"
        animate={{
          backgroundColor: [
            "hsl(340 82% 52% / 0.03)",
            "hsl(340 82% 52% / 0.08)",
            "hsl(340 82% 52% / 0.03)",
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {/* Main YESSS! text */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
        className="relative z-10"
      >
        <motion.p
          className="text-center font-script text-5xl text-primary"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          YESSS!
        </motion.p>
      </motion.div>

      {/* Subtext */}
      <motion.p
        className="relative z-10 text-center font-script text-2xl text-foreground"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        I knew you would say yes!
      </motion.p>

      {/* Jethalal dancing GIF */}
      <motion.div
        className="relative z-10 mt-4"
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 1.2, type: "spring", stiffness: 120 }}
      >
        <motion.img
          src="/jetha-dance.gif"
          alt="Jethalal dancing celebration"
          className="w-56 max-w-full rounded-2xl shadow-xl"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        />
      </motion.div>

      {/* Footer text */}
      <motion.p
        className="relative z-10 mt-4 text-center text-sm text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0.6, 1] }}
        transition={{ delay: 2.5, duration: 2 }}
      >
        Hold on... something special is loading...
      </motion.p>
    </motion.div>
  )
}
