"use client"

import { useState, useCallback } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { FloatingHearts } from "@/components/floating-hearts"
import { IntroScene } from "@/components/scenes/intro-scene"
import { QuestionOne } from "@/components/scenes/question-one"
import { QuestionTwo } from "@/components/scenes/question-two"
import { Celebration } from "@/components/scenes/celebration"
import { SurprisePopup } from "@/components/scenes/surprise-popup"
import { LockScreen } from "@/components/scenes/lock-screen"
import { CountdownPage } from "@/components/scenes/countdown-page"

type Scene =
  | "intro"
  | "question1"
  | "question2"
  | "celebration"
  | "surprise"
  | "lock"
  | "countdown"

const sceneTransition = {
  initial: { opacity: 0, y: 20, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -20, scale: 0.98 },
  transition: { duration: 0.5, ease: "easeInOut" as const },
}

export default function Home() {
  const [scene, setScene] = useState<Scene>("intro")

  const goTo = useCallback((next: Scene) => {
    setScene(next)
  }, [])

  return (
    <main className="relative min-h-dvh overflow-hidden bg-background">
      <FloatingHearts />

      <AnimatePresence mode="wait">
        {scene === "intro" && (
          <motion.div key="intro" {...sceneTransition}>
            <IntroScene onComplete={() => goTo("question1")} />
          </motion.div>
        )}

        {scene === "question1" && (
          <motion.div key="q1" {...sceneTransition}>
            <QuestionOne onYes={() => goTo("question2")} />
          </motion.div>
        )}

        {scene === "question2" && (
          <motion.div key="q2" {...sceneTransition}>
            <QuestionTwo onYes={() => goTo("celebration")} />
          </motion.div>
        )}

        {scene === "celebration" && (
          <motion.div key="celebration" {...sceneTransition}>
            <Celebration onComplete={() => goTo("surprise")} />
          </motion.div>
        )}

        {scene === "surprise" && (
          <motion.div key="surprise" {...sceneTransition}>
            <SurprisePopup onOpen={() => goTo("lock")} />
          </motion.div>
        )}

        {scene === "lock" && (
          <motion.div key="lock" {...sceneTransition}>
            <LockScreen onUnlock={() => goTo("countdown")} />
          </motion.div>
        )}

        {scene === "countdown" && (
          <motion.div key="countdown" {...sceneTransition}>
            <CountdownPage />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
