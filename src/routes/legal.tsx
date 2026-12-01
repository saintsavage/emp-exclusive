import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/legal")({ component: LegalPage });

function LegalPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:py-24">
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#e66a6a]">EMP EXCLUSIVE · INFORMATION</p>
      <h1 className="mt-4 font-display text-5xl sm:text-7xl">Policies &amp; terms.</h1>
      <p className="mt-5 max-w-2xl text-sm leading-7 text-muted">Clear information about how EMP Exclusive handles enquiries, accounts, website data and customer requests. Last updated: 1 December 2026.</p>
      <nav aria-label="Legal pages" className="mt-8 flex flex-wrap gap-3 border-y border-line py-5 text-sm">
        <a className="underline underline-offset-4 hover:text-[#e66a6a]" href="#privacy">Privacy policy</a>
        <a className="underline underline-offset-4 hover:text-[#e66a6a]" href="#terms">Terms &amp; conditions</a>
        <a className="underline underline-offset-4 hover:text-[#e66a6a]" href="#cookies">Cookie policy</a>
        <a className="underline underline-offset-4 hover:text-[#e66a6a]" href="#refunds">Refund policy</a>
      </nav>
      <div className="space-y-14 py-12 text-sm leading-7 text-muted">
        <section id="privacy" className="scroll-mt-24">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e66a6a]">01 / Privacy</p>
          <h2 className="mt-3 font-display text-3xl text-fg sm:text-4xl">Privacy policy</h2>
          <p className="mt-4">EMP Exclusive is an independent business based in Francistown, Botswana. This policy explains what personal information we may collect when you browse our website, contact us, submit a product enquiry, apply to Brand Branch or use account and community features.</p>
          <h3 className="mt-6 font-semibold text-fg">Information we collect</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5">
            <li>Contact and enquiry details such as your name, email address, telephone or WhatsApp number, and the message or project requirements you submit.</li>
            <li>Brand Branch application details and files you choose to upload, such as brand concepts, preferences, contact details and reference images or documents.</li>
            <li>Account and community information when you choose to register or participate, which may include your email, display name or handle, profile information, posts, comments, reactions and uploaded media.</li>
            <li>Basic technical and usage information needed to operate and protect the website. If you allow optional analytics, we also record an anonymous site-visit identifier and aggregate visit counts.</li>
          </ul>
          <h3 className="mt-6 font-semibold text-fg">Why we use it</h3>
          <p className="mt-2">We use submitted information to respond to enquiries, prepare quotations, assess Brand Branch applications, provide requested services, operate account and community features, maintain website security, prevent abuse and understand site usage where analytics consent has been given.</p>
          <h3 className="mt-6 font-semibold text-fg">Sharing and service providers</h3>
          <p className="mt-2">We do not sell personal information. Information may be processed by providers that help us host the website and database, deliver submitted emails, or provide services you request. These providers receive only information needed for their role. Information may also be disclosed where required by law or to protect the rights and security of users and EMP.</p>
          <h3 className="mt-6 font-semibold text-fg">Retention and security</h3>
          <p className="mt-2">We keep information only for as long as reasonably needed for the purpose it was collected, legitimate business records, security and legal obligations. We use reasonable technical and organisational safeguards, but no internet transmission or storage system can be guaranteed completely secure.</p>
          <h3 className="mt-6 font-semibold text-fg">Your choices and rights</h3>
          <p className="mt-2">You may request access to, correction of, or deletion of personal information, or withdraw consent where processing relies on consent, subject to applicable legal requirements and records we must retain. Contact <a className="text-fg underline underline-offset-4" href="mailto:empexclusive.planet@gmail.com">empexclusive.planet@gmail.com</a>. You can also use the cookie preferences control to change optional analytics consent.</p>
          <p className="mt-3">EMP aims to handle personal data in line with Botswana's Data Protection Act, 2024 and other applicable laws. This notice is an operational privacy statement, not a legal opinion or guarantee of compliance.</p>
        </section>
        <section id="terms" className="scroll-mt-24 border-t border-line pt-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e66a6a]">02 / Use of the site</p>
          <h2 className="mt-3 font-display text-3xl text-fg sm:text-4xl">Terms &amp; conditions</h2>
          <p className="mt-4">By using this website, you agree to use it lawfully, provide accurate information when submitting forms, respect other users and avoid attempts to disrupt, exploit or gain unauthorised access to the website or its systems.</p>
          <h3 className="mt-6 font-semibold text-fg">Enquiries, quotations and orders</h3>
          <p className="mt-2">Submitting an enquiry or application does not create a confirmed order, contract or obligation to provide a service. EMP will review the request and provide a quotation, scope, timeline and applicable terms. Work begins only after the customer accepts the agreed quotation and any required deposit or written confirmation.</p>
          <h3 className="mt-6 font-semibold text-fg">Prices and availability</h3>
          <p className="mt-2">Displayed prices are indicative starting prices in Botswana pula unless stated otherwise. Final prices may change depending on requirements, materials, revisions, third-party costs and delivery arrangements. Any material change will be communicated before work is approved.</p>
          <h3 className="mt-6 font-semibold text-fg">Intellectual property, images and user submissions</h3>
          <p className="mt-2">Website text, graphics, branding, photographs and original materials belonging to EMP may not be copied or commercially reused without permission. We aim to use images and other creative assets only where EMP owns them, has permission to use them, or a suitable licence applies. You must have the rights or permission to submit any text, images, logos or files you upload. By submitting materials, you allow EMP to review and use them only to assess or deliver the service you requested, unless you separately agree otherwise. If you believe material on this website infringes your rights, email empexclusive.planet@gmail.com with the page link, a description of the material and evidence of your rights so we can review it.</p>
          <h3 className="mt-6 font-semibold text-fg">Third-party services and availability</h3>
          <p className="mt-2">Links and integrations operated by third parties are subject to their own terms and privacy practices. We work to keep the website available and accurate but do not guarantee uninterrupted access or that every feature will always be error-free.</p>
          <h3 className="mt-6 font-semibold text-fg">Liability and changes</h3>
          <p className="mt-2">Nothing in these terms excludes rights or remedies that cannot lawfully be excluded. To the extent permitted by law, EMP is not responsible for indirect loss arising from use of the website or third-party services. We may update these terms; the latest revision date will appear at the top of this page.</p>
        </section>
        <section id="cookies" className="scroll-mt-24 border-t border-line pt-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e66a6a]">03 / Storage &amp; analytics</p>
          <h2 className="mt-3 font-display text-3xl text-fg sm:text-4xl">Cookie &amp; local storage policy</h2>
          <p className="mt-4">The website uses essential browser storage for functions such as keeping account sessions secure and remembering a guest identifier for community features. These technologies are needed for features you choose to use.</p>
          <p className="mt-3">Optional first-party analytics use a random guest identifier stored in your browser to avoid counting repeat visits as new visitors. When analytics are enabled, the website records a visit against that identifier and displays aggregate site statistics. This is not advertising tracking. The website does not intentionally use advertising cookies or sell browsing profiles.</p>
          <p className="mt-3">You can choose “Essential only” or “Allow analytics” in the consent notice. You can change your choice later using the “Cookie preferences” link in the footer. Clearing your browser storage also clears the saved choice and guest identifier.</p>
          <p className="mt-3">Some site features or external resources, such as hosted fonts, may make requests to third-party providers and those providers may receive technical request information under their own policies.</p>
        </section>
        <section id="refunds" className="scroll-mt-24 border-t border-line pt-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e66a6a]">04 / Payments &amp; cancellations</p>
          <h2 className="mt-3 font-display text-3xl text-fg sm:text-4xl">Refund &amp; cancellation policy</h2>
          <p className="mt-4">The EMP website currently collects enquiries and does not take online payments. Sending a form is not a purchase and does not require payment.</p>
          <p className="mt-3">Before work starts, the quotation or project agreement will explain the scope, price, payment schedule, included revisions, delivery expectations and cancellation terms. Any deposit, milestone payment or third-party expense will be identified before you approve the work.</p>
          <p className="mt-3">If you request cancellation, contact EMP as soon as possible. Any refund due will be assessed against work already completed, non-recoverable costs and the agreed project terms, subject to applicable consumer law. Where a service has not started and no costs have been incurred, EMP will discuss returning any payment received in accordance with the agreement and applicable law.</p>
          <p className="mt-3">If work is defective or does not match the agreed scope, contact us with the relevant details so we can review and propose an appropriate remedy. Nothing in this policy limits statutory consumer rights.</p>
          <p className="mt-3">For cancellation, refund or service questions, email <a className="text-fg underline underline-offset-4" href="mailto:empexclusive.planet@gmail.com">empexclusive.planet@gmail.com</a>.</p>
        </section>
      </div>
      <div className="border-t border-line pt-6 text-xs text-muted">EMP Exclusive · Francistown, Botswana · <a className="underline underline-offset-4 hover:text-fg" href="mailto:empexclusive.planet@gmail.com">empexclusive.planet@gmail.com</a></div>
    </main>
  );
}
