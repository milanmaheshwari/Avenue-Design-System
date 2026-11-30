/// <reference types="vite/client" />
/**
 * Discovery page template frames
 * One discovery page per category (Music, Parties, Coffee, Sport, Movies, Comedy, Wellness, Parks)
 * for Desktop Web (1440), Mobile Web (360) and Mobile App (360).
 */

import React, { useState } from 'react';
import styled from 'styled-components';
import { colors, typography } from '../../../tokens';
import { ArtistCard, ButtonPrimary, EventCard, Topbar } from '../../../components';
import type { CategoryTheme } from '../../../components';
import type { HomeVariant } from './TemplatePreview';
import { Footer, Frame, HeaderOverlay, StatusBar, categoryIcons } from './HomePageTemplates';

/* ------------------------------------------------------------------ */
/* Photos (cropped from the reference designs)                         */
/* ------------------------------------------------------------------ */

const photos = import.meta.glob('../../../assets/templates/discovery/*/*.jpg', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const photo = (cat: string, name: string): string =>
  photos[`../../../assets/templates/discovery/${cat}/${name}.jpg`];

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

type Ev = [title: string, info: string];

interface DesktopContent {
  title: string;
  subtitle: string;
  nearbyTitle: string;
  hot: Ev[];
  nearby: Ev[];
}

interface MobileContent {
  title: string;
  subtitle: string;
  nearbyTitle: string;
  hot: Ev[];
  nearby: Ev[];
}

const NAV: { theme: CategoryTheme; label: string }[] = [
  { theme: 'music', label: 'Music' },
  { theme: 'nightlife', label: 'Parties' },
  { theme: 'coffee', label: 'Coffee' },
  { theme: 'sports', label: 'Sport' },
  { theme: 'movies', label: 'Movies' },
  { theme: 'comedy', label: 'Comedy' },
  { theme: 'wellness', label: 'Wellness' },
  { theme: 'themeParks', label: 'Parks' },
];

const FOLDER: Record<CategoryTheme, string> = {
  music: 'music',
  nightlife: 'nightlife',
  coffee: 'coffee',
  sports: 'sports',
  movies: 'movies',
  comedy: 'comedy',
  wellness: 'wellness',
  themeParks: 'themeparks',
};

const desktop: Record<CategoryTheme, DesktopContent> = {
  music: {
    title: 'Explore Music Events in New York',
    subtitle: 'Concerts, live shows and festivals near you',
    nearbyTitle: 'Music Events Nearby',
    hot: [
      ['Jazz Under the Stars', 'City Park • Dec 1'],
      ['Classic Piano Night', 'Metro Theater • Dec 1'],
      ['Coldplay Live', 'Yankee Stadium • Dec 1'],
      ['Beyoncé Live', 'City Park • Dec 1'],
    ],
    nearby: [
      ['Jazz Under the Stars', 'City Park • Dec 1'],
      ['Rock Fest 2024', 'Downtown Arena • Jan 15'],
      ['Classical Night', 'Grand Hall • Feb 10'],
      ['Indie Music Showcase', 'Rooftop Venue • Mar 22'],
      ['Electronic Beats', 'Warehouse District • Apr 5'],
      ['Pop Explosion', 'City Plaza • May 18'],
      ['Folk Music Gathering', 'Town Square • Jun 30'],
      ['Reggae Vibes Festival', 'Beachfront • Jul 20'],
    ],
  },
  coffee: {
    title: 'Explore Coffee Parties in New York',
    subtitle: 'Enjoy the brew and company with coffee parties',
    nearbyTitle: 'Coffee Parties Nearby',
    hot: [
      ['Coffee & Conversations Meetup', 'Local Bookstore • Apr 12'],
      ['Espresso Masterclass', 'Barista Academy • May 20'],
      ['Artisanal Coffee Tasting', 'Cafe Roasters • Feb 10'],
      ['Home Brewing Workshop', 'Brew Lab • Mar 5'],
    ],
    nearby: [
      ['Gourmet Coffee Tasting', 'Downtown Café • Jan 15'],
      ['Wine & Paint Night', 'Art Studio • Feb 20'],
      ['Spring Farmers Market', 'Central Square • Mar 25'],
      ['Summer Music Festival', 'Riverfront Amphitheater • Jun 15'],
      ['Community Book Club', 'Library Annex • Feb 5'],
      ['Brew Masters Competition', 'Brewery District • Mar 10'],
      ['Outdoor Yoga Retreat', 'Greenfield Park • Apr 12'],
      ['Crafting Workshop', 'Community Center • Apr 30'],
    ],
  },
  sports: {
    title: 'Explore Sport Events in New York',
    subtitle: 'Find matches and tournaments near you',
    nearbyTitle: 'Sport Events Nearby',
    hot: [
      ['College Basketball', 'MMA Arena • Dec 1'],
      ['Bike the Bay', 'Shoreline Park • Dec 8'],
      ['NBA Finals', 'Madison Square Garden • Dec 2'],
      ['Rhythmic Gymnastics', 'Olympic Park • Dec 7'],
    ],
    nearby: [
      ['Basketball Championship Finals', 'Hoops Arena • Mar 15'],
      ['Marathon for Charity', 'City Park • Apr 5'],
      ['Swimming Gala', 'Aquatic Center • Jul 12'],
      ['Rock Climbing Challenge', 'Mountain Summit • Oct 30'],
      ['Cycling Grand Tour', 'Mountain Trail • May 10'],
      ['Soccer League Match', 'Stadium Field • Jun 1'],
      ['Tennis Open', 'Court 3 • Aug 20'],
      ['Surfing Competition', 'Ocean Beach • Sep 25'],
    ],
  },
  movies: {
    title: 'Explore Movies in New York',
    subtitle: 'Find the latest movie releases in theatres near you',
    nearbyTitle: 'Movies Nearby',
    hot: [
      ["New Year's Eve Gala", 'Downtown Plaza • Dec 31'],
      ['Spring Film Showcase', 'Community Theater • Mar 20'],
      ['Holiday Film Festival', 'Civic Center • Dec 12'],
      ['Classic Movie Night', 'Library Auditorium • Jan 10'],
    ],
    nearby: [
      ['Indie Film Festival', 'Downtown Theater • May 5'],
      ['Jazz Music Showcase', 'Riverside Park • Jul 15'],
      ['Summer Blockbuster Screening', 'Open Air Plaza • Sep 14'],
      ['Holiday Movie Marathon', 'Community Theater • Dec 19'],
      ['Classic Movie Night', 'Heritage Cinema • Jun 10'],
      ['Documentary Premiere', 'Art House Cinema • Aug 22'],
      ['Animation Film Festival', 'Cultural Center • Oct 8'],
      ['Music and Film Gala', 'City Hall • Nov 12'],
    ],
  },
  comedy: {
    title: 'Explore Comedy Events in New York',
    subtitle: 'Laugh out loud at live standup comedy shows',
    nearbyTitle: 'Comedy Events Nearby',
    hot: [
      ['Comedy Roast Battle', 'Comedy Club • October 5'],
      ['Open Mic Night', 'Local Cafe • November 18'],
      ['Stand-Up Comedy Night', 'Downtown Theater • August 22'],
      ['Improv Showdown', 'City Hall • September 10'],
    ],
    nearby: [
      ['Jazz Night Extravaganza', 'Blue Note Club • Apr 22'],
      ['Open Mic Poetry Slam', 'Café Verse • Jun 5'],
      ['Magic & Comedy Fusion Show', 'Mystic Theatre • Aug 25'],
      ['Holiday Comedy Special', 'Festive Hall • Dec 1'],
      ['Stand-Up Comedy Showcase', 'Laugh Factory • May 10'],
      ['Improv Comedy Madness', 'The Comedy Loft • Jul 18'],
      ['Late Night Comedy Roast', 'The Roast House • Sep 30'],
      ['Family Comedy Matinee', "Kid's Fun Zone • Oct 14"],
    ],
  },
  wellness: {
    title: 'Explore Wellness Events in New York',
    subtitle: 'Find yoga and meditation events nearby',
    nearbyTitle: 'Wellness Events Nearby',
    hot: [
      ['Nutrition and Wellness Talk', 'Health Café • Feb 18'],
      ['Self-Care Weekend Retreat', 'Peaceful Valley • Mar 22'],
      ['Nature Walk and Mindfulness', 'Greenway Trail • Dec 1'],
      ['Yoga for Beginners Series', 'Wellness Hub • Jan 15'],
    ],
    nearby: [
      ['Yoga Retreat in the Mountains', 'Serene Hills • Apr 20'],
      ['Wellness Festival', 'Community Park • Jun 12'],
      ['Outdoor Yoga Class', 'Riverside • Aug 23'],
      ['Chakra Balancing Workshop', 'Harmony Space • Nov 4'],
      ['Guided Meditation Workshop', 'Zen Center • May 5'],
      ['Mindfulness and Stress Relief Seminar', 'City Library • Jul 8'],
      ['Holistic Healing Fair', 'Convention Center • Sep 14'],
      ['Breathwork and Meditation Session', 'Tranquility Studio • Oct 10'],
    ],
  },
  themeParks: {
    title: 'Explore Theme Parks in New York',
    subtitle: 'Discover thrilling rides and attractions',
    nearbyTitle: 'Theme Parks Nearby',
    hot: [
      ['Brewery Tour and Tasting', 'Craft Pavilion • Feb 28'],
      ["Children's Science Discovery Day", 'Local Museum • Jan 14'],
      ['Eco-Friendly Fair', 'Green Space • Apr 15'],
      ['Cultural Heritage Celebration', 'Historical Village • Nov 18'],
    ],
    nearby: [
      ['Summer Carnival Extravaganza', 'Downtown Park • Jun 15'],
      ['Winter Wonderland Festival', 'City Square • Dec 10'],
      ['Spring Fling Music Festival', 'Central Plaza • May 12'],
      ['Fitness Bootcamp Challenge', 'Community Gym • Mar 25'],
      ['Haunted House Experience', 'Old Mill • Oct 1'],
      ['Food Truck Rally', 'Riverfront • Aug 5'],
      ['Starlight Movie Nights', 'Beachside • Jul 8'],
      ['Art in the Park Exhibition', 'Arts District • Sept 22'],
    ],
  },
  nightlife: {
    title: 'Explore Night Parties in New York',
    subtitle: 'Groove and dance the night away with top DJs and parties',
    nearbyTitle: 'Night Parties Nearby',
    hot: [
      ['Winter Wonderland Gala', 'Crystal Hall • Dec 15'],
      ["New Year's Eve Bash", 'Skyview Terrace • Dec 31'],
      ['Halloween Costume Contest', 'Spooky Hollow • Oct 31'],
      ['Thanksgiving Feast', 'Community Center • Nov 28'],
    ],
    nearby: [
      ['Jazz Night', 'Rooftop Lounge • Feb 20'],
      ['Wine & Paint Night', 'Art Studio • Apr 10'],
      ['Outdoor Movie Night', 'City Park • Jun 18'],
      ['Silent Disco Party', 'Downtown Plaza • Sep 15'],
      ['Masquerade Ball', 'Grand Ballroom • Mar 5'],
      ['Karaoke Madness', 'Sing-Along Bar • May 12'],
      ['Beach Bonfire Bash', 'Sunny Shores • Jul 25'],
      ['Craft Beer Festival', 'Brewery District • Aug 30'],
    ],
  },
};

const mobile: Record<CategoryTheme, MobileContent> = {
  music: {
    title: 'Explore Music Events in New York',
    subtitle: 'Concerts, live shows and festivals near you',
    nearbyTitle: 'Music Events Nearby',
    hot: [
      ['Rock the Night Away', 'Downtown Arena • Jan 15'],
      ['Hip Hop Fest 2023', 'Riverfront Stage • Mar 5'],
      ['Classical Evening Gala', 'Concert Hall • Feb 10'],
      ['Indie Music Showcase', 'Art District • Apr 20'],
    ],
    nearby: [
      ['Rock the Night Away', 'Downtown Arena • Jan 15'],
      ['Hip Hop Fest 2023', 'Riverfront Stage • Mar 5'],
      ['Classical Evening Gala', 'Concert Hall • Feb 10'],
      ['Indie Music Showcase', 'Art District • Apr 20'],
    ],
  },
  nightlife: {
    title: 'Explore Night Parties in New York',
    subtitle: 'Groove and dance with top DJs and parties',
    nearbyTitle: 'Night Parties Nearby',
    hot: [
      ['Retro Disco Party', 'Neon Nightclub • Jul 26'],
      ['Wine and Dine Gala', 'Riverside Viney... • Aug 12'],
      ['Autumn Harvest Festival', 'City Park Pavilion • Sep 15'],
      ['Halloween Spooktacul...', 'Haunted House • Oct 31'],
    ],
    nearby: [
      ['Starlit Soirée', 'Skyline Rooftop • Mar 15'],
      ['Masquerade Ball', 'The Grand Ballr... • Apr 22'],
      ['Beach Bonfire Bash', 'Ocean View B... • May 30'],
      ['Craft Cocktails Night', 'Downtown Distil... • Jun 18'],
    ],
  },
  sports: {
    title: 'Explore Sports Events in New York',
    subtitle: 'Find matches and tournaments near you',
    nearbyTitle: 'Sport Events Nearby',
    hot: [
      ['NBA Screening', 'Old Town Theatre • Jun 1'],
      ['College Basketball', 'Amphitheater • Jun 20'],
      ['Community Run', 'City Complex • Jul 10'],
      ['Art in the Park Festival', 'Botanical Gard... • Aug 25'],
    ],
    nearby: [
      ['Outdoor Yoga Session', 'Greenfield Park • Mar 12'],
      ['Jazz Under the Stars', 'City Plaza • Apr 5'],
      ['Spring Bike Ride', 'River Trail • Apr 20'],
      ['Football Charity Match', 'Downtown Arena • May 15'],
    ],
  },
  movies: {
    title: 'Explore Movies in New York',
    subtitle: 'Latest releases in theatres near you',
    nearbyTitle: 'Movies Nearby',
    hot: [
      ['Classic Film Screening', 'The Old Theater • Jun 3'],
      ['Horror Movie Marathon', 'Midnight Cinema • Jul 25'],
      ['Romantic Comedy Ni...', "Lover's Lane • Aug 14"],
      ['Anime Showcase', 'Corner Theater • Sep 30'],
    ],
    nearby: [
      ['Star Wars Marathon', 'Galaxy Theater • Mar 5'],
      ['Jazz Night', 'Downtown Club • Mar 12'],
      ['Outdoor Movie Night', 'City Park • Apr 15'],
      ['Film Festival', 'Cineplex • May 20'],
    ],
  },
  comedy: {
    title: 'Explore Comedy Events in New York',
    subtitle: 'Laugh out loud at live standup comedy shows',
    nearbyTitle: 'Comedy Events Nearby',
    hot: [
      ['Open Mic Madness', 'The Local Tavern • Jul 22'],
      ['Roast Battle', 'City Hall Theater • Aug 30'],
      ['Stand-Up Showcase', 'The Main Stage • Sep 14'],
      ['Laugh Fest Gala', 'Convention Ce... • Oct 28'],
    ],
    nearby: [
      ['Laughs Under the Stars', 'Skyline Rooftop • Mar 5'],
      ['Stand-Up at the Shore', 'Beachside Pavil... • Apr 12'],
      ['Comedy Night', 'Comedy Club • May 19'],
      ['Improv Jam', 'The Funhouse • Jun 15'],
    ],
  },
  wellness: {
    title: 'Explore Wellness Events in New York',
    subtitle: 'Find yoga and meditation events nearby',
    nearbyTitle: 'Wellness Events Nearby',
    hot: [
      ['Yoga in the Park', 'Lakeside Park • Jul 30'],
      ['Meditation Under Stars', 'Starlight Pavilion • Aug 18'],
      ['Wellness Festival 2023', 'Downtown Sq. • Sep 12'],
      ['Retreat to Rejuvenate', 'Mountain Lodge • Oct 10'],
    ],
    nearby: [
      ['Mindful Mornings', 'Riverfront Studio • Mar 5'],
      ['Sunset Sound Bath', 'Harmony Welln... • Apr 20'],
      ['Breath and Balance', 'Serenity Hill • May 15'],
      ['Nourish Your Soul Wo...', 'Green Leaf • Jun 22'],
    ],
  },
  themeParks: {
    title: 'Explore Theme Park Events in New York',
    subtitle: 'Discover thrilling rides and attractions',
    nearbyTitle: 'Theme Parks Nearby',
    hot: [
      ['Artisan Coffee Tasting', 'The Coffee Hou.. • Dec 12'],
      ['Caffeine Crawl', 'Riverside Lounge • Mar 5'],
      ['Brewmasters Festivals', 'Skyline Rooftop • Apr 12'],
      ['Espresso Yourself', 'City Library • May 20'],
    ],
    nearby: [
      ['Coffee and Canvas', 'Central Park Café • Feb 10'],
      ['Caffeine Crawl', 'Riverside Lounge • Mar 5'],
      ['Brewmasters Festivals', 'Skyline Rooftop • Apr 12'],
      ['Espresso Yourself', 'City Library • May 20'],
    ],
  },
  coffee: {
    title: 'Explore Coffee Parties and Events in New York',
    subtitle: 'Tastings, meetups, and brewing near you',
    nearbyTitle: 'Coffee Parties Nearby',
    hot: [
      ['Artisan Coffee Tasting', 'The Coffee Hou.. • Dec 12'],
      ['Caffeine Crawl', 'Riverside Lounge • Mar 5'],
      ['Brewmasters Festivals', 'Skyline Rooftop • Apr 12'],
      ['Espresso Yourself', 'City Library • May 20'],
    ],
    nearby: [
      ['Coffee and Canvas', 'Central Park Café • Feb 10'],
      ['Caffeine Crawl', 'Riverside Lounge • Mar 5'],
      ['Brewmasters Festivals', 'Skyline Rooftop • Apr 12'],
      ['Espresso Yourself', 'City Library • May 20'],
    ],
  },
};

const musicArtists: [string, string][] = [
  ['Marcus Cole', 'Indie'],
  ['The Acoustic Duo', 'Classical, Indie'],
  ['Classico Hermanos', 'Classical'],
  ['The Midnight Riders', 'Hip Hop'],
  ['Sara Jones', 'Rock, Hip Hop'],
  ['DJ Diesel', 'Electronic'],
];

const mobileArtists: [string, string, string][] = [
  ['The Jazz Quartet', 'Jazz', 'martist1'],
  ['The Acoustic Duo', 'Electronic', 'martist2'],
  ['The Indie Trio', 'Indie Rock', 'artist3'],
];

const FILTERS = ['All Events', 'Today', 'This Week', 'This Month', 'Free Events'];

/* ------------------------------------------------------------------ */
/* Styled pieces                                                       */
/* ------------------------------------------------------------------ */

const themeColor = (theme: CategoryTheme) => colors[theme];

const Glow = styled.div<{ $theme: CategoryTheme; $h: number }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: ${p => p.$h}px;
  pointer-events: none;
  background: linear-gradient(180deg, ${p => themeColor(p.$theme).alpha[10]} 0%, ${p => themeColor(p.$theme).alpha[0]} 100%);
`;

const Page = styled.div<{ $pad: number }>`
  position: relative;
  padding: 0 ${p => p.$pad}px;
`;

/* Category nav */

const NavWrap = styled.nav<{ $mobile: boolean; $theme: CategoryTheme }>`
  position: relative;
  display: flex;
  justify-content: ${p => (p.$mobile ? 'flex-start' : 'center')};
  gap: ${p => (p.$mobile ? 0 : 0)}px;
  margin: 0 ${p => (p.$mobile ? -16 : 0)}px;
  padding: ${p => (p.$mobile ? '0 0 0 4px' : '0')};
  overflow: hidden;
  border-bottom: 1px solid ${colors.neutral.light.alpha[5]};
`;

const NavItem = styled.button<{ $active: boolean; $theme: CategoryTheme; $mobile: boolean }>`
  position: relative;
  flex: none;
  width: ${p => (p.$mobile ? 72 : 120)}px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: ${p => (p.$mobile ? 8 : 12)}px;
  padding: 0 0 ${p => (p.$mobile ? 12 : 16)}px;
  height: ${p => (p.$mobile ? 76 : 148)}px;
  background: none;
  border: none;
  cursor: pointer;
  font-family: ${typography.fontFamily.primary};
  font-size: ${p => (p.$mobile ? 12 : 14)}px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${p => (p.$active ? themeColor(p.$theme)[400] : colors.neutral[400])};
  &::after {
    content: '';
    position: absolute;
    left: ${p => (p.$mobile ? 4 : 2)}px;
    right: ${p => (p.$mobile ? 4 : 2)}px;
    bottom: -1px;
    height: 1px;
    background: ${p => (p.$active ? `linear-gradient(90deg, ${themeColor(p.$theme)[400]}, transparent)` : 'transparent')};
  }
`;

const NavIconBox = styled.span<{ $active: boolean; $theme: CategoryTheme; $mobile: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${p => (p.$mobile ? 40 : p.$active ? 72 : 60)}px;
  height: ${p => (p.$mobile ? 40 : p.$active ? 72 : 60)}px;
  border-radius: ${p => (p.$mobile ? 12 : 16)}px;
  overflow: hidden;
  background: ${p => (p.$active ? themeColor(p.$theme).alpha[50] : 'transparent')};
  box-shadow: ${p => (p.$active ? `0 0 32px ${themeColor(p.$theme).alpha[25]}, inset 0 0 0 1px ${themeColor(p.$theme).alpha[50]}` : 'none')};
  transition: all 200ms ease;
  img { display: block; width: 100%; height: 100%; }
`;

/* Hero */

const Hero = styled.div<{ $mobile: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding-top: ${p => (p.$mobile ? 50 : 108)}px;
`;

const Title = styled.h1<{ $mobile: boolean }>`
  margin: 0;
  max-width: ${p => (p.$mobile ? 330 : 640)}px;
  font-size: ${p => (p.$mobile ? 32 : 60)}px;
  line-height: ${p => (p.$mobile ? 32 : 64)}px;
  font-weight: ${typography.fontWeights.bold};
  letter-spacing: -0.02em;
  background: linear-gradient(180deg, ${colors.neutral[50]} 0%, ${colors.neutral[400]} 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtitle = styled.p<{ $mobile: boolean }>`
  margin: ${p => (p.$mobile ? 20 : 24)}px 0 0;
  font-size: ${p => (p.$mobile ? 14 : 18)}px;
  line-height: ${p => (p.$mobile ? 20 : 26)}px;
  color: ${colors.neutral[200]};
`;

const Search = styled.div<{ $mobile: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  width: ${p => (p.$mobile ? '100%' : '480px')};
  height: ${p => (p.$mobile ? 48 : 64)}px;
  margin-top: ${p => (p.$mobile ? 40 : 40)}px;
  padding: 0 ${p => (p.$mobile ? 16 : 24)}px;
  border-radius: 999px;
  background: ${colors.neutral.light.alpha[5]};
  border: 1px solid ${colors.neutral.light.alpha[10]};
  color: ${colors.neutral[600]};
  font-size: ${p => (p.$mobile ? 14 : 16)}px;
  white-space: nowrap;
  overflow: hidden;
  svg { flex: none; color: ${colors.neutral[400]}; }
`;

/* Sections */

const SectionHead = styled.h2<{ $mobile: boolean }>`
  margin: 0;
  font-size: ${p => (p.$mobile ? 20 : 32)}px;
  line-height: ${p => (p.$mobile ? 24 : 40)}px;
  font-weight: ${typography.fontWeights.medium};
  letter-spacing: -0.01em;
  color: ${colors.neutral[200]};
`;

const Block = styled.section<{ $top: number }>`
  margin-top: ${p => p.$top}px;
`;

const Row = styled.div<{ $gap: number; $top: number; $pad?: number }>`
  display: flex;
  gap: ${p => p.$gap}px;
  margin-top: ${p => p.$top}px;
  margin-right: -${p => p.$pad ?? 0}px;
  overflow: hidden;
`;

const Grid = styled.div<{ $mobile: boolean; $top: number }>`
  display: grid;
  grid-template-columns: ${p => (p.$mobile ? 'repeat(2, 156px)' : 'repeat(4, 292px)')};
  justify-content: ${p => (p.$mobile ? 'center' : 'space-between')};
  gap: ${p => (p.$mobile ? '20px 16px' : '32px 24px')};
  margin-top: ${p => p.$top}px;
`;

const Filters = styled.div<{ $mobile: boolean }>`
  display: flex;
  align-items: center;
  gap: ${p => (p.$mobile ? 8 : 12)}px;
  margin-top: ${p => (p.$mobile ? 20 : 36)}px;
  margin-right: ${p => (p.$mobile ? -16 : 0)}px;
  overflow: hidden;
`;

const Chip = styled.span<{ $active?: boolean; $theme: CategoryTheme; $mobile: boolean }>`
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: ${p => (p.$mobile ? 40 : 48)}px;
  padding: 0 ${p => (p.$mobile ? 16 : 20)}px;
  border-radius: ${p => (p.$mobile ? 12 : 14)}px;
  font-size: ${p => (p.$mobile ? 14 : 16)}px;
  white-space: nowrap;
  color: ${p => (p.$active ? themeColor(p.$theme)[300] : colors.neutral[400])};
  background: ${p => (p.$active ? themeColor(p.$theme).alpha[25] : colors.neutral.light.alpha[5])};
  border: 1px solid ${p => (p.$active ? themeColor(p.$theme).alpha[50] : colors.neutral.light.alpha[10])};
`;

const Divider = styled.span`
  flex: none;
  width: 1px;
  height: 24px;
  background: ${colors.neutral.light.alpha[10]};
`;

const Cta = styled.div<{ $top: number }>`
  display: flex;
  justify-content: center;
  margin-top: ${p => p.$top}px;
`;

const ArtistGrid = styled.div<{ $mobile: boolean }>`
  display: ${p => (p.$mobile ? 'grid' : 'flex')};
  grid-template-columns: repeat(3, 120px);
  gap: ${p => (p.$mobile ? '24px 12px' : '24px')};
  margin-top: ${p => (p.$mobile ? 16 : 57)}px;
  margin-right: ${p => (p.$mobile ? -16 : -100)}px;
  overflow: hidden;
`;

const Chevron = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
    <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" />
    <path d="M13.500 13.500L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Frame                                                               */
/* ------------------------------------------------------------------ */

export const DiscoveryPageFrame: React.FC<{ variant: HomeVariant }> = ({ variant }) => {
  const [theme, setTheme] = useState<CategoryTheme>('music');
  const isDesktop = variant === 'desktop';
  const mob = !isDesktop;
  const folder = FOLDER[theme];
  const c = isDesktop ? desktop[theme] : mobile[theme];
  const btnTheme = theme as 'music';
  const noop = () => {};

  const eventCard = (ev: Ev, src: string, size: 'big' | 'medium' | 'small', key: string) => (
    <EventCard key={key} size={size} theme={theme} title={ev[0]} info={ev[1]} imageUrl={src} />
  );

  return (
    <Frame $width={isDesktop ? 1440 : 360}>
      <Glow $theme={theme} $h={isDesktop ? 700 : 420} />

      <HeaderOverlay>
        {mob && <StatusBar />}
        {isDesktop && <Topbar type="Web" size="Big" state="Neutral" onSignUp={noop} />}
        {variant === 'mobile-web' && <Topbar type="Web" size="Small" state="Default" onMenuToggle={noop} />}
        {variant === 'mobile-app' && <Topbar type="App" size="Small" state="Default" onLocationClick={noop} />}
      </HeaderOverlay>

      <Page $pad={isDesktop ? 100 : 16} style={{ paddingTop: isDesktop ? 87 : 124 }}>
        {/* Category navigation */}
        <NavWrap $mobile={mob} $theme={theme} aria-label="Categories">
          {NAV.map(n => {
            const active = n.theme === theme;
            return (
              <NavItem key={n.theme} $active={active} $theme={n.theme} $mobile={mob} onClick={() => setTheme(n.theme)}>
                <NavIconBox $active={active} $theme={n.theme} $mobile={mob}>
                  <img src={mob ? categoryIcons[n.theme].small : categoryIcons[n.theme].big} alt="" />
                </NavIconBox>
                {n.label}
              </NavItem>
            );
          })}
        </NavWrap>

        {/* Hero */}
        <Hero $mobile={mob}>
          <Title $mobile={mob}>{c.title}</Title>
          <Subtitle $mobile={mob}>{c.subtitle}</Subtitle>
          <Search $mobile={mob}>
            <SearchIcon />
            {mob ? 'Search for events, venues, organisers...' : 'Search for events, venues, organisers and more...'}
          </Search>
        </Hero>

        {/* Hot events */}
        <Block $top={isDesktop ? 160 : 65}>
          <SectionHead $mobile={mob}>Hot Events Right Now</SectionHead>
          {isDesktop ? (
            <Row $gap={24} $top={53} $pad={100}>
              {c.hot.map((ev, i) => eventCard(ev, photo(folder, `d-h${i + 1}`), 'big', `h${i}`))}
            </Row>
          ) : (
            <Grid $mobile $top={31}>
              {c.hot.map((ev, i) => eventCard(ev, photo(folder, `m-h${i + 1}`), 'small', `h${i}`))}
            </Grid>
          )}
          {mob && (
            <Cta $top={34}>
              <ButtonPrimary size="small" theme={btnTheme}>View More</ButtonPrimary>
            </Cta>
          )}
        </Block>

        {/* Top artists (Music only) */}
        {theme === 'music' && (
          <Block $top={isDesktop ? 160 : 56}>
            <SectionHead $mobile={mob}>Discover Top Artists</SectionHead>
            <ArtistGrid $mobile={mob}>
              {isDesktop
                ? musicArtists.map(([name, genre], i) => (
                    <ArtistCard key={name} size="big" category="music" name={name} genre={genre} imageUrl={photo('music', `artist${i + 1}`)} />
                  ))
                : [...mobileArtists, ...mobileArtists].map(([name, genre, file], i) => (
                    <ArtistCard key={`${name}-${i}`} size="small" category="music" name={name} genre={genre} imageUrl={photo('music', file)} />
                  ))}
            </ArtistGrid>
          </Block>
        )}

        {/* Nearby */}
        <Block $top={isDesktop ? 160 : 56}>
          <SectionHead $mobile={mob}>{c.nearbyTitle}</SectionHead>
          <Filters $mobile={mob}>
            <Chip $theme={theme} $mobile={mob}>Sort By <Chevron /></Chip>
            <Divider />
            {FILTERS.map((f, i) => (
              <Chip key={f} $active={i === 0} $theme={theme} $mobile={mob}>{f}</Chip>
            ))}
          </Filters>
          {isDesktop ? (
            <Grid $mobile={false} $top={79}>
              {c.nearby.map((ev, i) => eventCard(ev, photo(folder, `d-n${i + 1}`), 'medium', `n${i}`))}
            </Grid>
          ) : (
            <Grid $mobile $top={20}>
              {c.nearby.map((ev, i) => eventCard(ev, photo(folder, `m-n${i + 1}`), 'small', `n${i}`))}
            </Grid>
          )}
          <Cta $top={isDesktop ? 80 : 34}>
            <ButtonPrimary size={isDesktop ? 'big' : 'small'} theme={btnTheme}>View More</ButtonPrimary>
          </Cta>
        </Block>
      </Page>

      <Footer mobile={mob} />
    </Frame>
  );
};
