"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Lock, Unlock, KeyRound, Heart, X } from "lucide-react"

interface LockScreenProps {
  onUnlock: () => void
}

const CORRECT = "iloveyou"
const LENGTH = CORRECT.length

export function LockScreen({ onUnlock }: LockScreenProps) {
  const [letters, setLetters] = useState<string[]>(Array(LENGTH).fill(""))
  const [unlocking, setUnlocking] = useState(false)
  const [shake, setShake] = useState(false)
  const [showError, setShowError] = useState(false)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const onUnlockRef = useRef(onUnlock)
  onUnlockRef.current = onUnlock

  useEffect(() => {
    const t = setTimeout(() => inputRefs.current[0]?.focus(), 600)
    return () => clearTimeout(t)
  }, [])

  function handleChange(index: number, value: string) {
    const char = value.replace(/[^a-zA-Z]/g, "").toLowerCase().slice(-1)
    const next = [...letters]
    next[index] = char
    setLetters(next)

    if (char && index < LENGTH - 1) {
      inputRefs.current[index + 1]?.focus()
    }

    // Check if all boxes filled
    const full = next.join("")
    if (full.length === LENGTH && next.every((l) => l !== "")) {
      if (full === CORRECT) {
        setUnlocking(true)
        setTimeout(() => onUnlockRef.current(), 1800)
      } else {
        setShake(true)
        setShowError(true)
        setTimeout(() => {
          setShake(false)
          setLetters(Array(LENGTH).fill(""))
          inputRefs.current[0]?.focus()
        }, 800)
      }
    }
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace") {
      if (letters[index] === "" && index > 0) {
        const next = [...letters]
        next[index - 1] = ""
        setLetters(next)
        inputRefs.current[index - 1]?.focus()
      } else {
        const next = [...letters]
        next[index] = ""
        setLetters(next)
      }
      e.preventDefault()
    }
  }

  function handlePaste(e: React.ClipboardEvent) {
    e.preventDefault()
    const text = e.clipboardData.getData("text").replace(/[^a-zA-Z]/g, "").toLowerCase()
    const next = [...letters]
    for (let i = 0; i < Math.min(text.length, LENGTH); i++) {
      next[i] = text[i]
    }
    setLetters(next)

    const focusIdx = Math.min(text.length, LENGTH - 1)
    inputRefs.current[focusIdx]?.focus()

    // Check after paste
    const full = next.join("")
    if (full.length === LENGTH && next.every((l) => l !== "")) {
      if (full === CORRECT) {
        setUnlocking(true)
        setTimeout(() => onUnlockRef.current(), 1800)
      } else {
        setShake(true)
        setShowError(true)
        setTimeout(() => {
          setShake(false)
          setLetters(Array(LENGTH).fill(""))
          inputRefs.current[0]?.focus()
        }, 800)
      }
    }
  }

  // Groupings for spacing: "i" | "love" | "you" => [1, 4, 3]
  const groups = [
    { start: 0, end: 1 },
    { start: 1, end: 5 },
    { start: 5, end: 8 },
  ]

  return (
    <motion.div
      className="flex min-h-dvh flex-col items-center justify-center gap-8 px-4"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <AnimatePresence mode="wait">
        {unlocking ? (
          <motion.div
            key="unlocking"
            className="flex flex-col items-center gap-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                rotate: [0, -10, 10, 0],
              }}
              transition={{ duration: 0.8 }}
              className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/20"
              style={{
                boxShadow:
                  "0 0 40px hsl(340 82% 52% / 0.5), 0 0 80px hsl(340 82% 52% / 0.3)",
              }}
            >
              <Unlock className="h-12 w-12 text-primary" />
            </motion.div>
            <motion.p
              className="font-script text-2xl text-primary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Unlocked!
            </motion.p>
          </motion.div>
        ) : (
          <motion.div
            key="locked"
            className="flex w-full max-w-md flex-col items-center gap-8"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            {/* Lock icon */}
            <motion.div
              className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary"
              animate={{
                boxShadow: [
                  "0 0 15px hsl(340 82% 52% / 0.2)",
                  "0 0 30px hsl(340 82% 52% / 0.4)",
                  "0 0 15px hsl(340 82% 52% / 0.2)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Lock className="h-10 w-10 text-primary" />
            </motion.div>

            <div className="flex flex-col items-center gap-2">
              <h2 className="font-script text-2xl text-foreground">Locked</h2>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <KeyRound className="h-3.5 w-3.5" />
                <span>{"Hint: 3 magic words"}</span>
              </div>
            </div>

            {/* Letter boxes grouped as: i | love | you */}
            <motion.div
              className={`flex items-center gap-3 ${shake ? "animate-shake" : ""}`}
            >
              {groups.map((group, gi) => (
                <div key={gi} className="flex items-center gap-1.5">
                  {letters.slice(group.start, group.end).map((letter, li) => {
                    const idx = group.start + li
                    return (
                      <motion.input
                        key={idx}
                        ref={(el) => {
                          inputRefs.current[idx] = el
                        }}
                        type="text"
                        inputMode="text"
                        autoCapitalize="off"
                        autoCorrect="off"
                        spellCheck={false}
                        maxLength={2}
                        value={letter}
                        onChange={(e) => handleChange(idx, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(idx, e)}
                        onPaste={idx === 0 ? handlePaste : undefined}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className={`h-12 w-10 rounded-lg border-2 bg-secondary text-center font-mono text-lg text-foreground outline-none transition-all focus:ring-2 focus:ring-primary/50 ${
                          shake
                            ? "border-destructive bg-destructive/10"
                            : letter
                              ? "border-primary bg-primary/10"
                              : "border-border focus:border-primary"
                        }`}
                      />
                    )
                  })}
                </div>
              ))}
            </motion.div>

            {/* Dot progress */}
            <div className="flex gap-1">
              {letters.map((l, i) => (
                <motion.div
                  key={i}
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    l ? "bg-primary" : "bg-muted-foreground/30"
                  }`}
                  animate={l ? { scale: [1, 1.5, 1] } : {}}
                  transition={{ duration: 0.2 }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error popup modal */}
      <AnimatePresence>
        {showError && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setShowError(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="relative w-full max-w-xs rounded-xl border border-border bg-card p-6 shadow-2xl"
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
            >
              <button
                onClick={() => setShowError(false)}
                className="absolute right-3 top-3 rounded-full p-1 text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" />
                <span className="sr-only">Close</span>
              </button>

              <div className="flex flex-col items-center gap-3 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <Heart className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  Oops!
                </h3>
                <p className="font-script text-base text-muted-foreground leading-relaxed">
                  Try again my love
                </p>
                <button
                  onClick={() => setShowError(false)}
                  className="mt-2 w-full rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  OK
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
