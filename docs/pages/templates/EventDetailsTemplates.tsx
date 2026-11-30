/// <reference types="vite/client" />
/**
 * Event Details template frames
 * One event details page per category for Desktop Web (1440), Mobile Web (360) and Mobile App (360).
 */

import React from 'react';
import styled from 'styled-components';
import { colors, typography } from '../../../tokens';
import { ButtonPrimary, EventCard, Topbar } from '../../../components';
import type { CategoryTheme } from '../../../components';
import type { HomeVariant } from './TemplatePreview';
import { Footer, Frame, HeaderOverlay, StatusBar } from './HomePageTemplates';

/* ------------------------------------------------------------------ */
/* Images (cropped from the reference designs)                         */
/* ------------------------------------------------------------------ */

const images = import.meta.glob('../../../assets/templates/event/**/*.{jpg,png}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const img = (path: string): string => images[`../../../assets/templates/event/${path}`];

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

export type EventCategory = 'music' | 'nightlife' | 'coffee' | 'sports' | 'comedy' | 'wellness' | 'themeParks' | 'movies';

export const EVENT_CATEGORIES: { id: EventCategory; label: string }[] = [
  { id: 'music', label: 'Music' },
  { id: 'nightlife', label: 'Night Parties' },
  { id: 'coffee', label: 'Coffee' },
  { id: 'sports', label: 'Sports' },
  { id: 'comedy', label: 'Comedy' },
  { id: 'wellness', label: 'Wellness' },
  { id: 'themeParks', label: 'Theme Parks' },
  { id: 'movies', label: 'Movies' },
];

const FOLDER: Record<EventCategory, string> = {
  music: 'music',
  nightlife: 'nightlife',
  coffee: 'coffee',
  sports: 'sports',
  comedy: 'comedy',
  wellness: 'wellness',
  themeParks: 'themeparks',
  movies: 'movies',
};

type Feature = [title: string, description: string];

interface DesktopEvent {
  tag: string;
  title: string;
  date: string;
  place: string;
  hostLabel: string;
  org: string;
  orgStats: string;
  orgButtons: [string, string];
  attendees: string;
  attendeeNames: string;
  priceLabel: string;
  price: string;
  cta: string;
  cardInfo: string;
  about: string;
  aboutMore: string;
  features: Feature[];
  venue: string;
  address: string;
  maps: string;
  venueImage: 'venue-default' | 'venue-movies';
  galleryCount: 4 | 3;
}

const COFFEE_ABOUT =
  "Embark on a flavorful adventure at our Artisan Coffee Tasting! Discover unique, single-origin coffees, master roasting secrets with our baristas, and enjoy tasty treats in the Expo Center's warm atmosphere.";
const COFFEE_FEATURES: Feature[] = [
  ['Speciality Coffee', 'Artisan roasts and brewing methods'],
  ['Fresh Brunch', 'Locally sourced ingredients'],
  ['Live Music', 'Acoustic and jazz performances'],
];
const COFFEE_VENUE = { venue: 'The Coffee House, Brooklyn', address: '245 Bedford Avenue, Brooklyn, NY 11211', maps: 'Open in Maps' };

const base = {
  orgButtons: ['Contact', 'More Events'] as [string, string],
  about: COFFEE_ABOUT,
  aboutMore: 'Show more',
  features: COFFEE_FEATURES,
  ...COFFEE_VENUE,
  venueImage: 'venue-default' as const,
  galleryCount: 3 as const,
};

const desktop: Record<EventCategory, DesktopEvent> = {
  music: {
    ...base,
    galleryCount: 4,
    tag: 'Hot this week',
    title: 'Jazz Night',
    date: 'December 28, 2024 | 8:00 PM - 11:00 PM',
    place: 'Blue Note | New York, NY',
    hostLabel: 'Brought to you by',
    org: 'Live Nation',
    orgStats: '567 events • 67890 attendees',
    attendees: '123 attendees',
    attendeeNames: 'Sarah Lee, David Blaine and 121 more',
    priceLabel: 'Tickets from',
    price: '$49.99',
    cta: 'Book Tickets',
    cardInfo: 'Blue Note • Dec 28',
  },
  nightlife: {
    ...base,
    galleryCount: 4,
    tag: 'Happening in Miami',
    title: 'Midnight Beats',
    date: 'January 05, 2025 | 10:00 PM - 2:00 AM',
    place: 'Club Zenith | Miami, FL',
    hostLabel: 'Brought to you by',
    org: 'Zenith Entertainment',
    orgStats: '128 events • 1850 attendees',
    attendees: '62 attendees',
    attendeeNames: 'Jamie Fox, Lucy Stone and 60 more',
    priceLabel: 'Starts from',
    price: '$30.00',
    cta: 'Book Tickets',
    cardInfo: 'Club Zenith • Jan 5',
  },
  coffee: {
    ...base,
    galleryCount: 4,
    tag: 'Trending in New York',
    title: 'Artisan Coffee Tasting',
    date: 'December 12, 2025 | 6:00 PM - 9:00 PM',
    place: 'The Coffee House | Brooklyn NY',
    hostLabel: 'Hosted by',
    org: 'Coffee Corner',
    orgStats: '234 events • 2456 attendees',
    attendees: '40 attendees',
    attendeeNames: 'Danielle Ross, Amanda Barton and 38 more',
    priceLabel: 'Starts from',
    price: '$25.00',
    cta: 'Reserve A Spot',
    cardInfo: 'The Coffee House • Dec 12',
  },
  sports: {
    ...base,
    galleryCount: 4,
    tag: 'In the Spotlight',
    title: 'Courtside Clash',
    date: 'January 20, 2026 | 7:30 PM - 10:30 PM',
    place: 'Madison Square Garden | New York, NY',
    hostLabel: 'Hosted by',
    org: 'Ballers United',
    orgStats: '187 events • 5,789 attendees',
    attendees: '62 attendees',
    attendeeNames: 'LeBron James, Dwyane Wade and 60 more',
    priceLabel: 'Starts from',
    price: '$49.99',
    cta: 'Book Tickets',
    cardInfo: 'Madison Square Garden • Jan 20',
  },
  comedy: {
    ...base,
    tag: 'Trending Now',
    title: 'Laugh Riot - Live Comedy',
    date: 'February 14, 2026 | 8:00 PM - 10:00 PM',
    place: 'Gotham Comedy Club | New York, NY',
    hostLabel: 'Hosted by',
    org: 'Giggles Inc.',
    orgStats: '94 events • 2,342 attendees',
    attendees: '47 attendees',
    attendeeNames: 'Jerry Seinfeld, Dave Chappelle and 45 more',
    priceLabel: 'Starts from',
    price: '$29.99',
    cta: 'Book Tickets',
    cardInfo: 'Gotham Comedy Club • Feb 14',
  },
  wellness: {
    ...base,
    tag: 'Trending Now',
    title: 'Zenith Retreat - Mindful Meditation',
    date: 'April 22, 2026 | 7:00 PM - 9:00 PM',
    place: 'Serenity Wellness Center | Willow Creek, CA',
    hostLabel: 'Presented by',
    org: 'Inner Peace Collective',
    orgStats: '38 events • 1,128 attendees',
    attendees: '23 attendees',
    attendeeNames: 'Deepak Chopra, Tara Brach and 21 more',
    priceLabel: 'Starts from',
    price: '$19.99',
    cta: 'Book Tickets',
    cardInfo: 'Serenity Wellness Center • April 22',
  },
  themeParks: {
    ...base,
    tag: 'Family Fun',
    title: 'Summer Fest Park',
    date: 'July 15, 2026 | 10:00 AM - 10:00 PM',
    place: 'Evermore Park | Pleasant Grove, UT',
    hostLabel: 'Brought to you by',
    org: 'Utah Adventurers Group',
    orgStats: '12 events • 4,592 attendees',
    orgButtons: ['Email Us', 'See Schedule'],
    attendees: '189 attendees',
    attendeeNames: 'Mickey Mouse, Minnie Mouse and 187 more',
    priceLabel: 'Entry from',
    price: '$29.99',
    cta: 'Get Tickets',
    cardInfo: 'Evermore Park • July 15',
  },
  movies: {
    ...base,
    galleryCount: 4,
    tag: 'Trending in New York',
    title: 'Cosmic Collision - Opening Night',
    date: 'December 12, 2025 | 9:00 PM - 12:00 AM',
    place: 'AMC Lincoln Square | NYC',
    hostLabel: 'Hosted by',
    org: 'Cineplex Entertainment',
    orgStats: '12 events • 2,398 attendees',
    attendees: '40 attendees',
    attendeeNames: 'Danielle Ross, Amanda Barton and 38 more',
    priceLabel: 'Starts from',
    price: '$25.00',
    cta: 'Book Tickets',
    cardInfo: 'AMC Lincoln Square • Dec 12',
    about:
      "Get ready for an unforgettable night at the 'Cosmic Collision' premiere! Experience the magic of cinema, mingle with fellow movie lovers, and enjoy the electric atmosphere at the iconic AMC Lincoln Square.",
    aboutMore: 'Read more',
    features: [
      ['Blockbuster Premiere', "Exclusive first look at the year's biggest film"],
      ['Meet the Stars', 'Q&A session with the cast and director'],
      ['After-Party', 'Celebrate with music, drinks, and more'],
    ],
    venue: 'Galaxy Theater, Manhattan',
    address: '640 Broadway, New York, NY 10012',
    maps: 'View in Maps',
    venueImage: 'venue-movies',
  },
};

interface MobileEvent {
  tag: string;
  title: string;
  date: string;
  place: string;
  hostLabel: string;
  org: string;
  orgStats: string;
  orgButtons: [string, string];
  attendees: string;
  attendeeNames: string;
  aboutHeading: string;
  about: string;
  features: Feature[];
  locHeading: string;
  venue: string;
  address: string;
  maps: string;
  venueImage: 'venue-default' | 'venue-movies';
}

const YOGA_FEATURES: Feature[] = [
  ['Expert Guidance', 'Certified yoga instructors'],
  ['Mindfulness Exercises', 'Breathing and visualization techniques'],
  ['Relaxing Ambiance', 'Calming music and aromatherapy'],
  ['Community Support', 'Connect with like-minded individuals'],
];

const yogaMobile: MobileEvent = {
  tag: 'Hot Event Right Now',
  title: 'Yoga and Meditation Retreat',
  date: 'January 20, 2026 | 10:00 AM - 12:00 PM',
  place: 'Serenity Studio | Anytown, USA',
  hostLabel: 'Presented by',
  org: 'Zenith Wellness',
  orgStats: '156 events • 1872 attendees',
  orgButtons: ['Message', 'See All Events'],
  attendees: '25 guests',
  attendeeNames: 'Lila Patel, Arjun Kapoor and 23 more',
  aboutHeading: 'What to Expect',
  about: 'Find inner peace and enhance your well-being at our Yoga and Meditation event! Rejuvenate your mind, body, and spirit.',
  features: YOGA_FEATURES,
  locHeading: 'Location',
  venue: 'Serenity Studio, Downtown',
  address: '123 Tranquility Lane, Anytown, USA 90210',
  maps: 'Get Directions',
  venueImage: 'venue-default',
};

const mobile: Record<EventCategory, MobileEvent> = {
  music: {
    tag: 'Happening in Brooklyn',
    title: 'Sunset Melodies',
    date: 'November 9, 2024 | 7:00 PM - 10:00 PM',
    place: 'The Blue Note | New York',
    hostLabel: 'Brought to you by',
    org: 'Rhythmic Room',
    orgStats: '187 events • 8765 attendees',
    orgButtons: ['Message', 'More Shows'],
    attendees: '23 attendees',
    attendeeNames: 'Jamie Lee, Chris Adams and 21 more',
    aboutHeading: 'About the Show',
    about: 'Experience an unforgettable evening at Sunset Melodies, where jazz rhythms meet breathtaking sunset views for a night of soulful music.',
    features: [
      ['Live Jazz', 'Immerse yourself in soulful melodies'],
      ['Scenic Views', 'Breathtaking sunset backdrops'],
      ['Gourmet Bites', 'Delicious snacks and appetizers'],
      ['Relaxed Setting', 'Perfect for music lovers'],
    ],
    locHeading: 'Location',
    venue: 'The Blue Note, New York',
    address: '131 W 3rd St, New York, NY 10012',
    maps: 'View in Maps',
    venueImage: 'venue-default',
  },
  nightlife: {
    tag: 'Trending in New York',
    title: 'Electric Dreams Night',
    date: 'December 12, 2025 | 10:00 PM - 4:00 AM',
    place: 'Club Nebula | Manhattan NY',
    hostLabel: 'Hosted by',
    org: 'Nightlife NYC',
    orgStats: '567 events • 8901 attendees',
    orgButtons: ['Contact', 'More Events'],
    attendees: '75 attendees',
    attendeeNames: 'Sarah J., Michael B and 73 more',
    aboutHeading: 'About the Event',
    about: "Get ready for an unforgettable night at 'Electric Dreams,' Manhattan's premier night party event! Dance the night away under immersive lights.",
    features: [
      ['Top DJs', 'International and local talent'],
      ['Themed Nights', 'Unique themes every week'],
      ['VIP Experience', 'Exclusive access and bottle service'],
      ['State-of-the-Art Sound', 'Immersive audio experience'],
    ],
    locHeading: 'Venue',
    venue: 'Club Nebula, Manhattan',
    address: '678 11th Ave, New York, NY 10019',
    maps: 'View in Maps',
    venueImage: 'venue-default',
  },
  coffee: {
    tag: 'Trending in New York',
    title: 'Artisan Coffee Tasting',
    date: 'December 12, 2025 | 6:00 PM - 9:00 PM',
    place: 'The Coffee House | Brooklyn NY',
    hostLabel: 'Hosted by',
    org: 'Coffee Corner',
    orgStats: '234 events • 2456 attendees',
    orgButtons: ['Contact', 'More Events'],
    attendees: '40 attendees',
    attendeeNames: 'Danielle Ross, Amanda Barton and 38 more',
    aboutHeading: 'About the Event',
    about: 'Embark on a flavorful adventure at our Artisan Coffee Tasting! Discover unique, single-origin coffees, master roasting secrets with our baristas.',
    features: [
      ['Speciality Coffee', 'Artisan roasts and brewing methods'],
      ['Live Music', 'Acoustic and jazz performances'],
      ['Fresh Brunch', 'Locally sourced ingredients'],
      ['Cozy Atmosphere', 'Perfect for conversations'],
    ],
    locHeading: 'Venue',
    venue: 'The Coffee House, Brooklyn',
    address: '245 Bedford Avenue, Brooklyn, NY 11211',
    maps: 'Open in Maps',
    venueImage: 'venue-default',
  },
  sports: {
    tag: 'Trending in New York',
    title: 'Nets vs. Lakers',
    date: 'December 20, 2024 | 7:30 PM - 10:30 PM',
    place: "Barclay's Center | Brooklyn NY",
    hostLabel: 'Hosted by',
    org: 'Brooklyn Nets',
    orgStats: '45 games • 17,000 attendees',
    orgButtons: ['Contact', 'More Events'],
    attendees: '230 attendees',
    attendeeNames: 'Kevin Durant, Ben and 228 more',
    aboutHeading: 'About the Game',
    about: 'Cheer on the Brooklyn Nets as they face off against the Los Angeles Lakers! Experience the excitement of live basketball from courtside to the rafters.',
    features: [
      ['Exciting Game', 'High-energy basketball action'],
      ['Food & Drinks', 'Wide selection of concessions'],
      ['Merchandise', 'Official team gear available'],
      ['Family Friendly', 'Fun for all ages'],
    ],
    locHeading: 'Location',
    venue: "Barclay's Center, Brooklyn",
    address: '620 Atlantic Ave, Brooklyn, NY 11217',
    maps: 'View in Maps',
    venueImage: 'venue-default',
  },
  comedy: {
    tag: 'Trending in New York',
    title: 'Comedy Night Live',
    date: 'December 12, 2025 | 8:00 PM - 10:00 PM',
    place: 'Laugh Lounge | Brooklyn NY',
    hostLabel: 'Brought to you by',
    org: 'Giggle Gigs',
    orgStats: '123 events • 987 attendees',
    orgButtons: ['Contact', 'More Events'],
    attendees: '15 attendees',
    attendeeNames: 'Jamie Fox, Kevin Hart and 13 more',
    aboutHeading: 'About the Event',
    about: 'Get ready for a night of non-stop laughter with rising stars and hilarious headliners. A memorable comedy experience for everyone.',
    features: [
      ['Stand-Up Comedy', 'Side-splitting jokes and stories'],
      ['Improv Games', 'Audience participation'],
      ['Drinks & Snacks', 'Full bar and tasty bites'],
      ['Good Vibes', 'Laughter is guaranteed'],
    ],
    locHeading: 'Location',
    venue: 'Laugh Lounge, Brooklyn',
    address: '123 Comedy Street, Brooklyn, NY 11201',
    maps: 'View in Maps',
    venueImage: 'venue-default',
  },
  wellness: yogaMobile,
  themeParks: { ...yogaMobile, tag: 'Trending in New York' },
  movies: {
    tag: 'Trending in New York',
    title: 'Indie Film Showcase',
    date: 'November 05, 2024 | 7:00 PM - 10:00 PM',
    place: 'The Grand Theater | Downtown',
    hostLabel: 'Hosted by',
    org: 'Cineplex Entertainment',
    orgStats: '234 events • 2456 attendees',
    orgButtons: ['Contact', 'More Events'],
    attendees: '40 attendees',
    attendeeNames: 'Danielle Ross, Amanda and 38 more',
    aboutHeading: 'Event Overview',
    about: 'Recharge your spirit with our transformative Yoga and Meditation session! A holistic journey for mind, body, and soul.',
    features: [
      ['Professional Teachers', 'Experienced yoga and meditation gurus'],
      ['Guided Meditation', 'Deep relaxation and stress reduction'],
      ['Peaceful Setting', 'Soothing sounds and natural scents'],
      ['Friendly Atmosphere', 'Share moments with fellow wellness enthusiasts'],
    ],
    locHeading: 'Venue',
    venue: 'Zenith Center, Midtown',
    address: '456 Harmony Plaza, New City, USA 10001',
    maps: 'Plan Route',
    venueImage: 'venue-default',
  },
};

/* ------------------------------------------------------------------ */
/* Styled pieces                                                       */
/* ------------------------------------------------------------------ */

const tc = (t: CategoryTheme) => colors[t];

const Glow = styled.div<{ $t: CategoryTheme; $h: number }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: ${p => p.$h}px;
  pointer-events: none;
  background: linear-gradient(180deg, ${p => tc(p.$t).alpha[10]} 0%, ${p => tc(p.$t).alpha[0]} 100%);
`;

const Page = styled.div`
  position: relative;
`;

const Tag = styled.span<{ $t: CategoryTheme; $m: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: ${p => (p.$m ? 24 : 28)}px;
  padding: 0 ${p => (p.$m ? 10 : 12)}px;
  border-radius: 999px;
  font-size: ${p => (p.$m ? 12 : 14)}px;
  color: ${p => tc(p.$t)[300]};
  background: ${p => tc(p.$t).alpha[25]};
  border: 1px solid ${p => tc(p.$t).alpha[25]};
`;

const Title = styled.h1<{ $m: boolean }>`
  margin: ${p => (p.$m ? 12 : 20)}px 0 0;
  font-size: ${p => (p.$m ? 28 : 48)}px;
  line-height: ${p => (p.$m ? 32 : 52)}px;
  font-weight: ${typography.fontWeights.bold};
  letter-spacing: -0.02em;
  background: linear-gradient(180deg, ${colors.neutral[50]} 0%, ${colors.neutral[400]} 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Meta = styled.div<{ $m: boolean; $top: number }>`
  display: flex;
  align-items: center;
  gap: ${p => (p.$m ? 8 : 12)}px;
  margin-top: ${p => p.$top}px;
  font-size: ${p => (p.$m ? 16 : 20)}px;
  line-height: ${p => (p.$m ? 24 : 28)}px;
  color: ${colors.neutral[50]};
  svg { flex: none; }
`;

const Rule = styled.hr<{ $top: number }>`
  border: none;
  height: 1px;
  margin: ${p => p.$top}px 0 0;
  background: ${colors.neutral.light.alpha[10]};
`;

const Overline = styled.div<{ $m: boolean; $top: number }>`
  margin-top: ${p => p.$top}px;
  font-size: ${p => (p.$m ? 13 : 14)}px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${colors.neutral[400]};
`;

const OrgRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 16px;
`;

const OrgLogo = styled.img<{ $s: number }>`
  width: ${p => p.$s}px;
  height: ${p => p.$s}px;
  border-radius: 50%;
  object-fit: cover;
  flex: none;
`;

const OrgText = styled.div<{ $m: boolean }>`
  flex: 1;
  min-width: 0;
  .name { font-size: ${p => (p.$m ? 16 : 18)}px; line-height: 24px; color: ${colors.neutral[50]}; font-weight: 500; }
  .stats { font-size: ${p => (p.$m ? 14 : 15)}px; line-height: 20px; color: ${colors.neutral[400]}; }
`;

const Ghost = styled.button<{ $m: boolean }>`
  flex: ${p => (p.$m ? 1 : 'none')};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: ${p => (p.$m ? 42 : 44)}px;
  padding: 0 ${p => (p.$m ? 16 : 20)}px;
  border-radius: ${p => (p.$m ? 12 : 14)}px;
  font-family: ${typography.fontFamily.primary};
  font-size: ${p => (p.$m ? 15 : 16)}px;
  font-weight: 500;
  color: ${colors.neutral[400]};
  background: ${colors.neutral.light.alpha[5]};
  border: 1px solid ${colors.neutral.light.alpha[10]};
  cursor: pointer;
`;

const AttendeeRow = styled.div<{ $m: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: ${p => (p.$m ? 24 : 24)}px;
  .count { font-size: ${p => (p.$m ? 15 : 18)}px; line-height: 24px; color: ${colors.neutral[50]}; }
  .names { font-size: ${p => (p.$m ? 14 : 15)}px; line-height: 22px; color: ${colors.neutral[400]}; }
  img { width: ${p => (p.$m ? 82 : 100)}px; height: auto; flex: none; }
`;

const PriceRow = styled.div`
  display: flex;
  align-items: center;
  gap: 40px;
  margin-top: 56px;
  .label { font-size: 18px; color: ${colors.neutral[400]}; }
  .price { font-size: 24px; line-height: 32px; font-weight: 700; color: ${colors.neutral[50]}; }
`;

const BtnWrap = styled.div<{ $w: string; $h: number; $r: number; $fs: number }>`
  display: inline-flex;
  width: ${p => p.$w};
  button {
    width: 100%;
    height: ${p => p.$h}px;
    border-radius: ${p => p.$r}px;
    font-size: ${p => p.$fs}px;
  }
`;

const FitButton: React.FC<
  React.ComponentProps<typeof ButtonPrimary> & { w?: string; h?: number; r?: number; fs?: number }
> = ({ w = '100%', h = 68, r = 16, fs = 20, ...rest }) => (
  <BtnWrap $w={w} $h={h} $r={r} $fs={fs}>
    <ButtonPrimary {...rest} />
  </BtnWrap>
);

/* ---------- sticky booking bar, ticket sidebar / bottom sheet ---------- */

const DESKTOP_VH = 900; // visible height of the desktop browser frame
const PHONE_VH = 780; // visible height of the phone screen

/** Zero-height sticky anchor whose children are positioned relative to the visible viewport */
const BottomDock = styled.div<{ $vh: number; $gap: number }>`
  position: sticky;
  top: ${p => p.$vh - p.$gap}px;
  height: 0;
  z-index: 40;
  pointer-events: none;
  > div {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    pointer-events: auto;
  }
`;

const StickyBar = styled.div<{ $m: boolean; $show: boolean }>`
  display: flex;
  align-items: center;
  gap: ${p => (p.$m ? 12 : 24)}px;
  box-sizing: border-box;
  width: ${p => (p.$m ? 336 : 720)}px;
  padding: ${p => (p.$m ? '7px 8px 7px 12px' : '16px 16px 16px 24px')};
  border-radius: ${p => (p.$m ? 20 : 24)}px;
  border: 1px solid ${colors.neutral.light.alpha[10]};
  background: rgba(10, 10, 10, 0.72);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
  opacity: ${p => (p.$show ? 1 : 0)};
  transform: translateY(${p => (p.$show ? 0 : 16)}px);
  pointer-events: ${p => (p.$show ? 'auto' : 'none')};
  transition: opacity 0.2s ease, transform 0.2s ease;
  .price { flex: none; min-width: ${p => (p.$m ? 0 : 160)}px; }
  .label { font-size: ${p => (p.$m ? 12 : 18)}px; line-height: ${p => (p.$m ? 16 : 24)}px; color: ${colors.neutral[400]}; }
  .value { font-size: ${p => (p.$m ? 18 : 24)}px; line-height: ${p => (p.$m ? 24 : 32)}px; font-weight: 700; color: ${colors.neutral[50]}; }
`;

const Scrim = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(10, 10, 10, 0.6);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
`;

const OverlayDock = styled.div<{ $vh: number }>`
  position: sticky;
  top: 0;
  height: 0;
  z-index: 60;
  > div { position: absolute; top: 0; left: 0; width: 100%; height: ${p => p.$vh}px; }
`;

const Sheet = styled.div<{ $m: boolean }>`
  position: absolute;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  ${p => (p.$m ? 'left: 12px; right: 12px; bottom: 12px; height: 560px;' : 'top: 20px; right: 20px; bottom: 20px; width: 528px;')}
  padding: ${p => (p.$m ? '16px 16px 12px' : '24px')};
  border-radius: ${p => (p.$m ? 28 : 28)}px;
  border: 1px solid ${colors.neutral.light.alpha[10]};
  background: linear-gradient(180deg, rgba(28, 28, 28, 0.92) 0%, rgba(12, 12, 12, 0.96) 100%);
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.5);
`;

const SheetHead = styled.div<{ $m: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${p => (p.$m ? 12 : 24)}px;
  h3 { margin: 0; font-size: ${p => (p.$m ? 16 : 24)}px; line-height: 32px; font-weight: 500; color: ${colors.neutral[200]}; }
  button { background: none; border: none; padding: 4px; cursor: pointer; color: ${colors.neutral[400]}; display: flex; }
`;

const TicketRow = styled.div<{ $m: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  padding: ${p => (p.$m ? '14px 0' : '22px 0')};
  border-bottom: 1px solid ${colors.neutral.light.alpha[10]};
  &:first-of-type { padding-top: 0; }
  .name { font-size: ${p => (p.$m ? 15 : 20)}px; line-height: 1.3; color: ${colors.neutral[50]}; }
  .price { font-size: ${p => (p.$m ? 15 : 18)}px; line-height: 1.5; color: ${colors.neutral[200]}; }
  .desc { margin-top: 6px; font-size: ${p => (p.$m ? 13 : 16)}px; line-height: 1.4; color: ${colors.neutral[400]}; }
  .desc b { color: ${colors.neutral[200]}; font-weight: 600; margin-left: 4px; display: inline-flex; align-items: center; gap: 2px; }
`;

const Glossy = styled.div<{ $m: boolean }>`
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  width: ${p => (p.$m ? 100 : 120)}px;
  height: ${p => (p.$m ? 40 : 48)}px;
  border-radius: 12px;
  background:
    linear-gradient(180deg, rgba(250,250,250,0.22) 0%, rgba(250,250,250,0.08) 50%, rgba(250,250,250,0.16) 100%);
  box-shadow: inset 0 0 12px rgba(255, 255, 255, 0.05);
  color: ${colors.neutral[50]};
  font-weight: 600;
  font-size: ${p => (p.$m ? 15 : 16)}px;
  button {
    flex: 1;
    height: 100%;
    background: none;
    border: none;
    color: inherit;
    font: inherit;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  span { min-width: 20px; text-align: center; }
`;

const SheetFoot = styled.div<{ $m: boolean }>`
  margin-top: auto;
  .sum {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding: 0 ${p => (p.$m ? 8 : 8)}px ${p => (p.$m ? 12 : 20)}px;
    .n { font-size: ${p => (p.$m ? 14 : 18)}px; color: ${colors.neutral[400]}; }
    .t { font-size: ${p => (p.$m ? 15 : 28)}px; font-weight: 700; color: ${colors.neutral[50]}; }
  }
`;

const TICKETS = [
  { name: 'General Admission', price: 25, desc: 'Standard seating access', mDesc: 'Standard seating' },
  { name: 'VIP Experience', price: 50, desc: 'Premium seating, meet and greet', mDesc: 'Premium seating, meet and greet' },
  { name: 'Premium Package', price: 75, desc: 'Front row seats, exclusive after party', mDesc: 'Front row seats, exclusive after party' },
];

const TicketSheet: React.FC<{ m: boolean; t: CategoryTheme; onClose: () => void }> = ({ m, t, onClose }) => {
  const [qty, setQty] = React.useState<number[]>([0, 1, 0]);
  const set = (i: number, d: number) => setQty(q => q.map((v, j) => (j === i ? Math.max(0, v + d) : v)));
  const count = qty.reduce((a, b) => a + b, 0);
  const total = qty.reduce((a, b, i) => a + b * TICKETS[i].price, 0);
  return (
    <OverlayDock $vh={m ? PHONE_VH : DESKTOP_VH}>
      <div>
        <Scrim onClick={onClose} />
        <Sheet $m={m} role="dialog" aria-label="Select Tickets">
          <SheetHead $m={m}>
            <h3>Select Tickets</h3>
            <button aria-label="Close" onClick={onClose}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" /></svg>
            </button>
          </SheetHead>
          {TICKETS.map((tk, i) => (
            <TicketRow key={tk.name} $m={m}>
              <div>
                <div className="name">{tk.name}</div>
                <div className="price">${tk.price.toFixed(2)}</div>
                <div className="desc">{m ? tk.mDesc : tk.desc}<b>more <Chev /></b></div>
              </div>
              {qty[i] === 0 ? (
                <Glossy $m={m}><button onClick={() => set(i, 1)}>ADD</button></Glossy>
              ) : (
                <Glossy $m={m}>
                  <button aria-label="Remove one" onClick={() => set(i, -1)}>−</button>
                  <span>{qty[i]}</span>
                  <button aria-label="Add one" onClick={() => set(i, 1)}>+</button>
                </Glossy>
              )}
            </TicketRow>
          ))}
          <SheetFoot $m={m}>
            <div className="sum">
              <span className="n">{count} {count === 1 ? 'Ticket' : 'Tickets'}</span>
              <span className="t">${total.toFixed(2)}</span>
            </div>
            <FitButton size="big" theme={t as 'music'} h={m ? 48 : 68} r={m ? 14 : 16} fs={m ? 16 : 20} disabled={count === 0}>
              Proceed To Checkout
            </FitButton>
          </SheetFoot>
        </Sheet>
      </div>
    </OverlayDock>
  );
};

const SectionHead = styled.h2<{ $m: boolean }>`
  margin: 0;
  font-size: ${p => (p.$m ? 20 : 24)}px;
  line-height: ${p => (p.$m ? 24 : 32)}px;
  font-weight: ${typography.fontWeights.medium};
  color: ${colors.neutral[200]};
`;

const Panel = styled.div<{ $t: CategoryTheme; $m: boolean }>`
  margin-top: ${p => (p.$m ? 16 : 24)}px;
  padding: ${p => (p.$m ? 16 : 24)}px;
  border-radius: ${p => (p.$m ? 20 : 24)}px;
  border: 1px solid ${colors.neutral.light.alpha[10]};
  background: linear-gradient(135deg, ${p => tc(p.$t).alpha[5]} 0%, ${colors.neutral.light.alpha[5]} 100%);
`;

const AboutText = styled.p<{ $m: boolean }>`
  margin: 0;
  font-size: ${p => (p.$m ? 15 : 18)}px;
  line-height: ${p => (p.$m ? 22 : 29)}px;
  color: ${colors.neutral[200]};
  .more { color: ${colors.neutral[50]}; font-weight: 600; margin-left: 6px; white-space: nowrap; display: inline-flex; align-items: center; gap: 4px; }
`;

const Features = styled.div<{ $m: boolean }>`
  display: grid;
  grid-template-columns: ${p => (p.$m ? '1fr' : 'repeat(3, 1fr)')};
  gap: ${p => (p.$m ? 16 : 24)}px;
  margin-top: ${p => (p.$m ? 20 : 24)}px;
  padding-top: ${p => (p.$m ? 20 : 24)}px;
  border-top: 1px solid ${colors.neutral.light.alpha[10]};
`;

const FeatureItem = styled.div`
  display: flex;
  gap: 12px;
  .t { font-size: 15px; line-height: 20px; font-weight: 600; color: ${colors.neutral[50]}; }
  .d { font-size: 14px; line-height: 20px; color: ${colors.neutral[400]}; }
  svg { flex: none; margin-top: 1px; }
`;

const VenueImg = styled.img<{ $m: boolean }>`
  display: block;
  width: 100%;
  height: ${p => (p.$m ? 180 : 300)}px;
  object-fit: cover;
  border-radius: ${p => (p.$m ? 12 : 16)}px;
`;

const VenueRow = styled.div<{ $m: boolean }>`
  display: flex;
  flex-direction: ${p => (p.$m ? 'column' : 'row')};
  align-items: ${p => (p.$m ? 'stretch' : 'center')};
  justify-content: space-between;
  gap: ${p => (p.$m ? 16 : 16)}px;
  margin-top: ${p => (p.$m ? 16 : 20)}px;
  padding: 0 ${p => (p.$m ? 0 : 0)}px ${p => (p.$m ? 0 : 4)}px;
  .name { font-size: ${p => (p.$m ? 18 : 20)}px; line-height: 28px; color: ${colors.neutral[50]}; }
  .addr { font-size: 14px; line-height: 20px; color: ${colors.neutral[400]}; }
`;

const Gallery = styled.div`
  display: grid;
  grid-template-columns: 460px 240px;
  grid-template-rows: 240px 240px 240px;
  gap: 20px;
  margin-top: 24px;
  img { display: block; width: 100%; height: 100%; object-fit: cover; border-radius: 20px; }
  .g1 { grid-row: 1 / span 2; }
  .g4 { grid-column: 1; }
`;

const MoreTile = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  img { filter: blur(6px); transform: scale(1.1); }
  .overlay {
    position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center;
    background: rgba(10, 10, 10, 0.5); color: ${colors.neutral[50]}; font-size: 18px; font-weight: 600;
    span { font-size: 14px; font-weight: 400; color: ${colors.neutral[400]}; margin-top: 2px; }
  }
`;

const GalleryRow = styled.div`
  display: flex;
  gap: 12px;
  margin: 16px -16px 0 0;
  overflow: hidden;
  img { flex: none; width: 240px; height: 240px; object-fit: cover; border-radius: 20px; }
`;

const CoverWrap = styled.div`
  margin: 8px 4px 0;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid ${colors.neutral.light.alpha[10]};
  img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; }
`;

const CardScale = styled.div`
  width: 400px;
  height: 598px;
  flex: none;
  > div { transform: scale(1.1111); transform-origin: top left; width: 360px; }
`;

const IconBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  color: ${colors.neutral[50]};
  background: linear-gradient(161deg, ${colors.neutral.light.alpha[10]} 1%, ${colors.neutral.light.alpha[5]} 100%);
`;

/* icons */
const CalendarIcon: React.FC<{ c: string; s?: number }> = ({ c, s = 24 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden>
    <rect x="3.500" y="5" width="17" height="15.500" rx="2.500" stroke={c} strokeWidth="1.500" />
    <path d="M3.500 10h17M8 3v4M16 3v4" stroke={c} strokeWidth="1.500" strokeLinecap="round" />
  </svg>
);
const PinIcon: React.FC<{ c: string; s?: number }> = ({ c, s = 24 }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M12 21s7-6.100 7-11.500A7 7 0 005 9.500C5 14.900 12 21 12 21z" stroke={c} strokeWidth="1.500" />
    <circle cx="12" cy="9.500" r="2.500" stroke={c} strokeWidth="1.500" />
  </svg>
);
const ArrowUpRight = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
    <path d="M5 13L13 5M6 5h7v7" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const CheckIcon: React.FC<{ c: string }> = ({ c }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
    <path d="M17 9.400V10a7 7 0 11-4.200-6.400" stroke={c} strokeWidth="1.500" strokeLinecap="round" />
    <path d="M7 9.500l3 3 7-7" stroke={c} strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Sparkle: React.FC<{ c: string }> = ({ c }) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M6 1.500l1.200 3.300L10.500 6 7.200 7.200 6 10.500 4.800 7.200 1.500 6l3.300-1.200L6 1.500zM12 8.500l.7 1.800 1.800.7-1.800.7-.7 1.800-.7-1.800-1.800-.7 1.800-.7.7-1.800z" fill={c} />
  </svg>
);
const Chev = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ShareIcon = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden>
    <circle cx="5.500" cy="10" r="2.200" stroke="currentColor" strokeWidth="1.500" />
    <circle cx="14.500" cy="5" r="2.200" stroke="currentColor" strokeWidth="1.500" />
    <circle cx="14.500" cy="15" r="2.200" stroke="currentColor" strokeWidth="1.500" />
    <path d="M7.500 9l5-3M7.500 11l5 3" stroke="currentColor" strokeWidth="1.500" />
  </svg>
);
const HeartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden>
    <path d="M10 16.500s-6-3.800-6-8A3.500 3.500 0 0110 6.700 3.500 3.500 0 0116 8.500c0 4.200-6 8-6 8z" stroke="currentColor" strokeWidth="1.500" strokeLinejoin="round" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Frame                                                               */
/* ------------------------------------------------------------------ */

export const EventDetailsFrame: React.FC<{ variant: HomeVariant; category: EventCategory }> = ({ variant, category }) => {
  const isDesktop = variant === 'desktop';
  const m = !isDesktop;
  const t = category as CategoryTheme;
  const folder = FOLDER[category];
  const accent = tc(t)[400];
  const noop = () => {};
  const [open, setOpen] = React.useState(false);
  const [pastHero, setPastHero] = React.useState(false);
  const heroCta = React.useRef<HTMLDivElement>(null);
  const reserve = () => setOpen(true);

  // Desktop: reveal the sticky booking bar once the hero button has scrolled out of view
  React.useEffect(() => {
    const el = heroCta.current;
    if (!el || !isDesktop) { setPastHero(false); return; }
    let root: HTMLElement | null = el.parentElement;
    while (root && !/(auto|scroll)/.test(getComputedStyle(root).overflowY)) root = root.parentElement;
    const io = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting && entry.boundingClientRect.bottom < (entry.rootBounds?.top ?? 0) + 120),
      { root, threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [isDesktop, category]);

  const gallery = [1, 2, 3, 4].map(i => img(`${folder}/g${i}.jpg`)).filter(Boolean);
  const orgSrc = img(`${folder}/org.png`);
  const avatars = img('avatars.png');

  /* ---------- Desktop ---------- */
  if (isDesktop) {
    const e = desktop[category];
    return (
      <Frame $width={1440}>
        <Glow $t={t} $h={900} />
        <HeaderOverlay>
          <Topbar type="Web" size="Big" state="Neutral" onSignUp={noop} />
        </HeaderOverlay>

        <BottomDock $vh={DESKTOP_VH} $gap={20}>
          <div>
            <StickyBar $m={false} $show={pastHero}>
              <div className="price"><div className="label">{e.priceLabel}</div><div className="value">{e.price}</div></div>
              <FitButton size="big" theme={t as 'music'} w="100%" onClick={reserve}>{e.cta}</FitButton>
            </StickyBar>
          </div>
        </BottomDock>
        {open && <TicketSheet m={false} t={t} onClose={() => setOpen(false)} />}

        <Page style={{ padding: '164px 120px 0' }}>
          <div style={{ display: 'flex', gap: 80, alignItems: 'flex-start' }}>
            <CardScale>
              <div>
                <EventCard
                  size="big"
                  theme={t}
                  title={e.title}
                  info={e.cardInfo}
                  imageUrl={img(`${folder}/card.jpg`)}
                />
              </div>
            </CardScale>

            <div style={{ width: 720, paddingTop: 6 }}>
              <Tag $t={t} $m={false}><Sparkle c={tc(t)[300]} />{e.tag}</Tag>
              <Title $m={false}>{e.title}</Title>
              <Meta $m={false} $top={28}><CalendarIcon c={accent} />{e.date}</Meta>
              <Meta $m={false} $top={16}><PinIcon c={accent} />{e.place}<ArrowUpRight /></Meta>
              <Rule $top={28} />
              <Overline $m={false} $top={24}>{e.hostLabel}</Overline>
              <OrgRow>
                <OrgLogo src={orgSrc} $s={52} alt="" />
                <OrgText $m={false}>
                  <div className="name">{e.org}</div>
                  <div className="stats">{e.orgStats}</div>
                </OrgText>
                <Ghost $m={false}>{e.orgButtons[0]}</Ghost>
                <Ghost $m={false}>{e.orgButtons[1]} <ArrowRight /></Ghost>
              </OrgRow>
              <Rule $top={20} />
              <AttendeeRow $m={false}>
                <div>
                  <div className="count">{e.attendees}</div>
                  <div className="names">{e.attendeeNames}</div>
                </div>
                <img src={avatars} alt="" />
              </AttendeeRow>
              <PriceRow>
                <div>
                  <div className="label">{e.priceLabel}</div>
                  <div className="price">{e.price}</div>
                </div>
                <div ref={heroCta} style={{ display: 'inline-flex' }}>
                  <FitButton size="big" theme={t as 'music'} w="520px" onClick={reserve}>{e.cta}</FitButton>
                </div>
              </PriceRow>
            </div>
          </div>

          <div style={{ marginLeft: 480, width: 720 }}>
            <div style={{ marginTop: 120 }}>
              <SectionHead $m={false}>About the Event</SectionHead>
              <Panel $t={t} $m={false}>
                <AboutText $m={false}>
                  {e.about}
                  <span className="more">{e.aboutMore} <Chev /></span>
                </AboutText>
                <Features $m={false}>
                  {e.features.map(([ft, fd]) => (
                    <FeatureItem key={ft}>
                      <CheckIcon c={accent} />
                      <div><div className="t">{ft}</div><div className="d">{fd}</div></div>
                    </FeatureItem>
                  ))}
                </Features>
              </Panel>
            </div>

            <div style={{ marginTop: 60 }}>
              <SectionHead $m={false}>Venue</SectionHead>
              <Panel $t={t} $m={false} style={{ padding: 16 }}>
                <VenueImg $m={false} src={img(`${e.venueImage}.jpg`)} alt="" />
                <VenueRow $m={false}>
                  <div>
                    <div className="name">{e.venue}</div>
                    <div className="addr">{e.address}</div>
                  </div>
                  <Ghost $m={false}>{e.maps} <ArrowRight /></Ghost>
                </VenueRow>
              </Panel>
            </div>

            <div style={{ marginTop: 60 }}>
              <SectionHead $m={false}>Gallery</SectionHead>
              <Gallery style={{ gridTemplateRows: e.galleryCount === 4 ? '240px 240px 240px' : '240px 240px' }}>
                <img className="g1" src={gallery[0]} alt="" />
                <img src={gallery[1]} alt="" />
                <img src={gallery[2]} alt="" />
                {e.galleryCount === 4 && <img className="g4" src={gallery[3]} alt="" />}
                {e.galleryCount === 4 && (
                  <MoreTile>
                    <img src={gallery[1]} alt="" />
                    <div className="overlay">View More<span>12 photos</span></div>
                  </MoreTile>
                )}
              </Gallery>
            </div>
          </div>
        </Page>

        <Footer mobile={false} />
      </Frame>
    );
  }

  /* ---------- Mobile (Web + App) ---------- */
  const e = mobile[category];
  const appActions = (
    <div style={{ display: 'flex', gap: 8 }}>
      <IconBtn aria-label="Share"><ShareIcon /></IconBtn>
      <IconBtn aria-label="Favourite"><HeartIcon /></IconBtn>
    </div>
  );

  return (
    <Frame $width={360}>
      <Glow $t={t} $h={520} />
      <HeaderOverlay>
        <StatusBar />
        {variant === 'mobile-web' && <Topbar type="Web" size="Small" state="Default" onMenuToggle={noop} />}
        {variant === 'mobile-app' && <Topbar type="App" size="Small" state="Event" onBackClick={noop} actionButtons={appActions} />}
      </HeaderOverlay>

      <BottomDock $vh={PHONE_VH} $gap={20}>
        <div>
          <StickyBar $m $show>
            <div className="price"><div className="label">{desktop[category].priceLabel}</div><div className="value">{desktop[category].price}</div></div>
            <FitButton size="small" theme={t as 'music'} w="100%" h={48} r={12} fs={16} onClick={reserve}>{desktop[category].cta}</FitButton>
          </StickyBar>
        </div>
      </BottomDock>
      {open && <TicketSheet m t={t} onClose={() => setOpen(false)} />}

      <Page style={{ padding: '124px 16px 0' }}>
        <CoverWrap><img src={img(`${folder}/card.jpg`)} alt="" /></CoverWrap>

        <div style={{ marginTop: 28 }}>
          <Tag $t={t} $m><Sparkle c={tc(t)[300]} />{e.tag}</Tag>
          <Title $m>{e.title}</Title>
          <Meta $m $top={16}><CalendarIcon c={accent} s={20} />{e.date}</Meta>
          <Meta $m $top={8}><PinIcon c={accent} s={20} />{e.place}<ArrowUpRight /></Meta>
          <Rule $top={20} />
          <Overline $m $top={20}>{e.hostLabel}</Overline>
          <OrgRow style={{ gap: 12 }}>
            <OrgLogo src={orgSrc} $s={40} alt="" />
            <OrgText $m>
              <div className="name">{e.org}</div>
              <div className="stats">{e.orgStats}</div>
            </OrgText>
          </OrgRow>
          <div style={{ display: 'flex', gap: 8, marginTop: 20 }}>
            <Ghost $m>{e.orgButtons[0]}</Ghost>
            <Ghost $m>{e.orgButtons[1]} <ArrowRight /></Ghost>
          </div>
          <Rule $top={20} />
          <AttendeeRow $m>
            <div>
              <div className="count">{e.attendees}</div>
              <div className="names">{e.attendeeNames}</div>
            </div>
            <img src={avatars} alt="" />
          </AttendeeRow>
        </div>

        <div style={{ marginTop: 48 }}>
          <SectionHead $m>{e.aboutHeading}</SectionHead>
          <AboutText $m style={{ marginTop: 16 }}>
            {e.about}
            <span className="more">Show more <Chev /></span>
          </AboutText>
          <Panel $t={t} $m style={{ marginTop: 20 }}>
            <Features $m style={{ marginTop: 0, paddingTop: 0, borderTop: 'none' }}>
              {e.features.map(([ft, fd]) => (
                <FeatureItem key={ft}>
                  <CheckIcon c={accent} />
                  <div><div className="t">{ft}</div><div className="d">{fd}</div></div>
                </FeatureItem>
              ))}
            </Features>
          </Panel>
        </div>

        <div style={{ marginTop: 48 }}>
          <SectionHead $m>{e.locHeading}</SectionHead>
          <Panel $t={t} $m style={{ padding: 12 }}>
            <VenueImg $m src={img(`${e.venueImage}.jpg`)} alt="" />
            <VenueRow $m>
              <div>
                <div className="name">{e.venue}</div>
                <div className="addr">{e.address}</div>
              </div>
              <Ghost $m style={{ flex: 'none', height: 46 }}>{e.maps} <ArrowRight /></Ghost>
            </VenueRow>
          </Panel>
        </div>

        <div style={{ marginTop: 48 }}>
          <SectionHead $m>Gallery</SectionHead>
          <GalleryRow>
            {gallery.map((src, i) => <img key={i} src={src} alt="" />)}
          </GalleryRow>
        </div>
      </Page>

      <Footer mobile />
    </Frame>
  );
};
