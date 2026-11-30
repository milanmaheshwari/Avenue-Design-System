/// <reference types="vite/client" />
/**
 * Organiser Page template frame (Desktop Web)
 * One organiser profile per category, with an optional banner image header.
 */

import React from 'react';
import styled from 'styled-components';
import { colors, typography } from '../../../tokens';
import { EventCard, Topbar } from '../../../components';
import type { CategoryTheme } from '../../../components';
import type { HomeVariant } from './TemplatePreview';
import { Footer, Frame, HeaderOverlay, StatusBar } from './HomePageTemplates';
import { EVENT_CATEGORIES, EventCategory } from './EventDetailsTemplates';

export { EVENT_CATEGORIES };
export type { EventCategory };

const images = import.meta.glob('../../../assets/templates/organiser/*.{jpg,png}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;
const img = (name: string): string => images[`../../../assets/templates/organiser/${name}`];

type Ev = [title: string, info: string];
interface Organiser {
  name: string;
  stats: string;
  aboutHeading: string;
  about: string;
  more: string;
  features: [string, string][];
  upcoming: Ev[];
  past: Ev[];
}

const DATA: Record<EventCategory, Organiser> = {
  music: {
    name: 'Harmony Studios',
    stats: '56 Events | 12,890 Attendees | 45k Followers',
    aboutHeading: 'About Us',
    about: "Step into the world of Harmony Studios, where music comes alive! From electrifying concerts to intimate jam sessions, we're dedicated to curating unforgettable musical experiences.",
    more: 'Show more',
    features: [['Trusted Organizer', 'Dedicated to excellence'], ['Raving Reviews', 'Loved by our community'], ['A Decade+', 'Creating memorable events']],
    upcoming: [['Jazz Under the Stars', 'City Park • Dec 1'], ['Rock Fest 2024', 'Downtown Arena • Jan 15'], ['Classical Night', 'Grand Hall • Feb 10'], ['Indie Music Showcase', 'Rooftop Venue • Mar 22']],
    past: [['Electronic Beats', 'Warehouse District • Apr 5'], ['Pop Explosion', 'City Plaza • May 18'], ['Folk Music Gathering', 'Town Square • Jun 30'], ['Reggae Vibes Festival', 'Beachfront • Jul 20']],
  },
  nightlife: {
    name: 'Midnight Hour',
    stats: '187 Events | 23K+ Attendees | 30k Followers',
    aboutHeading: 'Our Story',
    about: "At Midnight Hour Events, we're passionate about crafting unforgettable party experiences. From themed galas to exclusive soirees, we specialize in turning your vision into a vibrant reality. Join us in celebrating life's special moments with style and flair!",
    more: 'Show more',
    features: [['Certified Planners', 'Event planning experts'], ['Raving Fans', 'Loved by partygoers'], ['15 Years', 'Creating memorable events']],
    upcoming: [['Masquerade Ball', 'Grand Ballroom • Mar 5'], ['Karaoke Madness', 'Sing-Along Bar • May 12'], ['Beach Bonfire Bash', 'Sunny Shores • Jul 25'], ['Craft Beer Festival', 'Brewery District • Aug 30']],
    past: [['Jazz Night', 'Rooftop Lounge • Feb 20'], ['Wine & Paint Night', 'Art Studio • Apr 10'], ['Outdoor Movie Night', 'City Park • Jun 18'], ['Silent Disco Party', 'Downtown Plaza • Sep 15']],
  },
  coffee: {
    name: 'Coffee Corner',
    stats: '234 Events | 4456 Attendees | 24k Followers',
    aboutHeading: 'About Us',
    about: "Embark on a flavorful adventure at our Artisan Coffee Tasting! Discover unique, single-origin coffees, master roasting secrets with our baristas, and enjoy tasty treats in the Expo Center's warm atmosphere.",
    more: 'Show more',
    features: [['Verified Organiser', 'With proven track record'], ['Positive Feedback', 'From previous attendees'], ['10+ years', 'Of successful event hosting']],
    upcoming: [['Gourmet Coffee Tasting', 'Downtown Café • Jan 15'], ['Wine & Paint Night', 'Art Studio • Feb 20'], ['Spring Farmers Market', 'Central Square • Mar 25'], ['Summer Music Festival', 'Riverfront Amphitheater • Jun 15']],
    past: [['Community Book Club', 'Library Annex • Feb 5'], ['Brew Masters Competition', 'Brewery District • Mar 10'], ['Outdoor Yoga Retreat', 'Greenfield Park • Apr 12'], ['Crafting Workshop', 'Community Center • Apr 30']],
  },
  sports: {
    name: 'Apex Arena',
    stats: '56 Events | 12k Attendees | 48k Followers',
    aboutHeading: 'About Us',
    about: "We're dedicated to providing thrilling sports events. From adrenaline-pumping championships to community sports days, we create unforgettable experiences.",
    more: 'Show more',
    features: [['Trusted Organizer', 'Events with excellence'], ['Fan Favorite', 'Rated highly by attendees'], ['A Decade', 'Of premier sports events']],
    upcoming: [['Basketball Championship Finals', 'Hoops Arena • Mar 15'], ['Marathon for Charity', 'City Park • Apr 5'], ['Swimming Gala', 'Aquatic Center • Jul 12'], ['Rock Climbing Challenge', 'Mountain Summit • Oct 30']],
    past: [['Cycling Grand Tour', 'Mountain Trail • May 10'], ['Soccer League Match', 'Stadium Field • Jun 1'], ['Tennis Open', 'Court 3 • Aug 20'], ['Surfing Competition', 'Ocean Beach • Sep 25']],
  },
  comedy: {
    name: 'Giggle Galaxy',
    stats: '123 Events | 1,059 Attendees | 10k Chuckles',
    aboutHeading: 'About Us',
    about: 'Join us for an evening of laughter! Showcasing the best local comedians, enjoy hilarious acts, delicious snacks, and a vibrant atmosphere at the Comedy Shack.',
    more: 'Show more',
    features: [['Vetted Organizer', 'Successfully running shows'], ['Rave Reviews', 'From comedy lovers'], ['15 Years', 'Producing comedy events']],
    upcoming: [['Jazz Night Extravaganza', 'Blue Note Club • Apr 22'], ['Open Mic Poetry Slam', 'Café Verse • Jun 5'], ['Magic & Comedy Fusion Show', 'Mystic Theatre • Aug 25'], ['Holiday Comedy Special', 'Festive Hall • Dec 1']],
    past: [['Stand-Up Comedy Showcase', 'Laugh Factory • May 10'], ['Improv Comedy Madness', 'The Comedy Loft • Jul 18'], ['Late Night Comedy Roast', 'The Roast House • Sep 30'], ['Family Comedy Matinee', "Kid's Fun Zone • Oct 14"]],
  },
  movies: {
    name: 'Silver Screen Society',
    stats: '45 Events | 2,357 Attendees | 25k Followers',
    aboutHeading: 'Our Story',
    about: 'We bring movie magic to life! Showcasing the best independent films, we offer engaging screenings, insightful Q&As, and a community for cinephiles at The Bijou Theater.',
    more: 'Read more',
    features: [['Trusted Platform', 'Curated film selections'], ['Acclaimed Events', 'Loved by moviegoers'], ['20 Years', 'Celebrating cinema']],
    upcoming: [['Classic Movie Night', 'Heritage Cinema • Jun 10'], ['Documentary Premiere', 'Art House Cinema • Aug 22'], ['Animation Film Festival', 'Cultural Center • Oct 8'], ['Music and Film Gala', 'City Hall • Nov 12']],
    past: [['Indie Film Festival', 'Downtown Theater • May 5'], ['Jazz Music Showcase', 'Riverside Park • Jul 15'], ['Summer Blockbuster Screening', 'Open Air Plaza • Sep 14'], ['Holiday Movie Marathon', 'Community Theater • Dec 19']],
  },
  wellness: {
    name: 'Harmony Wellness',
    stats: '45 Events | 2,357 Attendees | 25k Followers',
    aboutHeading: 'Our Mission',
    about: "We're dedicated to enhancing well-being through mindfulness, movement, and holistic practices. Join us in creating a balanced and harmonious life at Harmony Wellness.",
    more: 'Learn More',
    features: [['Expert Guidance', 'Mindfulness and movement'], ['Community Focused', 'Trusted by wellness seekers'], ['10 Years', 'Promoting holistic health']],
    upcoming: [['Guided Meditation Workshop', 'Zen Center • May 5'], ['Mindfulness and Stress Relief Seminar', 'City Library • Jul 8'], ['Holistic Healing Fair', 'Convention Center • Sep 14'], ['Breathwork and Meditation Session', 'Tranquility Studio • Oct 10']],
    past: [['Yoga Retreat in the Mountains', 'Serene Hills • Apr 20'], ['Wellness Festival', 'Community Park • Jun 12'], ['Outdoor Yoga Class', 'Riverside • Aug 23'], ['Chakra Balancing Workshop', 'Harmony Space • Nov 4']],
  },
  themeParks: {
    name: 'Event Horizon',
    stats: '45 Events | 2,357 Attendees | 25k Followers',
    aboutHeading: 'Our Promise',
    about: "We're dedicated to creating unforgettable experiences through thrilling attractions, immersive entertainment, and joyful moments. Join us in building magical memories at Zenith Adventures.",
    more: 'Explore Events',
    features: [['Thrilling Adventures', 'Excitement and entertainment'], ['Family-Friendly Fun', 'Preferred by adventure seekers'], ['15 Years', 'Creating magical experiences']],
    upcoming: [['Summer Carnival Extravaganza', 'Downtown Park • Jun 15'], ['Winter Wonderland Festival', 'City Square • Dec 10'], ['Spring Fling Music Festival', 'Central Plaza • May 12'], ['Fitness Bootcamp Challenge', 'Community Gym • Mar 25']],
    past: [['Haunted House Experience', 'Old Mill • Oct 1'], ['Food Truck Rally', 'Riverfront • Aug 5'], ['Starlight Movie Nights', 'Beachside • Jul 8'], ['Art in the Park Exhibition', 'Arts District • Sep 22']],
  },
};

const FILE: Record<EventCategory, string> = {
  music: 'music', nightlife: 'nightlife', coffee: 'coffee', sports: 'sports',
  comedy: 'comedy', wellness: 'wellness', themeParks: 'themeparks', movies: 'movies',
};

/* ------------------------------------------------------------------ */

const tc = (t: CategoryTheme) => colors[t];

const Wash = styled.div<{ $t: CategoryTheme; $banner: boolean }>`
  position: absolute;
  top: 88px;
  left: 0;
  right: 0;
  height: ${p => (p.$banner ? 560 : 340)}px;
  pointer-events: none;
  background: ${p =>
    p.$banner
      ? `linear-gradient(180deg, transparent 0%, ${tc(p.$t).alpha[10]} 55%, transparent 100%)`
      : `linear-gradient(180deg, ${tc(p.$t)[950]} 0%, ${tc(p.$t).alpha[10]} 75%, transparent 100%)`};
`;

const Banner = styled.div`
  position: absolute;
  top: 88px;
  left: 0;
  right: 0;
  height: 304px;
  border-bottom: 1px solid ${colors.neutral.light.alpha[10]};
  img { display: block; width: 100%; height: 100%; object-fit: cover; }
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(10, 10, 10, 0) 60%, rgba(10, 10, 10, 0.6) 100%);
  }
`;

const TopActions = styled.div`
  position: absolute;
  top: 128px;
  right: 80px;
  display: flex;
  gap: 8px;
  z-index: 2;
`;

const GlassBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 48px;
  min-width: 48px;
  padding: 0 20px;
  border-radius: 14px;
  font-family: ${typography.fontFamily.primary};
  font-size: 16px;
  color: ${colors.neutral[200]};
  background: ${colors.neutral.light.alpha[10]};
  border: 1px solid ${colors.neutral.light.alpha[10]};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  cursor: pointer;
  &.icon { padding: 0; width: 48px; }
`;

const Profile = styled.div`
  position: relative;
  display: flex;
  gap: 38px;
  padding: 0 100px;
  z-index: 1;
`;

const Logo = styled.img`
  width: 182px;
  height: 182px;
  border-radius: 50%;
  flex: none;
`;

const Name = styled.div<{ $t: CategoryTheme }>`
  padding-top: 21px;
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 30px;
    padding: 0 12px;
    border-radius: 999px;
    font-size: 14px;
    color: ${p => tc(p.$t)[100]};
    background: ${p => tc(p.$t)[700]};
  }
  h1 {
    margin: 12px 0 0;
    font-size: 64px;
    line-height: 72px;
    font-weight: ${typography.fontWeights.medium};
    letter-spacing: -0.02em;
    color: ${p => tc(p.$t)[200]};
  }
  .stats { margin-top: 10px; font-size: 20px; line-height: 28px; color: ${colors.neutral[400]}; }
`;

const SectionTitle = styled.h2`
  margin: 0 0 56px;
  padding: 0 100px;
  font-size: 32px;
  line-height: 40px;
  font-weight: ${typography.fontWeights.medium};
  color: ${colors.neutral[200]};
`;

const CardRow = styled.div`
  display: flex;
  gap: 24px;
  padding: 0 100px;
`;

const AboutPanel = styled.div<{ $t: CategoryTheme }>`
  margin: 164px 80px 0;
  padding: 36px 40px;
  border-radius: 32px;
  border: 1px solid ${colors.neutral.light.alpha[10]};
  background: linear-gradient(135deg, ${p => tc(p.$t).alpha[5]} 0%, ${colors.neutral.light.alpha[5]} 100%);
  h2 { margin: 0; font-size: 32px; line-height: 40px; font-weight: ${typography.fontWeights.medium}; color: ${colors.neutral[200]}; }
  p { margin: 17px 0 0; font-size: 20px; line-height: 32px; color: ${colors.neutral[200]}; }
  .more { margin-left: 8px; font-weight: 600; color: ${colors.neutral[50]}; display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; }
`;

const FeatureGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0 24px;
  margin-top: 34px;
  padding-top: 36px;
  border-top: 1px solid ${colors.neutral.light.alpha[10]};
`;

const Feature = styled.div`
  display: flex;
  gap: 14px;
  .t { font-size: 18px; line-height: 24px; font-weight: 500; color: ${colors.neutral[50]}; }
  .d { font-size: 16px; line-height: 24px; color: ${colors.neutral[400]}; }
  svg { flex: none; margin-top: 2px; }
`;

const Check = ({ c, s = 22 }: { c: string; s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 20 20" fill="none" aria-hidden>
    <path d="M17 9.400V10a7 7 0 11-4.200-6.400" stroke={c} strokeWidth="1.500" strokeLinecap="round" />
    <path d="M7 9.500l3 3 7-7" stroke={c} strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Tick = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
    <path d="M3 7.500l2.500 2.500L11 4.500" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Chev = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Insta = ({ s = 20 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.600" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.600" />
    <circle cx="17.500" cy="6.500" r="1.100" fill="currentColor" />
  </svg>
);
const Twitter = ({ s = 20 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
    <path d="M21.500 6.300c-.7.3-1.400.5-2.100.6.800-.5 1.300-1.200 1.600-2-.7.400-1.500.7-2.300.9a3.700 3.700 0 00-6.300 3.400A10.500 10.500 0 014 4.400a3.700 3.700 0 001.100 4.900c-.600 0-1.200-.2-1.700-.5 0 1.800 1.300 3.300 3 3.700-.600.200-1.100.2-1.700.1.500 1.500 1.800 2.500 3.400 2.600A7.400 7.400 0 012.500 17a10.500 10.500 0 0016.200-9.400c.700-.5 1.300-1.200 1.800-1.900z" />
  </svg>
);

const ArrowUR = () => (
  <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden>
    <path d="M5 13L13 5M6 5h7v7" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ------------------------------------------------------------------ */

const DesktopFrame: React.FC<{ category: EventCategory; banner: boolean }> = ({ category, banner }) => {
  const t = category as CategoryTheme;
  const d = DATA[category];
  const f = FILE[category];
  const noop = () => {};

  return (
    <Frame $width={1440}>
      <Wash $t={t} $banner={banner} />
      {banner && <Banner><img src={img(`${f}-banner.jpg`)} alt="" /></Banner>}

      <HeaderOverlay>
        <Topbar type="Web" size="Big" state="Neutral" onSignUp={noop} />
      </HeaderOverlay>

      <TopActions>
        <GlassBtn>Visit Website <Arrow /></GlassBtn>
        <GlassBtn className="icon" aria-label="Instagram"><Insta /></GlassBtn>
        <GlassBtn className="icon" aria-label="Twitter"><Twitter /></GlassBtn>
      </TopActions>

      <div style={{ paddingTop: banner ? 450 : 147 }}>
        <Profile>
          <Logo src={img(`${f}-logo.png`)} alt="" />
          <Name $t={t}>
            <span className="badge"><Tick /> Verified Organiser</span>
            <h1>{d.name}</h1>
            <div className="stats">{d.stats}</div>
          </Name>
        </Profile>

        <div style={{ marginTop: banner ? 119 : 138 }}>
          <SectionTitle>Upcoming Events</SectionTitle>
          <CardRow>
            {d.upcoming.map(([title, info], i) => (
              <EventCard key={title} size="medium" theme={t} title={title} info={info} imageUrl={img(`${f}-u${i + 1}.jpg`)} />
            ))}
          </CardRow>
        </div>

        <AboutPanel $t={t}>
          <h2>{d.aboutHeading}</h2>
          <p>{d.about}<span className="more">{d.more} <Chev /></span></p>
          <FeatureGrid>
            {d.features.map(([ft, fd]) => (
              <Feature key={ft}>
                <Check c={tc(t)[400]} />
                <div><div className="t">{ft}</div><div className="d">{fd}</div></div>
              </Feature>
            ))}
          </FeatureGrid>
        </AboutPanel>

        <div style={{ marginTop: 160 }}>
          <SectionTitle>Past Events</SectionTitle>
          <CardRow>
            {d.past.map(([title, info], i) => (
              <EventCard key={title} size="medium" theme={t} title={title} info={info} imageUrl={img(`${f}-p${i + 1}.jpg`)} />
            ))}
          </CardRow>
        </div>
      </div>

      <div style={{ height: 248 }} />
      <Footer mobile={false} />
    </Frame>
  );
};

/* ================================================================== */
/* Mobile Web + Mobile App                                             */
/* ================================================================== */

interface MobileOrganiser {
  name: string;
  badge: string;
  stats: string;
  about: string;
  features: [string, string][];
  upcoming: Ev[];
  past: Ev[];
}

const COFFEE_SET: Ev[] = [['Coffee and Canvas', 'Central Park Café • Feb 10'], ['Caffeine Crawl', 'Riverside Lounge • Mar 5'], ['Brewmasters Festivals', 'Skyline Rooftop • Apr 12'], ['Espresso Yourself', 'City Library • May 20']];
const STD_STATS = '234 Events | 4456 Attendees | 24k Followers';

const MOBILE: Record<EventCategory, MobileOrganiser> = {
  music: {
    name: 'Harmony Studios', badge: 'Verified Organiser', stats: STD_STATS,
    about: 'Groove Events has been bringing unforgettable musical experiences to life since 2010. From intimate jazz nights to massive outdoor festivals…',
    features: [['Trusted Organizer', 'Reliable event management'], ['Fan Favorite', 'Loved by our attendees'], ['12 Years', 'Creating memorable events']],
    upcoming: [['Jazz Under the Stars', 'City Park • Dec 1'], ['Jazz Night', 'Blue Note Cafe • Mar 12'], ['Rock the Block', 'Downtown Park • Mar 19'], ['Electro Fest', 'Techno Wareh… • Mar 26']],
    past: [['Soulful Sundays', 'Soul Kitchen • Apr 2'], ['Indie Showcase', 'The Loft • Apr 9'], ['Classical Evening', 'Grand Concert • Apr 16'], ['Country Fair', 'Country Club • Apr 23']],
  },
  nightlife: {
    name: 'Midnight Hour', badge: 'Verified Organiser', stats: STD_STATS,
    about: 'Ignite your night with stellar events! We specialize in crafting unforgettable night parties with unique themes and vibrant atmospheres.',
    features: [['Trusted Organizer', 'Reliable event planning'], ['Happy Attendees', 'Raving fan reviews'], ['10+ years', 'Creating memorable nights']],
    upcoming: COFFEE_SET, past: COFFEE_SET,
  },
  coffee: {
    name: 'Coffee Corner', badge: 'Verified Organiser', stats: STD_STATS,
    about: 'Join us for a sensory journey at our next coffee event! Taste rare, small-batch brews, and unlock the secrets of the perfect cup with our…',
    features: [['Trusted Host', 'Events you can rely on'], ['Raving Reviews', 'Loved by our community'], ['A Decade', 'Curating unforgettable experiences']],
    upcoming: COFFEE_SET, past: COFFEE_SET,
  },
  sports: {
    name: 'Apex Arena', badge: 'Verified Organiser', stats: '150+ Events | 100k+ Attendees | 50k+ Followers',
    about: "We're dedicated to creating unforgettable sports experiences. From local games to global tournaments, join us in celebrating the spirit of competition!",
    features: [['Dedicated Team', 'Expertly planned events'], ['Fan Favorites', 'Cheered on by fans'], ['Five Years', 'Delivering top-tier sporting events']],
    upcoming: [['Summer Basketball', 'City Sports Arena • Jun 15'], ['Champions League Fi…', 'National Stadium • May 28'], ['Tour de France', 'Starting Line Paris • Jul 1'], ['World Series Game 1', 'Baseball Park • Oct 22']],
    past: [['London Marathon', 'Greenwich Park • Apr 23'], ['NBA All-Star Game', 'State Farm Arena • Feb 19'], ['Super Bowl LVIII', 'Allegiant Stadium • Feb 11'], ['U.S. Open Tennis', 'National Tennis… • Aug 28']],
  },
  comedy: {
    name: 'Comedy Club', badge: 'Verified Organiser', stats: '150 Shows | 30k Attendees | 10k+ Followers',
    about: "Get to know the faces behind the laughter! We're dedicated to bringing you the best comedic talent and unforgettable nights.",
    features: [['Top Rated', "Comedy events you'll love"], ['Hilarious Reviews', 'Praised by our fans'], ['Five Years', 'Crafting comedic experiences']],
    upcoming: [['Stand-Up Under Stars', 'Rooftop Lounge • Mar 15'], ['Comedy Nights', 'The Corner Pub • Apr 22'], ['Laughs and Libations', 'Brewery House • May 5'], ['Improv Extravaganza', 'City Theater • Jun 12']],
    past: [['Sketch Comedy Sho…', 'Downtown Arts C… • Jul 8'], ['Open Mic Comedy Ni…', 'The Laughing B… • Aug 19'], ['Comedy Fest Weekend', 'Festival Grounds • Sep 30'], ['Late Night Laughs', 'Comedy Club • Oct 25']],
  },
  movies: {
    name: 'Movie Nights', badge: 'Verified Organiser', stats: '567 Events | 9876 Tickets Sold | 45k Followers',
    about: 'Experience the magic of cinema at our next movie event! Get a sneak peek at indie films, and explore the art of filmmaking with our…',
    features: [['Reliable Host', 'Events you can trust'], ['Top Rated', 'Adored by movie lovers'], ['Five Years', 'Creating memorable experiences']],
    upcoming: [['Film Festival Gala', 'Downtown Theater • Mar 15'], ['Outdoor Movie Night', 'Riverside Park • Jun 5'], ['Animation Workshop', 'Art Studio • Apr 20'], ['Cinephile Meetup', 'City Library • May 30']],
    past: [['Documentary Scree…', 'Community Ce… • Jul 12'], ['Short Film Contest', 'Cultural Hall • Aug 25'], ['Director Q&A Session', 'Film School • Sep 10'], ['Classic Movie Marathon', 'Historic Cinema • Oct 14']],
  },
  wellness: {
    name: 'Harmony Wellness', badge: 'Verified Organiser', stats: '150 Retreats | 2000+ Attendees | 10k Followers',
    about: 'Join Zenith Wellness for a transformative retreat! Reconnect with yourself through yoga, meditation, and nature walks in serene settings.',
    features: [['Dedicated Team', 'Wellness events you can trust'], ['Glowing Reviews', 'Loved by our community'], ['Five Years', 'Inspiring healthier lifestyles']],
    upcoming: COFFEE_SET, past: COFFEE_SET,
  },
  themeParks: {
    name: 'Event Horizon', badge: 'Verified Partner', stats: '321 Events | 12345 Attendees | 67k Followers',
    about: 'Step into a world of thrills and wonder! Join us for an unforgettable adventure with gravity-defying rides, live shows, and enchanting parades…',
    features: [['Vetted Provider', 'Experiences you can trust'], ['Thrilled Visitors', 'Adored by families'], ['15 Years', 'Crafting magical memories']],
    upcoming: COFFEE_SET, past: COFFEE_SET,
  },
};

const MHeroWash = styled.div<{ $t: CategoryTheme; $top: number }>`
  position: absolute;
  top: ${p => p.$top}px;
  left: 0;
  right: 0;
  height: 345px;
  pointer-events: none;
  border-bottom: 1px solid ${colors.neutral.light.alpha[5]};
  background: linear-gradient(180deg, ${p => tc(p.$t)[950]} 0%, ${p => tc(p.$t).alpha[10]} 80%, transparent 100%);
`;

const MBanner = styled.div<{ $top: number }>`
  position: absolute;
  top: ${p => p.$top}px;
  left: 0;
  right: 0;
  height: 160px;
  border-bottom: 1px solid ${colors.neutral.light.alpha[10]};
  img { display: block; width: 100%; height: 100%; object-fit: cover; }
`;

const MActions = styled.div<{ $top: number }>`
  position: absolute;
  top: ${p => p.$top}px;
  left: 16px;
  right: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  z-index: 2;
  .grow { flex: 1; }
`;

const MPill = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-radius: 15px;
  border: none;
  font-family: ${typography.fontFamily.primary};
  font-size: 14px;
  color: ${colors.neutral[200]};
  background: ${colors.neutral.light.alpha[10]};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
`;

const MCircle = styled.button<{ $s?: number }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${p => p.$s ?? 32}px;
  height: ${p => p.$s ?? 32}px;
  padding: 0;
  border: none;
  border-radius: 50%;
  color: ${colors.neutral[50]};
  background: ${colors.neutral.light.alpha[10]};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  cursor: pointer;
`;

const MHead = styled.div<{ $t: CategoryTheme }>`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  img.logo { width: 140px; height: 140px; border-radius: 50%; }
  .badge {
    display: inline-flex; align-items: center; gap: 4px; height: 24px; padding: 0 10px;
    border-radius: 999px; font-size: 12px; color: ${p => tc(p.$t)[100]}; background: ${p => tc(p.$t)[700]};
  }
  h1 { margin: 14px 0 0; font-size: 28px; line-height: 32px; font-weight: ${typography.fontWeights.medium}; color: ${p => tc(p.$t)[200]}; }
  .stats { margin-top: 6px; font-size: 14px; line-height: 20px; color: ${colors.neutral[200]}; }
`;

const MHeading = styled.h2`
  margin: 0 0 31px;
  padding: 0 16px;
  font-size: 20px;
  line-height: 24px;
  font-weight: ${typography.fontWeights.medium};
  color: ${colors.neutral[200]};
`;

const MGrid = styled.div`
  display: grid;
  grid-template-columns: 156px 156px;
  gap: 20px 16px;
  padding: 0 16px;
`;

const MMore = styled.button<{ $t: CategoryTheme }>`
  display: block;
  width: 128px;
  height: 48px;
  margin: 32px auto 0;
  border-radius: 16px;
  border: 1px solid ${p => tc(p.$t).alpha[25]};
  font-family: ${typography.fontFamily.primary};
  font-size: 16px;
  font-weight: 500;
  color: ${colors.neutral[50]};
  background: linear-gradient(180deg, ${p => tc(p.$t).alpha[50]} 0%, ${p => tc(p.$t).alpha[25]} 100%);
  box-shadow: inset 0 0 12px rgba(255, 255, 255, 0.05);
  cursor: pointer;
`;

const MAbout = styled.div<{ $t: CategoryTheme }>`
  margin: 48px 16px 0;
  padding: 20px 16px 16px;
  border-radius: 24px;
  border: 1px solid ${colors.neutral.light.alpha[10]};
  background: linear-gradient(135deg, ${p => tc(p.$t).alpha[5]} 0%, ${colors.neutral.light.alpha[5]} 100%);
  h2 { margin: 0; font-size: 20px; line-height: 24px; font-weight: ${typography.fontWeights.medium}; color: ${colors.neutral[200]}; }
  p { margin: 10px 0 0; font-size: 16px; line-height: 22px; color: ${colors.neutral[200]}; }
  .more { margin-left: 6px; font-weight: 600; color: ${colors.neutral[50]}; display: inline-flex; align-items: center; gap: 4px; white-space: nowrap; }
  .feats { margin-top: 18px; padding-top: 18px; border-top: 1px solid ${colors.neutral.light.alpha[10]}; display: flex; flex-direction: column; gap: 14px; }
`;

const MFeature = styled.div`
  display: flex;
  gap: 12px;
  padding-left: 2px;
  .t { font-size: 14px; line-height: 20px; font-weight: 500; color: ${colors.neutral[50]}; }
  .d { font-size: 14px; line-height: 20px; color: ${colors.neutral[400]}; }
  svg { flex: none; margin-top: 0; }
`;

const MRule = styled.div`
  height: 1px;
  background: ${colors.neutral.light.alpha[5]};
`;

const MobileFrame: React.FC<{ variant: HomeVariant; category: EventCategory; banner: boolean }> = ({ variant, category, banner }) => {
  const app = variant === 'mobile-app';
  const t = category as CategoryTheme;
  const d = MOBILE[category];
  const f = FILE[category];
  const noop = () => {};
  const logoTop = app ? (banner ? 210 : 127) : (banner ? 218 : 120);
  const icons = (
    <>
      <MCircle aria-label="Instagram"><Insta s={18} /></MCircle>
      <MCircle aria-label="Twitter"><Twitter s={18} /></MCircle>
    </>
  );
  const appActions = (
    <div style={{ display: 'flex', gap: 8 }}>
      <MCircle aria-label="Visit website"><ArrowUR /></MCircle>
      {icons}
    </div>
  );

  return (
    <Frame $width={360}>
      {banner
        ? <MBanner $top={app ? 80 : 88}><img src={img(`m-${f}-banner.jpg`)} alt="" /></MBanner>
        : <MHeroWash $t={t} $top={app ? 88 : 80} />}

      <HeaderOverlay>
        <StatusBar />
        {!app && <Topbar type="Web" size="Small" state="Default" onMenuToggle={noop} />}
        {app && <Topbar type="App" size="Small" state="Event" onBackClick={noop} actionButtons={appActions} />}
      </HeaderOverlay>

      {!app && (
        <MActions $top={banner ? 105 : 97}>
          <MPill>Website <ArrowUR /></MPill>
          <span className="grow" />
          {icons}
        </MActions>
      )}

      <div style={{ paddingTop: logoTop }}>
        <MHead $t={t}>
          <img className="logo" src={img(`${f}-logo.png`)} alt="" />
          <span className="badge" style={{ marginTop: banner ? 2 : 32 }}><Tick /> {d.badge}</span>
          <h1>{d.name}</h1>
          <div className="stats">{d.stats}</div>
        </MHead>

        {!banner && <div style={{ marginTop: 37 }}><MRule /></div>}

        <div style={{ marginTop: banner ? 69 : 31 }}>
          <MHeading>Upcoming Events</MHeading>
          <MGrid>
            {d.upcoming.map(([title, info], i) => (
              <EventCard key={title + i} size="small" theme={t} title={title} info={info} imageUrl={img(`m-${f}-u${i + 1}.jpg`)} />
            ))}
          </MGrid>
          <MMore $t={t}>View More</MMore>
        </div>

        <MAbout $t={t}>
          <h2>About Us</h2>
          <p>{d.about}<span className="more">Show more <Chev /></span></p>
          <div className="feats">
            {d.features.map(([ft, fd]) => (
              <MFeature key={ft}>
                <Check c={tc(t)[400]} s={20} />
                <div><div className="t">{ft}</div><div className="d">{fd}</div></div>
              </MFeature>
            ))}
          </div>
        </MAbout>

        <div style={{ marginTop: 17 }}><MRule /></div>

        <div style={{ marginTop: 32 }}>
          <MHeading>Past Events</MHeading>
          <MGrid>
            {d.past.map(([title, info], i) => (
              <EventCard key={title + i} size="small" theme={t} title={title} info={info} imageUrl={img(`m-${f}-p${i + 1}.jpg`)} />
            ))}
          </MGrid>
        </div>
      </div>

      <div style={{ height: 44 }} />
      <Footer mobile />
    </Frame>
  );
};

export const OrganiserPageFrame: React.FC<{ variant: HomeVariant; category: EventCategory; banner: boolean }> = ({ variant, category, banner }) =>
  variant === 'desktop'
    ? <DesktopFrame category={category} banner={banner} />
    : <MobileFrame variant={variant} category={category} banner={banner} />;
