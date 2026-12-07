// src/components/TermsOfService.tsx
import React from 'react';
import { FileText, ArrowLeft } from 'lucide-react';

interface TermsOfServiceProps {
  onBack: () => void;
}

export const TermsOfService: React.FC<TermsOfServiceProps> = ({ onBack }) => {
  return (
    <div className="w-full py-8 relative z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">

        <button onClick={onBack} className="inline-flex items-center gap-2 text-xs font-mono-code text-purple-300 hover:text-white transition-colors mb-4">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono-code text-xs font-bold">
            <FileText className="w-3.5 h-3.5" /> LEGAL DOCUMENT
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Terms of Service</h1>
          <p className="text-xs text-gray-400 font-mono-code">Last Updated: August 16, 2026 • Effective Immediately</p>
        </div>

        <div className="aura-glass rounded-3xl p-6 sm:p-10 border border-purple-500/20 space-y-8 text-sm text-gray-300 leading-relaxed">

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">1. Acceptance of Terms</h2>
            <p>By accessing, browsing, or using the Aura Artistry website, commissioning custom projects, purchasing digital assets, or interacting with any of our services, you ("Client", "User", "you") agree to be bound by these Terms of Service ("Terms"). If you do not agree with any part of these Terms, you must not use our services.</p>
            <p>Aura Artistry ("we", "our", "us", "the Studio") reserves the right to modify these Terms at any time. Changes will be posted on this page with an updated revision date. Your continued use of our services after modifications constitutes acceptance of the revised Terms.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">2. Services Overview</h2>
            <p>Aura Artistry is a digital creative studio based in Spring, Texas, USA. We provide the following services to clients worldwide:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li><strong className="text-white">Website Design & Development:</strong> Custom WebGL 3D websites, responsive layouts, Three.js experiences, CMS integration, and deployment</li>
              <li><strong className="text-white">VTuber Avatar & Rigging:</strong> 2D Live2D and 3D VRM avatar creation, PhysBone dynamics, ARKit blendshapes, OBS setup</li>
              <li><strong className="text-white">Stream Overlays & HUDs:</strong> Animated WEBM stingers, webcam frames, alert stacks, chat boxes, offline banners for Twitch/YouTube/Kick</li>
              <li><strong className="text-white">Logo & Brand Identity:</strong> 3D vector logos, mascot design, brand guidelines, typography systems, social media kits</li>
              <li><strong className="text-white">Emotes & Channel Banners:</strong> Static and animated Twitch/Discord emotes, sub badges, channel art</li>
              <li><strong className="text-white">NFT Art Collections:</strong> Generative 10K trait systems, 3D artwork, metadata JSON, IPFS pinning, smart contract support</li>
              <li><strong className="text-white">Digital Comics & eBooks:</strong> Comic book pages, covers, manga art, eBook formatting, KDP/Kindle EPUB export</li>
              <li><strong className="text-white">Mobile App Development:</strong> React Native and Flutter cross-platform apps for iOS and Android</li>
              <li><strong className="text-white">AI SaaS & Voice Agents:</strong> Full-stack AI web applications, Gemini API integration, multilingual voice bots</li>
              <li><strong className="text-white">Discord Bot Development:</strong> Custom bots with slash commands, moderation, verification, and 24/7 hosting</li>
              <li><strong className="text-white">Furry Art & Character Design:</strong> Reference sheets, avatars, badges, VRM-ready exports</li>
              <li><strong className="text-white">3D Animation & Motion Graphics:</strong> Cinematic trailers, VJ loops, broadcast intros, particle VFX</li>
              <li><strong className="text-white">Digital Marketing:</strong> Social media management, paid ad campaigns, content creation across Meta, TikTok, X, YouTube</li>
              <li><strong className="text-white">Tattoo & Clothing Design:</strong> Custom tattoo stencils, streetwear graphics, garment mockups, tech packs</li>
              <li><strong className="text-white">Indie Game Art:</strong> Sprite sheets, tilemaps, UI HUD kits, character sheets for Unity/Unreal/Godot</li>
              <li><strong className="text-white">Sound Design & OST:</strong> Original music compositions, sound effects, podcast intros, stream music</li>
              <li><strong className="text-white">Game Development:</strong> Full Android and PC game development using Unreal Engine 5 and Unity</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">3. Commission Process & Workflow</h2>
            <h3 className="text-base font-semibold text-purple-300">3.1 Briefing</h3>
            <p>All custom commissions begin with a project brief submitted via our contact form, Discord DM, or Custom Order wizard. The brief should include your vision, reference materials, deadline expectations, and any specific technical requirements.</p>

            <h3 className="text-base font-semibold text-purple-300">3.2 Quoting & Agreement</h3>
            <p>After reviewing your brief, we provide a transparent whole-dollar quote. By proceeding with payment, you agree to the quoted scope, timeline, and deliverables. Any scope changes requested after work begins may incur additional charges, which will be communicated and approved before implementation.</p>

            <h3 className="text-base font-semibold text-purple-300">3.3 Milestones & Previews</h3>
            <p>For projects exceeding $200 USD, we work on a 50/50 milestone structure:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li><strong className="text-white">50% deposit</strong> to begin work</li>
              <li><strong className="text-white">Watermarked preview</strong> delivered for review and revision rounds</li>
              <li><strong className="text-white">50% final payment</strong> upon approval, followed by delivery of unwatermarked final assets</li>
            </ul>

            <h3 className="text-base font-semibold text-purple-300">3.4 Revisions</h3>
            <p>Every standard commission includes at least 2 complete revision rounds. Revisions must be consolidated into clear, actionable feedback. Excessive micro-revisions beyond the included rounds may incur additional fees at our standard hourly rate. Website packages and premium tiers include expanded or unlimited revision cycles as specified in their tier descriptions.</p>

            <h3 className="text-base font-semibold text-purple-300">3.5 Delivery Timeline</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li><strong className="text-white">Standard Delivery:</strong> 7–14 business days depending on complexity</li>
              <li><strong className="text-white">Priority Rush:</strong> 3–5 business days (1.25x multiplier)</li>
              <li><strong className="text-white">Ultra Express:</strong> 24–48 hours (1.5x multiplier)</li>
            </ul>
            <p>Timelines are estimates and may vary based on project complexity, revision rounds, and client responsiveness. Delays caused by late client feedback or scope changes will extend the delivery timeline accordingly.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">4. Payment Terms</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li>All prices are quoted in USD (United States Dollars) as whole-dollar amounts with zero hidden fees</li>
              <li>Accepted payment methods: PayPal, Stripe (credit/debit cards), and cryptocurrency (ETH/SOL) where applicable</li>
              <li>Payments are non-refundable once work has commenced, except in cases of Studio failure to deliver</li>
              <li>For milestone-based projects, the deposit is non-refundable. The final payment is due upon approval of watermarked previews</li>
              <li>Late payments beyond 14 days of invoice issuance may result in project suspension until payment is received</li>
              <li>All applicable taxes, duties, or transaction fees are the responsibility of the client</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">5. Refund Policy</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li><strong className="text-white">Before Work Begins:</strong> Full refund available if no work has commenced on your project</li>
              <li><strong className="text-white">During Initial Concept Phase:</strong> 50% refund available if you cancel before the first draft preview is delivered</li>
              <li><strong className="text-white">After First Preview:</strong> No refund available — the deposit covers creative labor already invested</li>
              <li><strong className="text-white">Studio Failure to Deliver:</strong> If we fail to deliver within 2x the estimated timeline without communication, you are entitled to a full refund</li>
              <li><strong className="text-white">Digital Store Purchases:</strong> Pre-made digital assets (3D kits, emote packs, overlay templates) are non-refundable once downloaded due to the nature of digital goods</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">6. Intellectual Property Rights</h2>
            <h3 className="text-base font-semibold text-emerald-300">6.1 Full Commercial IP Transfer (Custom Commissions)</h3>
            <p>Upon receipt of full payment, Aura Artistry transfers 100% of commercial intellectual property rights to the client for all custom-commissioned work. This includes but is not limited to:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li>3D models, VRM avatars, and character rigs</li>
              <li>Logos, mascots, and brand identity assets</li>
              <li>Stream overlays, emotes, badges, and channel art</li>
              <li>Illustrations, comic pages, and eBook covers</li>
              <li>Website code, designs, and CMS configurations</li>
              <li>Mobile application source code</li>
              <li>Music compositions and sound effects</li>
              <li>NFT artwork, trait layers, and metadata</li>
            </ul>
            <p>The client may use, modify, resell, sublicense, or distribute the delivered assets for any commercial or personal purpose without restriction, royalty, or attribution requirement.</p>

            <h3 className="text-base font-semibold text-purple-300">6.2 Studio Retained Rights</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li><strong className="text-white">Portfolio Display:</strong> We reserve the right to showcase completed work in our portfolio, social media, and marketing materials unless the client explicitly requests confidentiality in writing before or during the project</li>
              <li><strong className="text-white">Process Content:</strong> We may use anonymized behind-the-scenes process screenshots, timelapses, or tutorial content derived from general techniques (not client-specific assets) for educational purposes</li>
              <li><strong className="text-white">Pre-Existing Tools:</strong> Any proprietary shaders, scripts, frameworks, or tools developed by Aura Artistry prior to or independently of the commission remain our intellectual property. The client receives an unlimited, perpetual, non-exclusive license to use these tools as embedded within their delivered assets</li>
            </ul>

            <h3 className="text-base font-semibold text-amber-300">6.3 Digital Store Assets</h3>
            <p>Pre-made digital assets purchased from our store (3D kits, emote packs, templates) come with a commercial use license for the purchaser. Resale or redistribution of the raw asset files themselves is prohibited. The assets may be used in commercial projects (streams, games, videos) but cannot be resold as standalone digital products.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">7. Client Responsibilities</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li>Provide clear, detailed project briefs with reference materials and creative direction</li>
              <li>Respond to preview deliveries and revision requests within 5 business days to avoid timeline delays</li>
              <li>Ensure all provided reference materials, brand assets, or third-party content used in the project do not infringe on third-party intellectual property rights</li>
              <li>Make timely payments according to the agreed milestone schedule</li>
              <li>Communicate any scope changes or additional requirements promptly — mid-project scope changes may affect pricing and timeline</li>
              <li>Provide accurate contact information (email, Discord) for project communication and asset delivery</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">8. Prohibited Use</h2>
            <p>You agree not to use our services or delivered assets for:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li>Any illegal, fraudulent, or harmful activities</li>
              <li>Hate speech, harassment, discrimination, or promotion of violence</li>
              <li>Impersonation of individuals, brands, or organizations without authorization</li>
              <li>Creation of deepfakes or misleading content that could cause harm</li>
              <li>Reselling our custom-commissioned work as your own creative service offering</li>
              <li>Any use that violates applicable laws, regulations, or platform terms of service (Twitch, Discord, app stores, etc.)</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">9. Limitation of Liability</h2>
            <p>To the maximum extent permitted by applicable law, Aura Artistry shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of our services, including but not limited to:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li>Loss of revenue, profits, or business opportunities</li>
              <li>Data loss or corruption</li>
              <li>Platform bans or suspensions resulting from use of delivered assets</li>
              <li>Third-party claims or disputes arising from client-provided reference materials</li>
              <li>Performance issues on specific hardware or software configurations beyond our testing environment</li>
            </ul>
            <p>Our total aggregate liability for any claim arising from our services shall not exceed the total amount paid by the client for the specific project in question.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">10. Cancellation & Abandonment</h2>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li><strong className="text-white">Client Cancellation:</strong> You may cancel a project at any time. Refund eligibility follows our Refund Policy (Section 5). All work completed up to the cancellation point becomes the property of the Studio</li>
              <li><strong className="text-white">Studio Cancellation:</strong> We reserve the right to decline or cancel any commission that violates our Prohibited Use policy, involves content we are uncomfortable creating, or where the client is unresponsive for more than 30 days</li>
              <li><strong className="text-white">Abandoned Projects:</strong> If a client is unresponsive for 60+ days after a preview delivery, the project will be marked as abandoned. Final assets will be delivered in watermarked form, and the project may be closed. The client may reactivate within 90 days by completing final payment</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">11. Confidentiality</h2>
            <p>Both parties agree to maintain confidentiality regarding:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-400 pl-4">
              <li>Proprietary business information shared during the commission process</li>
              <li>Unreleased project details, concepts, or assets before public launch</li>
              <li>Pricing agreements and custom quotes (unless publicly listed on our rate menu)</li>
            </ul>
            <p>This confidentiality obligation survives termination of the project for a period of 24 months. Clients may request a formal NDA for high-value or sensitive projects.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">12. Force Majeure</h2>
            <p>Neither party shall be held liable for delays or failures in performance resulting from circumstances beyond reasonable control, including but not limited to natural disasters, pandemics, internet infrastructure failures, platform outages (Discord, Twitch, payment processors), war, terrorism, or government actions. In such events, timelines will be extended by a reasonable period.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">13. Governing Law & Dispute Resolution</h2>
            <p>These Terms shall be governed by and construed in accordance with the laws of the State of Texas, United States, without regard to conflict of law principles. Any disputes arising from these Terms or our services shall first be attempted to be resolved through good-faith negotiation. If negotiation fails, disputes shall be resolved through binding arbitration in Harris County, Texas, in accordance with the rules of the American Arbitration Association.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">14. Severability</h2>
            <p>If any provision of these Terms is found to be unenforceable or invalid by a court of competent jurisdiction, the remaining provisions shall remain in full force and effect. The unenforceable provision shall be modified to the minimum extent necessary to make it enforceable while preserving its original intent.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">15. Entire Agreement</h2>
            <p>These Terms, together with our Privacy Policy, constitute the entire agreement between you and Aura Artistry regarding the use of our services. They supersede all prior communications, proposals, and agreements (whether oral or written) between the parties.</p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-white">16. Contact Information</h2>
            <p>For any questions regarding these Terms of Service, please contact us:</p>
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