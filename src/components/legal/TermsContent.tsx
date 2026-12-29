import Link from "next/link";

export const termsSections = [
  { id: "acceptance", label: "Acceptance of these terms" },
  { id: "our-services", label: "Our services and client agreements" },
  { id: "using-the-website", label: "Using the Website" },
  { id: "your-submissions", label: "Information you send us" },
  { id: "intellectual-property", label: "Intellectual property" },
  { id: "content-accuracy", label: "Website content and accuracy" },
  { id: "third-party", label: "Third-party links and services" },
  { id: "careers", label: "Careers" },
  { id: "disclaimer", label: "Disclaimer of warranties" },
  { id: "limitation-of-liability", label: "Limitation of liability" },
  { id: "indemnification", label: "Indemnification" },
  { id: "governing-law", label: "Governing law and disputes" },
  { id: "general", label: "General terms" },
];

/** The terms text. When it changes, update lastUpdated on the page; section ids must match the list above. */
export default function TermsContent() {
  return (
    <>
      <h2 id="acceptance"><span className="legal-num">1.</span>Acceptance of these terms</h2>
      <p>These Terms of Service (&quot;Terms&quot;) govern your access to and use of <Link href="/">ssasoft.com</Link> and its content (the &quot;Website&quot;), operated by SSA Soft (&quot;SSA Soft,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), 21800 Haggerty Road, Suite 111, Northville, Michigan 48167, USA.</p>
      <p>By using the Website, you agree to these Terms and to our <Link href="/privacy-policy/">Privacy Policy</Link>. If you use the Website on behalf of a company, you confirm that you have authority to accept these Terms for that company. If you do not agree, please do not use the Website.</p>
      <h2 id="our-services"><span className="legal-num">2.</span>Our services and client agreements</h2>
      <p>The Website describes the software development, AI, mobile, web, ecommerce, digital marketing and related technology services we offer. It is provided for general information only.</p>
      <div className="legal-note"><p><strong>Using the Website or contacting us does not create a client relationship.</strong> Any services we provide are governed by a separate written agreement, such as a master services agreement, statement of work or proposal signed by both parties. If that agreement conflicts with these Terms, the signed agreement controls for the services it covers.</p></div>
      <p>Service descriptions, timelines, technologies and estimates shown on the Website are examples and do not form an offer. Scope, pricing and delivery terms are confirmed only in a signed agreement.</p>
      <h2 id="using-the-website"><span className="legal-num">3.</span>Using the Website</h2>
      <p>We grant you a limited, non-exclusive, non-transferable and revocable right to access and use the Website for lawful purposes, such as learning about our services, reading our content and contacting us. You agree not to:</p>
      <ul>
      <li>use the Website in any way that breaks the law or infringes anyone&apos;s rights;</li>
      <li>try to gain unauthorized access to the Website, its servers or any connected systems, or interfere with its security or performance;</li>
      <li>introduce viruses, malware or other harmful code;</li>
      <li>use bots, scrapers or other automated means to collect content or data from the Website in bulk, except for standard search engine indexing;</li>
      <li>submit false, misleading or spam information through our forms, or impersonate any person or company;</li>
      <li>copy, resell or republish Website content for commercial purposes without our written permission.</li>
      </ul>
      <p>We may suspend or restrict access to the Website for anyone who breaks these Terms.</p>
      <h2 id="your-submissions"><span className="legal-num">4.</span>Information you send us</h2>
      <p>When you submit a form, send an email or apply for a job, you confirm that the information is accurate and that you have the right to share it. We handle personal information as described in our <Link href="/privacy-policy/">Privacy Policy</Link>.</p>
      <p>Please do not send confidential or proprietary information through the Website before we have signed a non-disclosure agreement. Unless we agree otherwise in writing, ideas, feedback or suggestions you send us are not treated as confidential, and we may use them without any obligation to you.</p>
      <h2 id="intellectual-property"><span className="legal-num">5.</span>Intellectual property</h2>
      <p>The Website and its content, including text, graphics, logos, page designs, images, illustrations and code, are owned by SSA Soft or our licensors and are protected by copyright, trademark and other laws. &quot;SSA Soft&quot; and our logo are our trademarks.</p>
      <p>You may view and share links to our pages and quote brief excerpts with clear credit and a link back to the source page. Any other copying, modification or distribution requires our prior written permission.</p>
      <p>Names, logos and trademarks of clients, partners and technology providers shown on the Website belong to their respective owners. Their appearance describes our work or the tools we use and does not imply any endorsement beyond what is stated.</p>
      <h2 id="content-accuracy"><span className="legal-num">6.</span>Website content and accuracy</h2>
      <p>We work to keep the Website accurate and current, but content such as blog posts, case studies, statistics and industry research is provided for general information only. It is not legal, financial, technical or other professional advice for your specific situation. Case study results reflect specific projects and are not a promise of similar results.</p>
      <p>We may change, update or remove any part of the Website at any time without notice.</p>
      <h2 id="third-party"><span className="legal-num">7.</span>Third-party links and services</h2>
      <p>The Website may link to or include content from third parties, such as social media platforms, embedded maps, research sources and technology providers. We do not control and are not responsible for their content, products, services or privacy practices. Your use of them is at your own risk and subject to their terms.</p>
      <h2 id="careers"><span className="legal-num">8.</span>Careers</h2>
      <p>Job listings on the Website are for information only and do not create an offer or a contract of employment. Submitting an application does not guarantee an interview or a position. Employment offers are made only in writing and are subject to our hiring process and applicable law.</p>
      <h2 id="disclaimer"><span className="legal-num">9.</span>Disclaimer of warranties</h2>
      <p>To the fullest extent permitted by law, the Website and its content are provided &quot;as is&quot; and &quot;as available,&quot; without warranties of any kind, express or implied, including warranties of merchantability, fitness for a particular purpose, non-infringement and accuracy. We do not guarantee that the Website will be uninterrupted, secure or free of errors or harmful components.</p>
      <p>Nothing in this section limits any warranties we give in a signed client agreement.</p>
      <h2 id="limitation-of-liability"><span className="legal-num">10.</span>Limitation of liability</h2>
      <p>To the fullest extent permitted by law, SSA Soft and its owners, employees and contractors will not be liable for any indirect, incidental, special, consequential or punitive damages, or for any loss of profits, revenue, data or goodwill, arising from or related to your use of, or inability to use, the Website, even if we were told such damages were possible.</p>
      <p>Our total liability for any claim arising from or related to the Website will not exceed one hundred US dollars (US$100). Some jurisdictions do not allow certain limitations, so some of these limits may not apply to you. Liability for services we provide is governed by the relevant signed client agreement.</p>
      <h2 id="indemnification"><span className="legal-num">11.</span>Indemnification</h2>
      <p>You agree to defend, indemnify and hold harmless SSA Soft and its owners, employees and contractors from any claims, damages, losses and expenses, including reasonable legal fees, arising from your breach of these Terms or your misuse of the Website.</p>
      <h2 id="governing-law"><span className="legal-num">12.</span>Governing law and disputes</h2>
      <p>These Terms are governed by the laws of the State of Michigan and applicable US federal law, without regard to conflict-of-law rules. Any dispute arising from these Terms or the Website will be resolved exclusively in the state or federal courts located in Michigan, and you consent to their jurisdiction. Before filing a claim, you agree to contact us first so we can try to resolve the issue informally.</p>
      <h2 id="general"><span className="legal-num">13.</span>General terms</h2>
      <ul>
      <li><strong>Changes:</strong> we may update these Terms from time to time. The &quot;Last updated&quot; date shows when they last changed, and continued use of the Website means you accept the updated Terms.</li>
      <li><strong>Severability:</strong> if any part of these Terms is found unenforceable, the rest remains in effect.</li>
      <li><strong>No waiver:</strong> our failure to enforce any part of these Terms is not a waiver of our right to do so later.</li>
      <li><strong>Assignment:</strong> you may not transfer your rights under these Terms. We may assign them in connection with a merger, acquisition or sale of our business.</li>
      <li><strong>Entire agreement:</strong> these Terms and our Privacy Policy are the entire agreement between you and SSA Soft about the Website. Services are covered by separate signed agreements.</li>
      </ul>
    </>
  );
}
