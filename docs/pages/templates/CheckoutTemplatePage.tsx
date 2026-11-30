/**
 * Templates / Checkout
 * Checkout for Desktop Web, Mobile Web and Mobile App.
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
import { CheckoutPageFrame } from './CheckoutTemplates';
import { TemplatePreview } from './TemplatePreview';

export function CheckoutTemplatePage() {
  const { theme } = useTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <DocsLayout currentPath="/templates/checkout">
      <DocsPageHeader
        title="Checkout"
        description="Checkout page with personal details, a few extra questions, add-ons, payment and a live order summary for Desktop Web, Mobile Web and Mobile App."
      />

      <DocsSection>
        <DocsSectionTitle>Preview</DocsSectionTitle>
        <DocsParagraph>
          Pick a platform and scroll inside the frame. The form is interactive: change the ticket count, add merchandise or food,
          and pick answers to watch the order summary update. On desktop the summary stays in view; on mobile the Place Order bar is pinned to the bottom.
        </DocsParagraph>

        <TemplatePreview
          showAppNav={false}
          notes={{
            desktop: '1440px wide. Topbar (Web, Big, Signed In) and a sticky order summary.',
            'mobile-web': '360px wide. Topbar (Web, Small) with menu, a status bar and a pinned Place Order bar.',
            'mobile-app': '360px wide. Topbar (App, Small, Checkout state) with a back button, and a pinned Place Order bar.',
          }}
          renderFrame={v => <CheckoutPageFrame variant={v} />}
        />
      </DocsSection>

      <DocsSection>
        <DocsSectionTitle>Components used</DocsSectionTitle>
        <DocsParagraph style={{ color: getTextColor(theme) }}>
          Topbar (Web Big “Signed In”, Web Small, and App Small “Checkout” state) and Logo, with the primary colour tokens.
          Text fields, choice buttons, quantity steppers, product cards and the order summary are built from tokens because the system has no components for them yet.
        </DocsParagraph>
      </DocsSection>
    </DocsLayout>
  );
}
