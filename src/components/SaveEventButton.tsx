import { Bookmark } from 'lucide-react';

interface SaveEventButtonProps {
  eventName: string;
  saved: boolean;
  onToggle: () => void;
  compact?: boolean;
}

export function SaveEventButton({ eventName, saved, onToggle, compact = false }: SaveEventButtonProps) {
  return (
    <button
      type="button"
      className={compact ? 'program-btn program-btn--icon' : 'program-btn'}
      aria-label={`Save ${eventName}`}
      aria-pressed={saved}
      title={saved ? 'Remove from My Schedule' : 'Save to My Schedule'}
      onClick={onToggle}
    >
      <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} aria-hidden="true" />
      {!compact && (saved ? 'Saved to My Schedule' : 'Save to My Schedule')}
    </button>
  );
}
