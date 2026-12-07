import React from "react";
import FooterSection from "./sections/FooterSection";

const sections = [
  {
    "title": "1. Introduction and acceptance",
    "paragraphs": [
      "These Terms & Conditions (“Terms”) govern access to and use of the website, mobile application, dashboard, APIs, software, payment interface, assisted outlet, products and services operated or made available under the Digibandhan brand (collectively, the “Platform”) by Digibandhan Technology Private Limited (“Digibandhan”, “Company”, “we”, “us” or “our”).",
      "These Terms apply to visitors, individual customers, merchants, retailers, agents, distributors, business users and other authorised partners, as applicable. Certain services may also be governed by a separate service-specific agreement, partner terms, tariff, privacy notice or product disclosure. In case of conflict, the specific signed agreement or mandatory law will prevail for the subject it governs.",
      "By accessing the Platform, registering, clicking an acceptance box, using a service, submitting a transaction or signing a partner agreement electronically, you (“you”, “User”, “Customer” or “Merchant”, as applicable) confirm that you have read and accepted these Terms. If you do not agree, do not access or use the relevant service.",
      "These Terms are an electronic record and may be accepted electronically, subject to applicable law. Where a separate signed agreement or additional consent is required, use of the Platform alone will not replace it."
    ],
    "id": "terms-1"
  },
  {
    "title": "2. Definitions",
    "paragraphs": [
      "“Applicable Law” means laws, rules, regulations, directions, circulars and binding orders applicable in India, including, where relevant, the Information Technology Act, 2000 and rules made under it, the Payment and Settlement Systems Act, 2007, consumer protection and e-commerce laws, data protection laws, RBI directions and network/partner rules, as amended.",
      "“Customer” means a person using the Platform to access a service, make a payment, purchase a product or initiate a transaction. “Merchant” means a business onboarded or enabled to accept payments or access services through the Platform. “Partner” means a bank, regulated entity, payment network, service provider, distributor, retailer, agent or other third party connected with a service.",
      "“Transaction” means an instruction or request submitted through the Platform, including payment, transfer, bill payment, recharge, collection, refund, verification or other service request. “Service Provider” means the bank, payment network, regulated entity, merchant or other third party that actually provides, processes or fulfils a particular service.",
      "“Credentials” means passwords, PINs, OTPs, API keys, tokens, device identifiers and other authentication factors. “Business Day” means a day on which the relevant banks and service providers are open for the applicable processing, excluding notified holidays."
    ],
    "id": "terms-2"
  },
  {
    "title": "3. Company role and scope of services",
    "paragraphs": [
      "Digibandhan provides technology, facilitation, distribution, integration, customer support and/or other services described on the Platform or in a separate agreement.",
      "Services may include, only where enabled and lawfully supported: digital payment interfaces; bill payment or recharge facilitation; merchant tools; collection or payment APIs; onboarding and verification support; assisted digital services; reporting, reconciliation and related technology. The list is illustrative, not a representation that every service is currently available.",
      "Unless expressly stated and legally authorised, Digibandhan does not itself accept deposits, operate a bank account for customers, issue stored-value wallets, extend credit, provide investment advice, or act as a regulated payment system operator or payment aggregator. Any such regulated service is provided by the relevant authorised bank or regulated partner under its own terms and approvals.",
      "Digibandhan may act as a technology service provider, intermediary, distributor or facilitator. It does not become the seller of a merchant’s goods/services merely because a payment interface or receipt bears its name. The merchant remains responsible for product description, quality, delivery, warranty, cancellation and fulfilment, subject to law."
    ],
    "id": "terms-3"
  },
  {
    "title": "4. Eligibility and account registration",
    "paragraphs": [
      "You must be legally competent to enter into a binding contract under Indian law. Individual accounts are generally available to persons aged 18 or above. A service specifically permitted for a minor may be used only through the legally required guardian/authorised process and the applicable product rules.",
      "Business applicants must be validly constituted and must ensure that the person registering or signing is duly authorised. Digibandhan may request incorporation records, PAN, GST details, bank proof, beneficial ownership, licences, address proof, contact information and other documents relevant to onboarding.",
      "You shall provide complete, accurate, current and genuine information and promptly update any change. You authorise reasonable verification of submitted information with lawful sources, service providers and relevant authorities, subject to applicable law and our Privacy Policy.",
      "Registration, KYC completion or technical activation does not guarantee approval, uninterrupted access, transaction success or a particular business volume. Digibandhan or its partner may decline, defer or condition onboarding based on eligibility, risk, capacity, legal or partner requirements."
    ],
    "id": "terms-4"
  },
  {
    "title": "5. KYC, due diligence and ongoing monitoring",
    "paragraphs": [
      "You agree to complete applicable Know Your Customer, Customer Due Diligence, merchant due diligence, beneficial-owner identification, sanctions screening, fraud checks and enhanced due diligence requirements imposed by law, a regulated partner or Digibandhan’s risk controls.",
      "You shall not submit forged, altered, misleading, expired or third-party documents without lawful authority. You shall cooperate with requests for updated documents, source-of-funds/source-of-business information, transaction explanations, site verification and periodic review.",
      "Digibandhan may conduct risk-based reviews before, during or after onboarding. A review may result in additional conditions, transaction limits, delayed activation, suspension, rejection or termination, subject to applicable law and contractual obligations.",
      "Where a service is governed by a regulated partner’s KYC or account rules, the partner’s requirements and decision will apply. Digibandhan cannot waive mandatory verification."
    ],
    "id": "terms-5"
  },
  {
    "title": "6. Customer instructions and transaction authorisation",
    "paragraphs": [
      "Before submitting a Transaction, review the beneficiary, merchant, amount, service, fees and other displayed details. By confirming through the required authentication method, you authorise the relevant instruction to be transmitted for processing.",
      "Transactions may be processed by banks, payment networks, NPCI systems, billers, acquirers, aggregators or other partners. Processing is subject to their operating rules, cut-off times, limits, validations and availability.",
      "An instruction may not be cancellable once submitted or accepted into the relevant payment system. Any cancellation, reversal or recall request will be handled under the applicable system rules and is not guaranteed.",
      "Do not share OTPs, PINs, passwords, API secrets or device access with anyone, including persons claiming to be Company employees. Digibandhan will not ask you to disclose a full authentication secret for the purpose of reversing a transaction."
    ],
    "id": "terms-6"
  },
  {
    "title": "7. Transaction status, receipts and reconciliation",
    "paragraphs": [
      "Platform status messages, SMS, email or receipts are indicative records of the status received from the relevant system. A pending or delayed status may require confirmation from the bank, network, biller or merchant.",
      "Keep transaction reference numbers, receipts, invoices and relevant communications. You are responsible for checking your bank statement, merchant ledger or account statement and promptly reporting discrepancies through the designated support channel.",
      "Digibandhan may correct manifest clerical, system or reconciliation errors and may request supporting documents. Any adjustment will be made in accordance with applicable law, partner rules and the relevant agreement."
    ],
    "id": "terms-7"
  },
  {
    "title": "8. Failed, pending, duplicate and reversed transactions",
    "paragraphs": [
      "A Transaction may fail, remain pending, be duplicated, time out, be reversed or be credited after a delay due to bank downtime, network congestion, incorrect details, technical faults, risk checks or other causes outside Digibandhan’s direct control.",
      "If your account is debited but the beneficiary or merchant does not receive the amount, raise a complaint with the transaction reference and proof of debit. Digibandhan will route or investigate the issue with the responsible bank/partner and communicate the status or applicable resolution process.",
      "Reversal or refund timelines depend on the transaction type, applicable RBI/network rules and the partner involved. Any timeline displayed in the Platform or applicable service policy will govern, subject to mandatory regulatory timelines. We will not promise an instant refund where the underlying system does not support it.",
      "Where a duplicate credit, erroneous payment or mistaken benefit is identified, Digibandhan may request repayment or coordinate lawful recovery with the relevant institution. No debit or recovery will be made contrary to applicable law or without the required authority."
    ],
    "id": "terms-8"
  },
  {
    "title": "9. Fees, taxes and charges",
    "paragraphs": [
      "Applicable service charges, convenience fees, commissions, merchant discount rates, subscription fees or other charges will be disclosed before acceptance, in the tariff, order screen or separate merchant agreement, as applicable.",
      "You authorise deduction or collection of disclosed fees in the agreed manner. Fees may be subject to GST and other applicable taxes. You are responsible for taxes arising from your business, supplies or income, except taxes that Digibandhan is legally required to collect or pay.",
      "Digibandhan may revise fees prospectively by providing notice through the Platform, email or other agreed channel. A change will not retrospectively alter a completed Transaction except where required to correct an error or comply with law."
    ],
    "id": "terms-9"
  },
  {
    "title": "10. Merchant obligations and prohibited business",
    "paragraphs": [
      "Merchants shall provide truthful business, ownership, product, pricing, refund, delivery and contact information; maintain all licences and registrations required for their business; and comply with consumer, tax, data, advertising and sector-specific laws.",
      "Merchants must display clear product/service descriptions, total price, applicable taxes, delivery/fulfilment timelines, cancellation and refund rules, grievance contact details and any material restrictions before a customer pays.",
      "Merchants shall fulfil orders in good faith, issue legally compliant invoices/receipts, maintain transaction and fulfilment records, respond to customer disputes and cooperate in chargeback, fraud, law-enforcement and regulatory investigations.",
      "Merchants shall not use the Platform for illegal goods/services, prohibited financial activity, counterfeit or infringing products, deceptive schemes, money laundering, terrorism financing, gambling where prohibited, unauthorised lending/investment products, fake charities, adult/obscene content where prohibited, or any business prohibited by law, partner policy or Digibandhan’s risk policy.",
      "Merchants shall not split, disguise, miscode or route transactions to evade monitoring, limits, fees, KYC, sanctions or partner rules; process transactions for another undisclosed business; or use customer payment credentials outside the authorised flow."
    ],
    "id": "terms-10"
  },
  {
    "title": "11. Merchant settlement, reserves and disputes",
    "paragraphs": [
      "Settlement is subject to successful processing, reconciliation, merchant KYC, bank/partner schedules, applicable holidays, transaction risk, chargebacks, refunds, legal orders and the Merchant Agreement. The applicable settlement cycle and cut-off as mutually agreed.",
      "Digibandhan or the relevant authorised partner may place a transaction or settlement on hold, establish a rolling/fixed reserve, defer payout or adjust amounts where permitted by contract and law, including for suspected fraud, unusual activity, unresolved disputes, refund exposure, negative balances, regulatory instructions or incomplete documentation.",
      "Any reserve, holdback, deduction or adjustment must be supported by the applicable Merchant Agreement, partner rules or legal requirement. The Company should provide a reason and review process to the extent legally and operationally permissible.",
      "Merchants shall maintain sufficient funds or reserve for refunds, chargebacks, penalties and reversals. A merchant remains responsible for amounts due under its agreement even after termination, subject to lawful reconciliation and dispute resolution."
    ],
    "id": "terms-11"
  },
  {
    "title": "12. Refunds, cancellations and customer claims",
    "paragraphs": [
      "The merchant’s published cancellation, return, warranty and refund policy governs the underlying goods/services, provided it complies with Applicable Law. Digibandhan’s role is limited to facilitating or routing a refund where the relevant payment service and/or partner support it.",
      "Refunds, where approved and technically available, will generally be routed to the original payment source or another legally permitted destination after verification. Users must not be asked to provide credentials or pay an unofficial fee to receive a refund.",
      "Customers should first contact the merchant for product/service fulfilment issues and may also contact Digibandhan for payment processing, transaction status or Platform-related complaints. This does not restrict any statutory consumer remedy.",
      "Refund requests may require order details, transaction ID, proof of payment, correspondence and identity verification. Fraudulent, duplicate or unsupported refund claims may be declined after review, without limiting rights under law."
    ],
    "id": "terms-12"
  },
  {
    "title": "13. Security, fraud prevention and cooperation",
    "paragraphs": [
      "Digibandhan may use reasonable technical, operational and risk controls to protect the Platform and detect suspicious activity, including transaction monitoring, velocity checks, device or IP risk signals, verification steps and manual review, consistent with law and its privacy notice.",
      "You shall promptly report suspected account compromise, unauthorised access, fraud, phishing, device loss, API key leakage or incorrect transactions through the contact details provided on the DigiBandhan website. Cooperate with reasonable investigation and preserve relevant records.",
      "Where legally required or reasonably necessary to protect customers, partners or the Platform, Digibandhan may restrict access, block a transaction, suspend an account, preserve records, notify a bank/partner or report information to competent authorities. Such action does not itself establish guilt or liability.",
      "Do not probe, scan, reverse engineer, bypass access controls, introduce malware, interfere with service availability, scrape protected data, impersonate another person, or test the Platform without written authorisation."
    ],
    "id": "terms-13"
  },
  {
    "title": "14. Privacy and data protection",
    "paragraphs": [
      "Personal data is handled in accordance with Digibandhan’s separate Privacy Policy, which should explain categories of data, purposes, lawful basis/consent where applicable, disclosures, retention, security safeguards, rights and grievance contact.",
      "You acknowledge that transaction processing may require sharing relevant data with banks, payment networks, merchants, service providers, KYC vendors, auditors and competent authorities, limited to what is necessary and permitted by law.",
      "Digibandhan shall not publish or disclose sensitive personal or payment information except as permitted by law, consent, contractual necessity or legitimate security/compliance requirements. Applicable data protection obligations and rules shall be followed as they come into force and apply.",
      "Do not upload another person’s personal data unless you have lawful authority and have provided required notices/consents. Merchants remain responsible for their own customer data practices."
    ],
    "id": "terms-14"
  },
  {
    "title": "15. Availability, maintenance and third-party services",
    "paragraphs": [
      "The Platform may be unavailable or restricted due to maintenance, upgrades, connectivity, power, cyber incidents, bank/network downtime, partner changes, force majeure or other operational reasons. We may modify, suspend or discontinue a feature, subject to law and reasonable notice where practicable.",
      "Third-party services are subject to the provider’s terms, service levels and availability. Digibandhan does not control a third party’s systems and cannot guarantee uninterrupted service or a particular processing time, but will use reasonable efforts to coordinate issue resolution.",
      "Nothing in this clause excludes responsibility that cannot lawfully be excluded, including applicable consumer rights or mandatory regulatory obligations."
    ],
    "id": "terms-15"
  },
  {
    "title": "16. Intellectual property and permitted use",
    "paragraphs": [
      "The Platform, software, APIs, designs, text, graphics, logos, trademarks and related intellectual property are owned by Digibandhan or its licensors. You receive a limited, revocable, non-exclusive, non-transferable right to use the Platform for its intended lawful purpose during the permitted period.",
      "You shall not copy, modify, publish, sell, sublicense, reverse engineer, decompile, create derivative works from, remove proprietary notices or use Company marks without written permission, except to the extent such restriction is prohibited by law.",
      "Merchant use of Digibandhan branding, badges, API documentation or marketing materials must follow written brand guidelines and must not imply a licence, guarantee or partnership beyond the actual agreement."
    ],
    "id": "terms-16"
  },
  {
    "title": "17. Representations and warranties",
    "paragraphs": [
      "You represent that information supplied by you is accurate; you have authority to enter into these Terms; your use is lawful; you will comply with Applicable Law and third-party rights; and your account or business will not be used for fraud, unlawful activity or unauthorised transactions.",
      "Except for express written commitments and warranties that cannot be excluded by law, the Platform is provided on an ‘as available’ basis. Digibandhan does not warrant that every transaction will be successful, that third-party systems will be uninterrupted, or that the Platform will be error-free or compatible with every device."
    ],
    "id": "terms-17"
  },
  {
    "title": "18. Limitation of liability",
    "paragraphs": [
      "To the maximum extent permitted by Applicable Law, Digibandhan shall not be liable for indirect, incidental, special, punitive or consequential losses, loss of profit, business, goodwill, data or opportunity arising from use or inability to use the Platform, third-party actions, incorrect instructions supplied by you or events beyond its reasonable control.",
      "Subject to mandatory law, Digibandhan’s aggregate liability arising from a claim relating to the Platform shall not exceed the fees, if any, paid directly to Digibandhan for the affected service during the three (3) months immediately preceding the event giving rise to the claim. This cap does not apply where prohibited by law or to liability that cannot legally be limited.",
      "Nothing in these Terms excludes or limits liability for fraud, wilful misconduct, gross negligence where exclusion is unlawful, death or personal injury caused by negligence, breach of mandatory consumer rights, or any other liability that cannot be excluded under Applicable Law."
    ],
    "id": "terms-18"
  },
  {
    "title": "19. Indemnity",
    "paragraphs": [
      "To the extent permitted by law, you shall indemnify and hold harmless Digibandhan, its directors, employees and service providers against third-party claims, losses, penalties and reasonable costs arising from your breach of these Terms, unlawful use, fraudulent activity, infringement, misrepresentation, merchant fulfilment failure or violation of law.",
      "Digibandhan will provide reasonable notice of an indemnified claim where legally permitted and allow you to participate in its defence. No settlement imposing liability or admission on Digibandhan may be entered without its prior written consent."
    ],
    "id": "terms-19"
  },
  {
    "title": "20. Suspension, termination and account closure",
    "paragraphs": [
      "Digibandhan may suspend, restrict or terminate access where required by law or partner instruction, for security or fraud concerns, incomplete/expired KYC, material breach, prohibited activity, repeated disputes, non-payment, insolvency, misuse or risk to customers, partners or the Platform.",
      "Where practicable and lawful, notice and an opportunity to remedy may be provided. Immediate action may be taken where delay could cause loss, compromise security, prejudice an investigation or breach a legal/regulatory instruction.",
      "On closure, access rights end. Outstanding fees, refunds, chargebacks, reversals, reserves, records and obligations accrued before termination survive as applicable. Closure does not automatically cancel a pending transaction or release a merchant from unresolved liabilities."
    ],
    "id": "terms-20"
  },
  {
    "title": "21. Complaints and grievance redressal",
    "paragraphs": [
      "Please contact Digibandhan using the details below and include your name, registered contact, transaction/reference ID, date, amount, issue description and supporting evidence. Do not include passwords, PINs or full card credentials.",
      "Customer support : support@digibandhan.com .",
      "Grievance Email: grievance@digibandhan.com .",
      "Complaints involving a bank, payment network, regulated partner or merchant may be forwarded to that entity, with relevant information, for resolution. Where an RBI-regulated entity or applicable scheme provides an external escalation mechanism, details shall be displayed in the relevant product policy. Nothing here limits access to consumer forums, courts, RBI’s Complaint Management System or other competent authority where legally available."
    ],
    "id": "terms-21"
  },
  {
    "title": "22. Electronic communications and notices",
    "paragraphs": [
      "You consent to receive service messages, transaction alerts, statements, policy updates and legally required notices electronically at your registered email, mobile number, Platform inbox or other designated channel, subject to applicable law and consent requirements.",
      "Notices to Digibandhan shall be sent to [official legal/support email and postal address]. Notices to you may be sent to the latest contact details provided by you. You are responsible for keeping contact details current."
    ],
    "id": "terms-22"
  },
  {
    "title": "23. Changes to these Terms",
    "paragraphs": [
      "Digibandhan may update these Terms to reflect service changes, partner requirements, security improvements or legal developments. The revised version will be posted with an updated effective date and, where required, communicated to users.",
      "Material changes will apply prospectively, subject to applicable law and any renewed consent required. Continued use after the effective date may constitute acceptance where legally valid; if you do not agree, discontinue the affected service and follow the account closure process."
    ],
    "id": "terms-23"
  },
  {
    "title": "24. Force majeure",
    "paragraphs": [
      "Neither party shall be liable for delay or failure caused by events beyond reasonable control, including natural disasters, epidemics, war, civil unrest, government action, legal restrictions, power or telecom failures, cyberattacks, banking/network outages or failure of essential third-party infrastructure. The affected party shall take reasonable steps to mitigate the impact."
    ],
    "id": "terms-24"
  },
  {
    "title": "25. Governing law and dispute resolution",
    "paragraphs": [
      "These Terms are governed by the laws of India. The parties shall first attempt in good faith to resolve disputes through the grievance and escalation process described above.",
      "Subject to mandatory consumer, regulatory and statutory jurisdiction, courts at New Delhi, India shall have jurisdiction. This clause does not prevent a consumer from approaching a forum having jurisdiction under applicable law or restrict any mandatory regulatory remedy."
    ],
    "id": "terms-25"
  },
  {
    "title": "26. General provisions",
    "paragraphs": [
      "If any provision is held invalid or unenforceable, the remaining provisions shall continue to apply to the extent lawful. Failure to enforce a provision is not a waiver. You may not assign your rights or obligations without prior written consent; Digibandhan may assign to an affiliate or successor as part of a lawful reorganisation or transfer, subject to applicable law.",
      "These Terms, together with applicable service policies, privacy notice, tariff and signed agreements, constitute the agreement for the relevant Platform use. No provision creates a partnership, agency, employment, fiduciary or joint venture relationship unless a separate written agreement expressly does so.",
      "Headings are for convenience. ‘Including’ means ‘including without limitation’. If a translated version conflicts with the English version, [English version shall prevail, subject to law]."
    ],
    "id": "terms-26"
  },
  {
    "title": "Website products and service information",
    "paragraphs": [
      "Products and services, if any, are offered only as described on the live website, product page, service screen, applicable tariff, product disclosure or separate agreement. The Company may update, add, withdraw or modify product features subject to applicable law and contractual or regulatory notice requirements. A product description does not, by itself, represent that the Company is a bank, payment system operator, payment aggregator, wallet issuer or other regulated entity. Where a service is delivered by a bank, regulated entity, network or third-party provider, the relevant provider and the Company’s role will be stated in the applicable service disclosure or agreement."
    ],
    "id": "terms-27"
  },
  {
    "title": "Service-specific terms and disclosures",
    "paragraphs": [
      "Each service may have additional eligibility, KYC, transaction-limit, fee, processing, settlement, cancellation, refund, reversal, dispute and partner-provider terms. Those details must be disclosed in the relevant service page, transaction screen, tariff or separate agreement before the user is bound. If a service-specific term conflicts with these general Terms, the service-specific term governs that service to the extent lawful."
    ],
    "id": "terms-28"
  }
];

export default function TermsAndConditionsPage() {
  
return (
  <>
    <main className="min-h-screen w-full scroll-smooth bg-white">
      <article className="w-full px-5 py-8 sm:px-8 lg:px-12 lg:py-10">

        {/* Page Heading */}
        <div className="mb-8 border-b border-slate-200 pb-7 text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-4xl">
            Terms &amp; Conditions
          </h1>
        </div>

        {/* Introduction */}
        <div className="border-b border-slate-200 pb-6">
          <p className="text-xl leading-8 text-slate-600 sm:text-[17px] lg:text-base">
            These Terms &amp; Conditions govern access to and use of the DigiBandhan website, mobile application, dashboard, APIs, software, payment interface, assisted outlet, products and services operated or made available under the Digibandhan brand.
          </p>
        </div>

        {/* All Terms and Conditions */}
        
{/* Desktop Table of Contents + Content */}
<div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">

  {/* Left Sidebar - Desktop Only */}
  <aside className="hidden self-start lg:sticky lg:top-28 lg:block lg:h-[calc(100vh-8rem)] lg:overflow-y-auto lg:border-r lg:border-slate-200 lg:pr-5">
    <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900">
      On this page
    </h3>

    <nav aria-label="Terms and Conditions sections">
      <ul className="space-y-1">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className="block rounded-lg px-3 py-2 text-sm leading-6 text-slate-600 transition-colors duration-200 hover:bg-blue-50 hover:text-[#3f5efb]"
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  </aside>

  {/* Right Side - Terms Content */}
  <div className="min-w-0">
    {sections.map((section) => (
      <section
        key={section.id}
        id={section.id}
        className="scroll-mt-28 border-b border-slate-200 py-7 first:pt-0 last:border-b-0 sm:py-8"
      >
        <h2 className="mb-4 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
          {section.title}
        </h2>

        <div className="space-y-4 text-base leading-8 text-slate-600 sm:text-[17px]">
          {section.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>
    ))}
  </div>

</div>


        {/* Company Details */}
        <div className="border-t border-slate-200 pt-6 text-lg leading-6 text-slate-500">
          <p className="font-semibold text-slate-700">
            Digibandhan Technology Private Limited
          </p>
          <p>Website: https://digibandhan.com/</p>
          <p>Customer support: support@digibandhan.com</p>
          <p>Grievance Email: grievance@digibandhan.com</p>
        </div>

      </article>
    </main>

    <FooterSection />
  </>
);

}
