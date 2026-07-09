import Link from 'next/link';
import Container from '@/components/layout/Container';
import FAQAccordion from '@/components/common/FAQAccordion';
import { faqs } from '@/data/faq';
import { generatePageMetadata } from '@/lib/metadata';

export const metadata = generatePageMetadata({
  title: 'FAQ',
  description:
    'Frequently asked questions about Hope Foundation â€” donations, sponsorships, volunteering, transparency, and more.',
  path: '/faq',
});

const quickTopics = [
  { title: 'Donations', body: 'How gifts are used and how to give securely.' },
  { title: 'Sponsorship', body: 'What sponsorship supports and how updates work.' },
  { title: 'Volunteering', body: 'Ways to help with skills, time, or partnerships.' },
];

export default function FAQPage() {
  return (
    <>
      <section className="work-hero faq-hero section" aria-label="FAQ hero">
        <Container className="work-hero__inner">
          <div className="work-hero__copy">
            <div className="work-hero__label">FAQ</div>
            <h1 className="work-hero__title">
              Frequently Asked,
              <br />
              Clearly Answered
            </h1>
            <p className="work-hero__sub">
              Everything you need to know about donating, sponsoring, volunteering, and how the
              foundation works.
            </p>
          </div>

          <div
            style={{
              borderRadius: 'var(--radius-xl)',
              border: '1px solid rgba(0,0,0,.06)',
              background: 'var(--bg)',
              boxShadow: 'var(--shadow-lg)',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            <p
              style={{
                fontSize: '.72rem',
                fontWeight: 800,
                letterSpacing: '.14em',
                textTransform: 'uppercase',
                color: 'var(--gold-600)',
              }}
            >
              Quick Topics
            </p>
            {quickTopics.map((item) => (
              <div
                key={item.title}
                style={{
                  paddingBottom: '1rem',
                  borderBottom: '1px solid var(--neutral-200)',
                }}
              >
                <h2 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '.35rem' }}>{item.title}</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '.9rem', lineHeight: 1.7, margin: 0 }}>
                  {item.body}
                </p>
              </div>
            ))}
            <Link href="/contact" className="btn btn--outline">
              Contact Us
            </Link>
          </div>
        </Container>
      </section>

      <section className="work-mission faq-mission section">
        <Container>
          <div className="work-mission__inner">
            <div className="work-mission__accent" aria-hidden="true" />
            <div className="work-mission__text">
              <h2 className="work-mission__title">Common Questions</h2>
              <p className="work-mission__body">
                If you still can&apos;t find what you&apos;re looking for, contact us and we&apos;ll help
                directly.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section faq-list-section">
        <Container>
          <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <FAQAccordion faqs={faqs} />
          </div>
        </Container>
      </section>
    </>
  );
}
