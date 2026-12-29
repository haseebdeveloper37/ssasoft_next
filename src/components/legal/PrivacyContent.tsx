import Link from "next/link";
import CookieSettingsButton from "@/components/layout/CookieSettingsButton";

export const privacySections = [
  { id: "who-we-are", label: "Who we are and what this policy covers" },
  { id: "information-we-collect", label: "Information we collect" },
  { id: "how-we-use", label: "How we use your information" },
  { id: "legal-bases", label: "Legal bases for processing (EEA and UK visitors)" },
  { id: "cookies", label: "Cookies and tracking technologies" },
  { id: "how-we-share", label: "How we share your information" },
  { id: "international-transfers", label: "International data transfers" },
  { id: "retention", label: "How long we keep your information" },
  { id: "security", label: "How we protect your information" },
  { id: "your-rights", label: "Your privacy rights and choices" },
  { id: "children", label: "Children's privacy" },
  { id: "third-party-links", label: "Links to other websites" },
  { id: "changes", label: "Changes to this policy" },
];

/** The policy text. When it changes, update lastUpdated on the page; section ids must match the list above. */
export default function PrivacyContent() {
  return (
    <>
      <h2 id="who-we-are"><span className="legal-num">1.</span>Who we are and what this policy covers</h2>
      <p>SSA Soft (&quot;SSA Soft,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is a software development company headquartered at 21800 Haggerty Road, Suite 111, Northville, Michigan 48167, USA. We build custom software, AI solutions, mobile apps, websites and ecommerce platforms, and provide digital marketing and related technology services.</p>
      <p>This Privacy Policy explains how we collect, use, share and protect personal information when you:</p>
      <ul>
      <li>visit <Link href="/">ssasoft.com</Link> (the &quot;Website&quot;);</li>
      <li>contact us through a form, by email or through our social media pages;</li>
      <li>subscribe to updates from our blog; or</li>
      <li>apply for a job with us.</li>
      </ul>
      <div className="legal-note"><p><strong>Client project data is covered by our contracts, not by this policy.</strong> When we build or support software for a client, any personal information inside that client&apos;s systems is processed on the client&apos;s behalf and under the client&apos;s instructions, as set out in our agreement with that client. If you are a user of one of our clients&apos; products, please read that client&apos;s privacy policy and contact them directly.</p></div>
      <h2 id="information-we-collect"><span className="legal-num">2.</span>Information we collect</h2>
      <h3>Information you give us</h3>
      <div className="legal-table"><table>
      <thead>
      <tr><th scope="col">When</th><th scope="col">What we collect</th></tr>
      </thead>
      <tbody>
      <tr>
      <td data-label="When">Contact and consultation forms</td>
      <td data-label="What we collect">Full name, email address, phone number, company name (optional), the service you are interested in, and the details of your project or question.</td>
      </tr>
      <tr>
      <td data-label="When">Email and social media</td>
      <td data-label="What we collect">Your name, contact details and anything you choose to include in your message or attachments.</td>
      </tr>
      <tr>
      <td data-label="When">Blog updates</td>
      <td data-label="What we collect">Your email address.</td>
      </tr>
      <tr>
      <td data-label="When">Job applications</td>
      <td data-label="What we collect">Your name, contact details, CV or resume, work history, education, portfolio links and any other information you include in your application.</td>
      </tr>
      </tbody>
      </table></div>
      <p>Please do not send us sensitive personal information (such as health, financial account or government ID details) through our forms, and avoid sharing confidential business information before we have a non-disclosure agreement in place. We are happy to sign one before detailed project discussions.</p>
      <h3>Information collected automatically</h3>
      <p>When you visit the Website, we and our service providers may automatically collect:</p>
      <ul>
      <li><strong>Device and browser data:</strong> IP address, browser type, device type, operating system, language and screen size.</li>
      <li><strong>Usage data:</strong> pages viewed, time spent on pages, links clicked, the page or site that referred you, and approximate location (city or region, derived from your IP address).</li>
      <li><strong>Consent records:</strong> the cookie choices you make in our cookie banner, so we can respect them on your next visit.</li>
      </ul>
      <p>Analytics data is collected only after you accept analytics cookies (see <a href="#cookies">Cookies and tracking technologies</a>).</p>
      <h3>Information from other sources</h3>
      <p>We may receive business contact information about you from public sources such as LinkedIn or your company&apos;s website, or from a person who refers you to us. We use it only to communicate with you about a potential business relationship.</p>
      <h2 id="how-we-use"><span className="legal-num">3.</span>How we use your information</h2>
      <p>We use personal information to:</p>
      <ul>
      <li>respond to your inquiry, schedule consultations and prepare proposals or estimates;</li>
      <li>provide, manage and support the services we have agreed to deliver;</li>
      <li>send blog updates you have subscribed to (you can unsubscribe at any time);</li>
      <li>review job applications and communicate with candidates;</li>
      <li>understand how visitors use the Website and improve its content, design and performance;</li>
      <li>keep the Website secure, including detecting spam, fraud and abuse;</li>
      <li>comply with legal obligations and enforce our <Link href="/terms-of-service/">Terms of Service</Link>; and</li>
      <li>carry out any other purpose we describe to you when we collect the information, with your consent where required.</li>
      </ul>
      <p>We do not use your personal information to make decisions based solely on automated processing that produce legal or similarly significant effects for you.</p>
      <h2 id="legal-bases"><span className="legal-num">4.</span>Legal bases for processing (EEA and UK visitors)</h2>
      <p>If you are in the European Economic Area, the United Kingdom or Switzerland, we rely on the following legal bases:</p>
      <div className="legal-table"><table>
      <thead>
      <tr><th scope="col">Legal basis</th><th scope="col">Used for</th></tr>
      </thead>
      <tbody>
      <tr>
      <td data-label="Legal basis">Contract</td>
      <td data-label="Used for">Taking steps at your request before entering into a contract (such as preparing a proposal) and delivering agreed services.</td>
      </tr>
      <tr>
      <td data-label="Legal basis">Legitimate interests</td>
      <td data-label="Used for">Responding to business inquiries, keeping the Website secure, and improving our services, where these interests are not overridden by your rights.</td>
      </tr>
      <tr>
      <td data-label="Legal basis">Consent</td>
      <td data-label="Used for">Analytics and advertising cookies, and blog update emails. You can withdraw consent at any time.</td>
      </tr>
      <tr>
      <td data-label="Legal basis">Legal obligation</td>
      <td data-label="Used for">Keeping records and responding to lawful requests from authorities.</td>
      </tr>
      </tbody>
      </table></div>
      <h2 id="cookies"><span className="legal-num">5.</span>Cookies and tracking technologies</h2>
      <p>Cookies are small text files stored on your device. We use a consent management platform, CookieYes, to show a cookie banner and record your choices. We use Google Tag Manager to load other tools, and Google Consent Mode so that analytics and advertising tags only store cookies after you consent.</p>
      <div className="legal-table"><table>
      <thead>
      <tr><th scope="col">Category</th><th scope="col">Purpose</th><th scope="col">Examples</th><th scope="col">Default</th></tr>
      </thead>
      <tbody>
      <tr>
      <td data-label="Category">Necessary</td>
      <td data-label="Purpose">Make the Website work, keep it secure and remember your cookie choices.</td>
      <td data-label="Examples">cookieyes-consent</td>
      <td data-label="Default">Always on</td>
      </tr>
      <tr>
      <td data-label="Category">Analytics</td>
      <td data-label="Purpose">Help us understand how visitors use the Website so we can improve it.</td>
      <td data-label="Examples">Google Analytics 4 (_ga, _ga_*)</td>
      <td data-label="Default">Off until you accept</td>
      </tr>
      <tr>
      <td data-label="Category">Advertising</td>
      <td data-label="Purpose">Measure the results of our ads and show relevant ads, if we run campaigns.</td>
      <td data-label="Examples">Google advertising cookies</td>
      <td data-label="Default">Off until you accept</td>
      </tr>
      </tbody>
      </table></div>
      <p>You can change your choices at any time by clicking <CookieSettingsButton className="legal-link">Cookie Settings</CookieSettingsButton> on this page. You can also block or delete cookies in your browser settings, although some parts of the Website may not work properly if you do.</p>
      <p>Some pages include content from third parties, such as an embedded Google Map on our Contact Us page and links to our LinkedIn and Facebook pages. These providers may collect information about you under their own privacy policies when you load or interact with their content.</p>
      <p><strong>Do Not Track and Global Privacy Control:</strong> our Website does not currently respond to &quot;Do Not Track&quot; browser signals. Where applicable law requires it, we treat a Global Privacy Control (GPC) signal as a valid request to opt out of the sale or sharing of your personal information.</p>
      <h2 id="how-we-share"><span className="legal-num">6.</span>How we share your information</h2>
      <p><strong>We do not sell your personal information, and we do not share it with third parties for their own marketing.</strong> We share personal information only in these situations:</p>
      <ul>
      <li><strong>Service providers</strong> that help us run our business and the Website, such as website hosting, email and business productivity tools, analytics, cookie consent management and form handling. They may use your information only to provide their services to us.</li>
      <li><strong>Our team and affiliated delivery staff</strong> who need the information to respond to you or deliver your project.</li>
      <li><strong>Professional advisers</strong> such as lawyers, accountants and auditors, under duties of confidentiality.</li>
      <li><strong>Legal and safety reasons:</strong> when required by law, court order or a government request, or to protect the rights, property or safety of SSA Soft, our clients or others.</li>
      <li><strong>Business transfers:</strong> in connection with a merger, acquisition, financing or sale of all or part of our business, subject to this policy.</li>
      <li><strong>With your consent</strong> or at your direction.</li>
      </ul>
      <h2 id="international-transfers"><span className="legal-num">7.</span>International data transfers</h2>
      <p>SSA Soft is headquartered in the United States, and our team and service providers work from locations in North America and South Asia. Your information may therefore be processed in countries other than the one where you live, which may have different data protection laws.</p>
      <p>When we transfer personal information from the EEA, UK or Switzerland, we use appropriate safeguards required by law, such as the European Commission&apos;s Standard Contractual Clauses, and we limit access to people who need it.</p>
      <h2 id="retention"><span className="legal-num">8.</span>How long we keep your information</h2>
      <p>We keep personal information only for as long as we need it for the purposes described in this policy, including to meet legal, accounting and reporting requirements. In general:</p>
      <ul>
      <li><strong>Inquiries:</strong> kept while we discuss your request and for a reasonable period afterward in case you contact us again. If you become a client, we keep records for the length of our relationship and as required by law.</li>
      <li><strong>Blog updates:</strong> kept until you unsubscribe.</li>
      <li><strong>Job applications:</strong> kept for the recruitment process and, with your permission, for future openings.</li>
      <li><strong>Analytics data:</strong> kept according to the retention settings in Google Analytics, after which it is deleted or aggregated.</li>
      </ul>
      <p>When we no longer need information, we delete it or make it anonymous.</p>
      <h2 id="security"><span className="legal-num">9.</span>How we protect your information</h2>
      <p>We use reasonable administrative, technical and physical safeguards to protect personal information, including encrypted connections (HTTPS), access controls that limit information to people who need it, and spam protection on our forms. No method of transmission or storage is completely secure, so we cannot guarantee absolute security. If you believe your information has been compromised, please contact us right away.</p>
      <h2 id="your-rights"><span className="legal-num">10.</span>Your privacy rights and choices</h2>
      <p>Depending on where you live, you may have some or all of the following rights. We will honor these requests from any visitor where we reasonably can, even if your local law does not require it.</p>
      <div className="legal-rights">
      <div><b>Access</b>Ask what personal information we hold about you and get a copy.</div>
      <div><b>Correction</b>Ask us to correct inaccurate or incomplete information.</div>
      <div><b>Deletion</b>Ask us to delete your personal information.</div>
      <div><b>Portability</b>Receive your information in a portable format.</div>
      <div><b>Opt out</b>Opt out of marketing emails, targeted advertising, and any sale or sharing of personal information.</div>
      <div><b>Object or restrict</b>Object to or limit certain processing, including processing based on legitimate interests.</div>
      <div><b>Withdraw consent</b>Change your cookie choices or unsubscribe at any time.</div>
      <div><b>Appeal and complain</b>Appeal our decision on your request, or complain to your data protection authority.</div>
      </div>
      <h3>How to make a request</h3>
      <p>Email <a href="mailto:contactus@ssasoft.com">contactus@ssasoft.com</a> with the subject line &quot;Privacy Request&quot; and tell us what you would like us to do. We may need to confirm your identity before acting on your request, and we will respond within the time required by applicable law. You may use an authorized agent to make a request on your behalf where the law allows; we may ask for proof of their authority.</p>
      <p>We will not discriminate against you for exercising your privacy rights. If we decline your request, we will explain why and tell you how to appeal.</p>
      <h3>US state residents</h3>
      <p>Residents of California and other states with comprehensive privacy laws may have additional rights under those laws. In the past 12 months, we have collected the categories of information described in <a href="#information-we-collect">Information we collect</a> (identifiers, professional information, internet activity and approximate location) for the purposes in <a href="#how-we-use">How we use your information</a>, and disclosed them only as described in <a href="#how-we-share">How we share your information</a>. We have not sold personal information or knowingly collected information from anyone under 16.</p>
      <h2 id="children"><span className="legal-num">11.</span>Children&apos;s privacy</h2>
      <p>The Website and our services are intended for businesses and are not directed to children. We do not knowingly collect personal information from anyone under 16. If you believe a child has given us personal information, please contact us and we will delete it.</p>
      <h2 id="third-party-links"><span className="legal-num">12.</span>Links to other websites</h2>
      <p>The Website contains links to websites and services we do not control, such as our social media pages and sites mentioned in our blog posts. This policy does not apply to them, and we are not responsible for their privacy practices. Please review their privacy policies before sharing information with them.</p>
      <h2 id="changes"><span className="legal-num">13.</span>Changes to this policy</h2>
      <p>We may update this Privacy Policy from time to time. When we do, we will change the &quot;Last updated&quot; date at the top of this page and, if the changes are significant, we will give more prominent notice on the Website. Your continued use of the Website after an update means the updated policy applies.</p>
    </>
  );
}
