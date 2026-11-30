/**
 * Templates / Event Details
 * Event detail pages for Desktop Web, Mobile Web and Mobile App.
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
import { EVENT_CATEGORIES, EventCategory, EventDetailsFrame } from './EventDetailsTemplates';
import { TemplatePreview } from './TemplatePreview';

const Chips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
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

export function EventDetailsTemplatePage() {
  const { theme } = useTheme();
  const [category, setCategory] = useState<EventCategory>('music');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <DocsLayout currentPath="/templates/event-details">
      <DocsPageHeader
        title="Event Details"
        description="Event detail pages for each category (Music, Night Parties, Coffee, Sports, Comedy, Wellness, Theme Parks and Movies) on Desktop Web, Mobile Web and Mobile App."
      />

      <DocsSection>
        <DocsSectionTitle>Preview</DocsSectionTitle>
        <DocsParagraph>
          Pick a platform and a category. Scroll inside the frame to move through the page; the header stays pinned.
        </DocsParagraph>

        <Chips role="tablist" aria-label="Category">
          {EVENT_CATEGORIES.map(c => (
            <Chip key={c.id} role="tab" aria-selected={category === c.id} $active={category === c.id} $theme={theme} onClick={() => setCategory(c.id)}>
              {c.label}
            </Chip>
          ))}
        </Chips>

        <TemplatePreview
          showAppNav={false}
          notes={{
            desktop: '1440px wide. Topbar (Web, Big), EventCard (big) and ButtonPrimary.',
            'mobile-web': '360px wide. Topbar (Web, Small) with menu and a status bar.',
            'mobile-app': '360px wide. Topbar (App, Small, Event state) with back, share and favourite, and a status bar.',
          }}
          renderFrame={v => <EventDetailsFrame variant={v} category={category} />}
        />
      </DocsSection>

      <DocsSection>
        <DocsSectionTitle>Components used</DocsSectionTitle>
        <DocsParagraph style={{ color: getTextColor(theme) }}>
          Topbar (Web Big, Web Small and App Small “Event” state with back, share and favourite actions), EventCard (big), ButtonPrimary and Logo, with category theme colour tokens.
          The App event page is pushed full-screen, so the bottom AppNavBar is hidden. Organiser, attendee, about, venue and gallery blocks are built from tokens because the system has no components for them yet.
        </DocsParagraph>
      </DocsSection>
    </DocsLayout>
  );
}
