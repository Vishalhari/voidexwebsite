import React from 'react';
import { Shield, FileText } from 'lucide-react';

export default function Legal({ type }) {
  const isPrivacy = type === 'privacy';

  return (
    <div className="legal-page section">
      <div className="container max-width-md animate-scroll">
        <div className="legal-header glass-panel">
          {isPrivacy ? (
            <>
              <Shield className="legal-header-icon text-primary animate-pulse" size={48} />
              <h1 className="legal-title">Privacy <span className="gradient-text">Policy</span></h1>
              <p className="legal-subtitle">Last updated: May 27, 2026</p>
            </>
          ) : (
            <>
              <FileText className="legal-header-icon text-primary animate-pulse" size={48} />
              <h1 className="legal-title">Terms & <span className="gradient-text">Conditions</span></h1>
              <p className="legal-subtitle">Last updated: May 27, 2026</p>
            </>
          )}
        </div>

        <div className="legal-content glass-card mt-3">
          {isPrivacy ? (
            <div className="legal-text-body">
              <h2>1. Introduction</h2>
              <p>
                VoidEx ("we," "our," or "us") operates the website located at `voidex.com`. We are committed to protecting your personal information and your right to privacy. This privacy document details how we collect, store, and process your info when you visit our website or submit project inquiries.
              </p>

              <h2>2. Information We Collect</h2>
              <p>
                We only collect personal information that you voluntarily provide to us when expressing an interest in obtaining information about our services or when filling out our Contact Form:
              </p>
              <ul>
                <li>**Personal details:** Name, email address, phone number, and company name.</li>
                <li>**Inquiry details:** Service required, project description, and optional project scope attachments.</li>
                <li>**Automated data:** IP address, browser type, referral URLs, and pages visited to audit site performance.</li>
              </ul>

              <h2>3. How We Use Your Information</h2>
              <p>
                We use the personal information collected via our website strictly for business communication purposes, including:
              </p>
              <ul>
                <li>To send initial project scope estimates and scheduling links.</li>
                <li>To contact you regarding inquiries submitted in our contact forms.</li>
                <li>To maintain system safety and prevent automated spam (such as auditing mathematics verification answers).</li>
                <li>To analyze website usage patterns to optimize performance and core web vitals.</li>
              </ul>

              <h2>4. Sharing Your Information</h2>
              <p>
                We do not sell, trade, rent, or distribute your personal details to any third-party marketing companies. We may share data only under legal obligations or to defend against security breaches.
              </p>

              <h2>5. Data Retention & Security</h2>
              <p>
                We store contact inquiries in secure databases protected by standard encryption protocols. Your inquiries are retained only as long as necessary to service your project needs or comply with financial audit requirements.
              </p>

              <h2>6. Contact Us</h2>
              <p>
                If you have questions or comments about this Privacy Policy, please email our legal coordinators at <a href="mailto:legal@voidex.com">legal@voidex.com</a>.
              </p>
            </div>
          ) : (
            <div className="legal-text-body">
              <h2>1. Agreement to Terms</h2>
              <p>
                These Terms & Conditions constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and VoidEx ("we," "us," or "our"), concerning your access to and use of the `voidex.com` website.
              </p>
              <p>
                By accessing this website, you agree that you have read, understood, and agree to be bound by all of these Terms & Conditions. If you do not agree with all of these terms, you are prohibited from using the site and must cease usage immediately.
              </p>

              <h2>2. Intellectual Property Rights</h2>
              <p>
                Unless otherwise indicated, the website is our proprietary property and all source code, databases, functionality, website designs, audio, video, text, photographs, and graphics on the site (collectively, the "Content") and the trademarks, service marks, and logos contained therein (the "Marks") are owned or controlled by us, and are protected by copyright and trademark laws.
              </p>

              <h2>3. User Representations</h2>
              <p>
                By using our website or submitting forms, you represent and warrant that:
              </p>
              <ul>
                <li>All registration or form information you submit is truthful, accurate, and complete.</li>
                <li>You will maintain the accuracy of such details and update them if they change.</li>
                <li>You have the legal capacity to agree to these terms.</li>
                <li>You will not access the website through automated bot channels, scrapers, or other scripts.</li>
                <li>You will not use our contact forms to transmit spam, advertising pitches, or malicious code.</li>
              </ul>

              <h2>4. Services Scope & Quotations</h2>
              <p>
                Any initial pricing, project scopes, or services timelines detailed on this website or discussed during preliminary consultations are non-binding estimates. Formal binding commitments are only established once a written Master Services Agreement (MSA) is executed by both parties.
              </p>

              <h2>5. Limitation of Liability</h2>
              <p>
                In no event will we or our directors, developers, or agents be liable to you or any third party for any direct, indirect, consequential, exemplary, incidental, or punitive damages, including lost profit, lost revenue, loss of data, or other damages arising from your use of the website or our code templates.
              </p>

              <h2>6. Governing Law</h2>
              <p>
                These Terms and Conditions and your use of the website are governed by and construed in accordance with the laws of the State of New York, USA, without regard to its conflict of law principles.
              </p>

              <h2>7. Contact Us</h2>
              <p>
                To resolve a complaint regarding the website or to receive further info, please contact us at <a href="mailto:info@voidex.com">info@voidex.com</a>.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
