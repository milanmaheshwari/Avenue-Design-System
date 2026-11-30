/**
 * Shared template preview: platform tabs plus Desktop / Mobile Web / Mobile App device frames
 * with scrolling content.
 */

import React, { useLayoutEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { colors, spacing, typography } from '../../../tokens';
import { useTheme } from '../../contexts/ThemeContext';
import { getBorderColor, getTextColorSecondary } from '../../utils/themeColors';
import { AppNavBar } from '../../../components';
import type { NavTab } from '../../../components';

export type HomeVariant = 'desktop' | 'mobile-web' | 'mobile-app';

export const VARIANTS: { id: HomeVariant; label: string; note: string }[] = [
  { id: 'desktop', label: 'Desktop Web', note: '1440px wide. Topbar (Web, Big), cards at big and medium size.' },
  { id: 'mobile-web', label: 'Mobile Web', note: '360px wide. Topbar (Web, Small) with menu toggle, a status bar and two-column card grids at small size.' },
  { id: 'mobile-app', label: 'Mobile App', note: '360px wide. Topbar (App, Small) with location selector, a status bar and the floating AppNavBar.' },
];

const Tabs = styled.div`
  display: inline-flex;
  gap: ${spacing[1]};
  padding: ${spacing[1]};
  border-radius: 12px;
  border: 1px solid ${colors.neutral.light.alpha[10]};
  margin-bottom: ${spacing[4]};
`;

const Tab = styled.button<{ $active: boolean; $theme: 'light' | 'dark' }>`
  font-family: ${typography.fontFamily.primary};
  font-size: 14px;
  font-weight: 600;
  padding: ${spacing[2]} ${spacing[4]};
  border-radius: 8px;
  border: none;
  cursor: pointer;
  color: ${p => (p.$active ? colors.neutral[50] : getTextColorSecondary(p.$theme))};
  background: ${p => (p.$active ? colors.primary[600] : 'transparent')};
  transition: background 150ms ease, color 150ms ease;
`;

const Note = styled.p<{ $theme: 'light' | 'dark' }>`
  margin: 0 0 ${spacing[4]};
  font-size: 14px;
  color: ${p => getTextColorSecondary(p.$theme)};
`;

const Stage = styled.div<{ $theme: 'light' | 'dark' }>`
  border: 1px solid ${p => getBorderColor(p.$theme)};
  border-radius: 16px;
  padding: ${spacing[8]} ${spacing[4]};
  background: radial-gradient(ellipse at top, ${colors.neutral[900]} 0%, ${colors.neutral[950]} 100%);
  display: flex;
  justify-content: center;
  overflow: hidden;
`;

/* ---- Device frames ------------------------------------------------ */

const BROWSER_BAR = 44;
const DESKTOP_VIEWPORT = { w: 1440, h: 900 };
const PHONE_VIEWPORT = { w: 360, h: 780 };
const PHONE_BEZEL = 12;

const Scroller = styled.div`
  width: 100%;
  height: 100%;
  border-radius: inherit;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior: contain;
  background: ${colors.neutral[950]};
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar { display: none; }
`;

const BrowserWindow = styled.div`
  width: ${DESKTOP_VIEWPORT.w}px;
  height: ${DESKTOP_VIEWPORT.h + BROWSER_BAR}px;
  border-radius: 16px;
  overflow: hidden;
  background: ${colors.neutral[900]};
  border: 1px solid ${colors.neutral.light.alpha[25]};
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
`;

const BrowserBar = styled.div`
  height: ${BROWSER_BAR}px;
  flex: none;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 16px;
  background: ${colors.neutral[900]};
  border-bottom: 1px solid ${colors.neutral.light.alpha[10]};
`;

const Dots = styled.div`
  display: flex;
  gap: 8px;
  span { width: 12px; height: 12px; border-radius: 50%; background: ${colors.neutral[600]}; }
`;

const Address = styled.div`
  flex: 1;
  max-width: 560px;
  margin: 0 auto;
  height: 28px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: ${typography.fontFamily.primary};
  font-size: 13px;
  color: ${colors.neutral[400]};
  background: ${colors.neutral[950]};
`;

const PhoneShell = styled.div`
  box-sizing: content-box;
  width: ${PHONE_VIEWPORT.w}px;
  height: ${PHONE_VIEWPORT.h}px;
  padding: ${PHONE_BEZEL}px;
  border-radius: 52px;
  background: #1c1c1e;
  border: 2px solid ${colors.neutral[600]};
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.5);
  position: relative;
`;

const PhoneScreen = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 40px;
  overflow: hidden;
  clip-path: inset(0 round 40px);
  isolation: isolate;
  transform: translateZ(0);
  position: relative;
  background: ${colors.neutral[950]};
`;

const Island = styled.div`
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  width: 96px;
  height: 26px;
  border-radius: 14px;
  background: #000;
  z-index: 30;
  pointer-events: none;
`;

const HomeIndicator = styled.div`
  position: absolute;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 120px;
  height: 4px;
  border-radius: 2px;
  background: ${colors.neutral[50]};
  opacity: 0.6;
  z-index: 30;
  pointer-events: none;
`;

const NavDock = styled.div`
  position: absolute;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 25;
`;

const Device: React.FC<{ variant: HomeVariant; renderFrame: (v: HomeVariant) => React.ReactNode; navActive: NavTab; showAppNav: boolean }> = ({ variant, renderFrame, navActive, showAppNav }) => {
  const [tab, setTab] = useState<NavTab>(navActive);
  if (variant === 'desktop') {
    return (
      <BrowserWindow>
        <BrowserBar>
          <Dots><span /><span /><span /></Dots>
          <Address>avenueticket.com</Address>
          <div style={{ width: 52 }} />
        </BrowserBar>
        <div style={{ flex: 1, minHeight: 0 }}>
          <Scroller>{renderFrame(variant)}</Scroller>
        </div>
      </BrowserWindow>
    );
  }
  return (
    <PhoneShell>
      <PhoneScreen>
        <Island />
        <Scroller>
          {renderFrame(variant)}
          {variant === 'mobile-app' && showAppNav && <div style={{ height: 112, background: colors.neutral[950] }} />}
        </Scroller>
        {variant === 'mobile-app' && showAppNav && (
          <NavDock><AppNavBar active={tab} onTabClick={setTab} /></NavDock>
        )}
        <HomeIndicator />
      </PhoneScreen>
    </PhoneShell>
  );
};

const deviceSize = (variant: HomeVariant) =>
  variant === 'desktop'
    ? { w: DESKTOP_VIEWPORT.w, h: DESKTOP_VIEWPORT.h + BROWSER_BAR }
    : { w: PHONE_VIEWPORT.w + (PHONE_BEZEL + 2) * 2, h: PHONE_VIEWPORT.h + (PHONE_BEZEL + 2) * 2 };

/** Scales a fixed-size device down to fit the available width */
const Scaler: React.FC<{ width: number; height: number; children: React.ReactNode }> = ({ width, height, children }) => {
  const outer = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const parent = outer.current?.parentElement;
    if (!parent) return;
    const measure = () => setScale(Math.min(1, (parent.clientWidth - 32) / width));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(parent);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div ref={outer} style={{ width: width * scale, height: height * scale, position: 'relative', flex: 'none' }}>
      <div style={{ width, height, transform: `scale(${scale})`, transformOrigin: 'top left', position: 'absolute', top: 0, left: 0 }}>
        {children}
      </div>
    </div>
  );
};


export const TemplatePreview: React.FC<{
  renderFrame: (v: HomeVariant) => React.ReactNode;
  notes?: Partial<Record<HomeVariant, string>>;
  /** AppNavBar tab that starts active in the Mobile App frame */
  appNavActive?: NavTab;
  /** Show the floating AppNavBar in the Mobile App frame (default true) */
  showAppNav?: boolean;
  /** Restrict the platform tabs (default: all three) */
  variants?: HomeVariant[];
}> = ({ renderFrame, notes, appNavActive = 'home', showAppNav = true, variants }) => {
  const { theme } = useTheme();
  const available = variants ? VARIANTS.filter(v => variants.includes(v.id)) : VARIANTS;
  const [variant, setVariant] = useState<HomeVariant>(available[0].id);
  const current = VARIANTS.find(v => v.id === variant)!;
  return (
    <>
      <Tabs role="tablist" aria-label="Platform">
        {available.map(v => (
          <Tab
            key={v.id}
            role="tab"
            aria-selected={v.id === variant}
            $active={v.id === variant}
            $theme={theme}
            onClick={() => setVariant(v.id)}
          >
            {v.label}
          </Tab>
        ))}
      </Tabs>
      <Note $theme={theme}>{notes?.[variant] ?? current.note}</Note>
      <Stage $theme={theme}>
        <Scaler key={variant} width={deviceSize(variant).w} height={deviceSize(variant).h}>
          <Device variant={variant} renderFrame={renderFrame} navActive={appNavActive} showAppNav={showAppNav} />
        </Scaler>
      </Stage>
    </>
  );
};
