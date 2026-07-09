import Container from '@/components/layout/Container';
import { CONTACT_INFO } from '@/lib/constants';
import { generatePageMetadata } from '@/lib/metadata';

export const metadata = generatePageMetadata({
  title: 'Contact Us',
  description:
    'Get in touch with Hope Foundation. Find our phone number, email address, office location, and working hours.',
  path: '/contact',
});

const contactItems = [
  {
    label: 'Phone',
    value: CONTACT_INFO.phone,
    href: `tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`,
  },
  {
    label: 'Email',
    value: CONTACT_INFO.email,
    href: `mailto:${CONTACT_INFO.email}`,
  },
  {
    label: 'Office Address',
    value: CONTACT_INFO.address,
    href: `https://maps.google.com/?q=${encodeURIComponent(CONTACT_INFO.address)}`,
  },
  {
    label: 'Office Hours',
    value: CONTACT_INFO.hours,
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="work-hero contact-hero section" aria-label="Contact hero">
        <Container className="work-hero__inner">
          <div className="work-hero__copy">
            <div className="work-hero__label">Contact</div>
            <h1 className="work-hero__title">
              Get In Touch,
              <br />
              We&apos;re Here To Help
            </h1>
            <p className="work-hero__sub">
              Reach out through phone, email, or in person. We&apos;re always glad to hear from you.
            </p>
          </div>

          <div className="contact-hero-card">
            {contactItems.map((item) => (
              <div key={item.label} className="contact-hero-card__item">
                <p className="contact-hero-card__label">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="contact-hero-card__value">
                    {item.value}
                  </a>
                ) : (
                  <p className="contact-hero-card__value">{item.value}</p>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
