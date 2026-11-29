interface FeaturedApp {
  name: string;
  description: string;
  icon: string;
  url: string;
}

// Replace any entry here to change a featured app. Keep exactly three entries.
// Put its icon in public/apps/ and use the path starting with /apps/ below.
export const featuredApps = [
  {
    name: 'Orbit QR',
    description: 'Scan, create, and share QR codes, with a history saved on your phone.',
    icon: '/apps/orbit-qr.png',
    url: 'https://play.google.com/store/apps/details?id=com.orbitqr.app',
  },
  {
    name: 'Time Garden',
    description: 'A Pomodoro timer, a notebook, and ambient sounds for a little time to focus.',
    icon: '/apps/time-garden.png',
    url: 'https://play.google.com/store/apps/details?id=com.timegarden.app',
  },
  {
    name: 'Roamglyph',
    description: 'A journal for your walks and drives. Save routes, add notes and photos, and retrace your steps.',
    icon: '/apps/roamglyph.png',
    url: 'https://play.google.com/store/apps/details?id=com.roamglyph.app',
  },
] satisfies [FeaturedApp, FeaturedApp, FeaturedApp];

