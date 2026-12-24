'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'

import profile from '@/data/profile.json'
import styles from '@/styles/sections/OurTeamSection.module.css'

const TEAM = profile.team

export default function OurTeamSection() {
  const sectionRef = useRef(null)
  const cardRefs = useRef([])
  const timelineRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const scroller = document.querySelector('main')
    if (!section || !scroller) return

    let isActive = false

    function resetAnimation() {
      gsap.killTweensOf([timelineRef.current, ...cardRefs.current])
      gsap.set(timelineRef.current, { scaleX: 0, transformOrigin: 'left center' })
      gsap.set(cardRefs.current, { opacity: 0, y: 28 })
    }

    function playAnimation() {
      resetAnimation()
      gsap.to(timelineRef.current, {
        scaleX: 1,
        duration: 0.8,
        ease: 'power2.inOut',
      })
      gsap.to(cardRefs.current, {
        opacity: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.18,
      })
    }

    function onScroll() {
      const inRange =
        Math.abs(scroller.scrollTop - section.offsetTop) <
        window.innerHeight * 0.5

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
    return () => scroller.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="team-heading">
      <div className={styles.glow} aria-hidden />

      <header className={styles.header}>
        <div>
          <p className={styles.label}>{TEAM.label}</p>
          <h2 id="team-heading" className={styles.heading}>{TEAM.heading}</h2>
        </div>
        <p className={styles.intro}>{TEAM.intro}</p>
      </header>

      <div ref={timelineRef} className={styles.divider} aria-hidden />

      <div className={styles.grid}>
        {TEAM.coaches.map((coach, index) => (
          <article
            key={coach.id}
            ref={element => { cardRefs.current[index] = element }}
            className={styles.card}
          >
            <div className={styles.cardTop}>
              <span className={styles.avatar} aria-hidden>{coach.initials}</span>
              <span className={styles.index}>0{index + 1}</span>
            </div>

            <div className={styles.cardBody}>
              <h3 className={styles.name}>{coach.name}</h3>
              {coach.role && <p className={styles.role}>{coach.role}</p>}
              <p className={styles.specialty}>{coach.specialty}</p>
              <p className={styles.profile}>{coach.profile}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
