/// <reference types="vite/client" />
/**
 * My Events and Profile template frames
 * Desktop Web (1440), Mobile Web (360) and Mobile App (360).
 */

import React, { useState } from 'react';
import styled from 'styled-components';
import { colors, typography } from '../../../tokens';
import { EventCard, Topbar } from '../../../components';
import type { HomeVariant } from './TemplatePreview';
import { Footer, Frame, HeaderOverlay, StatusBar } from './HomePageTemplates';
import { Booking, DATA as BOOKINGS, TicketCard } from './BookingSuccessTemplates';

const own = import.meta.glob('../../../assets/templates/account/*.{jpg,png}', { eager: true, import: 'default' }) as Record<string, string>;
const acct = (n: string) => own[`../../../assets/templates/account/${n}`];
const success = import.meta.glob('../../../assets/templates/success/*.jpg', { eager: true, import: 'default' }) as Record<string, string>;
const sph = (n: string) => success[`../../../assets/templates/success/${n}.jpg`];

const PRIMARY = colors.primary;

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

const Glow = styled.div`
  position: absolute; top: 0; left: 0; right: 0; height: 520px; pointer-events: none;
  background: linear-gradient(180deg, ${PRIMARY.alpha[10]} 0%, ${PRIMARY.alpha[0]} 100%);
`;

const PageTitle = styled.h1<{ $m: boolean }>`
  margin: 0;
  font-size: ${p => (p.$m ? 28 : 48)}px;
  line-height: ${p => (p.$m ? 32 : 56)}px;
  font-weight: ${typography.fontWeights.medium};
  letter-spacing: -0.01em;
  background: linear-gradient(180deg, ${colors.neutral[50]} 0%, ${colors.neutral[400]} 100%);
  -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
`;
const Lead = styled.p<{ $m: boolean }>`
  margin: ${p => (p.$m ? 8 : 10)}px 0 0;
  font-size: ${p => (p.$m ? 14 : 20)}px; line-height: ${p => (p.$m ? 20 : 28)}px;
  color: ${colors.neutral[400]};
`;
const SectionTitle = styled.h2<{ $m: boolean }>`
  margin: 0;
  font-size: ${p => (p.$m ? 20 : 32)}px; line-height: ${p => (p.$m ? 24 : 40)}px;
  font-weight: ${typography.fontWeights.medium};
  color: ${colors.neutral[200]};
`;
const Rule = styled.div<{ $top: number; $bleed?: boolean }>`
  height: 1px; margin: ${p => p.$top}px ${p => (p.$bleed ? -16 : 0)}px 0;
  background: ${colors.neutral.light.alpha[10]};
`;
const Chev = ({ s = 16 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 16 16" fill="none" aria-hidden style={{ transform: 'rotate(90deg)' }}>
    <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Flag = ({ s = 24 }: { s?: number }) => (
  <svg width={s} height={s * 0.75} viewBox="0 0 24 18" aria-hidden style={{ borderRadius: 2 }}>
    <rect width="24" height="18" fill="#fff" />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} y={i * 2 * 18 / 13} width="24" height={18 / 13} fill="#d22f3e" />)}
    <rect width="11" height={18 * 7 / 13} fill="#3c3b6e" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* My Events                                                           */
/* ------------------------------------------------------------------ */

const bookings: { upcoming: [Booking, string, 'movies' | 'nightlife' | 'coffee'][]; past: [Booking, string, 'comedy' | 'wellness'][] } = {
  upcoming: [
    [BOOKINGS.movies, sph('movies'), 'movies'],
    [BOOKINGS.nightlife, sph('nightlife'), 'nightlife'],
    [BOOKINGS.coffee, sph('coffee'), 'coffee'],
  ],
  past: [
    [{ tag: '#AV-MF2025', title: 'Laugh Riot- Comedy Show', date: 'Fri Dec 12, 2025 | 9:00 PM', place: 'Gotham Comedy Club | NYC', ticket: 'VIP Experience | 2 tickets', qr: 'Scan this at the venue entrance' }, acct('past-comedy.jpg'), 'comedy'],
    [{ tag: '#AV-MF2025', title: 'Yoga and Meditation Retreat', date: 'Fri Dec 12, 2025 | 9:00 AM', place: 'Serenity Center | Sedona, AZ', ticket: 'Zen Package | 2 tickets', qr: 'Scan this at the venue entrance' }, sph('wellness'), 'wellness'],
  ],
};

const savedDesktop = [
  ['Jazz Under the Stars', 'City Park • Dec 1', 'music'],
  ['Laugh Riot Comedy Show', 'The Comedy Club • Feb 2', 'comedy'],
  ['Classic Cinema Night', 'Metro Theater • Nov 24', 'movies'],
  ['Roar Stadium Games', 'City Arena • Dec 9', 'sports'],
] as const;
const savedMobile = [
  ['Laugh Riot Comedy', 'The Giggle Spot • Dec 8', 'comedy'],
  ['Jazz Under the Stars', 'City Park • Dec 1', 'music'],
  ['Crimson Tide Screening', 'AMC Theater • Dec 22', 'movies'],
  ['Harlem Hoops Classic', 'Madison Squ… • Dec 15', 'sports'],
] as const;

const Tickets = styled.div<{ $m: boolean }>`
  display: flex;
  gap: ${p => (p.$m ? 12 : 33)}px;
  ${p => (p.$m ? 'margin-right: -16px; overflow: hidden;' : '')}
  > * { flex: none; }
`;
const Dim = { opacity: 0.5, filter: 'saturate(0.8)' } as const;

const MoreBtn = styled.button`
  display: block; width: 128px; height: 48px; margin: 31px auto 0;
  border-radius: 16px; border: 1px solid ${PRIMARY.alpha[25]};
  font-family: ${typography.fontFamily.primary}; font-size: 16px; font-weight: 500;
  color: ${colors.neutral[50]};
  background: linear-gradient(180deg, ${PRIMARY.alpha[50]} 0%, ${PRIMARY.alpha[25]} 100%);
  box-shadow: inset 0 0 12px rgba(255,255,255,0.05); cursor: pointer;
`;

export const MyEventsFrame: React.FC<{ variant: HomeVariant }> = ({ variant }) => {
  const isDesktop = variant === 'desktop';
  const noop = () => {};

  if (isDesktop) {
    return (
      <Frame $width={1440}>
        <Glow />
        <HeaderOverlay>
          <Topbar type="Web" size="Big" state="Signed In" />
        </HeaderOverlay>

        <div style={{ position: 'relative', padding: '194px 100px 0' }}>
          <PageTitle $m={false}>My Events</PageTitle>
          <Lead $m={false}>View upcoming events, saved events, or previous bookings</Lead>

          <div style={{ marginTop: 86 }}><SectionTitle $m={false}>Upcoming Events</SectionTitle></div>
          <Tickets $m={false} style={{ marginTop: 58 }}>
            {bookings.upcoming.map(([b, photo, t]) => <TicketCard key={b.title} t={t} m={false} data={b} photo={photo} />)}
          </Tickets>

          <div style={{ marginTop: 159 }}><SectionTitle $m={false}>Saved Events</SectionTitle></div>
          <Tickets $m={false} style={{ marginTop: 58, gap: 24 }}>
            {savedDesktop.map(([title, info, t], i) => (
              <EventCard key={title} size="medium" theme={t} title={title} info={info} imageUrl={acct(`saved-d${i + 1}.jpg`)} />
            ))}
          </Tickets>

          <div style={{ marginTop: 159 }}><SectionTitle $m={false}>Past Events</SectionTitle></div>
          <Tickets $m={false} style={{ marginTop: 58 }}>
            {bookings.past.map(([b, photo, t]) => <TicketCard key={b.title} t={t} m={false} data={b} photo={photo} style={Dim} />)}
          </Tickets>
        </div>

        <div style={{ height: 242 }} />
        <Footer mobile={false} />
      </Frame>
    );
  }

  const app = variant === 'mobile-app';
  return (
    <Frame $width={360}>
      <Glow />
      <HeaderOverlay>
        <StatusBar />
        {!app && <Topbar type="Web" size="Small" state="Default" onMenuToggle={noop} />}
        {app && <Topbar type="App" size="Small" />}
      </HeaderOverlay>

      <div style={{ position: 'relative', padding: '122px 16px 0' }}>
        <PageTitle $m>My Events</PageTitle>
        <Lead $m>View upcoming, saved events, or previous bookings</Lead>
        <Rule $top={30} $bleed />

        <div style={{ marginTop: 32 }}><SectionTitle $m>Upcoming Events</SectionTitle></div>
        <Tickets $m style={{ marginTop: 32 }}>
          {bookings.upcoming.map(([b, photo, t]) => <TicketCard key={b.title} t={t} m data={b} photo={photo} />)}
        </Tickets>

        <div style={{ marginTop: 66 }}><SectionTitle $m>Saved Events</SectionTitle></div>
        <div style={{ marginTop: 31, display: 'grid', gridTemplateColumns: '156px 156px', gap: '20px 16px' }}>
          {savedMobile.map(([title, info, t], i) => (
            <EventCard key={title} size="small" theme={t} title={title} info={info} imageUrl={acct(`saved-m${i + 1}.jpg`)} />
          ))}
        </div>
        <MoreBtn>View More</MoreBtn>
        <Rule $top={32} $bleed />

        <div style={{ marginTop: 31 }}><SectionTitle $m>Past Events</SectionTitle></div>
        <Tickets $m style={{ marginTop: 34 }}>
          {bookings.past.map(([b, photo, t]) => <TicketCard key={b.title} t={t} m data={b} photo={photo} style={Dim} />)}
        </Tickets>
      </div>

      <div style={{ height: 90 }} />
      <Footer mobile />
    </Frame>
  );
};

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

const Label = styled.div<{ $m: boolean }>`
  font-size: ${p => (p.$m ? 14 : 20)}px; line-height: ${p => (p.$m ? 20 : 28)}px;
  font-weight: ${typography.fontWeights.medium}; color: ${colors.neutral[200]};
`;
const Hint = styled.div<{ $m: boolean }>`
  margin-top: ${p => (p.$m ? 2 : 2)}px;
  font-size: ${p => (p.$m ? 13 : 16)}px; line-height: ${p => (p.$m ? 20 : 24)}px; color: ${colors.neutral[400]};
`;
const fieldCss = (m: boolean) => `
  box-sizing: border-box; width: 100%; height: ${m ? 46 : 64}px;
  border-radius: ${m ? 12 : 16}px; border: 1px solid ${colors.neutral.light.alpha[10]};
  background: linear-gradient(180deg, rgba(250,250,250,0.03) 0%, rgba(250,250,250,0.01) 100%);
  color: ${colors.neutral[50]}; font-family: ${typography.fontFamily.primary}; font-size: ${m ? 14 : 18}px;
  padding: 0 ${m ? 16 : 24}px; outline: none;
`;
const Input = styled.input<{ $m: boolean }>`
  ${p => fieldCss(p.$m)} margin-top: ${p => (p.$m ? 14 : 20)}px;
  &:focus { border-color: ${PRIMARY[600]}; background: ${PRIMARY.alpha[10]}; }
`;
const Phone = styled.div<{ $m: boolean }>`
  ${p => fieldCss(p.$m)} margin-top: ${p => (p.$m ? 14 : 20)}px;
  display: flex; align-items: center; padding: 0;
  .cc { display: flex; align-items: center; justify-content: center; gap: 8px; width: ${p => (p.$m ? 70 : 96)}px; height: 100%; border-right: 1px solid ${colors.neutral.light.alpha[10]}; color: ${colors.neutral[400]}; }
  input { flex: 1; min-width: 0; height: 100%; background: none; border: none; outline: none; color: ${colors.neutral[50]}; font: inherit; padding: 0 ${p => (p.$m ? 12 : 20)}px; }
  &:focus-within { border-color: ${PRIMARY[600]}; }
`;
const Field = styled.div<{ $top: number }>`margin-top: ${p => p.$top}px;`;

const Ghost = styled.button<{ $m: boolean; $danger?: boolean; $full?: boolean }>`
  flex: none;
  width: ${p => (p.$full ? '100%' : 'auto')};
  height: ${p => (p.$m ? 48 : 56)}px;
  padding: 0 ${p => (p.$m ? 20 : 24)}px;
  border-radius: ${p => (p.$m ? 12 : 14)}px;
  border: 1px solid ${colors.neutral.light.alpha[10]};
  font-family: ${typography.fontFamily.primary}; font-size: ${p => (p.$m ? 16 : 16)}px; font-weight: 500;
  color: ${p => (p.$danger ? '#ef4444' : colors.neutral[50])};
  background: linear-gradient(180deg, rgba(250,250,250,0.06) 0%, rgba(250,250,250,0.02) 100%);
  cursor: pointer;
`;
const Seg = styled.div<{ $m: boolean }>`
  display: flex; gap: ${p => (p.$m ? 12 : 12)}px;
  button {
    height: ${p => (p.$m ? 48 : 56)}px; padding: 0 ${p => (p.$m ? 0 : 0)}px;
    width: ${p => (p.$m ? 'auto' : '')};
    flex: ${p => (p.$m ? 1 : 'none')};
    min-width: ${p => (p.$m ? 0 : 0)}px;
    border-radius: ${p => (p.$m ? 12 : 14)}px;
    font-family: ${typography.fontFamily.primary}; font-size: 14px; letter-spacing: 0.1em; font-weight: 500; cursor: pointer;
  }
`;
const SegBtn = styled.button<{ $on: boolean; $w?: number }>`
  ${p => (p.$w ? `width: ${p.$w}px;` : '')}
  color: ${p => (p.$on ? colors.neutral[50] : colors.neutral[600])};
  border: 1px solid ${p => (p.$on ? PRIMARY[600] : colors.neutral.light.alpha[10])};
  background: ${p => (p.$on ? `linear-gradient(180deg, ${PRIMARY.alpha[25]} 0%, ${PRIMARY.alpha[10]} 100%)` : 'linear-gradient(180deg, rgba(250,250,250,0.04) 0%, rgba(250,250,250,0.01) 100%)')};
`;
const LegalRow = styled.div<{ $m: boolean }>`
  display: flex; flex-direction: ${p => (p.$m ? 'column' : 'row')};
  align-items: ${p => (p.$m ? 'stretch' : 'center')}; justify-content: space-between;
  gap: ${p => (p.$m ? 14 : 16)}px;
`;

export const ProfileFrame: React.FC<{ variant: HomeVariant }> = ({ variant }) => {
  const isDesktop = variant === 'desktop';
  const m = !isDesktop;
  const noop = () => {};
  const [name, setName] = useState('Milan Maheshwari');
  const [email, setEmail] = useState('milan98@gmail.com');
  const [phone, setPhone] = useState('212-456-7890');
  const [visible, setVisible] = useState<'yes' | 'no'>('yes');

  const stats = '4 Saved Events | 2 Event Bookings';

  const details = (
    <>
      <Label $m={m}>Name</Label>
      <Hint $m={m}>This is how others will see you</Hint>
      <Input $m={m} value={name} onChange={e => setName(e.target.value)} placeholder="Full name" />

      <Field $top={m ? 22 : 36}>
        <Label $m={m}>Email Id</Label>
        <Hint $m={m}>We’ll send event details, updates and notifications here</Hint>
        <Input $m={m} value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" />
      </Field>

      <Field $top={m ? 22 : 36}>
        <Label $m={m}>Phone number</Label>
        <Hint $m={m}>Your verified phone number</Hint>
        <Phone $m={m}>
          <span className="cc"><Flag s={m ? 16 : 24} /> <Chev s={m ? 12 : 16} /></span>
          <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone number" />
        </Phone>
      </Field>
    </>
  );

  const privacy = (
    <LegalRow $m={m} style={{ alignItems: m ? 'stretch' : 'center' }}>
      <div>
        <Label $m={m}>Show me in event page</Label>
        <Hint $m={m}>Allow me to be visible in upcoming events</Hint>
      </div>
      <Seg $m={m}>
        <SegBtn $on={visible === 'yes'} $w={m ? undefined : 111} onClick={() => setVisible('yes')}>YES</SegBtn>
        <SegBtn $on={visible === 'no'} $w={m ? undefined : 105} onClick={() => setVisible('no')}>NO</SegBtn>
      </Seg>
    </LegalRow>
  );

  const legalRows: [string, string, string, boolean?][] = [
    ['Contact support', 'Need help? We’re here for you', 'help@avenueticket.com'],
    ['Terms and Conditions', 'View legal documents', 'View Terms & Conditions'],
    ['Privacy Policy', 'Your legal documents', 'View Privacy Policy'],
    ['Logout', 'Log out from this device', 'Logout', true],
  ];
  const legal = legalRows.map(([t, h, b, danger], i) => (
    <LegalRow key={t} $m={m} style={{ marginTop: i === 0 ? 0 : m ? 28 : 40 }}>
      <div><Label $m={m}>{t}</Label><Hint $m={m}>{h}</Hint></div>
      <Ghost $m={m} $danger={danger} $full={m}>{b}</Ghost>
    </LegalRow>
  ));

  if (isDesktop) {
    return (
      <Frame $width={1440}>
        <Glow />
        <HeaderOverlay>
          <Topbar type="Web" size="Big" state="Signed In" />
        </HeaderOverlay>

        <div style={{ position: 'relative', display: 'flex', gap: 120, padding: '167px 120px 0', alignItems: 'flex-start' }}>
          <div style={{ width: 362, flex: 'none' }}>
            <img src={acct('avatar.png')} alt="" style={{ display: 'block', width: 160, height: 160, borderRadius: '50%' }} />
            <div style={{ marginTop: 28, fontSize: 32, lineHeight: '40px', fontWeight: 500, color: colors.neutral[50] }}>{name || 'Your name'}</div>
            <div style={{ marginTop: 10, fontSize: 20, lineHeight: '28px', color: colors.neutral[400] }}>Joined November 2025</div>
            <div style={{ fontSize: 20, lineHeight: '28px', color: colors.neutral[400] }}>{stats}</div>
          </div>

          <div style={{ width: 722 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <SectionTitle $m={false} style={{ marginTop: 0 }}>Personal details</SectionTitle>
              <Ghost $m={false} style={{ marginTop: 2 }}>Save Details</Ghost>
            </div>
            <div style={{ marginTop: 22 }}>{details}</div>
            <Rule $top={82} />
            <div style={{ marginTop: 80 }}><SectionTitle $m={false}>Privacy</SectionTitle></div>
            <div style={{ marginTop: 30 }}>{privacy}</div>
            <Rule $top={80} />
            <div style={{ marginTop: 80 }}><SectionTitle $m={false}>Legal</SectionTitle></div>
            <div style={{ marginTop: 40 }}>{legal}</div>
          </div>
        </div>

        <div style={{ height: 306 }} />
        <Footer mobile={false} />
      </Frame>
    );
  }

  const app = variant === 'mobile-app';
  return (
    <Frame $width={360}>
      <Glow />
      <HeaderOverlay>
        <StatusBar />
        {!app && <Topbar type="Web" size="Small" state="Default" onMenuToggle={noop} />}
        {app && <Topbar type="App" size="Small" />}
      </HeaderOverlay>

      <div style={{ position: 'relative', padding: '120px 16px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <img src={acct('avatar.png')} alt="" style={{ width: 100, height: 100, borderRadius: '50%', flex: 'none' }} />
          <div>
            <div style={{ fontSize: 20, lineHeight: '28px', fontWeight: 500, color: colors.neutral[50] }}>{name || 'Your name'}</div>
            <div style={{ marginTop: 2, fontSize: 14, lineHeight: '22px', color: colors.neutral[400] }}>Joined November 2025</div>
            <div style={{ fontSize: 14, lineHeight: '22px', color: colors.neutral[400] }}>{stats}</div>
          </div>
        </div>

        <div style={{ marginTop: 66 }}><SectionTitle $m style={{ fontSize: 18 }}>Personal details</SectionTitle></div>
        <div style={{ marginTop: 18 }}>{details}</div>
        <Rule $top={32} />
        <div style={{ marginTop: 31 }}><SectionTitle $m style={{ fontSize: 18 }}>Privacy</SectionTitle></div>
        <div style={{ marginTop: 20 }}>{privacy}</div>
        <Rule $top={32} />
        <div style={{ marginTop: 31 }}><SectionTitle $m style={{ fontSize: 18 }}>Legal</SectionTitle></div>
        <div style={{ marginTop: 20 }}>{legal}</div>
      </div>

      <div style={{ height: 31 }} />
      <Footer mobile />
    </Frame>
  );
};
