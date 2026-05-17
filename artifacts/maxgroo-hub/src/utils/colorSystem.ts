export function getCardColor(index: number) {
  const hue = (index * 47) % 360;
  const responsiveLightness = 95 - (index % 4) * 2;
  return {
    bg: `hsl(${hue}, 58%, ${responsiveLightness}%)`,
    border: `hsl(${hue}, 62%, 60%)`,
    accent: `hsl(${hue}, 72%, 42%)`,
    glow: `hsl(${hue}, 72%, 52%, 0.18)`,
    gradient: `linear-gradient(135deg, hsl(${hue}, 65%, 96%) 0%, hsl(${(hue + 30) % 360}, 70%, 90%) 100%)`,
  };
}
