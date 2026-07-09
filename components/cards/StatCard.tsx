import type { Stat } from '@/types';
import CounterAnimation from '@/components/common/CounterAnimation';

interface StatCardProps {
  stat: Stat;
}

const StatIcons: Record<string, string> = {
  children: '👧',
  funds: '💛',
  communities: '🌍',
  volunteers: '🤝',
};

export default function StatCard({ stat }: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="stat-card__icon" aria-hidden="true">
        {StatIcons[stat.icon] ?? '✨'}
      </div>
      <div className="stat-card__value">
        <CounterAnimation
          value={stat.value}
          suffix={stat.suffix}
          duration={2200}
          className="stat-card__number"
        />
      </div>
      <p className="stat-card__label">{stat.label}</p>
    </div>
  );
}
