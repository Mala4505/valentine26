"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Heart } from "lucide-react"
import { PopupModal } from "@/components/popup-modal"

interface QuestionTwoProps {
  onYes: () => void
}

export function QuestionTwo({ onYes }: QuestionTwoProps) {
  const [showPopup, setShowPopup] = useState(false)
  const [noAttempts, setNoAttempts] = useState(0)

  const messages = [
    "Error: Too late for you to say No. Just say yesss!",
    "Still no? Are you sure? Because I'm not giving up.",
    "Okay this is getting embarrassing... for you. Just say yes!",
    "I can do this all day. Can you?",
    "Last chance... just kidding, there IS no last chance. Say yes!",
  ]

  const handleNo = () => {
    setShowPopup(true)
    setNoAttempts((prev) => Math.min(prev + 1, messages.length - 1))
  }

  return (
    <motion.div
      className="flex min-h-dvh flex-col items-center justify-center gap-8 px-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="flex gap-2"
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -8, 0] }}
            transition={{ delay: 0.3 + i * 0.15, duration: 1.5, repeat: Infinity }}
          >
            <Heart
              className="h-6 w-6 text-primary"
              fill="hsl(340 82% 52%)"
            />
          </motion.div>
        ))}
      </motion.div>

      <motion.h1
        className="text-center font-script text-3xl text-foreground text-balance"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        Will you be mine forever?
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
          Yes, of course!
        </motion.button>

        <motion.button
          onClick={handleNo}
          className="w-full rounded-xl border border-border py-3.5 text-sm font-medium text-muted-foreground transition-all active:scale-95 hover:text-foreground"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.4 }}
          whileTap={{ scale: 0.95 }}
        >
          No, sorry.
        </motion.button>
      </div>

      <PopupModal
        isOpen={showPopup}
        onClose={() => setShowPopup(false)}
        title="Error"
        message={messages[noAttempts]}
        type="error"
      />
    </motion.div>
  )
}
