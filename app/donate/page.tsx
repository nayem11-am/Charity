import Container from '@/components/layout/Container';
import DonationTierCard from '@/components/cards/DonationTierCard';
import DonateForm from '@/components/common/DonateForm';
import SectionHeading from '@/components/ui/SectionHeading';
import { donationTiers } from '@/data/donation';
import { generatePageMetadata } from '@/lib/metadata';

export const metadata = generatePageMetadata({
  title: 'Donate',
  description:
    'Make a tax-deductible donation to Hope Foundation. Your gift provides education, nutrition, and healthcare to children in need.',
  path: '/donate',
});

export default function DonatePage() {
  return (
    <>
      <section className="page-header">
        <Container>
          <h1 className="page-header__title">Make a Donation</h1>
          <p className="page-header__subtitle">
            Your generosity transforms lives. Choose a giving level or enter a custom amount below.
          </p>
        </Container>
      </section>

      {/* Tiers */}
      <section className="section">
        <Container>
          <SectionHeading
            title="Choose Your Impact"
            subtitle="Every tier makes a measurable difference in a child's life."
          />
          <div className="donation-tiers__grid">
            {donationTiers.map((tier) => (
              <DonationTierCard key={tier.id} tier={tier} />
            ))}
          </div>
        </Container>
      </section>

      {/* Form */}
      <section className="section section--alt">
        <Container>
          <div style={{ maxWidth: 520, margin: '0 auto' }}>
            <SectionHeading
              title="Quick Donate"
              subtitle="Prefer to donate directly? Use the form below."
            />
            <DonateForm />
          </div>
        </Container>
      </section>
    </>
  );
}
