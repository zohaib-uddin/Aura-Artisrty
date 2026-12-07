// src/components/PrivacyPolicy.tsx
import React from 'react';
import { Shield, ArrowLeft } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack }) => {
  return (
    <div className="w-full py-8 relative z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">

        {/* Back Button */}
        <button onClick={onBack} className="inline-flex items-center gap-2 text-xs font-mono-code text-purple-300 hover:text-white transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        {/* Header */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono-code text-xs font-bold">
            <Shield className="w-3.5 h-3.5" /> LEGAL DOCUMENT
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Privacy Policy</h1>
          <p className="text-xs text-gray-400 font-mono-code">Last Updated: August 16, 2026 • Effective Immediately</p>
        </div>

        {/* Content */}
        <div className="aura-glass rounded-3xl p-6 sm:p-10 border border-purple-500/20 space-y-8 text-sm text-gray-300 leading-relaxed">

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">1. Introduction</h2>
            <p>Aura Artistry ("we", "our", "us") is a digital creative studio specializing in WebGL 3D websites, VTuber avatar rigging, stream overlays, NFT collections, digital comics, mobile applications, AI SaaS products, and brand identity systems. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, commission custom projects, or interact with our services.</p>
            <p>By accessing or using our services, you agree to the collection and use of information in accordance with this policy. If you do not agree with the terms, please do not access our services.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">2. Information We Collect</h2>
            <h3 className="text-base font-semibold text-purple-300">2.1 Personal Information</h3>
            <p>When you commission a project, subscribe to our newsletter, or contact us, we may collect:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li>Full name or studio name</li>
              <li>Email address</li>
              <li>Discord username or social media handles</li>
              <li>Payment information (processed securely via Stripe/PayPal — we never store card numbers)</li>
              <li>Project brief details, creative direction notes, and reference files you voluntarily provide</li>
              <li>IP address and browser type (automatically collected via analytics)</li>
            </ul>

            <h3 className="text-base font-semibold text-purple-300">2.2 Usage Data</h3>
            <p>We automatically collect certain information when you visit our website:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li>Pages visited, time spent, and navigation patterns</li>
              <li>Device type, operating system, and screen resolution</li>
              <li>Referral source (which website or social platform directed you to us)</li>
              <li>WebGL canvas performance metrics (anonymous, for optimization purposes only)</li>
            </ul>

            <h3 className="text-base font-semibold text-purple-300">2.3 Cookies & Local Storage</h3>
            <p>We use essential cookies and localStorage to remember your preferences (calm mode, saved contact form data, cart items). We do not use third-party advertising cookies. Analytics cookies (if enabled) are anonymized and used solely to improve our website experience.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">3. How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li><strong className="text-white">Project Delivery:</strong> To communicate about your commission, send previews, deliver final assets, and process payments</li>
              <li><strong className="text-white">Customer Support:</strong> To respond to inquiries via email, Discord, or our contact form within 24 hours</li>
              <li><strong className="text-white">Newsletter:</strong> To send exclusive 3D asset drops, discount codes, and studio updates (you can unsubscribe anytime)</li>
              <li><strong className="text-white">Service Improvement:</strong> To analyze usage patterns and optimize our website performance, pricing transparency, and service offerings</li>
              <li><strong className="text-white">Legal Compliance:</strong> To comply with applicable laws, regulations, and legal processes</li>
              <li><strong className="text-white">Portfolio Display:</strong> With your explicit permission, we may showcase completed projects in our portfolio. You retain full veto rights over public display</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">4. Intellectual Property & Commercial Rights</h2>
            <p>This is critical to our business model and your rights as a client:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li><strong className="text-white">Full IP Transfer:</strong> Upon final payment, 100% of commercial intellectual property rights for all custom-commissioned assets (3D models, avatars, logos, overlays, illustrations, code, music) are transferred to you. No hidden royalties, no DRM restrictions, no recurring fees</li>
              <li><strong className="text-white">Source Files:</strong> You receive complete source files (Blender .blend, Photoshop .psd, Figma, code repositories) as part of every delivery</li>
              <li><strong className="text-white">Our Retained Rights:</strong> We retain the right to display completed work in our portfolio unless you explicitly request confidentiality. We also retain non-exclusive rights to use anonymized process screenshots for educational/tutorial content</li>
              <li><strong className="text-white">Pre-Existing Assets:</strong> Any pre-existing tools, shaders, or frameworks used in your project remain our intellectual property, but you receive an unlimited perpetual license to use them as embedded in your delivered assets</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">5. Third-Party Services</h2>
            <p>We use the following trusted third-party services:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li><strong className="text-white">Stripe & PayPal:</strong> Payment processing (PCI-DSS compliant, we never see or store your card numbers)</li>
              <li><strong className="text-white">Discord:</strong> Community communication and support tickets</li>
              <li><strong className="text-white">Google Maps:</strong> Embedded map on our contact page</li>
              <li><strong className="text-white">Cloud Hosting (Vercel/Cloudflare):</strong> Website hosting and CDN delivery</li>
              <li><strong className="text-white">IPFS (Pinata/Web3.Storage):</strong> Decentralized storage for NFT metadata (if applicable to your project)</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">6. Data Security</h2>
            <p>We implement industry-standard security measures:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li>256-bit SSL/TLS encryption for all data transmission</li>
              <li>Secure payment processing via PCI-DSS Level 1 certified providers</li>
              <li>Encrypted cloud storage for project files and client data</li>
              <li>Regular security audits and dependency vulnerability scanning</li>
              <li>Access controls limiting team member access to client data on a need-to-know basis</li>
            </ul>
            <p>While we strive to protect your data, no method of electronic transmission or storage is 100% secure. We cannot guarantee absolute security but commit to industry best practices.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">7. Data Retention</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li><strong className="text-white">Project Files:</strong> Retained for 12 months after delivery for revision/support purposes, then securely archived or deleted upon your request</li>
              <li><strong className="text-white">Communication Records:</strong> Email and Discord conversations retained for 24 months for dispute resolution</li>
              <li><strong className="text-white">Analytics Data:</strong> Anonymized and retained indefinitely for service improvement</li>
              <li><strong className="text-white">Newsletter Subscribers:</strong> Retained until you unsubscribe</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">8. Your Rights</h2>
            <p>Depending on your jurisdiction, you may have the following rights:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li><strong className="text-white">Access:</strong> Request a copy of all personal data we hold about you</li>
              <li><strong className="text-white">Correction:</strong> Request correction of inaccurate or incomplete data</li>
              <li><strong className="text-white">Deletion:</strong> Request deletion of your personal data ("right to be forgotten")</li>
              <li><strong className="text-white">Portability:</strong> Request your data in a structured, machine-readable format</li>
              <li><strong className="text-white">Objection:</strong> Object to processing of your data for marketing purposes</li>
              <li><strong className="text-white">Withdrawal:</strong> Withdraw consent at any time (newsletter unsubscribe, project confidentiality request)</li>
            </ul>
            <p>To exercise any of these rights, contact us at <strong className="text-cyan-300">support.auraartistry@gmail.com</strong>. We will respond within 30 days.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">9. Children's Privacy</h2>
            <p>Our services are not directed to individuals under 16 years of age. We do not knowingly collect personal information from children under 16. If you believe a child has provided us with personal data, contact us immediately and we will delete it promptly.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">10. International Data Transfers</h2>
            <p>Aura Artistry operates from Spring, Texas, USA (6303 Bright Bloom Ln, TX 77379). Your data may be transferred to and processed in the United States. By using our services, you consent to this transfer. We ensure appropriate safeguards are in place for international data transfers in compliance with applicable privacy laws.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">11. Changes to This Policy</h2>
            <p>We may update this Privacy Policy periodically to reflect changes in our practices, services, or legal requirements. The updated version will be posted on this page with a revised "Last Updated" date. Material changes will be communicated via email or Discord announcement. Continued use of our services after changes constitutes acceptance of the updated policy.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">12. Contact Us</h2>
            <p>If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:</p>
            <div className="aura-glass-floating p-4 rounded-2xl border border-white/10 space-y-2 text-xs font-mono-code">
              <p><strong className="text-white">Email:</strong> support.auraartistry@gmail.com</p>
              <p><strong className="text-white">Discord:</strong> https://discord.com/users/751613643136827512</p>
              <p><strong className="text-white">Address:</strong> 6303 Bright Bloom Ln, Spring, TX 77379, USA</p>
              <p><strong className="text-white">Response Time:</strong> Under 24 hours</p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};