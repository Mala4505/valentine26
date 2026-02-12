"use client"

import { motion } from "framer-motion"
import { Gift, Sparkles } from "lucide-react"

interface SurprisePopupProps {
  onOpen: () => void
}

export function SurprisePopup({ onOpen }: SurprisePopupProps) {
  return (
    <motion.div
      className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="relative flex w-full max-w-sm flex-col items-center gap-6 rounded-2xl border border-border bg-card p-8 shadow-2xl"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
      >
        <motion.div
          className="absolute -top-1 -right-1"
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Sparkles className="h-6 w-6 text-accent" />
        </motion.div>

        <motion.div
          className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/15"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Gift className="h-10 w-10 text-primary" />
        </motion.div>

        <div className="flex flex-col items-center gap-2">
          <motion.h2
            className="font-script text-2xl text-foreground"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            New Surprise Unlocked
          </motion.h2>
          <motion.p
            className="text-center text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            {"You've earned something special. Ready to see it?"}
          </motion.p>
        </div>

        <motion.button
          onClick={onOpen}
          className="animate-pulse-glow w-full rounded-xl bg-primary py-4 text-lg font-semibold text-primary-foreground transition-all active:scale-95"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.4 }}
          whileTap={{ scale: 0.95 }}
        >
          Open
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
