import Image from 'next/image'
import Link from 'next/link'
import profile from '@/data/profile.json'
import styles from '@/styles/sections/ProjectsSection.module.css'

const PROGRAMS = profile.projects

export default function ProjectsSection() {
  return (
    <section id="programs" className={styles.section} aria-labelledby="programs-heading">
      <div className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Training at Yoddha</p>
          <h1 id="programs-heading" className={styles.heading}>Our Programs</h1>
        </div>
        <p className={styles.intro}>
          Choose a discipline and explore the training topics, approach, and progressions built for every level.
        </p>
      </div>

      <div className={styles.grid}>
        {PROGRAMS.map((program, index) => (
          <Link
            key={program.slug}
            href={`/programs/${program.slug}`}
            className={styles.card}
            aria-label={`Explore ${program.title}`}
          >
            <span className={styles.logoFrame}>
              <Image
                src={program.logo}
                alt={`${program.title} program logo`}
                fill
                unoptimized
                sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 20vw"
                className={styles.logo}
                priority={index < 5}
              />
            </span>
            <span className={styles.cardLabel}>
              <span className={styles.cardTitle}>{program.title}</span>
              <span className={styles.cardType}>{program.type}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
