'use client'

import { useEffect, useRef } from 'react'
import { FaQuoteLeft } from 'react-icons/fa'
import { gsap } from '@/lib/gsap'
import profile from '@/data/profile.json'
import styles from '@/styles/sections/YoddhaAchivers.module.css'

const TESTIMONIALS = profile.testimonials

function getInitials(name) {
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function YoddhaAchivers() {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)
  const cardRefs = useRef([])
  const tlRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const scroller = document.querySelector('main')
    if (!section || !scroller) return

    let isActive = false

    function resetAnimation() {
      tlRef.current?.kill()
      gsap.set(lineRef.current, { scaleX: 0, transformOrigin: 'left center' })
      cardRefs.current.forEach(card => {
        if (card) gsap.set(card, { opacity: 0, y: 36 })
      })
    }

    function playAnimation() {
      resetAnimation()
      const timeline = gsap.timeline()
      tlRef.current = timeline

      timeline
        .to(lineRef.current, { scaleX: 1, duration: 0.9, ease: 'power2.inOut' })
        .to(cardRefs.current, {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.14,
          ease: 'power3.out',
        }, 0.18)
    }

    function onScroll() {
      const inRange = Math.abs(scroller.scrollTop - section.offsetTop) < window.innerHeight * 0.5
      if (inRange && !isActive) {
        isActive = true
        playAnimation()
      } else if (!inRange && isActive) {
        isActive = false
        resetAnimation()
      }
    }

    resetAnimation()
    scroller.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      scroller.removeEventListener('scroll', onScroll)
      tlRef.current?.kill()
    }
  }, [])

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="achievers-heading">
      <div className={styles.glow} aria-hidden />

      <header className={styles.header}>
        <div>
          <p className={styles.label}>Yoddha Achievers</p>
          <h2 id="achievers-heading" className={styles.heading}>
           YODDHA ACHIVERS
            <br />
           
          </h2>
        </div>
        <p className={styles.intro}>
          Real stories from people who trained with purpose, stayed consistent,
          and transformed their performance.
        </p>
      </header>

      <div ref={lineRef} className={styles.divider} aria-hidden />

      <div className={styles.grid}>
        {TESTIMONIALS.map((testimonial, index) => (
          <article
            key={testimonial.id}
            ref={element => { cardRefs.current[index] = element }}
            className={styles.card}
          >
            <div className={styles.cardTop}>
              <FaQuoteLeft className={styles.quoteIcon} aria-hidden />
              <span className={styles.index}>0{index + 1}</span>
            </div>

            <blockquote className={styles.quote}>
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>

            <div className={styles.person}>
              <span className={styles.avatar} aria-hidden>
                {getInitials(testimonial.name)}
              </span>
              <div>
                <h3 className={styles.name}>{testimonial.name}</h3>
                <p className={styles.program}>{testimonial.program}</p>
              </div>
              <span className={styles.result}>{testimonial.result}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}