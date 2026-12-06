import { FC } from 'react';
import { Badge, WaterDropIcon } from '../atoms';
import styles from './Calendar.module.css';

interface CalendarLegendProps {
  className?: string;
}

export const CalendarLegend: FC<CalendarLegendProps> = ({ className = '' }) => (
  <aside
    className={`${styles.calendarLegend} ${className}`.trim()}
    aria-label="Légende des phases du cycle"
  >
    <div className={styles.legendList}>
      <div className={styles.legendItem}>
        <Badge variant="phase1">1</Badge>
        <span className={styles.legendLabel}>Prise d’élan</span>
      </div>
      <div className={styles.legendItem}>
        <Badge variant="phase2">2</Badge>
        <span className={styles.legendLabel}>Ovulation</span>
      </div>
      <div className={styles.legendItem}>
        <Badge variant="phase3" className={styles.legendPhase3Badge}>3</Badge>
        <span className={styles.legendLabel}>Dans le tube de la vague</span>
      </div>
      <div className={styles.legendItem}>
        <WaterDropIcon size={14} color="var(--text-dark-primary)" />
        <span className={styles.legendLabel}>Règles</span>
      </div>
    </div>
  </aside>
);
