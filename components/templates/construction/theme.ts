// Shared colours and helpers for the construction template ("dusk and brass").

export const C = {
  basalt: "#1F2428", // dark sections, primary text on light
  basaltDeep: "#171B1E", // footer
  panel: "#2A3035", // raised panel on dark (contact form)
  line: "#353B40", // hairlines on dark
  paper: "#F6F6F3", // light sections
  fog: "#E8E9E5", // alternate light section
  rule: "#D9DAD5", // hairlines on light
  stone: "#5C6166", // muted text on light
  mist: "#C9CCC8", // muted text on dark
  brass: "#B8935A", // accent (buttons, rules)
  brassLight: "#D9BE8C", // accent text on dark
  bronze: "#7A5C2E", // accent text on light
} as const;

export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
