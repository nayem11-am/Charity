import Image from 'next/image';
import Link from 'next/link';
import Container from '@/components/layout/Container';
import { programDetails } from '@/data/programs';
import { generatePageMetadata } from '@/lib/metadata';
import { Ear, Users, BarChart3, RefreshCw } from 'lucide-react';

export const metadata = generatePageMetadata({
  title: 'What We Do',
  description:
    "Explore how Hope Foundation works across education, health, nutrition, shelter, emergencies, and community resilience to transform children's lives.",
  path: '/our-work',
});

const approach = [
  {
    icon: Ear,
    title: 'We Listen First',
    desc: 'Before we act, we ask. Children, families, and community leaders guide every program we build.',
    iconBg: '#fef3c7',
    iconColor: '#d97706',
  },
  {
    icon: Users,
    title: 'We Partner Locally',
    desc: 'We work hand-in-hand with local organisations, governments, and volunteers - never imposing outside solutions.',
    iconBg: '#dbeafe',
    iconColor: '#2563eb',
  },
  {
    icon: BarChart3,
    title: 'We Measure Impact',
    desc: 'Every initiative is tracked against outcomes. 85 cents of every dollar goes directly to programs.',
    iconBg: '#d1fae5',
    iconColor: '#059669',
  },
  {
    icon: RefreshCw,
    title: 'We Adapt & Improve',
    desc: 'Circumstances change. We evolve our methods constantly, driven by data and the voices of those we serve.',
    iconBg: '#e0e7ff',
    iconColor: '#4f46e5',
  },
];

export default function OurWorkPage() {
  return (
    <>
      <section className="work-hero section" aria-label="What We Do hero">
        <Container className="work-hero__inner">
          <div className="work-hero__copy">
            <div className="work-hero__label">What We Do</div>
            <h1 className="work-hero__title">
              We Work Together With Our Partners,
              <br />
              Children &amp; Their Communities
            </h1>
            <p className="work-hero__sub">to transform lives.</p>
          </div>

          <div className="work-hero__frame">
            <Image
              src={encodeURI('/images/what we do.webp')}
              alt="Children and community workers collaborating"
              fill
              priority
              className="work-hero__img"
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={85}
            />
          </div>
        </Container>
      </section>

      <section className="work-mission section">
        <Container>
          <div className="work-mission__inner">
            <div className="work-mission__accent" aria-hidden="true" />
            <div className="work-mission__text">
              <h2 className="work-mission__title">
                We go to remote corners, villages, and cities where it&apos;s really tough to be a child.
              </h2>
              <p className="work-mission__body">
                We ask children, their families, and communities what they need to be healthy, safe, and
                learning. We listen to their experiences, their insights, and their ideas.
              </p>
              <p className="work-mission__body work-mission__body--highlight">
                Together, we work hand in hand to adapt and create new solutions for children facing
                hardship - now and in the future.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="work-programs" aria-label="Program areas">
        <div className="work-programs__grid">
          {programDetails.map((prog) => (
            <Link
              key={prog.id}
              href={`/our-work/${prog.id}`}
              className="work-program-card"
              aria-label={`Learn about ${prog.label}`}
              >
                <Image
                  src={prog.image}
                  alt={prog.imageAlt}
                  fill
                className="work-program-card__img"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  quality={80}
                />
                <div className="work-program-card__overlay" />
                <div className="work-program-card__label">
                  <span>{prog.label}</span>
                  <span className="work-program-card__arrow">&rsaquo;</span>
                </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section section--alt">
        <Container>
          <div className="approach-hdr">
            <p className="approach-hdr__eyebrow">Our Methodology</p>
            <h2 className="approach-hdr__title">A Child-Rights Approach</h2>
            <p className="approach-hdr__desc">
              Since our founding we have been committed to ensuring children&apos;s rights are recognised at
              every level - from local communities to international policy. We promote change from the
              ground up, engaging children, their families, and their communities. Together we work with
              local governments and organisations to ensure their rights are on the agenda.
            </p>
          </div>

          <div className="approach-grid">
            {approach.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="approach-card">
                  <div className="approach-card__top">
                    <div
                      className="approach-card__icon"
                      style={{ background: item.iconBg, color: item.iconColor }}
                    >
                      <Icon size={22} strokeWidth={2} />
                    </div>
                    <span className="approach-card__num">0{idx + 1}</span>
                  </div>
                  <h3 className="approach-card__title">{item.title}</h3>
                  <p className="approach-card__desc">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="approach-cta">
            <Link href="/donate" className="btn btn--primary btn--lg">
              Support Our Work
            </Link>
            <Link href="/stories" className="btn btn--outline btn--lg">
              Read Success Stories
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
