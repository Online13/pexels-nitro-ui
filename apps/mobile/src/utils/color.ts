const contrastBalance = 0.179;

function linearChannel(hex: string): number {
  const value = parseInt(hex, 16) / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

export function isLightColor(color: string): boolean {
  const hex = color.replace("#", "");
  const luminance =
    0.2126 * linearChannel(hex.slice(0, 2)) +
    0.7152 * linearChannel(hex.slice(2, 4)) +
    0.0722 * linearChannel(hex.slice(4, 6));
  return luminance > contrastBalance;
}
