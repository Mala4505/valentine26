"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface IntroSceneProps {
  onComplete: () => void
}

const lines = [
  "Hey you...",
  "Valentine’s Day is coming up…",
  "And unfortunately…",
  "I’m out of luck here.",
  "",
  "No partner to take on a date.",
  "",
  "So I guess I’ll just be in my bed…",
  "Sobbing…",
  "Looking at your pictures.",
  "",
  "But… I wanted to ask you something.",
  "",
  "As someone 'DARING' said…",
  "“DAR KE AAGE JEET HAI”",
  "",
  "So I gathered the courage…",
]

const TYPING_SPEED = 80
const PAUSE_BETWEEN_LINES = 1200

export function IntroScene({ onComplete }: IntroSceneProps) {
  const [completedLines, setCompletedLines] = useState<string[]>([])
  const [currentText, setCurrentText] = useState("")
  const [lineIndex, setLineIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [phase, setPhase] = useState<"typing" | "pausing" | "done">("typing")
  const [fadingOut, setFadingOut] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  // Typing phase: type one character at a time
  useEffect(() => {
    if (phase !== "typing") return
    if (lineIndex >= lines.length) {
      setPhase("done")
      return
    }

    const currentLine = lines[lineIndex]

    if (charIndex < currentLine.length) {
      timerRef.current = setTimeout(() => {
        setCurrentText(currentLine.slice(0, charIndex + 1))
        setCharIndex((c) => c + 1)
      }, TYPING_SPEED)
    } else {
      setPhase("pausing")
    }

    return clearTimer
  }, [phase, lineIndex, charIndex, clearTimer])

  // Pausing phase: wait then advance to next line
  useEffect(() => {
    if (phase !== "pausing") return

    timerRef.current = setTimeout(() => {
      if (lineIndex < lines.length - 1) {
        setCompletedLines((prev) => [...prev, lines[lineIndex]])
      }
      const nextLine = lineIndex + 1
      if (nextLine < lines.length) {
        setLineIndex(nextLine)
        setCharIndex(0)
        setCurrentText("")
        setPhase("typing")
      } else {
        setPhase("done")
      }
    }, PAUSE_BETWEEN_LINES)

    return clearTimer
  }, [phase, lineIndex, clearTimer])

  // Done phase: fade out and call onComplete
  useEffect(() => {
    if (phase !== "done") return

    setFadingOut(true)
    timerRef.current = setTimeout(() => {
      onCompleteRef.current()
    }, 1000) // Slightly longer delay before next page
    return clearTimer
  }, [phase, clearTimer])

  // Cleanup on unmount
  useEffect(() => {
    return clearTimer
  }, [clearTimer])

  return (
    <motion.div
      className="flex min-h-screen flex-col justify-center px-6"
      animate={{ opacity: fadingOut ? 0 : 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex w-full max-w-sm flex-col gap-3 mx-auto">
        <AnimatePresence>
          {completedLines.map((line, i) => (
            <motion.p
              key={`completed-${i}`}
              initial={{ opacity: 1 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              className="font-script text-xl text-muted-foreground text-left break-words w-full"
            >
              {line}
            </motion.p>
          ))}
        </AnimatePresence>

        {phase !== "done" && (
          <motion.p
            key={`typing-${lineIndex}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="font-script text-2xl text-foreground text-left break-words w-full"
          >
            {currentText}
            {!fadingOut && (
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{
                  duration: 0.5,
                  repeat: Infinity,
                  repeatType: "reverse",
                }}
                className="ml-0.5 inline-block text-primary"
              >
                |
              </motion.span>
            )}
          </motion.p>
        )}
      </div>
    </motion.div>
  )
}
