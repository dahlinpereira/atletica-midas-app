import {
  Activity,
  CircleDot,
  Dribbble,
  Gamepad2,
  Puzzle,
  Trophy,
  Waves,
} from 'lucide-react';
import { Modality } from '../types';

export function ModalityIcon({
  icon,
  className = 'w-5 h-5',
}: {
  icon: Modality['icon'];
  className?: string;
}) {
  switch (icon) {
    case 'soccer':
      return <CircleDot className={className} />;
    case 'volleyball':
      return <Trophy className={className} />;
    case 'basketball':
      return <Dribbble className={className} />;
    case 'chess':
      return <Puzzle className={className} />;
    case 'esports':
      return <Gamepad2 className={className} />;
    case 'running':
      return <Activity className={className} />;
    case 'swimming':
      return <Waves className={className} />;
    default:
      return <Trophy className={className} />;
  }
}
