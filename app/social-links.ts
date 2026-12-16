/** Official social profile URLs are supplied by the Chamber.
 * A null URL displays the brand icon without creating a dead or guessed link.
 */
export type SocialProfile = {
  label: string;
  icon: string;
  href: `https://${string}` | null;
};

export const socialProfiles: readonly SocialProfile[] = [
  { label: "X", icon: "/images/social/x.svg", href: null },
  { label: "Facebook", icon: "/images/social/facebook.svg", href: null },
  { label: "Instagram", icon: "/images/social/instagram.svg", href: null },
  { label: "LinkedIn", icon: "/images/social/linkedin.svg", href: null },
  { label: "YouTube", icon: "/images/social/youtube.svg", href: null },
];
