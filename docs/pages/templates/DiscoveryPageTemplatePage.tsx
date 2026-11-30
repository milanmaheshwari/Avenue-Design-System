/**
 * Templates / Discovery Page
 * Category discovery pages for Desktop Web, Mobile Web and Mobile App.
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
import { DiscoveryPageFrame } from './DiscoveryTemplates';
import { TemplatePreview } from './TemplatePreview';

export function DiscoveryPageTemplatePage() {
  const { theme } = useTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <DocsLayout currentPath="/templates/discovery-page">
      <DocsPageHeader
        title="Discovery Page"
        description="Category discovery pages (Music, Parties, Coffee, Sport, Movies, Comedy, Wellness and Parks) for Desktop Web, Mobile Web and Mobile App."
      />

      <DocsSection>
        <DocsSectionTitle>Preview</DocsSectionTitle>
        <DocsParagraph>
          Pick a platform, then use the category tabs at the top of the page to switch between the eight discovery pages.
          Scroll inside the frame to move through the page; the header stays pinned.
        </DocsParagraph>

        <TemplatePreview renderFrame={v => <DiscoveryPageFrame variant={v} />} appNavActive="events" />
      </DocsSection>

      <DocsSection>
        <DocsSectionTitle>Components used</DocsSectionTitle>
        <DocsParagraph style={{ color: getTextColor(theme) }}>
          Topbar, AppNavBar (Mobile App), EventCard (big, medium and small), ArtistCard, ButtonPrimary and Logo, with the category icons and theme colour tokens.
          The category tabs, search field and filter chips are built from tokens because the system has no components for them yet.
        </DocsParagraph>
      </DocsSection>
    </DocsLayout>
  );
}
