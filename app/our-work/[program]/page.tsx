import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Container from '@/components/layout/Container';
import { getProgramById, getAllProgramIds, programDetails } from '@/data/programs';
import { generatePageMetadata } from '@/lib/metadata';
import { HeartHandshake, CheckCircle } from 'lucide-react';

interface PageProps {
  params: Promise<{ program: string }>;
}

export async function generateStaticParams() {
  return getAllProgramIds().map((id) => ({ program: id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { program } = await params;
  const prog = getProgramById(program);
  if (!prog) return {};
  return generatePageMetadata({
    title: prog.label,
    description: prog.intro,
    path: `/our-work/${prog.id}`,
  });
}

export default async function ProgramPage({ params }: PageProps) {
  const { program } = await params;
  const prog = getProgramById(program);
  if (!prog) notFound();

  /* ── Related programs (other 5) ── */
  const related = programDetails.filter((p) => p.id !== prog.id).slice(0, 3);

  return (
    <>
      {/* ── Page Hero ─────────────────────────────────── */}
      <section className="prog-hero" aria-label={`${prog.label} hero`}>
        <div className="prog-hero__media">
          <Image
            src={prog.image}
            alt={prog.imageAlt}
            fill
            priority
            className="prog-hero__img"
            sizes="100vw"
            quality={85}
          />
          <div className="prog-hero__overlay" />
        </div>
        <Container className="prog-hero__content">
          <div className="prog-hero__eyebrow">What We Do</div>
          <h1 className="prog-hero__title">{prog.label}</h1>
          <p className="prog-hero__tagline">{prog.tagline}</p>
        </Container>
      </section>

      {/* ── Stats Bar ─────────────────────────────────── */}
      <div className="prog-stats-bar">
        <Container>
          <div className="prog-stats-bar__inner">
            {prog.stats.map((s) => (
              <div key={s.label} className="prog-stats-bar__item">
                <span className="prog-stats-bar__value">{s.value}</span>
                <span className="prog-stats-bar__label">{s.label}</span>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* ── Main Layout (Asymmetric Two-Column Split) ── */}
      <section className="section">
        <Container>
          <div className="prog-grid">
            {/* Left: Key details & narrative */}
            <div className="prog-grid__narrative">
              <p className="prog-lead-intro">{prog.intro}</p>
              <div className="prog-rich-text">
                <p>{prog.body}</p>
              </div>

              {/* What We Do Cards */}
              <div className="prog-action-box">
                <div className="prog-action-box__header">
                  <HeartHandshake className="prog-action-box__icon" size={20} />
                  <h2 className="prog-action-box__title">Key Program Deliverables</h2>
                </div>
                <div className="prog-deliverables-grid">
                  {prog.activities.map((act) => (
                    <div key={act} className="prog-deliverable-card">
                      <CheckCircle className="prog-deliverable-card__check" size={16} />
                      <p className="prog-deliverable-card__text">{act}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Sticky image & floating quote card */}
            <div className="prog-grid__media-col">
              <div className="prog-sticky-media">
                <div className="prog-media-wrap">
                  <Image
                    src={prog.image}
                    alt={prog.imageAlt}
                    width={520}
                    height={380}
                    className="prog-media-wrap__img"
                    sizes="(max-width: 1024px) 100vw, 520px"
                    quality={85}
                  />
                </div>
                <div className="prog-floating-quote">
                  <div className="prog-floating-quote__mark">&ldquo;</div>
                  <p className="prog-floating-quote__text">
                    Every child we reach reminds us why this work matters. The change we see in communities is what drives us forward.
                  </p>
                  <p className="prog-floating-quote__author">— Hope Foundation Team</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── CTA Banner ────────────────────────────────── */}
      <section className="section section--accent" style={{ paddingBlock: '4rem' }}>
        <Container>
          <div className="prog-cta-banner">
            <h2 className="prog-cta-banner__title">Make a difference in {prog.label}</h2>
            <p className="prog-cta-banner__desc">
              Your donation directly funds this program — reaching more children, every month.
            </p>
            <div className="prog-cta-banner__actions">
              <Link href="/donate" className="btn btn--primary btn--lg">Donate Now</Link>
              <Link href="/stories" className="btn btn--outline btn--lg" style={{ borderColor: 'rgba(255,255,255,0.4)', color: '#fff' }}>Read Impact Stories</Link>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Related Programs ────────────────────────────── */}
      <section className="section section--alt">
        <Container>
          <h2 className="prog-related__heading">Explore Our Other Programs</h2>
          <div className="prog-related__grid">
            {related.map((rel) => (
              <Link key={rel.id} href={`/our-work/${rel.id}`} className="prog-related-card">
                <div className="prog-related-card__image-wrap">
                  <Image
                    src={rel.image}
                    alt={rel.label}
                    fill
                    className="prog-related-card__image"
                    sizes="(max-width: 640px) 100vw, 33vw"
                    quality={75}
                  />
                  <div className="prog-related-card__overlay" />
                </div>
                <div className="prog-related-card__body">
                  <h3 className="prog-related-card__title">{rel.label}</h3>
                  <p className="prog-related-card__tagline">{rel.tagline}</p>
                  <span className="prog-related-card__link">Learn more →</span>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link href="/our-work" className="btn btn--outline">← Back to What We Do</Link>
          </div>
        </Container>
      </section>
    </>
  );
}
