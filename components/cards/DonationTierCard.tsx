import Link from 'next/link';
import type { DonationTier } from '@/types';
import { formatCurrency } from '@/lib/utils';

interface DonationTierCardProps {
  tier: DonationTier;
}

export default function DonationTierCard({ tier }: DonationTierCardProps) {
  return (
    <div className={`donation-tier-card ${tier.popular ? 'donation-tier-card--popular' : ''}`}>
      {tier.popular && (
        <div className="donation-tier-card__badge">Most Popular</div>
      )}

      <div className="donation-tier-card__amount">
        <span className="donation-tier-card__currency">$</span>
        <span className="donation-tier-card__number">{tier.amount}</span>
        <span className="donation-tier-card__period">/mo</span>
      </div>

      <h3 className="donation-tier-card__title">{tier.title}</h3>
      <p className="donation-tier-card__desc">{tier.description}</p>

      <div className="donation-tier-card__impact">
        <span className="donation-tier-card__impact-icon">✨</span>
        <span>{tier.impact}</span>
      </div>

      <Link
        href={`/donate?amount=${tier.amount}`}
        className={`btn ${tier.popular ? 'btn--primary' : 'btn--outline'} donation-tier-card__cta`}
      >
        {formatCurrency(tier.amount)} / Month
      </Link>
    </div>
  );
}
