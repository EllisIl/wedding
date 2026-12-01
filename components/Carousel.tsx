
'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { m, AnimatePresence, LazyMotion, domAnimation } from 'framer-motion'

const basePath = process.env.NODE_ENV === 'production'
  ? '/wedding'
  : ''

const scenarios = [
  {
    image: `${basePath}/images/carousel/profile.jpg`
  },
  {
    image: `${basePath}/images/carousel/meadow.jpg`
  },
  {
    image: `${basePath}/images/carousel/portrait.jpg`
  }
]

const bgVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 50 : -50,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir < 0 ? 50 : -50,
    opacity: 0,
  }),
}

export function Carousel() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1)
      setIndex((prev) => (prev + 1) % scenarios.length)
    }, 7000)

    return () => clearInterval(interval)
  }, [])

  return (
    <LazyMotion features={domAnimation}>
      <div className="relative mx-auto min-h-[450px] md:min-h-[600px] max-w-5xl overflow-hidden shadow-xl bg-gray-900">

        <AnimatePresence
          initial={false}
          custom={direction}
          mode="sync"
        >
          <m.div
            key={index}
            custom={direction}
            variants={bgVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 1, ease: 'easeOut' }}
            className="absolute inset-0 z-0 block will-change-transform"
          >
            <Image
              src={scenarios[index].image}
              alt="James and Amy"
              fill
              priority={index === 0}
              sizes="(max-width: 768px) 100vw, 80vw"
              className="object-cover"
            />
          </m.div>
        </AnimatePresence>

      </div>
    </LazyMotion>
  )
}
