"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Heart, Calendar } from "lucide-react"

function getNextValentine(): Date {
  const now = new Date()
  const year = now.getFullYear()
  const valentine = new Date(year, 1, 14, 0, 0, 0, 0)
  if (now > valentine) {
    return new Date(year + 1, 1, 14, 0, 0, 0, 0)
  }
  return valentine
}

function getTimeLeft(target: Date) {
  const now = new Date()
  const diff = target.getTime() - now.getTime()

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isToday: true }
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isToday: false,
  }
}

interface TimeBlockProps {
  value: number
  label: string
  delay: number
}

function TimeBlock({ value, label, delay }: TimeBlockProps) {
  return (
    <motion.div
      className="flex flex-col items-center gap-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
    >
      <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl border border-border bg-card shadow-lg">
        <motion.span
          key={value}
          className="text-2xl sm:text-3xl font-bold tabular-nums"
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          {String(value).padStart(2, "0")}
        </motion.span>
      </div>

      <span className="text-[10px] sm:text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
    </motion.div>
  )
}

export function CountdownPage() {
  const [target] = useState(getNextValentine)
  const [time, setTime] = useState(getTimeLeft(target))

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getTimeLeft(target))
    }, 1000)

    return () => clearInterval(interval)
  }, [target])

  return (
    <motion.div
      className="flex min-h-screen flex-col px-4 overflow-x-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >

      {/* CENTER CONTENT */}
      <div className="flex flex-1 flex-col items-center justify-center gap-6">

        {/* Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-primary/20"
        >
          <Calendar className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
        </motion.div>

        {/* Title */}
        <motion.div
          className="flex flex-col items-center gap-2 text-center"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h1 className="font-script text-2xl sm:text-3xl">
            {time.isToday
              ? "Happy Valentine's Day!"
              : "Countdown to Valentine's Day"}
          </h1>

          <p className="text-xs sm:text-sm text-muted-foreground">
            February 14, {target.getFullYear()}
          </p>
        </motion.div>

        {/* Countdown or Celebration */}
        {time.isToday ? (
          <motion.div
            className="flex flex-col items-center gap-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.6 }}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Heart
                className="h-20 w-20 sm:h-24 sm:w-24 text-primary"
                fill="hsl(340 82% 52%)"
                style={{
                  filter:
                    "drop-shadow(0 0 25px hsl(340 82% 52% / 0.6))",
                }}
              />
            </motion.div>

            <p className="font-script text-lg sm:text-xl text-primary">
              Today is our day!
            </p>
          </motion.div>
        ) : (
          <div className="flex flex-wrap justify-center items-center gap-3 max-w-sm">
            <TimeBlock value={time.days} label="Days" delay={0.6} />
            <Colon />
            <TimeBlock value={time.hours} label="Hours" delay={0.7} />
            <Colon />
            <TimeBlock value={time.minutes} label="Min" delay={0.8} />
            <Colon />
            <TimeBlock value={time.seconds} label="Sec" delay={0.9} />
          </div>
        )}

        {/* Message */}
        <motion.p
          className="max-w-xs text-center text-sm text-muted-foreground leading-relaxed whitespace-pre-line"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
{`Every second brings us closer. I can't wait to be with you.

There is a surprise for you... STAY TUNED!`}
        </motion.p>

      </div>

      {/* BOTTOM SIGNATURE */}
      <motion.div
        className="pb-8 flex flex-col items-center gap-4 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-xs text-muted-foreground">
          From your admirer and your date,
        </span>

        <span className="text-xs text-muted-foreground flex items-center gap-2">
          Aliasger
          <Heart
            className="h-3 w-3 text-primary"
            fill="hsl(340 82% 52%)"
          />
        </span>
      </motion.div>

    </motion.div>
  )
}

function Colon() {
  return (
    <motion.span
      className="text-xl sm:text-2xl font-bold text-muted-foreground"
      animate={{ opacity: [1, 0.3, 1] }}
      transition={{ duration: 1, repeat: Infinity }}
    >
      :
    </motion.span>
  )
}
