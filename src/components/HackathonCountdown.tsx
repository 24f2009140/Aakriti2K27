import { useEffect, useState } from 'react';
import { hackathonConfig } from '../config/hackathonConfig';

interface TimeLeft {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  expired: boolean;
}

function computeTimeLeft(targetIso: string | null): TimeLeft {
  if (!targetIso) {
    return {
      days: '--',
      hours: '--',
      minutes: '--',
      seconds: '--',
      expired: false,
    };
  }

  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();

  if (Number.isNaN(targetMs) || diff <= 0) {
    return {
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
      expired: true,
    };
  }

  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    expired: false,
  };
}

/**
 * Original small pixel-art runner motif (NOT copyrighted Chrome dinosaur art).
 * Isolated inside the countdown strip so updates do not rerender the registration form.
 */
function PixelRunnerMotif() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      className="hack-runner-icon"
    >
      <rect x="4" y="1" width="4" height="3" fill="#ffd400" />
      <rect x="6" y="2" width="1" height="1" fill="#0a0a0c" />
      <rect x="3" y="4" width="6" height="4" fill="#f4efe3" />
      <rect x="2" y="5" width="1" height="2" fill="#e62429" />
      <rect x="9" y="5" width="2" height="1" fill="#0082ff" />
      <rect x="4" y="8" width="2" height="3" fill="#ffd400" />
      <rect x="7" y="8" width="2" height="2" fill="#ffd400" />
    </svg>
  );
}

export function HackathonCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    computeTimeLeft(hackathonConfig.countdownTargetIso),
  );

  useEffect(() => {
    if (!hackathonConfig.countdownTargetIso) return;
    const interval = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(hackathonConfig.countdownTargetIso));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="hack-countdown comic-panel" aria-live="polite">
      <div className="hack-countdown__header">
        <div className="hack-countdown__label">
          <span className="hack-countdown__dot" aria-hidden="true" />
          <span>
            {timeLeft.expired
              ? hackathonConfig.countdownExpiredLabel
              : hackathonConfig.countdownLabel}
          </span>
        </div>
        <PixelRunnerMotif />
      </div>

      <div className="hack-countdown__grid">
        <div className="hack-countdown__cell">
          <span className="hack-countdown__val">{timeLeft.days}</span>
          <span className="hack-countdown__unit">DAYS</span>
        </div>
        <div className="hack-countdown__cell">
          <span className="hack-countdown__val">{timeLeft.hours}</span>
          <span className="hack-countdown__unit">HRS</span>
        </div>
        <div className="hack-countdown__cell">
          <span className="hack-countdown__val">{timeLeft.minutes}</span>
          <span className="hack-countdown__unit">MIN</span>
        </div>
        <div className="hack-countdown__cell">
          <span className="hack-countdown__val">{timeLeft.seconds}</span>
          <span className="hack-countdown__unit">SEC</span>
        </div>
      </div>

      <div className="hack-countdown__track" aria-hidden="true">
        <div className="hack-countdown__dash" />
      </div>
    </div>
  );
}
