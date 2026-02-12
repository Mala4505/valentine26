"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { motion } from "framer-motion"
import { Heart } from "lucide-react"
import { PopupModal } from "@/components/popup-modal"

interface QuestionOneProps {
  onYes: () => void
}

export function QuestionOne({ onYes }: QuestionOneProps) {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [showPopup, setShowPopup] = useState(false)
  const [noDisabled, setNoDisabled] = useState(false)
  const [noClicked, setNoClicked] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const moveCount = useRef(0)

  const moveNoButton = useCallback(() => {
    if (!containerRef.current) return
    const container = containerRef.current.getBoundingClientRect()
    const maxX = container.width / 2 - 60
    const maxY = 100
    const newX = (Math.random() - 0.5) * 2 * maxX
    const newY = (Math.random() - 0.5) * 2 * maxY
    setNoButtonPosition({ x: newX, y: newY })
    moveCount.current += 1
  }, [])

  const handleNoInteraction = useCallback(() => {
    if (noDisabled) return
    if (moveCount.current < 3) {
      moveNoButton()
    } else if (!noClicked) {
      setNoClicked(true)
      setShowPopup(true)
    }
  }, [moveNoButton, noDisabled, noClicked])

  const handlePopupClose = useCallback(() => {
    setShowPopup(false)
    setNoDisabled(true)
  }, [])

  // Touch move handler for the no button area
  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (noDisabled) return
      e.preventDefault()
      if (moveCount.current < 3) {
        moveNoButton()
      }
    },
    [moveNoButton, noDisabled]
  )

  return (
    <motion.div
      ref={containerRef}
      className="flex min-h-dvh flex-col items-center justify-center gap-8 px-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/20"
      >
        <Heart className="h-8 w-8 text-primary" fill="hsl(340 82% 52%)" />
      </motion.div>

      <motion.h1
        className="text-center font-script text-3xl text-foreground text-balance"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        Will you be my date this Valentine?
      </motion.h1>

      <div className="flex w-full max-w-xs flex-col gap-4 pt-4">
        <motion.button
          onClick={onYes}
          className="animate-pulse-glow w-full rounded-xl bg-primary py-4 text-lg font-semibold text-primary-foreground transition-all active:scale-95"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.4 }}
          whileTap={{ scale: 0.95 }}
        >
          Obviously YES
        </motion.button>

        <motion.div
          className="relative flex items-center justify-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.4 }}
          style={{ minHeight: 56 }}
        >
          <motion.button
            onTouchStart={handleNoInteraction}
            onMouseEnter={handleNoInteraction}
            onClick={handleNoInteraction}
            onTouchMove={handleTouchMove}
            animate={{
              x: noButtonPosition.x,
              y: noButtonPosition.y,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            disabled={noDisabled}
            className={`rounded-xl border border-border px-8 py-3.5 text-sm font-medium transition-all ${
              noDisabled
                ? "cursor-not-allowed opacity-30 line-through"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {"Still not sure"}
          </motion.button>
        </motion.div>
      </div>

      <PopupModal
        isOpen={showPopup}
        onClose={handlePopupClose}
        title="Error"
        message="That's not even an option. Try again My Love!"
        type="error"
      />
    </motion.div>
  )
}
