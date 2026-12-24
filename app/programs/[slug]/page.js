import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { FiArrowLeft, FiArrowUpRight } from 'react-icons/fi'

import profile from '@/data/profile.json'
import { SITE_URL } from '@/lib/siteConfig'
import styles from '@/styles/pages/ProgramDetail.module.css'

const PROGRAMS = profile.projects

function getProgram(slug) {
  return PROGRAMS.find(program => program.slug === slug)
}

export function generateStaticParams() {
  return PROGRAMS.map(program => ({ slug: program.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const program = getProgram(slug)
  if (!program) return {}

  return {
    title: program.title,
    description: program.desc,
    alternates: {
      canonical: `${SITE_URL}/programs/${program.slug}`,
    },
    openGraph: {
      title: `${program.title} | YODDHA`,
      description: program.desc,
      url: `${SITE_URL}/programs/${program.slug}`,
      images: [program.image],
    },
  }
}

export default async function ProgramPage({ params }) {
  const { slug } = await params
  const program = getProgram(slug)
  if (!program) notFound()

  const whatsappUrl = `https://wa.me/${profile.phone.replace(/\D/g, '')}`

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/" className={styles.brand} aria-label="Yoddha home">
          {profile.name.full}
        </Link>
        <Link href="/" className={styles.backLink}>
          <FiArrowLeft aria-hidden />
          Back to home
        </Link>
      </header>

      <article className={styles.hero}>
        <div className={styles.imageFrame}>
          <Image
            src={program.image}
            alt={program.title}
            fill
            priority
            unoptimized
            sizes="(max-width: 767px) 100vw, 55vw"
            className={styles.image}
          />
          <div className={styles.imageShade} aria-hidden />
          <span className={styles.imageLabel}>{program.type}</span>
        </div>

        <div className={styles.content}>
          <p className={styles.eyebrow}>Yoddha training program</p>
          <h1 className={styles.title}>{program.title}</h1>
          <p className={styles.subtitle}>{program.subtitle}</p>
          <p className={styles.description}>{program.desc}</p>

          <div className={styles.topicsBlock}>
            <h2 className={styles.topicsHeading}>What you will train</h2>
            <ul className={styles.topics}>
              {program.topics.map((topic, index) => (
                <li key={topic} className={styles.topic}>
                  <span>0{index + 1}</span>
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cta}
          >
            Start this program
            <FiArrowUpRight aria-hidden />
          </a>
        </div>
      </article>
    </main>
  )
}
