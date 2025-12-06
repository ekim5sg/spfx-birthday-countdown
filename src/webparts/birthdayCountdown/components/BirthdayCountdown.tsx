// src/webparts/birthdayCountdown/components/BirthdayCountdown.tsx

import * as React from 'react';
import { IBirthdayCountdownProps } from './IBirthdayCountdownProps';
import { IBirthday } from './IBirthday';
import styles from './BirthdayCountdown.module.scss';

interface CountdownInfo {
  name: string;
  targetDate: Date | null;
  remainingMs: number | null;
  ageTurning: number | null;
  iconUrl?: string;
}

const TICK_MS = 1000;

// Parse a birthday string and compute:
// - the next birthday date (this year or next)
// - the birth year (if present)
function getBirthdayInfo(dateString: string, now: Date): {
  targetDate: Date | null;
  birthYear: number | null;
} {
  if (!dateString) {
    return { targetDate: null, birthYear: null };
  }

  const sanitized = dateString.trim();
  const parts = sanitized.split(/[-/]/); // accept '-' or '/'

  let year: number | null = null;
  let month: number | null = null;
  let day: number | null = null;

  if (parts.length === 3) {
    // Try to interpret as YYYY-MM-DD first (recommended)
    const p0 = Number(parts[0]);
    const p1 = Number(parts[1]);
    const p2 = Number(parts[2]);

    if (!isNaN(p0) && p0 > 31) {
      // YYYY-MM-DD
      year = p0;
      month = p1;
      day = p2;
    } else if (!isNaN(p2) && p2 > 31) {
      // MM-DD-YYYY
      year = p2;
      month = p0;
      day = p1;
    } else {
      // Ambiguous; treat as MM-DD with no birth year info
      year = null;
      month = p0;
      day = p1;
    }
  } else if (parts.length === 2) {
    // MM-DD (no year)
    month = Number(parts[0]);
    day = Number(parts[1]);
  } else {
    return { targetDate: null, birthYear: null };
  }

  if (
    month === null || day === null ||
    isNaN(month) || isNaN(day) ||
    month < 1 || month > 12 ||
    day < 1 || day > 31
  ) {
    return { targetDate: null, birthYear: year };
  }

  const currentYear = now.getFullYear();

  let candidate = new Date(currentYear, month - 1, day, 0, 0, 0, 0);
  if (candidate.getTime() < now.getTime()) {
    candidate = new Date(currentYear + 1, month - 1, day, 0, 0, 0, 0);
  }

  return { targetDate: candidate, birthYear: year };
}

function formatRemaining(ms: number | null): string {
  if (ms === null || ms <= 0) {
    return '🎉 Today!';
  }

  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (days > 0) {
    return `${days} day${days !== 1 ? 's' : ''} ${hours}h ${minutes}m ${seconds}s`;
  }

  if (hours > 0 || minutes > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  }

  return `${seconds}s`;
}

export const BirthdayCountdown: React.FC<IBirthdayCountdownProps> = (props) => {
  const { title, birthdays } = props;
  const [now, setNow] = React.useState<Date>(new Date());

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setNow(new Date());
    }, TICK_MS);

    return () => window.clearInterval(id);
  }, []);

  const countdowns: CountdownInfo[] = React.useMemo(() => {
    return (birthdays || [])
      .filter(b => b && (b.name || b.dateString))
      .map((b: IBirthday) => {
        const { targetDate, birthYear } = getBirthdayInfo(b.dateString, now);
        const remainingMs = targetDate ? (targetDate.getTime() - now.getTime()) : null;

        let ageTurning: number | null = null;
        if (birthYear !== null && targetDate) {
          ageTurning = targetDate.getFullYear() - birthYear;
          if (ageTurning < 0) {
            ageTurning = null;
          }
        }

        return {
          name: b.name || 'Unnamed',
          targetDate,
          remainingMs,
          ageTurning,
          iconUrl: b.iconUrl
        };
      })
      // Sort by closest upcoming birthday
      .sort((a, b) => {
        if (a.remainingMs === null && b.remainingMs === null) return 0;
        if (a.remainingMs === null) return 1;
        if (b.remainingMs === null) return -1;
        return a.remainingMs - b.remainingMs;
      });
  }, [birthdays, now]);

  return (
    <div className={styles.birthdayCountdown}>
      <div className={styles.header}>
        <div className={styles.titleRow}>
          <span className={styles.emoji}>🚀</span>
          <h2 className={styles.title}>{title || 'NASA Birthday Countdown'}</h2>
        </div>
        <p className={styles.subtitle}>
          Tracking upcoming launch windows for your favorite humans.
        </p>
      </div>

      <div className={styles.cards}>
        {countdowns.length === 0 && (
          <div className={styles.emptyState}>
            <p>
              No birthdays configured yet. Edit the web part and add up to 5 birthdays.
              <br />
              Recommended format: <strong>YYYY-MM-DD</strong> (for example{' '}
              <code>2012-03-05</code>) so we can show the age they&apos;re turning.
              <br />
              Also supports <strong>MM-DD</strong> (for example <code>03-05</code>),
              but age turning won&apos;t be displayed.
            </p>
          </div>
        )}

        {countdowns.map((c, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.cardHeader}>
              {c.iconUrl && (
                <div className={styles.avatar}>
                  {/* 32x32 icon from Hostek or other server */}
                  <img src={c.iconUrl} alt={c.name} />
                </div>
              )}
              <div className={styles.cardHeaderText}>
                <span className={styles.cardName}>{c.name}</span>
                {c.targetDate && (
                  <span className={styles.cardDate}>
                    {c.targetDate.toLocaleDateString(undefined, {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                )}
              </div>
            </div>

            <div className={styles.countdownRow}>
              <span className={styles.countdownLabel}>Time until birthday:</span>
              <span className={styles.countdownValue}>{formatRemaining(c.remainingMs)}</span>
            </div>

            {c.ageTurning !== null && (
              <div className={styles.ageRow}>
                <span className={styles.ageLabel}>Age turning:</span>
                <span className={styles.ageValue}>{c.ageTurning}</span>
              </div>
            )}

            {c.remainingMs !== null && c.remainingMs > 0 && c.targetDate && (
              <div className={styles.progressBarOuter} aria-hidden="true">
                {(() => {
                  // NASA-style orbit progress: one year orbit around the sun
                  const startYear = c.targetDate.getFullYear() - 1;
                  const start = new Date(
                    startYear,
                    c.targetDate.getMonth(),
                    c.targetDate.getDate(),
                    0, 0, 0, 0
                  ).getTime();
                  const end = c.targetDate.getTime();
                  const span = end - start;
                  const elapsed = now.getTime() - start;
                  const pct = Math.min(100, Math.max(0, (elapsed / span) * 100));
                  return (
                    <div
                      className={styles.progressBarInner}
                      style={{ width: `${pct}%` }}
                    />
                  );
                })()}
              </div>
            )}

            {c.remainingMs === null && (
              <div className={styles.errorText}>
                Invalid date format. Use <strong>YYYY-MM-DD</strong> (preferred) or
                <strong> MM-DD</strong>. Example: <code>2012-07-14</code>.
              </div>
            )}
          </div>
        ))}
      </div>

      <div className={styles.footerNote}>
        <span className={styles.footerChip}>
          <span className={styles.footerChipDot} />
          NASA-inspired UI – birthdays as mission launch days
        </span>
      </div>
    </div>
  );
};