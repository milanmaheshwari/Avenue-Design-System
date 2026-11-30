/// <reference types="vite/client" />
/**
 * Booking Success template frames
 * Confirmation page with a ticket card and QR code for Desktop Web, Mobile Web and Mobile App.
 */

import React, { useMemo } from 'react';
import styled from 'styled-components';
import { colors, typography } from '../../../tokens';
import { Topbar } from '../../../components';
import type { CategoryTheme } from '../../../components';
import type { HomeVariant } from './TemplatePreview';
import { Footer, Frame, HeaderOverlay, StatusBar } from './HomePageTemplates';
import { EVENT_CATEGORIES, EventCategory } from './EventDetailsTemplates';

export { EVENT_CATEGORIES };
export type { EventCategory };

const assets = import.meta.glob('../../../assets/templates/success/*.{jpg,png}', { eager: true, import: 'default' }) as Record<string, string>;
const asset = (n: string) => assets[`../../../assets/templates/success/${n}`];

export interface Booking {
  tag: string;
  title: string;
  date: string;
  place: string;
  ticket: string;
  qr: string;
}

export const DATA: Record<EventCategory, Booking> = {
  music: { tag: '#JazzStars2025', title: 'Jazz Under The Stars', date: 'Sat Dec 13, 2025 | 8:00 PM', place: 'The Blue Note | New York, NY', ticket: 'General Admission | 2 tickets', qr: 'Present this ticket at entry' },
  nightlife: { tag: '#AV-NP2025', title: 'Midnight Bloom Dance Party', date: 'Fri Oct 31, 2025 | 11:00 PM', place: 'The Grand Ballroom | Chicago, IL', ticket: 'All Access | 4 tickets', qr: 'Scan this at the venue entrance' },
  coffee: { tag: '#AV-CT2025', title: 'Artisan Coffee Tasting', date: 'Fri Dec 12, 2025 | 9:00 PM', place: 'The Coffee House | Brooklyn NY', ticket: 'Classic Experience | 1 ticket', qr: 'Scan this at the venue entrance' },
  sports: { tag: '#NY-BK2025', title: 'Harlem Globetrotters Game', date: 'Sun Nov 2, 2025 | 8:00 PM', place: 'Madison Sq. Garden | New York, NY', ticket: 'Lower Level | 4 tickets', qr: 'Scan for venue entry' },
  comedy: { tag: '#NY-LC2025', title: 'Laugh Riot Comedy Show', date: 'Sat Nov 1, 2025 | 7:30 PM', place: 'The Funny Stop | New York, NY', ticket: 'General Admission | 2 tickets', qr: 'Present this ticket at entry' },
  movies: { tag: '#AV-MF2025', title: 'Cosmic Collision- Opening Night', date: 'Fri Dec 12, 2025 | 9:00 PM', place: 'AMC Lincoln Square | NYC', ticket: 'VIP Experience | 2 tickets', qr: 'Scan this at the venue entrance' },
  wellness: { tag: '#ZenithWellness2025', title: 'Evening Yoga Retreat', date: 'Sat Oct 26, 2024 | 6:30 PM', place: 'Harmony Hall | Sedona, AZ', ticket: 'Standard Pass | 1 ticket', qr: 'Redeem this ticket at check-in' },
  themeParks: { tag: '#DV-PK2024', title: 'Dino Adventure Show', date: 'Sun Dec 8, 2024 | 2:00 PM', place: 'Discovery Park | Denver, CO', ticket: 'General Admission | 5 tickets', qr: 'Scan for park entry' },
};

const FILE: Record<EventCategory, string> = {
  music: 'music', nightlife: 'nightlife', coffee: 'coffee', sports: 'sports',
  comedy: 'comedy', wellness: 'wellness', themeParks: 'themeparks', movies: 'movies',
};

const tc = (t: CategoryTheme) => colors[t];

/* ------------------------------------------------------------------ */

const Wash = styled.div<{ $t: CategoryTheme }>`
  position: absolute; top: 0; left: 0; right: 0; height: 700px; pointer-events: none;
  background: linear-gradient(180deg, ${p => tc(p.$t).alpha[10]} 0%, ${p => tc(p.$t).alpha[0]} 100%);
`;

const ConfettiLayer = styled.div`
  position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 0;
  i { position: absolute; display: block; }
`;

/** Deterministic confetti so the page looks the same on every render */
const Confetti: React.FC<{ t: CategoryTheme; count: number; width: number; height: number; top: number }> = ({ t, count, width, height, top }) => {
  const pieces = useMemo(() => {
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const shades = [300, 400, 500, 600] as const;
    return Array.from({ length: count }, (_, i) => {
      const y = top + Math.pow(rnd(), 1.5) * height;
      return {
        key: i,
        x: rnd() * width,
        y,
        w: 6 + rnd() * 16,
        h: 3 + rnd() * 5,
        r: rnd() * 180,
        o: 0.35 + rnd() * 0.6,
        c: tc(t)[shades[Math.floor(rnd() * shades.length)]],
      };
    });
  }, [t, count, width, height, top]);
  return (
    <ConfettiLayer>
      {pieces.map(p => (
        <i key={p.key} style={{ left: p.x, top: p.y, width: p.w, height: p.h, background: p.c, opacity: p.o, transform: `rotate(${p.r}deg)` }} />
      ))}
    </ConfettiLayer>
  );
};

const Title = styled.h1<{ $m: boolean }>`
  margin: 0;
  font-size: ${p => (p.$m ? 24 : 48)}px;
  line-height: ${p => (p.$m ? 32 : 56)}px;
  font-weight: ${typography.fontWeights.medium};
  letter-spacing: -0.01em;
  text-align: ${p => (p.$m ? 'center' : 'left')};
  background: linear-gradient(180deg, ${colors.neutral[50]} 0%, ${colors.neutral[400]} 100%);
  -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
`;
const Lead = styled.p<{ $m: boolean }>`
  margin: ${p => (p.$m ? 8 : 12)}px 0 0;
  font-size: ${p => (p.$m ? 14 : 20)}px;
  line-height: ${p => (p.$m ? 20 : 28)}px;
  color: ${colors.neutral[400]};
  text-align: ${p => (p.$m ? 'center' : 'left')};
  max-width: ${p => (p.$m ? 'none' : '440px')};
`;

const WalletRow = styled.div<{ $m: boolean }>`
  display: flex; gap: ${p => (p.$m ? 12 : 16)}px; margin-top: ${p => (p.$m ? 0 : 42)}px;
`;
const WalletBtn = styled.button<{ $m: boolean }>`
  display: flex; align-items: center; justify-content: center; gap: ${p => (p.$m ? 8 : 12)}px;
  flex: ${p => (p.$m ? 1 : 'none')};
  width: ${p => (p.$m ? 'auto' : '212px')};
  height: ${p => (p.$m ? 48 : 58)}px;
  border-radius: ${p => (p.$m ? 12 : 14)}px;
  border: 1px solid ${colors.neutral.light.alpha[10]};
  background: rgba(10, 10, 10, 0.55);
  color: ${colors.neutral[50]};
  font-family: ${typography.fontFamily.primary};
  cursor: pointer;
  img { width: ${p => (p.$m ? 28 : 38)}px; height: auto; }
  .t { text-align: left; line-height: 1.15; }
  .s { display: block; font-size: ${p => (p.$m ? 10 : 12)}px; color: ${colors.neutral[200]}; }
  .b { display: block; font-size: ${p => (p.$m ? 14 : 16)}px; font-weight: 500; }
`;

const BackLink = styled.button<{ $m: boolean }>`
  display: inline-flex; align-items: center; gap: 8px; padding: 0;
  background: none; border: none; cursor: pointer;
  font-family: ${typography.fontFamily.primary};
  font-size: ${p => (p.$m ? 14 : 16)}px;
  color: ${colors.neutral[200]};
`;

const Rule = styled.div<{ $top: number; $w?: number }>`
  height: 1px; margin-top: ${p => p.$top}px; ${p => (p.$w ? `width: ${p.$w}px;` : '')}
  background: ${colors.neutral.light.alpha[10]};
`;

const Ticket = styled.div<{ $t: CategoryTheme; $m: boolean }>`
  position: relative; z-index: 1;
  box-sizing: border-box;
  width: ${p => (p.$m ? 312 : 389)}px;
  padding: ${p => (p.$m ? 15 : 16)}px;
  border-radius: ${p => (p.$m ? 24 : 28)}px;
  border: 1px solid ${p => tc(p.$t).alpha[50]};
  background:
    linear-gradient(180deg, ${p => tc(p.$t).alpha[25]} 0%, ${p => tc(p.$t).alpha[10]} 100%),
    ${colors.neutral[950]};
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.35);
  .photo { position: relative; }
  .photo img { display: block; width: 100%; height: ${p => (p.$m ? 184 : 237)}px; object-fit: cover; border-radius: ${p => (p.$m ? 14 : 16)}px; border: 1px solid ${colors.neutral.light.alpha[25]}; box-sizing: border-box; }
  .photo .acts { position: absolute; top: ${p => (p.$m ? 14 : 18)}px; right: ${p => (p.$m ? 14 : 18)}px; display: flex; gap: 8px; }
  .tag { margin-top: ${p => (p.$m ? 16 : 26)}px; font-size: ${p => (p.$m ? 12 : 14)}px; line-height: 20px; color: ${colors.neutral[400]}; }
  h2 { margin: ${p => (p.$m ? 4 : 6)}px 0 0; min-height: ${p => (p.$m ? 48 : 80)}px; font-size: ${p => (p.$m ? 20 : 32)}px; line-height: ${p => (p.$m ? 24 : 40)}px; font-weight: 500; color: ${p => tc(p.$t)[100]}; }
  .rows { display: flex; flex-direction: column; gap: ${p => (p.$m ? 12 : 16)}px; margin-top: ${p => (p.$m ? 18 : 22)}px; padding-bottom: ${p => (p.$m ? 18 : 22)}px; border-bottom: 1px solid ${colors.neutral.light.alpha[10]}; }
  .row { display: flex; align-items: center; gap: 12px; font-size: ${p => (p.$m ? 15 : 20)}px; line-height: 28px; color: ${colors.neutral[50]}; svg { flex: none; } span { min-width: 0; flex: 0 1 auto; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .dim { color: ${colors.neutral[400]}; } }
  .qr {
    margin-top: ${p => (p.$m ? 16 : 24)}px;
    height: ${p => (p.$m ? 168 : 216)}px;
    border-radius: ${p => (p.$m ? 14 : 16)}px;
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${p => (p.$m ? 20 : 28)}px;
    background: linear-gradient(180deg, ${p => tc(p.$t).alpha[25]} 0%, ${p => tc(p.$t).alpha[50]} 100%);
    color: ${p => tc(p.$t)[200]};
    .cap { font-size: ${p => (p.$m ? 14 : 16)}px; color: ${colors.neutral[200]}; }
  }
`;

const RoundBtn = styled.button`
  display: inline-flex; align-items: center; justify-content: center;
  width: 32px; height: 32px; padding: 0; border: none; border-radius: 50%;
  color: ${colors.neutral[50]};
  background: rgba(60, 60, 60, 0.7);
  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  cursor: pointer;
`;

/* icons */
const Cal = ({ c }: { c: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
    <rect x="3.500" y="5" width="17" height="15.500" rx="2.500" stroke={c} strokeWidth="1.500" />
    <path d="M3.500 10h17M8 3v4M16 3v4" stroke={c} strokeWidth="1.500" strokeLinecap="round" />
  </svg>
);
const Pin = ({ c }: { c: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M12 21s7-6.100 7-11.500A7 7 0 005 9.500C5 14.900 12 21 12 21z" stroke={c} strokeWidth="1.500" />
    <circle cx="12" cy="9.500" r="2.500" stroke={c} strokeWidth="1.500" />
  </svg>
);
const Tix = ({ c }: { c: string }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M3 8a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 000 4v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2a2 2 0 000-4V8z" stroke={c} strokeWidth="1.500" />
    <path d="M10 9.500h4M10 14.500h4" stroke={c} strokeWidth="1.500" strokeLinecap="round" />
  </svg>
);
const Out = () => (
  <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden>
    <path d="M5 13L13 5M6 5h7v7" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ShareIc = () => (
  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden>
    <circle cx="5.500" cy="10" r="2.200" stroke="currentColor" strokeWidth="1.500" />
    <circle cx="14.500" cy="5" r="2.200" stroke="currentColor" strokeWidth="1.500" />
    <circle cx="14.500" cy="15" r="2.200" stroke="currentColor" strokeWidth="1.500" />
    <path d="M7.500 9l5-3M7.500 11l5 3" stroke="currentColor" strokeWidth="1.500" />
  </svg>
);
const Download = () => (
  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden>
    <path d="M10 3v9m0 0l-3.500-3.500M10 12l3.500-3.500M4 15.500h12" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Back = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const QrIcon = ({ s }: { s: number }) => (
  <svg width={s} height={s} viewBox="0 0 96 96" fill="none" aria-hidden>
    <rect x="10" y="10" width="30" height="30" rx="8" stroke="currentColor" strokeWidth="8" />
    <rect x="56" y="10" width="30" height="30" rx="8" stroke="currentColor" strokeWidth="8" />
    <rect x="10" y="56" width="30" height="30" rx="8" stroke="currentColor" strokeWidth="8" />
    <circle cx="14" cy="49" r="4" fill="currentColor" /><circle cx="30" cy="49" r="4" fill="currentColor" />
    <circle cx="50" cy="22" r="4" fill="currentColor" /><circle cx="50" cy="42" r="4" fill="currentColor" />
    <circle cx="66" cy="50" r="4" fill="currentColor" /><circle cx="82" cy="50" r="4" fill="currentColor" />
    <path d="M56 66h12m10 0h8M56 76v10h12m10 0h8v-8" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const TicketCard: React.FC<{ t: CategoryTheme; m: boolean; data: Booking; photo: string; style?: React.CSSProperties }> = ({ t, m, data: d, photo, style }) => {
  const accent = tc(t)[400];
  return (
    <Ticket $t={t} $m={m} style={style}>
      <div className="photo">
        <img src={photo} alt="" />
        <div className="acts">
          <RoundBtn aria-label="Share"><ShareIc /></RoundBtn>
          <RoundBtn aria-label="Download"><Download /></RoundBtn>
        </div>
      </div>
      <div className="tag">{d.tag}</div>
      <h2>{d.title}</h2>
      <div className="rows">
        <div className="row"><Cal c={accent} /><span>{d.date}</span></div>
        <div className="row"><Pin c={accent} /><span>{d.place}</span><Out /></div>
        <div className="row"><Tix c={accent} /><span>{d.ticket}</span></div>
      </div>
      <div className="qr">
        <QrIcon s={m ? 88 : 96} />
        <span className="cap">{d.qr}</span>
      </div>
    </Ticket>
  );
};

/* ------------------------------------------------------------------ */

export const BookingSuccessFrame: React.FC<{ variant: HomeVariant; category: EventCategory }> = ({ variant, category }) => {
  const isDesktop = variant === 'desktop';
  const m = !isDesktop;
  const t = category as CategoryTheme;
  const d = DATA[category];
  const noop = () => {};

  const wallets = (
    <WalletRow $m={m}>
      <WalletBtn $m={m}><img src={asset('wallet-apple.png')} alt="" /><span className="t"><span className="s">Add to</span><span className="b">Apple Wallet</span></span></WalletBtn>
      <WalletBtn $m={m}><img src={asset('wallet-google.png')} alt="" /><span className="t"><span className="s">Add to</span><span className="b">Google Wallet</span></span></WalletBtn>
    </WalletRow>
  );

  const ticket = <TicketCard t={t} m={m} data={d} photo={asset(`${FILE[category]}.jpg`)} />;

  if (isDesktop) {
    return (
      <Frame $width={1440}>
        <Wash $t={t} />
        <Confetti t={t} count={70} width={1440} height={1150} top={80} />
        <HeaderOverlay>
          <Topbar type="Web" size="Big" state="Signed In" />
        </HeaderOverlay>

        <div style={{ position: 'relative', zIndex: 1, display: 'flex', gap: 248, padding: '189px 120px 0', alignItems: 'flex-start' }}>
          <div style={{ width: 440, paddingTop: 19 }}>
            <Title $m={false}>Booking Successful!</Title>
            <Lead $m={false}>You can show the event ticket at the venue to get in. We’ve shared details to your email id.</Lead>
            {wallets}
            <Rule $top={40} $w={438} />
            <div style={{ marginTop: 35 }}><BackLink $m={false}><Back /> Back to Event Details</BackLink></div>
          </div>
          {ticket}
        </div>

        <div style={{ height: 540 }} />
        <Footer mobile={false} />
      </Frame>
    );
  }

  return (
    <Frame $width={360}>
      <Wash $t={t} />
      <Confetti t={t} count={26} width={360} height={900} top={90} />
      <HeaderOverlay>
        <StatusBar />
        {variant === 'mobile-web' && <Topbar type="Web" size="Small" state="Default" onMenuToggle={noop} />}
        {variant === 'mobile-app' && <Topbar type="App" size="Small" state="Event" onBackClick={noop} />}
      </HeaderOverlay>

      <div style={{ position: 'relative', zIndex: 1, padding: '96px 24px 0' }}>
        <Title $m>Booking Successful!</Title>
        <Lead $m>You can show the ticket at the venue to get in. We’ve shared details to your email id.</Lead>
        <div style={{ marginTop: 33 }}>{ticket}</div>
      </div>
      <div style={{ position: 'relative', zIndex: 1, padding: '28px 16px 0' }}>
        {wallets}
        <div style={{ margin: '44px 0 0 8px' }}><BackLink $m><Back /> Back to Event Details</BackLink></div>
      </div>

      <div style={{ height: 78 }} />
      <Footer mobile />
    </Frame>
  );
};
