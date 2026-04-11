import React from 'react';
import LegalPage from '../LegalPage';

export default function Accessibility(){
  return (
    <LegalPage
      title="Accessibility Statement"
      subtitle="Our commitment to making the SSFE website usable by as many people as possible, including people with disabilities."
      effective="11 April 2026"
      lastUpdated="11 April 2026"
    >
      <p>
        The Society for Sustainable Finance &amp; Economics (<strong>"SSFE"</strong>) believes that
        academic exchange should be open to everyone. We are committed to making
        <a href="https://ssfineco.com"> ssfineco.com</a> accessible and inclusive for users of all
        abilities, including those who rely on assistive technologies such as screen readers,
        keyboard navigation, speech-recognition software or screen magnifiers.
      </p>

      <h2>1. Conformance target</h2>
      <p>
        We aim to meet the Web Content Accessibility Guidelines
        (<strong>WCAG</strong>) 2.1 at <strong>Level AA</strong>, as published by the World Wide
        Web Consortium. WCAG is an internationally recognised technical standard for making web
        content more accessible to people with disabilities.
      </p>

      <h2>2. Measures we have taken</h2>
      <ul>
        <li><strong>Semantic HTML</strong> — the site uses standard HTML landmarks (header, nav, main, section, footer) so that assistive technologies can navigate the page structure.</li>
        <li><strong>Keyboard navigation</strong> — all interactive elements, including the menus, the ICSF mega-menu, dialogs and the PDF viewer, can be reached and operated using a keyboard. Modal dialogs can be dismissed with the <em>Escape</em> key.</li>
        <li><strong>Focus indicators</strong> — visible focus rings are preserved for keyboard users.</li>
        <li><strong>Alt text</strong> — informative images are given textual alternatives; decorative images are marked so that screen readers can skip them.</li>
        <li><strong>Colour and contrast</strong> — text and interactive elements are designed to meet or exceed WCAG 2.1 AA contrast ratios for normal and large text.</li>
        <li><strong>Responsive design</strong> — the layout adapts to different screen sizes, orientations and zoom levels, including at 200% zoom without horizontal scrolling on typical viewports.</li>
        <li><strong>Reduced motion</strong> — decorative animations (including the ICSF welcome loader) are disabled for visitors who have set the <em>prefers-reduced-motion</em> preference in their operating system.</li>
        <li><strong>Readable typography</strong> — we use a fluid type scale and generous line-height for long-form content, and paragraphs use maximum line widths tuned for readability.</li>
        <li><strong>Link clarity</strong> — links are visually distinct from surrounding text and include descriptive labels where required.</li>
      </ul>

      <h2>3. Compatibility</h2>
      <p>
        ssfineco.com is designed to be compatible with recent versions of the following
        combinations:
      </p>
      <ul>
        <li>Chrome, Firefox, Safari and Edge browsers on desktop and mobile.</li>
        <li>NVDA and JAWS screen readers on Windows.</li>
        <li>VoiceOver on macOS and iOS.</li>
        <li>TalkBack on Android.</li>
      </ul>
      <p>
        The site may not be fully compatible with older browsers or legacy assistive technologies
        that do not support modern web standards.
      </p>

      <h2>4. Known limitations</h2>
      <p>
        Despite our best efforts, some aspects of the site may not yet fully conform to WCAG 2.1
        AA. Known limitations include:
      </p>
      <ul>
        <li><strong>PDF documents</strong> — brochures and proceedings made available as PDFs (such as the ICSF 2026 brochure) are generally prepared by third parties and may not always include a fully tagged structure for screen readers. Where possible, we provide the equivalent information on the website as accessible HTML.</li>
        <li><strong>Third-party embeds</strong> — content embedded from external providers (for example, maps, videos or event portals) may not meet our accessibility targets. We work with partners to improve the accessibility of such content.</li>
        <li><strong>Legacy content</strong> — older event brochures or archived announcements may not have been reviewed against the current conformance target.</li>
      </ul>
      <p>
        We actively work to remediate known issues and welcome reports from our community so we
        can prioritise improvements.
      </p>

      <h2>5. Feedback</h2>
      <p>
        We welcome your feedback on the accessibility of ssfineco.com. If you encounter a barrier,
        or if you need information in an alternative format, please contact us:
      </p>
      <ul>
        <li>Email: <a href="mailto:secretary@ssfineco.com">secretary@ssfineco.com</a></li>
        <li>General inbox: <a href="mailto:ssfineco@gmail.com">ssfineco@gmail.com</a></li>
        <li>Postal address: The Secretary, SSFE, c/o School of HSSM, IIT Bhubaneswar, Samantapuri, Bhubaneswar, Odisha 751013, India.</li>
      </ul>
      <p>
        When contacting us, please describe the page you were trying to use, the issue you
        experienced, the assistive technology and browser you were using, and how we can reach you
        to follow up. We aim to acknowledge accessibility feedback within five (5) business days
        and to respond substantively within fifteen (15) business days.
      </p>

      <h2>6. Ongoing review</h2>
      <p>
        This statement was last reviewed on the date shown above. We review our accessibility
        commitments and measures at least annually, and after any significant change to the site,
        in order to keep pace with evolving standards and with feedback from our community.
      </p>
    </LegalPage>
  );
}
