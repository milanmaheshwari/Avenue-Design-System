/**
 * Templates / My Events
 */

import React, { useEffect } from 'react';
import {
  DocsLayout,
  DocsPageHeader,
  DocsSection,
  DocsSectionTitle,
  DocsParagraph,
} from '../../layouts/DocsLayout';
import { useTheme } from '../../contexts/ThemeContext';
import { getTextColor } from '../../utils/themeColors';
import { MyEventsFrame } from './AccountTemplates';
import { TemplatePreview } from './TemplatePreview';

export function MyEventsTemplatePage() {
  const { theme } = useTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <DocsLayout currentPath="/templates/my-events">
      <DocsPageHeader
        title="My Events"
        description="Upcoming bookings with QR tickets, saved events and past events for Desktop Web, Mobile Web and Mobile App."
      />

      <DocsSection>
        <DocsSectionTitle>Preview</DocsSectionTitle>
        <DocsParagraph>
          Scroll inside the frame to move through the page; the header stays pinned. On mobile the ticket rows scroll sideways.
        </DocsParagraph>

        <TemplatePreview
          appNavActive="tickets"
          notes={{
            desktop: '1440px wide. Topbar (Web, Big, Signed In) and the Footer.',
            'mobile-web': '360px wide. Topbar (Web, Small) with menu and a status bar.',
            'mobile-app': '360px wide. Topbar (App, Small), a status bar and the floating AppNavBar.',
          }}
          renderFrame={v => <MyEventsFrame variant={v} />}
        />
      </DocsSection>

      <DocsSection>
        <DocsSectionTitle>Components used</DocsSectionTitle>
        <DocsParagraph style={{ color: getTextColor(theme) }}>
          Topbar (Web Big “Signed In”, Web Small and App Small) and EventCard (medium and small). The ticket cards, QR panels and section headings are built from tokens because the system has no components for them yet.
        </DocsParagraph>
      </DocsSection>
    </DocsLayout>
  );
}
