/**
 * Templates / Home Page
 * Shows the Home Page template for Desktop Web, Mobile Web and Mobile App.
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
import { HomePageFrame } from './HomePageTemplates';
import { TemplatePreview } from './TemplatePreview';

export function HomePageTemplatePage() {
  const { theme } = useTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <DocsLayout currentPath="/templates/home-page">
      <DocsPageHeader
        title="Home Page"
        description="The Avenue Ticket home page for Desktop Web, Mobile Web and Mobile App, composed from Avenue components and tokens."
      />

      <DocsSection>
        <DocsSectionTitle>Preview</DocsSectionTitle>
        <DocsParagraph>
          Pick a platform to see the template in a device frame. Scroll inside the frame to move through the page; the header stays pinned. Frames scale down to fit this page.
        </DocsParagraph>

        <TemplatePreview renderFrame={v => <HomePageFrame variant={v} />} />
      </DocsSection>

      <DocsSection>
        <DocsSectionTitle>Components used</DocsSectionTitle>
        <DocsParagraph style={{ color: getTextColor(theme) }}>
          Topbar, AppNavBar (Mobile App), EventCard (default and trending), CategoryCard, ArtistCard, ButtonPrimary, ButtonHighlighted and Logo.
          The hero, section panels and footer are built from tokens because the system has no components for them yet.
        </DocsParagraph>
      </DocsSection>
    </DocsLayout>
  );
}
