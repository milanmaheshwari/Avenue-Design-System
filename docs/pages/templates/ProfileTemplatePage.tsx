/**
 * Templates / Profile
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
import { ProfileFrame } from './AccountTemplates';
import { TemplatePreview } from './TemplatePreview';

export function ProfileTemplatePage() {
  const { theme } = useTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <DocsLayout currentPath="/templates/profile">
      <DocsPageHeader
        title="Profile"
        description="Personal details, privacy and legal settings for Desktop Web, Mobile Web and Mobile App."
      />

      <DocsSection>
        <DocsSectionTitle>Preview</DocsSectionTitle>
        <DocsParagraph>
          Scroll inside the frame to move through the page. The fields and the Yes / No switch are interactive.
        </DocsParagraph>

        <TemplatePreview
          appNavActive="profile"
          notes={{
            desktop: '1440px wide. Topbar (Web, Big, Signed In) and the Footer.',
            'mobile-web': '360px wide. Topbar (Web, Small) with menu and a status bar.',
            'mobile-app': '360px wide. Topbar (App, Small), a status bar and the floating AppNavBar.',
          }}
          renderFrame={v => <ProfileFrame variant={v} />}
        />
      </DocsSection>

      <DocsSection>
        <DocsSectionTitle>Components used</DocsSectionTitle>
        <DocsParagraph style={{ color: getTextColor(theme) }}>
          Topbar (Web Big “Signed In”, Web Small and App Small). The avatar header, text fields, switch and legal rows are built from tokens because the system has no components for them yet.
        </DocsParagraph>
      </DocsSection>
    </DocsLayout>
  );
}
