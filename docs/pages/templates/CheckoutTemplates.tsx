/// <reference types="vite/client" />
/**
 * Checkout template frames
 * Confirm details, extra questions, add-ons, payment and order summary
 * for Desktop Web (1440), Mobile Web (360) and Mobile App (360).
 */

import React, { useState } from 'react';
import styled from 'styled-components';
import { colors, typography } from '../../../tokens';
import { Topbar } from '../../../components';
import type { HomeVariant } from './TemplatePreview';
import { Footer, Frame, HeaderOverlay, StatusBar } from './HomePageTemplates';

const images = import.meta.glob('../../../assets/templates/checkout/*.jpg', { eager: true, import: 'default' }) as Record<string, string>;
const img = (n: string) => images[`../../../assets/templates/checkout/${n}.jpg`];

const PHONE_VH = 780;
const PRIMARY = colors.primary;

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

interface Product { id: string; name: string; price: number; image: string }

const MERCH: Product[] = [
  { id: 'cap', name: 'Official Cosmic Collision Cap- Dark Blue', price: 100, image: 'merch1' },
  { id: 'poster', name: 'Galactic Adventure Posters', price: 45, image: 'merch2' },
  { id: 'vinyl', name: 'Stellar Soundtrack Vinyl Record for Wall', price: 25, image: 'merch3' },
];
const FOOD: Product[] = [
  { id: 'platter', name: 'Snack Platter- Silver', price: 25, image: 'food1' },
  { id: 'popcorn', name: 'Stellar Popcorn Mix- Variety Pack', price: 19.99, image: 'food2' },
  { id: 'pretzel', name: 'Cosmic Pretzel Bites', price: 9.99, image: 'food3' },
];
const ALL = [...MERCH, ...FOOD];
const DIET = ['Vegan', 'Gluten-Free', 'Paleo'];
const TICKET_PRICE = 50;

const money = (n: number) => `$${n.toFixed(2)}`;

/* ------------------------------------------------------------------ */
/* Styled pieces (m = mobile)                                          */
/* ------------------------------------------------------------------ */

const Glow = styled.div`
  position: absolute; top: 0; left: 0; right: 0; height: 520px; pointer-events: none;
  background: linear-gradient(180deg, ${PRIMARY.alpha[10]} 0%, ${PRIMARY.alpha[0]} 100%);
`;

const H2 = styled.h2<{ $m: boolean }>`
  margin: 0;
  font-size: ${p => (p.$m ? 18 : 32)}px;
  line-height: ${p => (p.$m ? 24 : 40)}px;
  font-weight: ${typography.fontWeights.medium};
  color: ${colors.neutral[200]};
`;
const Sub = styled.p<{ $m: boolean }>`
  margin: ${p => (p.$m ? 4 : 8)}px 0 0;
  font-size: ${p => (p.$m ? 14 : 16)}px;
  line-height: ${p => (p.$m ? 20 : 24)}px;
  color: ${colors.neutral[400]};
`;
const Label = styled.div<{ $m: boolean; $top: number }>`
  margin-top: ${p => p.$top}px;
  font-size: ${p => (p.$m ? 16 : 20)}px;
  line-height: ${p => (p.$m ? 24 : 28)}px;
  font-weight: ${typography.fontWeights.medium};
  color: ${colors.neutral[200]};
`;
const Rule = styled.div<{ $top: number }>`
  height: 1px;
  margin-top: ${p => p.$top}px;
  background: linear-gradient(90deg, ${colors.neutral.light.alpha[10]} 0%, ${colors.neutral.light.alpha[5]} 100%);
`;

const fieldBase = (m: boolean) => `
  box-sizing: border-box;
  width: 100%;
  height: ${m ? 46 : 64}px;
  border-radius: ${m ? 12 : 16}px;
  border: 1px solid ${colors.neutral.light.alpha[10]};
  background: linear-gradient(180deg, rgba(250,250,250,0.03) 0%, rgba(250,250,250,0.01) 100%);
  color: ${colors.neutral[50]};
  font-family: ${typography.fontFamily.primary};
  font-size: ${m ? 14 : 18}px;
  padding: 0 ${m ? 16 : 24}px;
  outline: none;
`;
const Input = styled.input<{ $m: boolean }>`
  ${p => fieldBase(p.$m)}
  &::placeholder { color: ${colors.neutral[600]}; }
  &:focus { border-color: ${PRIMARY[600]}; background: ${PRIMARY.alpha[10]}; }
`;
const Field = styled.div<{ $top: number }>`margin-top: ${p => p.$top}px;`;

const PhoneField = styled.div<{ $m: boolean }>`
  ${p => fieldBase(p.$m)}
  display: flex;
  align-items: center;
  padding: 0;
  .cc {
    display: flex; align-items: center; justify-content: center; gap: 8px;
    width: ${p => (p.$m ? 70 : 96)}px; height: 100%;
    border-right: 1px solid ${colors.neutral.light.alpha[10]};
    color: ${colors.neutral[400]};
    font-size: ${p => (p.$m ? 14 : 20)}px;
  }
  input {
    flex: 1; min-width: 0; height: 100%; background: none; border: none; outline: none;
    color: ${colors.neutral[50]}; font: inherit; padding: 0 ${p => (p.$m ? 12 : 20)}px;
  }
  &:focus-within { border-color: ${PRIMARY[600]}; }
`;

const Choice = styled.button<{ $m: boolean; $on: boolean; $auto?: boolean }>`
  flex: ${p => (p.$auto ? '1 1 auto' : 1)};
  height: ${p => (p.$m ? 48 : 68)}px;
  padding: 0 ${p => (p.$m ? 18 : 24)}px;
  border-radius: ${p => (p.$m ? 12 : 16)}px;
  font-family: ${typography.fontFamily.primary};
  font-size: ${p => (p.$m ? 16 : 20)}px;
  font-weight: 500;
  cursor: pointer;
  color: ${p => (p.$on ? colors.neutral[50] : colors.neutral[400])};
  border: 1px solid ${p => (p.$on ? PRIMARY[600] : colors.neutral.light.alpha[10])};
  background: ${p =>
    p.$on
      ? `linear-gradient(180deg, ${PRIMARY.alpha[25]} 0%, ${PRIMARY.alpha[10]} 100%)`
      : 'linear-gradient(180deg, rgba(250,250,250,0.04) 0%, rgba(250,250,250,0.01) 100%)'};
`;
const Row = styled.div<{ $gap: number; $top: number }>`display: flex; gap: ${p => p.$gap}px; margin-top: ${p => p.$top}px;`;

const Glossy = styled.button<{ $w: number; $h: number; $r: number; $fs: number }>`
  flex: none;
  display: inline-flex; align-items: center; justify-content: center; gap: 4px;
  box-sizing: border-box;
  width: ${p => p.$w}px; height: ${p => p.$h}px;
  border-radius: ${p => p.$r}px;
  border: none;
  font-family: ${typography.fontFamily.primary};
  font-size: ${p => p.$fs}px; font-weight: 600;
  color: ${colors.neutral[50]};
  background: linear-gradient(180deg, rgba(250,250,250,0.22) 0%, rgba(250,250,250,0.08) 50%, rgba(250,250,250,0.16) 100%);
  box-shadow: inset 0 0 12px rgba(255,255,255,0.05);
  cursor: pointer;
`;

const Stepper = styled.div<{ $w: number; $h: number; $r: number; $fs: number }>`
  flex: none;
  display: inline-flex; align-items: center; justify-content: space-between;
  box-sizing: border-box;
  width: ${p => p.$w}px; height: ${p => p.$h}px; border-radius: ${p => p.$r}px;
  background: linear-gradient(180deg, rgba(250,250,250,0.22) 0%, rgba(250,250,250,0.08) 50%, rgba(250,250,250,0.16) 100%);
  color: ${colors.neutral[50]}; font-weight: 600; font-size: ${p => p.$fs}px;
  button { flex: 1; height: 100%; background: none; border: none; color: inherit; font: inherit; cursor: pointer; }
  span { min-width: 20px; text-align: center; }
`;

const Carousel = styled.div<{ $m: boolean; $gap: number }>`
  display: flex;
  gap: ${p => p.$gap}px;
  margin-top: ${p => (p.$m ? 16 : 29)}px;
  overflow: hidden;
  ${p => (p.$m ? 'margin-right: -16px;' : 'width: 720px;')}
`;
const ProductCard = styled.div<{ $s: number }>`
  flex: none;
  width: ${p => p.$s}px;
  display: flex; flex-direction: column;
  img { display: block; width: ${p => p.$s}px; height: ${p => p.$s}px; object-fit: cover; border-radius: ${p => (p.$s > 200 ? 20 : 16)}px; }
  .name { margin-top: 16px; font-size: ${p => (p.$s > 200 ? 16 : 15)}px; line-height: ${p => (p.$s > 200 ? 20 : 18)}px; font-weight: 500; color: ${colors.neutral[50]}; min-height: ${p => (p.$s > 200 ? 40 : 36)}px; }
  .price { margin-top: 6px; font-size: 14px; line-height: 20px; color: ${colors.neutral[200]}; }
  .act { margin-top: ${p => (p.$s > 200 ? 16 : 12)}px; }
`;

const PayRow = styled.div<{ $m: boolean }>`
  display: flex; gap: ${p => (p.$m ? 12 : 12)}px; margin-top: ${p => (p.$m ? 14 : 29)}px;
  button { flex: 1; }
`;

const PlaceOrder = styled.button<{ $m: boolean }>`
  display: flex; align-items: center; justify-content: center; gap: 10px;
  width: 100%;
  height: ${p => (p.$m ? 48 : 76)}px;
  border-radius: ${p => (p.$m ? 14 : 16)}px;
  border: 1px solid ${PRIMARY.alpha[25]};
  font-family: ${typography.fontFamily.primary};
  font-size: ${p => (p.$m ? 16 : 20)}px; font-weight: 700;
  color: ${colors.neutral[50]};
  background: linear-gradient(180deg, ${PRIMARY.alpha[50]} 0%, ${PRIMARY[950]} 100%);
  box-shadow: inset 0 0 12px rgba(255,255,255,0.05);
  cursor: pointer;
`;

/* summary */
const Summary = styled.div`
  .event { display: block; width: 360px; height: 240px; object-fit: cover; border-radius: 24px; border: 1px solid ${colors.neutral.light.alpha[10]}; box-sizing: border-box; }
  h3 { margin: 23px 0 0; font-size: 20px; line-height: 28px; font-weight: 500; color: ${colors.neutral[50]}; }
  .meta { margin-top: 8px; font-size: 16px; line-height: 26px; color: ${colors.neutral[400]}; }
`;
const SumLine = styled.div<{ $strong?: boolean }>`
  display: flex; align-items: center; justify-content: space-between;
  font-size: ${p => (p.$strong ? 24 : 16)}px; line-height: ${p => (p.$strong ? 32 : 34)}px;
  font-weight: ${p => (p.$strong ? 700 : 400)};
  color: ${p => (p.$strong ? colors.neutral[50] : colors.neutral[200])};
  .l { display: flex; align-items: center; gap: 8px; }
  .l.t { font-size: 20px; font-weight: 500; color: ${colors.neutral[50]}; }
`;

const MCard = styled.div`
  padding: 12px 12px 10px;
  border-radius: 20px;
  border: 1px solid ${colors.neutral.light.alpha[10]};
  background: linear-gradient(135deg, ${PRIMARY.alpha[5]} 0%, ${colors.neutral.light.alpha[5]} 100%);
  .top { display: flex; gap: 12px; align-items: center; padding-bottom: 12px; border-bottom: 1px solid ${colors.neutral.light.alpha[10]}; }
  .top img { width: 48px; height: 48px; border-radius: 8px; object-fit: cover; }
  .t { font-size: 16px; line-height: 22px; font-weight: 500; color: ${colors.neutral[50]}; }
  .s { font-size: 14px; line-height: 20px; color: ${colors.neutral[400]}; }
  .tk { display: flex; justify-content: space-between; align-items: center; margin-top: 12px; }
  .tk .n { font-size: 14px; line-height: 20px; font-weight: 500; color: ${colors.neutral[50]}; }
  .more { margin-top: 6px; font-size: 12px; line-height: 16px; color: ${colors.neutral[400]}; display: flex; align-items: center; gap: 2px; }
`;

const BillCard = styled.div`
  margin-top: 26px;
  padding: 16px;
  border-radius: 20px;
  border: 1px solid ${colors.neutral.light.alpha[10]};
  background: linear-gradient(135deg, ${PRIMARY.alpha[5]} 0%, ${colors.neutral.light.alpha[5]} 100%);
  h3 { margin: 0 0 12px; font-size: 16px; line-height: 24px; font-weight: 500; color: ${colors.neutral[50]}; }
`;
const BillLine = styled.div<{ $strong?: boolean }>`
  display: flex; align-items: center; justify-content: space-between;
  font-size: ${p => (p.$strong ? 18 : 14)}px; line-height: ${p => (p.$strong ? 28 : 32)}px;
  font-weight: ${p => (p.$strong ? 700 : 400)};
  color: ${p => (p.$strong ? colors.neutral[50] : colors.neutral[200])};
  ${p => (p.$strong ? `margin-top: 6px;` : '')}
  .l { display: flex; align-items: center; gap: 8px; }
`;

const DockBottom = styled.div`
  position: sticky; top: ${PHONE_VH - 18}px; height: 0; z-index: 40; pointer-events: none;
  > div { position: absolute; bottom: 0; left: 0; right: 0; display: flex; justify-content: center; pointer-events: auto; }
`;
const StickyOrder = styled.div`
  box-sizing: border-box; width: 336px; padding: 12px 12px 8px;
  border-radius: 20px; border: 1px solid ${colors.neutral.light.alpha[10]};
  background: rgba(10,10,10,0.78); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
  box-shadow: 0 8px 32px rgba(0,0,0,0.4);
  .terms { margin: 0 0 10px 4px; font-size: 13px; line-height: 20px; color: ${colors.neutral[400]}; }
`;

/* icons */
const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Chev = ({ dir = 'right', s = 14 }: { dir?: 'right' | 'down'; s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 16 16" fill="none" aria-hidden style={{ transform: dir === 'down' ? 'rotate(90deg)' : undefined }}>
    <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Flag = ({ s = 24 }: { s?: number }) => (
  <svg width={s} height={s * 0.75} viewBox="0 0 24 18" aria-hidden style={{ borderRadius: 2 }}>
    <rect width="24" height="18" fill="#fff" />
    {[0, 2, 4, 6, 8, 10, 12].map(i => <rect key={i} y={i * 18 / 13 * 1} width="24" height={18 / 13} fill="#d22f3e" transform={`translate(0 ${i * 18 / 13})`} />)}
    <rect width="11" height={18 * 7 / 13} fill="#3c3b6e" />
  </svg>
);
const TicketIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
    <path d="M3 8a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 000 4v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2a2 2 0 000-4V8z" stroke="currentColor" strokeWidth="1.500" />
    <path d="M10 9.500h4M10 14.500h4" stroke="currentColor" strokeWidth="1.500" strokeLinecap="round" />
  </svg>
);
const ApplePay = () => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontWeight: 600 }}>
    <svg width="16" height="18" viewBox="0 0 16 19" fill="currentColor" aria-hidden>
      <path d="M13.200 10.100c0-2 1.700-3 1.800-3.100-1-1.400-2.500-1.600-3-1.600-1.300-.1-2.500.8-3.200.8-.7 0-1.700-.8-2.700-.7-1.400 0-2.700.8-3.400 2-1.500 2.500-.4 6.300 1 8.300.7 1 1.500 2.100 2.600 2.100 1 0 1.400-.7 2.700-.7s1.600.7 2.700.7c1.100 0 1.800-1 2.500-2 .8-1.100 1.100-2.200 1.100-2.300 0 0-2.100-.8-2.100-3zM11.200 4.200c.600-.7 1-1.700.9-2.700-.9 0-1.900.6-2.500 1.300-.5.600-1 1.600-.9 2.600 1 .1 1.900-.5 2.500-1.200z" />
    </svg>
    Pay
  </span>
);
const GooglePay = () => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
      <path fill="#4285F4" d="M22 12.200c0-.7-.1-1.400-.2-2H12v3.900h5.600a4.800 4.800 0 01-2.100 3.100v2.600h3.400c2-1.800 3.100-4.500 3.100-7.600z" />
      <path fill="#34A853" d="M12 22.500c2.800 0 5.200-.9 6.900-2.500l-3.400-2.600c-.9.600-2.100 1-3.500 1-2.700 0-5-1.800-5.800-4.300H2.700v2.700A10.500 10.500 0 0012 22.500z" />
      <path fill="#FBBC05" d="M6.200 14.100a6.300 6.300 0 010-4.100V7.300H2.700a10.500 10.500 0 000 9.500l3.500-2.700z" />
      <path fill="#EA4335" d="M12 5.800c1.500 0 2.900.5 4 1.600l3-3A10.500 10.500 0 002.700 7.300L6.200 10c.8-2.500 3.100-4.200 5.800-4.200z" />
    </svg>
    Pay
  </span>
);

/* ------------------------------------------------------------------ */
/* Frame                                                               */
/* ------------------------------------------------------------------ */

export const CheckoutPageFrame: React.FC<{ variant: HomeVariant }> = ({ variant }) => {
  const isDesktop = variant === 'desktop';
  const m = !isDesktop;
  const noop = () => {};

  const [name, setName] = useState('Milan Maheshwari');
  const [email, setEmail] = useState('milan');
  const [phone, setPhone] = useState('212-456-7890');
  const [adult, setAdult] = useState<'yes' | 'no'>('yes');
  const [diet, setDiet] = useState<string[]>([]);
  const [tickets, setTickets] = useState(2);
  const [extras, setExtras] = useState<Record<string, number>>({});
  const [promo, setPromo] = useState('');

  const setExtra = (id: string, d: number) => setExtras(e => ({ ...e, [id]: Math.max(0, (e[id] ?? 0) + d) }));
  const toggleDiet = (d: string) => setDiet(x => (x.includes(d) ? x.filter(v => v !== d) : [...x, d]));

  const extraLines = ALL.filter(p => (extras[p.id] ?? 0) > 0).map(p => ({ p, q: extras[p.id] }));
  const ticketTotal = tickets * TICKET_PRICE;
  const extrasTotal = extraLines.reduce((a, { p, q }) => a + p.price * q, 0);
  const fee = tickets * 5;
  const taxes = Math.round((ticketTotal + extrasTotal) * 0.085 * 100) / 100;
  const total = ticketTotal + extrasTotal + fee + taxes;

  const ticketStepper = (w: number, h: number, r: number, fs: number) => (
    <Stepper $w={w} $h={h} $r={r} $fs={fs}>
      <button aria-label="Remove one" onClick={() => setTickets(t => Math.max(1, t - 1))}>−</button>
      <span>{tickets}</span>
      <button aria-label="Add one" onClick={() => setTickets(t => t + 1)}>+</button>
    </Stepper>
  );

  const productCard = (p: Product, size: number) => {
    const q = extras[p.id] ?? 0;
    const [w, h, r, fs] = m ? [160, 40, 10, 14] : [240, 48, 12, 16];
    return (
      <ProductCard key={p.id} $s={size}>
        <img src={img(p.image)} alt="" />
        <div className="name">{p.name}</div>
        <div className="price">{money(p.price)}</div>
        <div className="act">
          {q === 0 ? (
            <Glossy $w={w} $h={h} $r={r} $fs={fs} onClick={() => setExtra(p.id, 1)}>ADD</Glossy>
          ) : (
            <Stepper $w={w} $h={h} $r={r} $fs={fs}>
              <button aria-label="Remove one" onClick={() => setExtra(p.id, -1)}>−</button>
              <span>{q}</span>
              <button aria-label="Add one" onClick={() => setExtra(p.id, 1)}>+</button>
            </Stepper>
          )}
        </div>
      </ProductCard>
    );
  };

  /* ---- shared form sections ---- */
  const personal = (
    <>
      <H2 $m={m}>Confirm personal details</H2>
      <Sub $m={m}>We will share the ticket details here</Sub>
      <Field $top={m ? 14 : 38}><Input $m={m} value={name} onChange={e => setName(e.target.value)} placeholder="Full name" /></Field>
      <Field $top={m ? 14 : 24}><Input $m={m} value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address" /></Field>
      <Field $top={m ? 14 : 24}>
        <PhoneField $m={m}>
          <span className="cc"><Flag s={m ? 16 : 24} /> <Chev dir="down" s={m ? 12 : 16} /></span>
          <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone number" />
        </PhoneField>
      </Field>
    </>
  );

  const questions = (
    <>
      <H2 $m={m}>A few things we wanna know</H2>
      <Sub $m={m}>Helps the organisers create the best experience for you</Sub>
      <Label $m={m} $top={m ? 24 : 58}>Are you over 18 years of age</Label>
      <Row $gap={m ? 12 : 16} $top={m ? 16 : 29}>
        <Choice $m={m} $on={adult === 'yes'} onClick={() => setAdult('yes')}>Yes</Choice>
        <Choice $m={m} $on={adult === 'no'} onClick={() => setAdult('no')}>No</Choice>
      </Row>
      <Label $m={m} $top={m ? 24 : 79}>Your dietary preference</Label>
      <Row $gap={m ? 10 : 16} $top={m ? 16 : 29}>
        {DIET.map(d => <Choice key={d} $m={m} $on={diet.includes(d)} $auto={m} onClick={() => toggleDiet(d)}>{d}</Choice>)}
      </Row>
    </>
  );

  const size = m ? 160 : 240;
  const addons = (
    <>
      <H2 $m={m}>You Might Like These</H2>
      <Sub $m={m}>Elevate your experience with add-ons and merchandising</Sub>
      <Label $m={m} $top={m ? 24 : 58}>Official Cosmic Merch</Label>
      <Carousel $m={m} $gap={m ? 16 : 24}>{MERCH.map(p => productCard(p, size))}</Carousel>
      <Label $m={m} $top={m ? 24 : 59}>Delicacies Served To Your Seat</Label>
      <Carousel $m={m} $gap={m ? 16 : 16}>{FOOD.map(p => productCard(p, size))}</Carousel>
    </>
  );

  const payment = (
    <>
      <H2 $m={m}>Payment Details</H2>
      <Label $m={m} $top={m ? 22 : 56}>Have a promo code?</Label>
      <Row $gap={m ? 12 : 12} $top={m ? 12 : 29}>
        <Input $m={m} style={{ flex: 1, width: 'auto' }} value={promo} onChange={e => setPromo(e.target.value)} placeholder="Enter Promo Code" />
        <Glossy $w={m ? 120 : 200} $h={m ? 46 : 64} $r={m ? 12 : 16} $fs={m ? 16 : 18} style={{ opacity: promo ? 1 : 0.6 }}>Apply</Glossy>
      </Row>
      <Label $m={m} $top={m ? 22 : 59}>Enter payment details</Label>
      <PayRow $m={m}>
        <Glossy $w={0} $h={m ? 46 : 60} $r={12} $fs={m ? 16 : 18} style={{ width: 'auto' }}><ApplePay /></Glossy>
        <Glossy $w={0} $h={m ? 46 : 60} $r={12} $fs={m ? 16 : 18} style={{ width: 'auto' }}><GooglePay /></Glossy>
      </PayRow>
      <Field $top={m ? 14 : 32}><Input $m={m} placeholder="Name on card *" /></Field>
      <Field $top={m ? 14 : 32}><Input $m={m} placeholder="Card number *" /></Field>
      <Row $gap={m ? 12 : 12} $top={m ? 14 : 32}>
        <Input $m={m} placeholder="MM/YY *" />
        <Input $m={m} placeholder="Security Code *" />
      </Row>
    </>
  );

  /* ---------------- Desktop ---------------- */
  if (isDesktop) {
    return (
      <Frame $width={1440}>
        <Glow />
        <HeaderOverlay>
          <Topbar type="Web" size="Big" state="Signed In" />
        </HeaderOverlay>

        <div style={{ display: 'flex', gap: 120, padding: '168px 120px 0', alignItems: 'flex-start' }}>
          <div style={{ width: 720, paddingTop: 0 }}>
            <div style={{ marginTop: -1 }}>{personal}</div>
            <Rule $top={80} />
            <div style={{ marginTop: 80 }}>{questions}</div>
            <Rule $top={80} />
            <div style={{ marginTop: 80 }}>{addons}</div>
            <Rule $top={80} />
            <div style={{ marginTop: 80 }}>{payment}</div>
            <Rule $top={80} />
            <div style={{ margin: '82px 0 0 4px', fontSize: 16, lineHeight: '24px', color: colors.neutral[400] }}>
              By placing order, you agree to the Terms and Conditions
            </div>
            <div style={{ marginTop: 27 }}>
              <PlaceOrder $m={false}>Place Order <Arrow /></PlaceOrder>
            </div>
          </div>

          <Summary style={{ width: 360, position: 'sticky', top: 104 }}>
            <img className="event" src={img('event')} alt="" />
            <h3>Cosmic Collision- Opening Night</h3>
            <div className="meta">Sat December 12 at 9:00 PM<br />AMC Lincoln Square, New York, NY</div>
            <Rule $top={22} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: 24 }}>
              <div>
                <div style={{ fontSize: 16, lineHeight: '20px', fontWeight: 500, color: colors.neutral[50] }}>VIP Experience</div>
                <div style={{ marginTop: 6, fontSize: 16, lineHeight: '20px', color: colors.neutral[400] }}>{money(TICKET_PRICE)}</div>
              </div>
              {ticketStepper(100, 40, 12, 18)}
            </div>
            <div style={{ marginTop: 15, fontSize: 16, lineHeight: '24px', color: colors.neutral[400], display: 'flex', alignItems: 'center', gap: 4 }}>
              Add more tickets <Chev />
            </div>
            <Rule $top={22} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '22px 0', fontSize: 16, fontWeight: 500, color: colors.neutral[50] }}>
              Apply promo code <Chev />
            </div>
            <Rule $top={0} />
            <div style={{ marginTop: 24 }}>
              <SumLine><span className="l"><TicketIcon /> VIP Experience x {tickets}</span><span>{money(ticketTotal)}</span></SumLine>
              {extraLines.map(({ p, q }) => (
                <SumLine key={p.id}><span className="l">{p.name.length > 24 ? p.name.slice(0, 22) + '…' : p.name} x {q}</span><span>{money(p.price * q)}</span></SumLine>
              ))}
              <SumLine><span>Convenience Fee</span><span>{money(fee)}</span></SumLine>
              <SumLine><span>Taxes</span><span>{money(taxes)}</span></SumLine>
              <div style={{ marginTop: 10 }}>
                <SumLine $strong><span className="l t">Total</span><span>{money(total)}</span></SumLine>
              </div>
            </div>
          </Summary>
        </div>

        <div style={{ height: 276 }} />
        <Footer mobile={false} />
      </Frame>
    );
  }

  /* ---------------- Mobile Web + App ---------------- */
  return (
    <Frame $width={360}>
      <Glow />
      <HeaderOverlay>
        <StatusBar />
        {variant === 'mobile-web' && <Topbar type="Web" size="Small" state="Default" onMenuToggle={noop} />}
        {variant === 'mobile-app' && <Topbar type="App" size="Small" state="Checkout" onBackClick={noop} />}
      </HeaderOverlay>

      <DockBottom>
        <div>
          <StickyOrder>
            <p className="terms">By placing order, you agree to Terms &amp; Conditions</p>
            <PlaceOrder $m>Place Order <Arrow /></PlaceOrder>
          </StickyOrder>
        </div>
      </DockBottom>

      <div style={{ padding: '104px 16px 0' }}>
        <MCard>
          <div className="top">
            <img src={img('event')} alt="" />
            <div><div className="t">Cosmic Collision- Opening Night</div><div className="s">AMC Lincoln Square • Dec 12</div></div>
          </div>
          <div className="tk">
            <div><div className="n">VIP Experience</div><div className="s">{money(TICKET_PRICE)}</div></div>
            {ticketStepper(80, 32, 10, 16)}
          </div>
          <div className="more">Add more tickets <Chev s={12} /></div>
        </MCard>

        <div style={{ marginTop: 31 }}>{personal}</div>
        <Rule $top={25} />
        <div style={{ marginTop: 25 }}>{questions}</div>
        <Rule $top={25} />
        <div style={{ marginTop: 25 }}>{addons}</div>
        <Rule $top={25} />
        <div style={{ marginTop: 25 }}>{payment}</div>
        <Rule $top={25} />

        <BillCard>
          <h3>Bill Details</h3>
          <BillLine><span className="l"><TicketIcon /> VIP Experience x {tickets}</span><span>{money(ticketTotal)}</span></BillLine>
          {extraLines.map(({ p, q }) => (
            <BillLine key={p.id}><span>{p.name.length > 26 ? p.name.slice(0, 24) + '…' : p.name} x {q}</span><span>{money(p.price * q)}</span></BillLine>
          ))}
          <BillLine><span>Convenience Fee</span><span>{money(fee)}</span></BillLine>
          <BillLine><span>Taxes</span><span>{money(taxes)}</span></BillLine>
          <BillLine $strong><span>Total</span><span>{money(total)}</span></BillLine>
        </BillCard>
      </div>

      <div style={{ height: 52 }} />
      <Footer mobile />
    </Frame>
  );
};
