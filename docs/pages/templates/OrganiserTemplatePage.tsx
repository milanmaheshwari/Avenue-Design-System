/**
 * Templates / Organiser Page
 * Organiser profile pages for Desktop Web.
 */

import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { colors, typography } from '../../../tokens';
import {
  DocsLayout,
  DocsPageHeader,
  DocsSection,
  DocsSectionTitle,
  DocsParagraph,
} from '../../layouts/DocsLayout';
import { useTheme } from '../../contexts/ThemeContext';
import { getTextColor, getBorderColor, getSurfaceColor } from '../../utils/themeColors';
import { EVENT_CATEGORIES, EventCategory, OrganiserPageFrame } from './OrganiserTemplates';
import { TemplatePreview } from './TemplatePreview';

const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
`;

const Chip = styled.button<{ $active: boolean; $theme: 'light' | 'dark' }>`
  height: 36px;
  padding: 0 16px;
  border-radius: 999px;
  font-family: ${typography.fontFamily.primary};
  font-size: 14px;
  cursor: pointer;
  color: ${p => (p.$active ? '#fff' : getTextColor(p.$theme))};
  background: ${p => (p.$active ? colors.primary[600] : getSurfaceColor(p.$theme))};
  border: 1px solid ${p => (p.$active ? colors.primary[600] : getBorderColor(p.$theme))};
`;

const Label = styled.div<{ $theme: 'light' | 'dark' }>`
  margin: 20px 0 8px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${p => getTextColor(p.$theme)};
  opacity: 0.7;
`;

export function OrganiserTemplatePage() {
  const { theme } = useTheme();
  const [category, setCategory] = useState<EventCategory>('music');
  const [banner, setBanner] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <DocsLayout currentPath="/templates/organiser-page">
      <DocsPageHeader
        title="Organiser Page"
        description="Organiser profile pages for each category, with a plain gradient header or a banner image, on Desktop Web, Mobile Web and Mobile App."
      />

      <DocsSection>
        <DocsSectionTitle>Preview</DocsSectionTitle>
        <DocsParagraph>
          Pick a category and a header style. Scroll inside the frame to move through the page; the header stays pinned.
        </DocsParagraph>

        <Label $theme={theme}>Category</Label>
        <Chips role="tablist" aria-label="Category">
          {EVENT_CATEGORIES.map(c => (
            <Chip key={c.id} role="tab" aria-selected={category === c.id} $active={category === c.id} $theme={theme} onClick={() => setCategory(c.id)}>
              {c.label}
            </Chip>
          ))}
        </Chips>

        <Label $theme={theme}>Header</Label>
        <Chips role="tablist" aria-label="Header style">
          {[{ v: false, l: 'Gradient header' }, { v: true, l: 'Banner image' }].map(o => (
            <Chip key={o.l} role="tab" aria-selected={banner === o.v} $active={banner === o.v} $theme={theme} onClick={() => setBanner(o.v)}>
              {o.l}
            </Chip>
          ))}
        </Chips>

        <TemplatePreview
          showAppNav={false}
          notes={{
            desktop: '1440px wide. Topbar (Web, Big), EventCard (medium) and Footer.',
            'mobile-web': '360px wide. Topbar (Web, Small) with menu, a status bar and EventCard (small).',
            'mobile-app': '360px wide. Topbar (App, Small, Event state) with back, website and social actions, and EventCard (small).',
          }}
          renderFrame={v => <OrganiserPageFrame variant={v} category={category} banner={banner} />}
        />
      </DocsSection>

      <DocsSection>
        <DocsSectionTitle>Components used</DocsSectionTitle>
        <DocsParagraph style={{ color: getTextColor(theme) }}>
          Topbar (Web Big with Neutral Sign Up, Web Small, and App Small “Event” state), EventCard (medium and small) and Logo, with category theme colour tokens.
          The organiser header, badge, About card and social buttons are built from tokens because the system has no components for them yet.
        </DocsParagraph>
      </DocsSection>
    </DocsLayout>
  );
}
