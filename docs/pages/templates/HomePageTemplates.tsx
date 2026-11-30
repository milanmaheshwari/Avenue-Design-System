/**
 * Home Page template frames
 * Desktop Web (1440), Mobile Web (360) and Mobile App (360), composed from
 * Avenue components and design tokens.
 */

import React from 'react';
import styled from 'styled-components';
import { colors, spacing, typography } from '../../../tokens';
import {
  ArtistCard,
  ButtonHighlighted,
  ButtonPrimary,
  CategoryCard,
  EventCard,
  Topbar,
} from '../../../components';
import type { CategoryTheme, EventTheme } from '../../../components';
import type { HomeVariant } from './TemplatePreview';
import logoIcon from '../../../assets/logo-icon-big.svg';
import iconMusicBig from '../../../assets/category-icon-music-big.svg';
import iconMusic from '../../../assets/category-icon-music.svg';
import iconNightlifeBig from '../../../assets/category-icon-nightlife-big.svg';
import iconNightlife from '../../../assets/category-icon-nightlife.svg';
import iconCoffeeBig from '../../../assets/category-icon-coffee-big.svg';
import iconCoffee from '../../../assets/category-icon-coffee.svg';
import iconSportsBig from '../../../assets/category-icon-sports-big.svg';
import iconSports from '../../../assets/category-icon-sports.svg';
import iconMoviesBig from '../../../assets/category-icon-movies-big.svg';
import iconMovies from '../../../assets/category-icon-movies.svg';
import iconComedyBig from '../../../assets/category-icon-comedy-big.svg';
import iconComedy from '../../../assets/category-icon-comedy.svg';
import iconWellnessBig from '../../../assets/category-icon-wellness-big.svg';
import iconWellness from '../../../assets/category-icon-wellness.svg';
import iconThemeParksBig from '../../../assets/category-icon-themeparks-big.svg';
import iconThemeParks from '../../../assets/category-icon-themeparks.svg';

import jazz from '../../../assets/templates/jazz.jpg';
import laughRiot from '../../../assets/templates/laugh-riot.jpg';
import cinema from '../../../assets/templates/cinema.jpg';
import stadium from '../../../assets/templates/stadium.jpg';
import coldplay from '../../../assets/templates/coldplay.jpg';
import piano from '../../../assets/templates/piano.jpg';
import basketball from '../../../assets/templates/basketball.jpg';
import cycling from '../../../assets/templates/cycling.jpg';
import nba from '../../../assets/templates/nba.jpg';
import newYears from '../../../assets/templates/new-years.jpg';
import foodTruck from '../../../assets/templates/food-truck.jpg';
import musicFestival from '../../../assets/templates/music-festival.jpg';
import comedyRoast from '../../../assets/templates/comedy-roast.jpg';
import openMic from '../../../assets/templates/open-mic.jpg';
import comedyCellar from '../../../assets/templates/comedy-cellar.jpg';
import marcusCole from '../../../assets/templates/marcus-cole.jpg';
import acousticDuo from '../../../assets/templates/acoustic-duo.jpg';
import classicoHermanos from '../../../assets/templates/classico-hermanos.jpg';
import midnightRiders from '../../../assets/templates/midnight-riders.jpg';
import saraJones from '../../../assets/templates/sara-jones.jpg';
import martyONeill from '../../../assets/templates/marty-oneill.jpg';
import jasmineLee from '../../../assets/templates/jasmine-lee.jpg';
import ronaldHarris from '../../../assets/templates/ronald-harris.jpg';
import sofiaRodriguez from '../../../assets/templates/sofia-rodriguez.jpg';
import derekTan from '../../../assets/templates/derek-tan.jpg';



/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

interface EventItem { title: string; info: string; image: string }
interface ArtistItem { name: string; genre: string; image: string }

const spotlightDesktop: EventItem[] = [
  { title: 'Jazz Under the Stars', info: 'City Park • Dec 1', image: jazz },
  { title: 'Laugh Riot Comedy Show', info: 'The Comedy Club • Feb 2', image: laughRiot },
  { title: 'Classic Cinema Night', info: 'Metro Theater • Nov 24', image: cinema },
  { title: 'Roar Stadium Games', info: 'City Arena • Dec 9', image: stadium },
];

const spotlightMobile: EventItem[] = [
  { title: 'Laugh Riot Comedy', info: 'The Giggle Spot • Dec 8', image: laughRiot },
  { title: 'Jazz Under the Stars', info: 'City Park • Dec 1', image: jazz },
  { title: 'Crimson Tide Screening', info: 'AMC Theater • Dec 22', image: cinema },
  { title: 'Harlem Hoops Classic', info: 'Madison Squ... • Dec 15', image: stadium },
];

const trendingDesktop: EventItem[] = [
  { title: 'Jazz Under the Stars', info: 'City Park • Dec 1', image: jazz },
  { title: 'Coldplay Live', info: 'Yankee Stadium • Dec 1', image: coldplay },
  { title: 'Classic Piano Night', info: 'Metro Theater • Dec 1', image: piano },
  { title: 'Roar Stadium Games', info: 'City Arena • Dec 1', image: stadium },
];

const musicDesktop: EventItem[] = [
  { title: 'Jazz Under the Stars', info: 'City Park • Dec 1', image: jazz },
  { title: 'Classic Piano Night', info: 'Metro Theater • Dec 1', image: piano },
  { title: 'Coldplay Live', info: 'Yankee Stadium • Dec 1', image: coldplay },
  { title: 'Jazz Under the Stars', info: 'City Park • Dec 1', image: jazz },
];

const musicMobile: EventItem[] = [
  { title: 'Rock the Night Away', info: 'Downtown Arena • Jan 15', image: jazz },
  { title: 'Hip Hop Fest 2023', info: 'Riverfront Stage • Mar 5', image: piano },
  { title: 'Classical Evening Gala', info: 'Concert Hall • Feb 10', image: musicFestival },
  { title: 'Indie Music Showcase', info: 'Art District • Apr 20', image: coldplay },
];

const sportsDesktop: EventItem[] = [
  { title: 'College Basketball', info: 'MMA Arena • Dec 1', image: basketball },
  { title: 'Bike the Bay', info: 'Shoreline Park • Dec 8', image: cycling },
  { title: 'NBA Finals', info: 'Madison Square Garden • Dec 2', image: nba },
  { title: 'Rhythmic Gymnastics', info: 'Olympic Park • Dec 5', image: stadium },
];

const nightDesktop: EventItem[] = [
  { title: "New Year's Eve Bash", info: 'Times Square • Dec 31', image: newYears },
  { title: 'Food Truck Rally', info: 'Brooklyn Bridge Park • August 20', image: foodTruck },
  { title: 'Music Festival', info: 'Central Park • July 15', image: musicFestival },
  { title: 'Charity Gala', info: 'Metropolitan Museum • Oct 3', image: openMic },
];

const comedyDesktop: EventItem[] = [
  { title: 'Comedy Roast Battle', info: 'Comedy Club • October 5', image: comedyRoast },
  { title: 'Open Mic Night', info: 'Local Cafe • November 18', image: openMic },
  { title: 'Stand-Up Comedy Night', info: 'Downtown Theater • August 22', image: comedyCellar },
  { title: 'Improv Showdown', info: 'City Hall • September 9', image: laughRiot },
];

const musicArtists: ArtistItem[] = [
  { name: 'Marcus Cole', genre: 'Indie', image: marcusCole },
  { name: 'The Acoustic Duo', genre: 'Classical, Indie', image: acousticDuo },
  { name: 'Classico Hermanos', genre: 'Classical', image: classicoHermanos },
  { name: 'The Midnight Riders', genre: 'Hip Hop', image: midnightRiders },
  { name: 'Sara Jones', genre: 'Rock, Hip Hop', image: saraJones },
];

const comedians: ArtistItem[] = [
  { name: "Marty O'Neill", genre: 'Indie', image: martyONeill },
  { name: 'Jasmine Lee', genre: 'Stand-Up', image: jasmineLee },
  { name: 'Ronald Harris', genre: 'Sketch Comedy', image: ronaldHarris },
  { name: 'Sofia Rodriguez', genre: 'Improvisational', image: sofiaRodriguez },
  { name: 'Derek Tan', genre: 'Satire', image: derekTan },
];

const mobileComedians: ArtistItem[] = [
  { name: 'Andrej Lisakov', genre: 'Freestyle', image: ronaldHarris },
  { name: "Marty O'Neill", genre: 'Indie', image: martyONeill },
  { name: 'Lara Jones', genre: 'Freestyle', image: jasmineLee },
];

const categories: { theme: CategoryTheme; title: string; mobileTitle?: string; subtitle: string; mobileSubtitle: string }[] = [
  { theme: 'music', title: 'Music', subtitle: 'Explore concerts, live shows and festivals near you', mobileSubtitle: 'Concerts, live shows and festivals near you' },
  { theme: 'nightlife', title: 'Night Parties', subtitle: 'Groove and dance the night away with top DJs and parties nearby', mobileSubtitle: 'Concerts, live shows and festivals near you' },
  { theme: 'coffee', title: 'Coffee Parties', mobileTitle: 'Coffee Party', subtitle: 'Taste brews and enjoy the company', mobileSubtitle: 'Taste brews and enjoy the company' },
  { theme: 'sports', title: 'Sports', subtitle: 'Find matches and tournaments near you', mobileSubtitle: 'Find matches and tournaments near you' },
  { theme: 'movies', title: 'Movies', subtitle: 'Find the latest movie releases in theatres near you', mobileSubtitle: 'Latest movie releases in theatres near you' },
  { theme: 'comedy', title: 'Comedy', subtitle: 'Laugh out loud at live standup comedy shows', mobileSubtitle: 'Laugh out loud at live comedy shows' },
  { theme: 'wellness', title: 'Wellness', subtitle: 'Find your inner peace with yoga and meditation events', mobileSubtitle: 'Find your inner peace with yoga & meditation' },
  { theme: 'themeParks', title: 'Theme Parks', subtitle: 'Experience the best rides with access to theme parks', mobileSubtitle: 'Experience the best rides with theme parks' },
];

export const categoryIcons: Record<CategoryTheme, { big: string; small: string }> = {
  music: { big: iconMusicBig, small: iconMusic },
  nightlife: { big: iconNightlifeBig, small: iconNightlife },
  coffee: { big: iconCoffeeBig, small: iconCoffee },
  sports: { big: iconSportsBig, small: iconSports },
  movies: { big: iconMoviesBig, small: iconMovies },
  comedy: { big: iconComedyBig, small: iconComedy },
  wellness: { big: iconWellnessBig, small: iconWellness },
  themeParks: { big: iconThemeParksBig, small: iconThemeParks },
};

const footerColumns: { title: string; links: string[] }[] = [
  { title: 'Categories', links: ['Music', 'Night Parties', 'Sports', 'Wellness', 'Coffee Parties', 'Comedy', 'Theme Parks', 'Movies'] },
  { title: 'Company', links: ['About Us', 'Careers', 'Press', 'Blog'] },
  { title: 'Support', links: ['Help Center', 'Contact Us', 'Privacy Policy', 'Terms of Service', 'Safety', 'Movies'] },
  { title: 'Partners', links: ['Create Event', 'Organiser Login', 'Venue Partners', 'Affiliates'] },
];

/* ------------------------------------------------------------------ */
/* Styled building blocks                                              */
/* ------------------------------------------------------------------ */

export const Frame = styled.div<{ $width: number }>`
  position: relative;
  width: ${p => p.$width}px;
  background: ${colors.neutral[950]};
  color: ${colors.neutral[50]};
  font-family: ${typography.fontFamily.primary};
  overflow: clip;
`;

const Section = styled.section<{ $pad: number; $top?: number }>`
  position: relative;
  padding: ${p => p.$top ?? 0}px ${p => p.$pad}px 0;
`;

const SectionTitle = styled.h2<{ $mobile: boolean; $color?: string }>`
  margin: 0;
  font-family: ${typography.fontFamily.primary};
  font-size: ${p => (p.$mobile ? typography.mobile.heading[300]?.fontSize ?? '24px' : typography.desktop.heading[300].fontSize)};
  line-height: ${p => (p.$mobile ? typography.mobile.heading[300]?.lineHeight ?? '28px' : typography.desktop.heading[300].lineHeight)};
  font-weight: ${typography.fontWeights.bold};
  letter-spacing: -0.02em;
  color: ${p => p.$color ?? colors.neutral[200]};
`;

const SectionSub = styled.p<{ $mobile: boolean }>`
  margin: ${spacing[2]} 0 0;
  font-size: ${p => (p.$mobile ? '14px' : '18px')};
  line-height: ${p => (p.$mobile ? '20px' : '26px')};
  color: ${colors.neutral[200]};
  opacity: 0.85;
`;

const Row = styled.div<{ $gap: number }>`
  display: flex;
  gap: ${p => p.$gap}px;
  overflow: hidden;
`;

const Grid2 = styled.div<{ $gap: number }>`
  display: grid;
  grid-template-columns: repeat(2, max-content);
  justify-content: center;
  gap: ${p => p.$gap}px;
`;

const CategoryGrid = styled.div<{ $mobile: boolean }>`
  display: grid;
  grid-template-columns: ${p => (p.$mobile ? 'repeat(2, 160px)' : 'repeat(4, 300px)')};
  justify-content: ${p => (p.$mobile ? 'center' : 'space-between')};
  gap: 12px;
`;

const Panel = styled.div<{ $theme: string; $mobile: boolean }>`
  position: relative;
  margin: ${p => (p.$mobile ? '0 8px' : '0 40px')};
  padding: ${p => (p.$mobile ? '24px 12px 24px' : '56px 60px 48px')};
  border-radius: ${p => (p.$mobile ? '24px' : '40px')};
  border: 1px solid ${colors.neutral.light.alpha[10]};
  background: linear-gradient(135deg, ${p => themeAlpha(p.$theme, 10)} 0%, ${p => themeAlpha(p.$theme, 0)} 70%), ${colors.neutral[950]};
`;

/* styled(ButtonPrimary) would swallow the `theme` prop (reserved by styled-components),
   so the width override is applied through a wrapper instead. */
const WideButtonWrap = styled.div`
  display: inline-flex;
  button {
    width: auto;
    min-width: 160px;
  }
`;

export const WideButton: React.FC<React.ComponentProps<typeof ButtonPrimary>> = props => (
  <WideButtonWrap>
    <ButtonPrimary {...props} />
  </WideButtonWrap>
);

const PanelCta = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${spacing[12]};
`;

const ArtistRow = styled.div<{ $gap: number; $center?: boolean }>`
  display: flex;
  gap: ${p => p.$gap}px;
  overflow: hidden;
  justify-content: ${p => (p.$center ? 'center' : 'flex-start')};
`;

const SubHeading = styled.h3<{ $mobile: boolean; $color: string }>`
  margin: ${p => (p.$mobile ? '32px 0 16px' : '64px 0 32px')};
  font-size: ${p => (p.$mobile ? '18px' : '28px')};
  line-height: ${p => (p.$mobile ? '24px' : '36px')};
  font-weight: ${typography.fontWeights.medium};
  letter-spacing: -0.01em;
  color: ${p => p.$color};
`;

const Centered = styled.div`
  display: flex;
  justify-content: center;
  margin-top: ${spacing[8]};
`;

function themeAlpha(theme: string, level: 0 | 5 | 10 | 25): string {
  const map: Record<string, { alpha: Record<number, string> }> = {
    music: colors.music,
    sports: colors.sports,
    nightlife: colors.nightlife,
    comedy: colors.comedy,
  };
  return (map[theme] ?? colors.primary).alpha[level];
}

function themeTitleColor(theme: string): string {
  const map: Record<string, string> = {
    music: colors.music[100],
    sports: colors.sports[100],
    nightlife: colors.nightlife[100],
    comedy: colors.comedy[100],
  };
  return map[theme] ?? colors.neutral[200];
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

const HeroWrap = styled.div<{ $height: number }>`
  position: relative;
  height: ${p => p.$height}px;
`;

const HeroLine = styled.span<{ $x: number }>`
  position: absolute;
  top: 87px;
  bottom: 0;
  left: ${p => p.$x}px;
  width: 1px;
  background: linear-gradient(180deg, ${colors.primary.alpha[25]} 0%, ${colors.primary.alpha[0]} 90%);
`;

const HeroCopy = styled.div<{ $top: number; $mobile: boolean }>`
  position: absolute;
  top: ${p => p.$top}px;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 0 ${p => (p.$mobile ? 24 : 0)}px;
`;

const Badge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${spacing[2]};
  padding: 6px 14px;
  border-radius: 999px;
  background: ${colors.primary.alpha[25]};
  border: 1px solid ${colors.primary.alpha[25]};
  font-size: 14px;
  line-height: 20px;
  color: ${colors.primary[200]};
  strong { font-weight: 700; color: ${colors.primary[100]}; }
`;

const HeroTitle = styled.h1<{ $mobile: boolean }>`
  margin: ${p => (p.$mobile ? '20px 0 12px' : '28px 0 20px')};
  font-size: ${p => (p.$mobile ? '40px' : typography.desktop.heading[100].fontSize)};
  line-height: ${p => (p.$mobile ? '46px' : '76px')};
  font-weight: ${typography.fontWeights.bold};
  letter-spacing: -0.02em;
  color: ${colors.primary[200]};
`;

const HeroText = styled.p<{ $mobile: boolean }>`
  margin: 0;
  max-width: ${p => (p.$mobile ? '300px' : '520px')};
  font-size: ${p => (p.$mobile ? '14px' : '18px')};
  line-height: ${p => (p.$mobile ? '20px' : '26px')};
  color: ${colors.neutral[200]};
`;

const FloatingCard = styled.div<{ $x: number; $y: number; $scale: number }>`
  position: absolute;
  left: ${p => p.$x}px;
  top: ${p => p.$y}px;
  transform: scale(${p => p.$scale});
  transform-origin: top left;
`;

const SparkleIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M6 1.5l1.2 3.3L10.5 6 7.2 7.2 6 10.5 4.8 7.2 1.5 6l3.3-1.2L6 1.5zM12 8.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" fill={colors.primary[300]} />
  </svg>
);

const ScrollDown: React.FC<{ id: string }> = ({ id }) => (
  <svg width="88" height="88" viewBox="0 0 88 88" fill="none" aria-label="Discover events, scroll down">
    <circle cx="44" cy="44" r="43" fill={colors.neutral[950]} stroke={colors.neutral.light.alpha[10]} />
    <defs>
      <path id={id} d="M44 44 m-31 0 a31 31 0 1 1 62 0 a31 31 0 1 1 -62 0" />
    </defs>
    <text fill={colors.neutral[50]} fontSize="8.5" fontWeight="700" letterSpacing="1.6" fontFamily="Satoshi, sans-serif">
      <textPath href={`#${id}`} startOffset="0">DISCOVER EVENTS • SCROLL DOWN •</textPath>
    </text>
    <path d="M37 52l7-14 7 14h-5l-2-4-2 4h-5z" fill={colors.primary[400]} />
  </svg>
);

const Hero: React.FC<{ variant: HomeVariant }> = ({ variant }) => {
  const desktop = variant === 'desktop';
  const mobile = !desktop;
  return (
    <HeroWrap $height={desktop ? 1010 : 560}>
      {(desktop ? [101, 246, 378, 455, 984, 1192, 1339] : [27, 62, 95, 268, 300, 335]).map(x => (
        <HeroLine key={x} $x={x} />
      ))}
      {desktop && (
        <>
          <FloatingCard $x={246} $y={144} $scale={0.72}>
            <EventCard size="medium" theme="primary" title={spotlightDesktop[0].title} info={spotlightDesktop[0].info} imageUrl={spotlightDesktop[0].image} />
          </FloatingCard>
          <FloatingCard $x={984} $y={144} $scale={0.72}>
            <EventCard size="medium" theme="primary" title={spotlightDesktop[2].title} info={spotlightDesktop[2].info} imageUrl={spotlightDesktop[2].image} />
          </FloatingCard>
          <FloatingCard $x={101} $y={537} $scale={0.95}>
            <EventCard size="medium" theme="primary" title={spotlightDesktop[1].title} info={spotlightDesktop[1].info} imageUrl={spotlightDesktop[1].image} />
          </FloatingCard>
          <FloatingCard $x={1062} $y={537} $scale={0.95}>
            <EventCard size="medium" theme="primary" title={spotlightDesktop[3].title} info={spotlightDesktop[3].info} imageUrl={spotlightDesktop[3].image} />
          </FloatingCard>
        </>
      )}
      <HeroCopy $top={desktop ? 328 : 150} $mobile={mobile}>
        <Badge>
          <SparkleIcon />
          <span><strong>New:</strong> Explore Wellness events</span>
        </Badge>
        <HeroTitle $mobile={mobile}>
          Find Amazing<br />Events Near You
        </HeroTitle>
        <HeroText $mobile={mobile}>
          {desktop ? 'From music to movies. From comedy to sports and more,' : 'From music to movies. From comedy to sports and more,'}
        </HeroText>
        <div style={{ marginTop: desktop ? 44 : 28 }}>
          <ScrollDown id={`scroll-path-${variant}`} />
        </div>
      </HeroCopy>
    </HeroWrap>
  );
};

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

const FooterWrap = styled.footer<{ $mobile: boolean }>`
  position: relative;
  margin-top: ${p => (p.$mobile ? 96 : 200)}px;
  border-top: 1px solid ${colors.neutral.light.alpha[5]};
  padding: ${p => (p.$mobile ? '32px 16px 32px' : '140px 200px 72px')};
`;

const Watermark = styled.div<{ $mobile: boolean }>`
  position: absolute;
  top: ${p => (p.$mobile ? -70 : -150)}px;
  left: 0;
  right: 0;
  height: ${p => (p.$mobile ? 70 : 150)}px;
  overflow: hidden;
  pointer-events: none;
  font-size: ${p => (p.$mobile ? 110 : 330)}px;
  line-height: 1;
  font-weight: 700;
  letter-spacing: -0.04em;
  color: ${colors.primary.alpha[10]};
  white-space: nowrap;
  user-select: none;
  span { position: absolute; bottom: -${p => (p.$mobile ? 26 : 80)}px; left: ${p => (p.$mobile ? 8 : 40)}px; }
`;

const FooterColumns = styled.div<{ $mobile: boolean }>`
  display: grid;
  grid-template-columns: repeat(${p => (p.$mobile ? 2 : 4)}, 1fr);
  gap: ${p => (p.$mobile ? '32px 16px' : '32px')};
`;

const FooterTitle = styled.h4<{ $mobile: boolean }>`
  margin: 0 0 ${p => (p.$mobile ? 16 : 24)}px;
  font-size: ${p => (p.$mobile ? 18 : 22)}px;
  line-height: 28px;
  font-weight: 500;
  color: ${colors.neutral[50]};
`;

const FooterLink = styled.a`
  display: block;
  margin-bottom: 12px;
  font-size: 16px;
  line-height: 21px;
  color: ${colors.neutral[400]};
  text-decoration: none;
  cursor: pointer;
  &:hover { color: ${colors.neutral[50]}; }
`;

const FooterBottom = styled.div<{ $mobile: boolean }>`
  display: flex;
  flex-direction: ${p => (p.$mobile ? 'column' : 'row')};
  justify-content: space-between;
  align-items: ${p => (p.$mobile ? 'flex-start' : 'flex-end')};
  gap: 24px;
  margin-top: ${p => (p.$mobile ? 24 : 56)}px;
  padding-top: ${p => (p.$mobile ? 24 : 48)}px;
  border-top: 1px solid ${colors.neutral.light.alpha[5]};
`;

const BrandRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 700;
  color: ${colors.neutral[50]};
`;

const BrandIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${colors.primary[600]};
  img { width: 18px; height: 18px; display: block; }
`;

const Copyright = styled.p`
  margin: 12px 0 16px;
  font-size: 14px;
  line-height: 20px;
  color: ${colors.neutral[400]};
`;

const Socials = styled.div`
  display: flex;
  gap: 16px;
  color: ${colors.neutral[400]};
`;

const StoreRow = styled.div`
  display: flex;
  gap: 8px;
`;

const StoreBadge = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  height: 40px;
  padding: 0 14px;
  border-radius: 8px;
  border: 1px solid ${colors.neutral[600]};
  background: ${colors.neutral[950]};
  font-size: 9px;
  line-height: 11px;
  color: ${colors.neutral[50]};
  b { font-size: 15px; line-height: 18px; font-weight: 600; }
`;

const GetApp = styled.span`
  font-size: 16px;
  color: ${colors.neutral[400]};
`;

const SocialIcons = () => (
  <>
    {['M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5a5 5 0 100 10 5 5 0 000-10z',
      'M22 5.8a8 8 0 01-2.4.7 4 4 0 001.8-2.3 8 8 0 01-2.6 1 4.1 4.1 0 00-7 3.7A11.6 11.6 0 013 4.6a4.1 4.1 0 001.3 5.5 4 4 0 01-1.9-.5v.1a4.1 4.1 0 003.3 4 4 4 0 01-1.9.1 4.1 4.1 0 003.8 2.8A8.2 8.2 0 012 18.3 11.6 11.6 0 008.3 20c7.5 0 11.7-6.3 11.7-11.7v-.5A8.300 8.300 0 0022 5.800z',
      'M4 3h16a1 1 0 011 1v16a1 1 0 01-1 1H4a1 1 0 01-1-1V4a1 1 0 011-1zm3 7v7h2.500v-7H7zm1.250-3.500a1.400 1.400 0 100 2.800 1.400 1.400 0 000-2.800zM11 10v7h2.500v-3.800c0-1 .5-1.700 1.400-1.700s1.300.6 1.300 1.700V17h2.500v-4.300c0-2-1-3-2.700-3-1 0-1.800.5-2.100 1V10H11z',
      'M21.600 7.200a2.500 2.500 0 00-1.800-1.800C18.300 5 12 5 12 5s-6.300 0-7.800.4a2.500 2.500 0 00-1.800 1.800C2 8.700 2 12 2 12s0 3.300.4 4.800a2.500 2.500 0 001.800 1.800C5.700 19 12 19 12 19s6.300 0 7.800-.4a2.500 2.500 0 001.800-1.800C22 15.300 22 12 22 12s0-3.300-.4-4.800zM10 15V9l5.200 3-5.200 3z',
    ].map((d, i) => (
      <svg key={i} width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d={d} fillRule="evenodd" />
      </svg>
    ))}
  </>
);

export const Footer: React.FC<{ mobile: boolean }> = ({ mobile }) => (
  <FooterWrap $mobile={mobile}>
    <Watermark $mobile={mobile}><span>Avenue</span></Watermark>
    <FooterColumns $mobile={mobile}>
      {footerColumns.map(col => (
        <div key={col.title}>
          <FooterTitle $mobile={mobile}>{col.title}</FooterTitle>
          {col.links.map(l => <FooterLink key={l}>{l}</FooterLink>)}
        </div>
      ))}
    </FooterColumns>
    <FooterBottom $mobile={mobile}>
      <div>
        <BrandRow><BrandIcon><img src={logoIcon} alt="" /></BrandIcon>Avenue Ticket</BrandRow>
        <Copyright>© 2025 Avenue Ticket. All rights reserved.</Copyright>
        <Socials><SocialIcons /></Socials>
      </div>
      <div style={{ display: 'flex', flexDirection: mobile ? 'column' : 'row', alignItems: mobile ? 'flex-start' : 'center', gap: mobile ? 12 : 16 }}>
        <GetApp>Get the app</GetApp>
        <StoreRow>
          <StoreBadge>GET IT ON<b>Google Play</b></StoreBadge>
          <StoreBadge>Download on the<b>App Store</b></StoreBadge>
        </StoreRow>
      </div>
    </FooterBottom>
  </FooterWrap>
);

/* ------------------------------------------------------------------ */
/* Shared sections                                                     */
/* ------------------------------------------------------------------ */

const EventsRow: React.FC<{
  items: EventItem[];
  mobile: boolean;
  theme?: EventTheme;
  trending?: boolean;
}> = ({ items, mobile, theme = 'primary', trending }) => {
  const cards = items.map((e, i) => (
    <EventCard
      key={`${e.title}-${i}`}
      size={mobile ? 'small' : 'big'}
      type={trending ? 'trending' : 'default'}
      trendingRank={trending ? i + 1 : undefined}
      theme={theme}
      title={e.title}
      info={e.info}
      imageUrl={e.image}
    />
  ));
  return mobile ? <Grid2 $gap={16}>{cards}</Grid2> : <Row $gap={24}>{cards}</Row>;
};

const ArtistsRow: React.FC<{ items: ArtistItem[]; mobile: boolean; category: 'music' | 'comedy' }> = ({ items, mobile, category }) => (
  <ArtistRow $gap={mobile ? 12 : 24} $center={false}>
    {items.map(a => (
      <ArtistCard
        key={a.name}
        size={mobile ? 'small' : 'big'}
        category={category}
        name={a.name}
        genre={a.genre}
        imageUrl={a.image}
      />
    ))}
  </ArtistRow>
);

interface ThemedSectionProps {
  mobile: boolean;
  theme: 'music' | 'sports' | 'nightlife' | 'comedy';
  eventTheme: EventTheme;
  title: string;
  subtitle: string;
  events: EventItem[];
  artists?: ArtistItem[];
  artistsTitle?: string;
  cta: string;
}

const ThemedSection: React.FC<ThemedSectionProps> = ({ mobile, theme, eventTheme, title, subtitle, events, artists, artistsTitle, cta }) => (
  <div style={{ marginTop: mobile ? 32 : 56 }}>
    <Panel $theme={theme} $mobile={mobile}>
      <SectionTitle $mobile={mobile} $color={themeTitleColor(theme)}>{title}</SectionTitle>
      <SectionSub $mobile={mobile}>{subtitle}</SectionSub>
      <div style={{ marginTop: mobile ? 20 : 48 }}>
        <EventsRow items={events} mobile={mobile} theme={eventTheme} />
      </div>
      {artists && artistsTitle && (
        <>
          <SubHeading $mobile={mobile} $color={themeTitleColor(theme)}>{artistsTitle}</SubHeading>
          <ArtistsRow items={artists} mobile={mobile} category={theme === 'comedy' ? 'comedy' : 'music'} />
        </>
      )}
      <PanelCta>
        <WideButton size={mobile ? 'small' : 'big'} theme={eventTheme === 'nightlife' ? 'nightlife' : (eventTheme as 'music' | 'sports' | 'comedy')}>
          {cta}
        </WideButton>
      </PanelCta>
    </Panel>
  </div>
);

/* ------------------------------------------------------------------ */
/* Status bar (Mobile App only)                                        */
/* ------------------------------------------------------------------ */

const StatusBarWrap = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 44px;
  padding: 0 24px 0 28px;
  font-size: 15px;
  font-weight: 600;
  color: ${colors.neutral[50]};
  background: rgba(10, 10, 10, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
`;

export const StatusBar: React.FC = () => (
  <StatusBarWrap>
    <span>9:41</span>
    <svg width="66" height="12" viewBox="0 0 66 12" fill="currentColor" aria-hidden>
      <rect x="0" y="7" width="3" height="5" rx="1" /><rect x="5" y="5" width="3" height="7" rx="1" /><rect x="10" y="2.500" width="3" height="9.500" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" />
      <path d="M30 3.500a8 8 0 00-10 0l1.400 1.500a6 6 0 017.200 0L30 3.500zM28 6a5 5 0 00-6 0l1.500 1.600a2.800 2.800 0 013 0L28 6zM25 8.600l-1.300 1.400h2.600L25 8.600z" />
      <rect x="40" y="0.500" width="23" height="11" rx="3" fill="none" stroke="currentColor" opacity="0.5" /><rect x="42" y="2.500" width="19" height="7" rx="1.800" />
    </svg>
  </StatusBarWrap>
);

/* ------------------------------------------------------------------ */
/* Home page frames                                                    */
/* ------------------------------------------------------------------ */

/* Zero-height sticky wrapper: the header floats over the hero and stays pinned while scrolling */
export const HeaderOverlay = styled.div`
  position: sticky;
  top: 0;
  z-index: 20;
  height: 0;
`;

export const HomePageFrame: React.FC<{ variant: HomeVariant }> = ({ variant }) => {
  const desktop = variant === 'desktop';
  const mobile = !desktop;
  const pad = desktop ? 100 : 16;
  const noop = () => {};

  return (
    <Frame $width={desktop ? 1440 : 360}>
      <HeaderOverlay>
        {mobile && <StatusBar />}
        {desktop && <Topbar type="Web" size="Big" state="Default" onSignUp={noop} />}
        {variant === 'mobile-web' && <Topbar type="Web" size="Small" state="Default" onMenuToggle={noop} />}
        {variant === 'mobile-app' && <Topbar type="App" size="Small" state="Default" onLocationClick={noop} />}
      </HeaderOverlay>

      <Hero variant={variant} />

      {/* In the Spotlight */}
      <Section $pad={pad}>
        <SectionTitle $mobile={mobile}>In the Spotlight</SectionTitle>
        <SectionSub $mobile={mobile}>Discover top events near you</SectionSub>
        <div style={{ marginTop: desktop ? 56 : 20 }}>
          <EventsRow items={desktop ? spotlightDesktop : spotlightMobile} mobile={mobile} />
        </div>
        {mobile && (
          <Centered><ButtonHighlighted type="neutral">View More</ButtonHighlighted></Centered>
        )}
      </Section>

      {/* Explore Categories */}
      <Section $pad={pad} $top={desktop ? 150 : 56}>
        <SectionTitle $mobile={mobile}>Explore Categories</SectionTitle>
        <SectionSub $mobile={mobile}>Discover events and activities around</SectionSub>
        <div style={{ marginTop: desktop ? 56 : 24 }}>
          <CategoryGrid $mobile={mobile}>
            {categories.map(c => (
              <CategoryCard
                key={c.theme}
                theme={c.theme}
                size={mobile ? 'small' : 'big'}
                title={mobile ? c.mobileTitle ?? c.title : c.title}
                subtitle={mobile ? c.mobileSubtitle : c.subtitle}
                icon={<img src={mobile ? categoryIcons[c.theme].small : categoryIcons[c.theme].big} alt="" width="100%" height="100%" />}
              />
            ))}
          </CategoryGrid>
        </div>
      </Section>

      {/* Trending Now */}
      <Section $pad={pad} $top={desktop ? 130 : 56}>
        <SectionTitle $mobile={mobile}>Trending Now</SectionTitle>
        <SectionSub $mobile={mobile}>Popular events around you</SectionSub>
        <div style={{ marginTop: desktop ? 56 : 20 }}>
          <EventsRow items={desktop ? trendingDesktop : spotlightMobile} mobile={mobile} trending />
        </div>
        {mobile && (
          <Centered><ButtonHighlighted type="neutral">View More</ButtonHighlighted></Centered>
        )}
      </Section>

      {/* Category sections */}
      <ThemedSection
        mobile={mobile}
        theme="music"
        eventTheme="music"
        title="Vibe With Music"
        subtitle="Concerts, live shows and festivals near you"
        events={desktop ? musicDesktop : musicMobile}
        artists={musicArtists}
        artistsTitle="Discover Top Artists"
        cta="Explore Music"
      />
      {desktop && (
        <>
          <ThemedSection
            mobile={false}
            theme="sports"
            eventTheme="sports"
            title="Move With Sports"
            subtitle="Wrestling, live competitions, stadiums thrills and more"
            events={sportsDesktop}
            cta="Explore Sports"
          />
          <ThemedSection
            mobile={false}
            theme="nightlife"
            eventTheme="nightlife"
            title="Night Parties"
            subtitle="Groove and dance the night away"
            events={nightDesktop}
            cta="Explore Night Parties"
          />
        </>
      )}
      <ThemedSection
        mobile={mobile}
        theme="comedy"
        eventTheme="comedy"
        title="Best In Comedy"
        subtitle="Laugh out loud at these shows"
        events={desktop ? comedyDesktop : musicMobile}
        artists={desktop ? comedians : mobileComedians}
        artistsTitle="Discover Top Comedians"
        cta="Explore Comedy"
      />

      <Footer mobile={mobile} />
    </Frame>
  );
};
