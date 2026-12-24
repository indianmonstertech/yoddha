'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from '@/lib/gsap'
import { FaGithub, FaLinkedinIn, FaMedium, FaInstagram, FaYoutube } from 'react-icons/fa'

import profile from '@/data/profile.json'
import styles from '@/styles/sections/AboutSection.module.css'

const ICON_MAP = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  Medium: FaMedium,
  Instagram: FaInstagram,
  YouTube: FaYoutube,
}

const SOCIALS = profile.socials
  .map(social => ({
    Icon: ICON_MAP[social.label],
    href: social.href,
    label: social.label,
  }))
  .filter(social => social.Icon)

export default function AboutSection() {
  const sectionRef = useRef(null)
  const photoRef = useRef(null)
  const contentRef = useRef(null)
  const socialsRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    const scroller = document.querySelector('main')
    if (!section || !scroller) return

    let isActive = false

    function resetAnimation() {
      gsap.killTweensOf([photoRef.current, contentRef.current])
      gsap.set(photoRef.current, { opacity: 0, x: -40 })
      gsap.set(contentRef.current, { opacity: 0, y: 30 })
      gsap.set(socialsRef.current?.querySelectorAll('a') ?? [], { opacity: 0, y: 12 })
    }

    function playAnimation() {
      resetAnimation()
      gsap.to(photoRef.current, {
        opacity: 1,
        x: 0,
        duration: 0.85,
        ease: 'power3.out',
      })
      gsap.to(contentRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: 'power3.out',
        delay: 0.12,
      })
      gsap.to(socialsRef.current?.querySelectorAll('a') ?? [], {
        opacity: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
        delay: 0.48,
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
    <section ref={sectionRef} className={styles.section}>
      <div ref={photoRef} className={styles.photoCol}>
        <div className={styles.photoFrame}>
          <Image
            src="/assets/about.png"
            alt={profile.name.full}
            fill
            quality={100}
            sizes="(min-width: 768px) 42vw, 100vw"
            className={styles.photoImg}
          />
        </div>

        <div ref={socialsRef} className={styles.socials}>
          {SOCIALS.map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={styles.socialLink}
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>

      <div ref={contentRef} className={styles.content}>
        <p className={styles.label}>{profile.about.label}</p>
        <h2 className={styles.heading}>{profile.about.heading}</h2>
        <p className={styles.subheading}>{profile.about.subheading}</p>

        <div className={styles.skills}>
          {profile.skills.map(skill => (
            <span key={skill} className={styles.skill}>{skill}</span>
          ))}
        </div>

        <p className={styles.bio}>{profile.bio}</p>
      </div>
    </section>
  )
}
