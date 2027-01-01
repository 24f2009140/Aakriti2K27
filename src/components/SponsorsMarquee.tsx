const SPONSORS = [
  'JNTUH UCEM',
  'AAKRITI 2K27',
  'INNOVATION LAB',
  'ROBOTICS CLUB',
  'CODE ARENA',
  'CULTURAL WING',
  'MEDIA CREW',
  'ESPORTS HUB',
];

export function SponsorsMarquee() {
  return (
    <div className="sponsors-strip" aria-label="Festival partners and clubs">
      <div className="sponsors-strip__label">// Tracks &amp; Community Partners</div>
      <div className="sponsors-viewport">
        <div className="sponsors-track">
          {[...SPONSORS, ...SPONSORS].map((name, idx) => (
            <span key={`${name}-${idx}`} className="sponsor-pill">
              <i className="sponsor-dot" aria-hidden="true" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
