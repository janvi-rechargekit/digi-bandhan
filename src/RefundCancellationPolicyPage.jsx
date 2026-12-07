import React from "react";
import FooterSection from "./sections/FooterSection";

const policyBlocks = [
  {
    "type": "meta",
    "text": "REFUND & CANCELLATION POLICY"
  },
  {
    "type": "meta",
    "text": "DIGIBANDHAN TECHNOLOGY PRIVATE LIMITED"
  },
  {
    "type": "date",
    "text": "Effective Date: [Insert Date]    |    Last Updated: [Insert Date]"
  },
  {
    "type": "heading",
    "text": "1. INTRODUCTION"
  },
  {
    "type": "paragraph",
    "text": "This Refund & Cancellation Policy (“Policy”) governs cancellations, refunds, reversals, failed transactions, duplicate payments and payment disputes concerning products and services offered by DIGIBANDHAN TECHNOLOGY PRIVATE LIMITED (“DigiBandhan”, “Company”, “we”, “our” or “us”) through its website, mobile applications, merchant portals, retailer/distributor platforms, APIs, dashboards, software systems and other associated digital channels (collectively, the “Platform”)."
  },
  {
    "type": "paragraph",
    "text": "DigiBandhan operates through both Business-to-Business (B2B) and Business-to-Consumer (B2C) models, facilitating access to digital, financial technology, payment-related and other services through its platform and authorised service partners."
  },
  {
    "type": "paragraph",
    "text": "This Policy applies to customers, retailers, distributors, merchants, agents, business partners, API clients and other users accessing or using the Platform. By accessing or using the Platform or making a payment, you acknowledge that you have read and understood this Policy and agree to be bound by it, together with our Terms & Conditions and other applicable policies."
  },
  {
    "type": "heading",
    "text": "2. SCOPE AND APPLICABILITY"
  },
  {
    "type": "paragraph",
    "text": "This Policy applies to transactions and services made available through DigiBandhan, including, where applicable:"
  },
  {
    "type": "bullet",
    "text": "Mobile and DTH Recharge Services."
  },
  {
    "type": "bullet",
    "text": "Utility Bill Payments and Bharat Bill Payment System (BBPS) services."
  },
  {
    "type": "bullet",
    "text": "Aadhaar Enabled Payment System (AEPS) services."
  },
  {
    "type": "bullet",
    "text": "Micro-ATM and assisted banking services."
  },
  {
    "type": "bullet",
    "text": "UPI Collection and payment-related services."
  },
  {
    "type": "bullet",
    "text": "Payment Gateway and merchant payment solutions."
  },
  {
    "type": "bullet",
    "text": "Domestic money transfer, payout and fund transfer services."
  },
  {
    "type": "bullet",
    "text": "Travel-related services, including flight, bus and hotel bookings."
  },
  {
    "type": "bullet",
    "text": "Verification and other technology/API services."
  },
  {
    "type": "bullet",
    "text": "Merchant, retailer, distributor and business partner services."
  },
  {
    "type": "bullet",
    "text": "API access, platform subscriptions, onboarding, integration and technology services."
  },
  {
    "type": "bullet",
    "text": "Any other product or service introduced by DigiBandhan from time to time."
  },
  {
    "type": "paragraph",
    "text": "Different services may be subject to additional terms, transaction rules and refund conditions prescribed by the concerned bank, payment processor, telecom operator, biller, travel provider, network operator, technology partner or other authorised service provider. Service-specific policies or written agreements apply to the extent consistent with applicable law and regulatory requirements."
  },
  {
    "type": "heading",
    "text": "3. GENERAL REFUND PRINCIPLES"
  },
  {
    "type": "number",
    "text": "DigiBandhan primarily provides technology infrastructure and platform-based services that may facilitate transactions through banks, payment gateways, telecom operators, billers, travel providers and other authorised third-party service providers."
  },
  {
    "type": "number",
    "text": "The processing, authorisation, settlement, reversal or refund of a transaction may depend upon confirmation and reconciliation received from the relevant service provider, bank, payment processor, operator or other concerned entity."
  },
  {
    "type": "number",
    "text": "Successfully processed transactions are generally final and cannot ordinarily be cancelled or refunded once the relevant service has been delivered, the beneficiary has been credited, the recharge has been completed or the transaction has been confirmed by the concerned service provider."
  },
  {
    "type": "number",
    "text": "Refunds shall be considered only where a transaction is eligible under this Policy, applicable service-provider rules, contractual terms or applicable law."
  },
  {
    "type": "number",
    "text": "All refund requests are subject to transaction verification, reconciliation, supporting documentation and confirmation from the relevant service provider, wherever required."
  },
  {
    "type": "number",
    "text": "Nothing in this Policy shall exclude, restrict or override any refund, reversal, compensation or customer-protection requirement imposed under Indian law, RBI directions or other applicable regulatory requirements."
  },
  {
    "type": "heading",
    "text": "4. CANCELLATION POLICY"
  },
  {
    "type": "subheading",
    "text": "4.1 Cancellation of Successful Transactions"
  },
  {
    "type": "paragraph",
    "text": "Once a transaction has been successfully processed, completed or confirmed by the concerned bank, payment partner, telecom operator, biller, beneficiary, travel provider or other service provider, it cannot ordinarily be cancelled or reversed. Examples include successful recharges, bill payments, AEPS or Micro-ATM transactions, money transfers, UPI or payment gateway transactions, confirmed travel bookings and services, API credits or subscriptions already activated or utilised."
  },
  {
    "type": "subheading",
    "text": "4.2 Cancellation of Pending Transactions"
  },
  {
    "type": "paragraph",
    "text": "A transaction that remains pending, incomplete or unconfirmed may be reviewed by DigiBandhan. Depending on its status and confirmation received from the relevant service provider, it may be completed successfully, automatically cancelled or marked failed, reversed to the original payment source, or require further investigation and reconciliation. A pending status alone does not automatically establish refund eligibility."
  },
  {
    "type": "paragraph",
    "text": "A pending or incomplete transaction may be automatically cancelled or marked as failed where processing cannot be completed due to technical errors, banking system unavailability, network interruptions, service-provider failures, unsuccessful payment authorisation or applicable regulatory restrictions. Any eligible refund or reversal shall be processed after necessary verification and reconciliation."
  },
  {
    "type": "subheading",
    "text": "4.3 Cancellation Due to Fraud or Compliance Concerns"
  },
  {
    "type": "paragraph",
    "text": "DigiBandhan may, subject to applicable law and contractual obligations, reject, cancel, suspend or restrict a transaction, order, account or service where fraudulent or suspicious activity is detected; a transaction appears unauthorised; incorrect, incomplete or misleading information has been provided; KYC or required verification is incomplete; the transaction violates applicable law, regulatory requirements or platform terms; a bank, payment partner, service provider or competent authority requires such action; or circumstances beyond the Company's reasonable control prevent delivery. Any resulting refund shall be assessed in accordance with applicable law, transaction status and relevant service-provider requirements."
  },
  {
    "type": "heading",
    "text": "5. REFUND POLICY FOR B2C CUSTOMERS"
  },
  {
    "type": "paragraph",
    "text": "This section applies to individual customers and end users accessing DigiBandhan's services through the Platform or its authorised channels."
  },
  {
    "type": "subheading",
    "text": "5.1 Mobile Recharge, DTH Recharge and Bill Payments"
  },
  {
    "type": "paragraph",
    "text": "Successful Transactions: Successful mobile or DTH recharge, utility bill payment and similar transactions are generally non-refundable and non-cancellable once confirmed by the relevant operator or biller."
  },
  {
    "type": "paragraph",
    "text": "Incorrect Details: DigiBandhan shall generally not be responsible for transactions successfully completed using incorrect details supplied by the customer, including an incorrect mobile number, DTH subscriber details, consumer or account number, biller details, FASTag or other service account details, or beneficiary/payment information. Customers must verify all transaction details before confirming payment."
  },
  {
    "type": "paragraph",
    "text": "Failed Transactions: Where an amount has been debited but the recharge or bill payment has not been completed, DigiBandhan shall facilitate investigation and reconciliation with the concerned service provider or payment partner. A confirmed failed transaction eligible for reversal shall be refunded or reversed in accordance with applicable service-provider and regulatory timelines."
  },
  {
    "type": "subheading",
    "text": "5.2 AEPS and Micro-ATM Transactions"
  },
  {
    "type": "paragraph",
    "text": "AEPS and Micro-ATM transactions are governed by applicable banking, network and regulatory requirements. Successfully completed cash withdrawals, balance enquiries and other transactions cannot ordinarily be cancelled. If an account is debited but cash is not dispensed, or the transaction is not completed, the matter shall be investigated with the concerned bank and service provider. Eligible reversals shall be processed under applicable RBI directions and banking-network procedures. Customers may be required to provide the transaction reference number, date, amount and other relevant details."
  },
  {
    "type": "subheading",
    "text": "5.3 UPI and Payment Gateway Transactions"
  },
  {
    "type": "paragraph",
    "text": "Refund requests concerning UPI payments, QR collections, payment gateway transactions and other digital payment services are subject to verification of payment status, debit and credit entries, reconciliation with the relevant bank or payment gateway, confirmation from the merchant or beneficiary where applicable, and applicable regulatory and network requirements. Where payment has been successfully credited to the intended merchant or beneficiary, cancellation or refund shall ordinarily be subject to the merchant's refund policy and applicable payment-system rules. Failed transactions or cases where the beneficiary has not received funds despite a debit shall be handled under the applicable failed-transaction and reversal framework."
  },
  {
    "type": "subheading",
    "text": "5.4 Travel Services"
  },
  {
    "type": "paragraph",
    "text": "Travel-related services, including flight bookings, bus reservations, hotel bookings and other travel products, are governed by the cancellation and refund conditions of the respective airline, bus operator, hotel, travel agency or service provider. Requests must be submitted through the available platform or customer-support channel. Refund eligibility depends on the service provider's cancellation rules and booking conditions. Cancellation charges, convenience fees, administrative fees and other applicable deductions may be imposed by the service provider. DigiBandhan shall facilitate eligible requests within its role but cannot guarantee approval or timelines independently controlled by the travel provider. Customers should review cancellation conditions before booking."
  },
  {
    "type": "heading",
    "text": "6. REFUND POLICY FOR B2B CUSTOMERS, MERCHANTS AND BUSINESS PARTNERS"
  },
  {
    "type": "paragraph",
    "text": "This section applies to retailers, distributors, merchants, agents, API clients, business partners and other entities using DigiBandhan's B2B services."
  },
  {
    "type": "subheading",
    "text": "6.1 Successful B2B Transactions"
  },
  {
    "type": "paragraph",
    "text": "Transactions successfully processed through a merchant portal, retailer platform, distributor panel, API or other business interface are generally final and non-refundable. A refund or reversal may be considered where a transaction is established as failed, duplicated, incorrectly debited due to a system error or otherwise eligible under applicable law or the relevant service-provider agreement."
  },
  {
    "type": "subheading",
    "text": "6.2 Prepaid Account Balance and Service Credits"
  },
  {
    "type": "bullet",
    "text": "Where DigiBandhan provides a prepaid service balance, account balance or API credit facility, the business user is responsible for maintaining sufficient balance to access the relevant services."
  },
  {
    "type": "bullet",
    "text": "Amounts already utilised for successful transactions shall not be refundable."
  },
  {
    "type": "bullet",
    "text": "Unutilised balances are subject to reconciliation, verification, outstanding dues, contractual commitments and applicable service terms."
  },
  {
    "type": "bullet",
    "text": "Any eligible refund of an unutilised balance shall be processed only after account closure or termination, as applicable, and completion of required reconciliation."
  },
  {
    "type": "bullet",
    "text": "Outstanding charges, approved deductions or legally recoverable amounts may be adjusted against an eligible balance, subject to applicable law and the relevant agreement."
  },
  {
    "type": "paragraph",
    "text": "A platform service balance or API credit facility shall not, by itself, be treated as a regulated wallet or prepaid payment instrument issued by DigiBandhan."
  },
  {
    "type": "subheading",
    "text": "6.3 API, Subscription, Onboarding and Integration Fees"
  },
  {
    "type": "paragraph",
    "text": "Unless expressly agreed otherwise in writing or required by applicable law, API access and subscription fees, platform usage charges, onboarding and registration fees, setup and configuration charges, integration and development fees, licensing and technology charges, maintenance and support fees, and other professional or implementation charges shall generally be non-refundable once the relevant service has been activated, delivered or commenced."
  },
  {
    "type": "paragraph",
    "text": "A refund may be considered where the same payment has been received more than once; the Company is unable to provide the agreed service; the service has not been activated or delivered for reasons attributable to the Company; a refund is expressly provided for in a written agreement; or a refund is required by applicable law. Partial utilisation of an API subscription, service credit or platform facility shall not automatically entitle the business user to a refund."
  },
  {
    "type": "subheading",
    "text": "6.4 Merchant Collections and Settlements"
  },
  {
    "type": "paragraph",
    "text": "Refunds relating to merchant collections, UPI payments, payment gateway transactions, QR collections, payouts and settlements are subject to transaction verification, settlement reconciliation, bank confirmation and the applicable merchant agreement. A merchant remains responsible for handling customer refund requests relating to its own products or services unless DigiBandhan has expressly agreed in writing to undertake that responsibility. DigiBandhan may facilitate eligible refunds through authorised payment partners, subject to relevant settlement and payment-system arrangements."
  },
  {
    "type": "subheading",
    "text": "6.5 Account Closure and Termination"
  },
  {
    "type": "paragraph",
    "text": "A B2B customer seeking to discontinue services or close an account must submit a written request through the designated support channel or relationship manager. Account closure is subject to verification of the authorised request; completion of pending transactions; reconciliation of account balances; settlement of outstanding dues and contractual obligations; resolution of pending disputes, chargebacks or reversals; and completion of applicable KYC, compliance and security checks. Any eligible unutilised balance shall be handled under Clause 6.2 and the applicable agreement."
  },
  {
    "type": "heading",
    "text": "7. FAILED, REJECTED AND DUPLICATE TRANSACTIONS"
  },
  {
    "type": "subheading",
    "text": "7.1 Failed Transactions"
  },
  {
    "type": "paragraph",
    "text": "Where an amount is debited from the customer's or merchant's account but the intended service is not delivered or the beneficiary is not credited, the transaction shall be investigated with the relevant bank, payment processor, operator or service provider. Subject to confirmation and applicable regulatory requirements, an eligible reversal or refund shall be initiated."
  },
  {
    "type": "subheading",
    "text": "7.2 Duplicate Payments"
  },
  {
    "type": "paragraph",
    "text": "If a customer or business user is charged more than once for the same transaction, the excess amount may be refunded after verification of the duplicate debit and reconciliation with the relevant payment partner."
  },
  {
    "type": "subheading",
    "text": "7.3 Rejected Transactions"
  },
  {
    "type": "paragraph",
    "text": "Where a transaction is rejected by the concerned bank, operator, payment gateway or service provider, the refund or reversal is subject to confirmation of transaction status and applicable rules."
  },
  {
    "type": "subheading",
    "text": "7.4 Pending Transactions"
  },
  {
    "type": "paragraph",
    "text": "A transaction appearing as pending or processing shall not be treated as failed solely because confirmation has not been received immediately. Users should allow the applicable processing and reconciliation period before submitting a duplicate transaction, wherever possible."
  },
  {
    "type": "heading",
    "text": "8. PAYOUTS, FUND TRANSFERS AND REMITTANCE SERVICES"
  },
  {
    "type": "paragraph",
    "text": "Transactions involving domestic money transfers, payouts, bank transfers, remittances, settlements or beneficiary payments that have been successfully processed and credited to the intended recipient cannot ordinarily be cancelled or reversed."
  },
  {
    "type": "paragraph",
    "text": "Where a transaction fails, remains incomplete or the beneficiary does not receive the funds despite a debit from the originating account, the matter shall be investigated and reconciled with the concerned bank, payment processor or authorised service provider."
  },
  {
    "type": "paragraph",
    "text": "Eligible refunds or reversals shall be processed in accordance with applicable banking arrangements, payment-system requirements, contractual terms and regulatory timelines."
  },
  {
    "type": "paragraph",
    "text": "Users are responsible for verifying beneficiary details, account numbers, IFSC codes, mobile numbers and other transaction information before confirming a transfer."
  },
  {
    "type": "heading",
    "text": "9. REFUND PROCESSING TIMELINES"
  },
  {
    "type": "paragraph",
    "text": "DigiBandhan shall endeavour to process eligible refunds and reversals as promptly as possible. Timelines may vary depending on the transaction, payment system, bank, payment gateway, telecom operator, biller, travel provider or other third-party service provider."
  },
  {
    "type": "paragraph",
    "text": "For payment systems covered by applicable RBI directions, the prescribed turnaround time (TAT) and compensation framework shall apply. Illustrative timelines include:"
  },
  {
    "type": "bullet",
    "text": "UPI fund transfer where the beneficiary account is not credited: reversal within the prescribed T+1 day period."
  },
  {
    "type": "bullet",
    "text": "UPI merchant payment where the account is debited but confirmation is not received at the merchant location: reversal within the prescribed T+5 day period."
  },
  {
    "type": "bullet",
    "text": "AEPS transactions where the account is debited but the transaction is not completed: applicable reversal/credit-adjustment requirements, generally within the prescribed T+5 day period."
  },
  {
    "type": "bullet",
    "text": "Micro-ATM transactions where the account is debited but cash is not dispensed: reversal within the prescribed T+5 day period."
  },
  {
    "type": "paragraph",
    "text": "These timelines are illustrative and apply only to the relevant transaction categories covered by the applicable RBI framework. Applicable rules, amendments, transaction type and responsibilities of the concerned regulated entities or payment-system participants shall prevail. Where a delay attracts compensation under applicable RBI directions, compensation shall be handled under that framework."
  },
  {
    "type": "paragraph",
    "text": "For transactions not covered by a prescribed regulatory timeline, processing shall be subject to relevant service-provider arrangements and reconciliation requirements. DigiBandhan shall communicate material updates where reasonably practicable."
  },
  {
    "type": "heading",
    "text": "10. MODE OF REFUND"
  },
  {
    "type": "bullet",
    "text": "An approved refund shall ordinarily be initiated to the original payment method or source account used for the transaction."
  },
  {
    "type": "bullet",
    "text": "Refunds shall not ordinarily be made in cash."
  },
  {
    "type": "bullet",
    "text": "Refunds shall not ordinarily be transferred to an unrelated third-party account."
  },
  {
    "type": "bullet",
    "text": "The customer or business user may be required to provide supporting bank or transaction details for verification."
  },
  {
    "type": "bullet",
    "text": "The time taken for the amount to reflect may depend upon the bank, payment gateway or payment-instrument provider."
  },
  {
    "type": "paragraph",
    "text": "Any alternative mode of refund shall be permitted only where legally permissible and approved under the applicable process. DigiBandhan shall not ordinarily process refunds to unrelated third-party bank accounts, wallets or payment instruments. Any exception shall be subject to verification, applicable law and the Company's approved refund procedures."
  },
  {
    "type": "heading",
    "text": "11. NON-REFUNDABLE CIRCUMSTANCES"
  },
  {
    "type": "paragraph",
    "text": "Subject to applicable law and regulatory requirements, refunds shall generally not be granted for:"
  },
  {
    "type": "number",
    "text": "Transactions successfully completed and confirmed by the relevant service provider."
  },
  {
    "type": "number",
    "text": "Recharges or bill payments successfully processed using incorrect details provided by the user."
  },
  {
    "type": "number",
    "text": "Transactions completed using incorrect beneficiary or account information supplied by the user."
  },
  {
    "type": "number",
    "text": "Services already delivered, activated, consumed or utilised."
  },
  {
    "type": "number",
    "text": "Change of mind after successful delivery or activation of the service."
  },
  {
    "type": "number",
    "text": "API, onboarding, subscription, setup or integration charges where the agreed service has been delivered or activated."
  },
  {
    "type": "number",
    "text": "Losses arising from incorrect configuration, integration or usage by a B2B customer."
  },
  {
    "type": "number",
    "text": "Charges or cancellation fees imposed by third-party service providers in accordance with their applicable terms."
  },
  {
    "type": "number",
    "text": "Transactions affected by fraud, misuse or violation of the Platform's Terms & Conditions, subject to applicable law."
  },
  {
    "type": "number",
    "text": "Requests unsupported by sufficient transaction details or documentation after a reasonable opportunity to provide them."
  },
  {
    "type": "paragraph",
    "text": "Nothing in this clause shall prevent a refund, reversal or compensation where required under applicable law or regulatory directions."
  },
  {
    "type": "heading",
    "text": "12. CHARGEBACKS AND PAYMENT DISPUTES"
  },
  {
    "type": "paragraph",
    "text": "Customers and business users are encouraged to contact DigiBandhan through the designated support channel before initiating a chargeback or payment dispute with their bank, card issuer or payment service provider. DigiBandhan may investigate the transaction and request supporting information."
  },
  {
    "type": "paragraph",
    "text": "In cases involving suspected fraudulent or abusive chargeback activity, DigiBandhan may, subject to applicable law and contractual terms, seek transaction records and supporting documents; contest chargebacks where sufficient evidence exists; restrict or suspend the relevant account or services; recover amounts lawfully due under the applicable agreement; and report suspected fraud or unlawful activity to appropriate authorities."
  },
  {
    "type": "paragraph",
    "text": "Nothing in this section restricts a customer's statutory right to raise a dispute with their bank, payment service provider or competent regulatory authority."
  },
  {
    "type": "heading",
    "text": "13. FRAUD PREVENTION AND COMPLIANCE REVIEW"
  },
  {
    "type": "paragraph",
    "text": "DigiBandhan may withhold, delay, reject or suspend the processing of a refund where fraud or suspicious activity is suspected; KYC or identity verification is incomplete; a transaction is under investigation; a bank, payment partner or competent authority has placed a restriction on the transaction; AML or other regulatory compliance concerns arise; or supporting documentation is insufficient or inconsistent. Any such action shall be taken subject to applicable law, regulatory requirements and contractual obligations."
  },
  {
    "type": "heading",
    "text": "14. HOW TO SUBMIT A REFUND OR CANCELLATION REQUEST"
  },
  {
    "type": "paragraph",
    "text": "Customers, merchants, retailers, distributors and business partners may submit refund, cancellation or transaction dispute requests through DigiBandhan's official customer support email address."
  },
  {
    "type": "paragraph",
    "text": "B2B customers may also submit requests through their designated Relationship Manager or authorised business support representative. Wherever applicable, the request should be marked to DigiBandhan's official customer support email address to ensure proper registration and tracking."
  },
  {
    "type": "paragraph",
    "text": "All requests must contain relevant transaction details, the reason for the request and supporting documents, wherever applicable. DigiBandhan shall review, verify and reconcile the request with the concerned bank, payment gateway, operator, biller or service provider, as required."
  },
  {
    "type": "paragraph",
    "text": "A refund or dispute request should contain, as applicable:"
  },
  {
    "type": "number",
    "text": "Full name of the customer or authorised business representative."
  },
  {
    "type": "number",
    "text": "Registered mobile number and email address."
  },
  {
    "type": "number",
    "text": "Transaction ID, reference number or order ID."
  },
  {
    "type": "number",
    "text": "Date and time of the transaction."
  },
  {
    "type": "number",
    "text": "Transaction amount."
  },
  {
    "type": "number",
    "text": "Service or product involved."
  },
  {
    "type": "number",
    "text": "Description of the issue and reason for requesting a refund."
  },
  {
    "type": "number",
    "text": "Supporting documents, screenshots, payment confirmation or bank debit proof, wherever available."
  },
  {
    "type": "paragraph",
    "text": "DigiBandhan may request additional information or documentation where necessary to verify the claim. Incomplete requests may require additional time for investigation and resolution."
  },
  {
    "type": "heading",
    "text": "15. INVESTIGATION AND RESOLUTION"
  },
  {
    "type": "paragraph",
    "text": "Upon receiving a refund or cancellation request, DigiBandhan shall:"
  },
  {
    "type": "number",
    "text": "Acknowledge or register the request through the available support mechanism."
  },
  {
    "type": "number",
    "text": "Verify the transaction details and payment status."
  },
  {
    "type": "number",
    "text": "Coordinate with the concerned bank, payment gateway, operator, biller or service provider, wherever required."
  },
  {
    "type": "number",
    "text": "Determine eligibility in accordance with this Policy, applicable service terms and regulatory requirements."
  },
  {
    "type": "number",
    "text": "Communicate the outcome or further information required, wherever reasonably practicable."
  },
  {
    "type": "number",
    "text": "Initiate an eligible refund or reversal in accordance with the applicable process."
  },
  {
    "type": "paragraph",
    "text": "The time required to investigate and resolve a request may vary depending on the transaction type and the response received from the concerned third-party service provider."
  },
  {
    "type": "heading",
    "text": "16. THIRD-PARTY SERVICE PROVIDERS"
  },
  {
    "type": "paragraph",
    "text": "Certain services available through DigiBandhan may be provided, processed or facilitated by third-party banks, payment gateways, telecom operators, billers, travel providers, network operators, technology partners or other service providers."
  },
  {
    "type": "bullet",
    "text": "The relevant third-party service provider's terms and conditions may apply."
  },
  {
    "type": "bullet",
    "text": "Refund eligibility may depend upon the third party's confirmation and approval."
  },
  {
    "type": "bullet",
    "text": "The actual processing and credit of refunds may be subject to third-party systems and timelines."
  },
  {
    "type": "bullet",
    "text": "DigiBandhan shall facilitate eligible requests within its role and contractual arrangements."
  },
  {
    "type": "paragraph",
    "text": "Nothing in this Policy shall absolve DigiBandhan of any responsibility or obligation directly imposed upon it under applicable law."
  },
  {
    "type": "heading",
    "text": "17. LIMITATION OF LIABILITY"
  },
  {
    "type": "paragraph",
    "text": "To the extent permitted by applicable law, DigiBandhan shall not be responsible for delays or failures directly attributable to circumstances beyond its reasonable control, including banking system outages, payment network disruptions, telecom operator failures, technical interruptions, regulatory restrictions or third-party service-provider delays."
  },
  {
    "type": "paragraph",
    "text": "However, this provision shall not exclude any responsibility, refund, reversal or compensation obligation that DigiBandhan is required to fulfil under applicable law, regulatory directions or its contractual commitments."
  },
  {
    "type": "heading",
    "text": "18. MODIFICATION OF THIS POLICY"
  },
  {
    "type": "paragraph",
    "text": "DigiBandhan reserves the right to modify, amend or update this Policy from time to time to reflect changes in its services, operational processes, contractual arrangements or applicable laws and regulatory requirements. Any revised version shall be published on the official website and shall become effective from the date specified in the revised Policy or upon publication, as applicable. Users are advised to review this Policy periodically."
  },
  {
    "type": "heading",
    "text": "19. GOVERNING LAW AND JURISDICTION"
  },
  {
    "type": "paragraph",
    "text": "This Policy shall be governed by and construed in accordance with the laws of India."
  },
  {
    "type": "paragraph",
    "text": "Subject to applicable statutory provisions and the jurisdiction of competent regulatory authorities, courts having competent territorial jurisdiction in New Delhi, Delhi, India shall have jurisdiction over disputes arising out of or relating to this Policy."
  },
  {
    "type": "paragraph",
    "text": "Nothing in this clause shall restrict any consumer or other statutory remedy available under applicable law."
  },
  {
    "type": "heading",
    "text": "20. CONTACT INFORMATION"
  },
  {
    "type": "paragraph",
    "text": "For refund requests, cancellation queries, transaction disputes or clarification concerning this Policy, users may contact DigiBandhan through the following official channels:"
  },
  {
    "type": "paragraph",
    "text": "DIGIBANDHAN TECHNOLOGY PRIVATE LIMITED"
  },
  {
    "type": "paragraph",
    "text": "Website: https://digibandhan.com/"
  },
  {
    "type": "paragraph",
    "text": "Email: info@digibandhan.com"
  },
  {
    "type": "paragraph",
    "text": "Registered/Corporate Office: DSM-367, 3rd Floor, DLF Tower, 15 Shivaji Marg, Moti Nagar, New Delhi – 110015, India"
  },
  {
    "type": "paragraph",
    "text": "Customer Support: support@digibandhan.com"
  },
  {
    "type": "paragraph",
    "text": "For B2B-related matters, merchants, retailers, distributors and business partners may also contact their designated Relationship Manager or authorised business support representative."
  },
  {
    "type": "paragraph",
    "text": "By accessing or using DigiBandhan's Platform and services, you acknowledge that you have read, understood and agreed to this Refund & Cancellation Policy, subject always to applicable laws and regulatory requirements."
  }
];

export default function RefundCancellationPolicyPage() {
  let numberIndex = 0;

  return (
    <>
      <main className="min-h-screen w-full scroll-smooth bg-white">
        <article className="w-full px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
          <header className="mb-8 border-b border-slate-200 pb-7 text-center">
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Refund &amp; Cancellation Policy
            </h1>
            <p className="mt-3 text-base leading-7 text-slate-600 sm:text-lg">
              Review the policy governing refunds, cancellations, reversals and transaction disputes on the DigiBandhan Platform.
            </p>
          </header>

          
{/* Desktop Table of Contents + Policy Content */}
<div className="lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">

  {/* Left Sidebar - Desktop Only */}
  <aside className="hidden self-start lg:sticky lg:top-28 lg:block lg:h-[calc(100vh-8rem)] lg:overflow-y-auto lg:border-r lg:border-slate-200 lg:pr-5">

    <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900">
      On this page
    </h3>

    <nav aria-label="Refund and Cancellation Policy sections">
      <ul className="space-y-1">
        {policyBlocks
          .filter((block) => block.type === "heading")
          .map((block, index) => (
            <li key={index}>
              <a
                href={`#refund-section-${index + 1}`}
                className="block rounded-lg px-3 py-2 text-sm leading-6 text-slate-600 transition-colors duration-200 hover:bg-blue-50 hover:text-[#3f5efb]"
              >
                {block.text}
              </a>
            </li>
          ))}
      </ul>
    </nav>
  </aside>

  {/* Right Side - Policy Content */}
  <div className="min-w-0">
    <div className="space-y-4">
      {(() => {
        let numberIndex = 0;
        let headingIndex = 0;

        return policyBlocks
          .filter(
            (block) =>
              block.type !== "meta" && block.type !== "date"
          )
          .map((block, index) => {

            if (block.type === "heading") {
              numberIndex = 0;
              headingIndex += 1;

              return (
                <section
                  key={index}
                  id={`refund-section-${headingIndex}`}
                  className="scroll-mt-28 border-b border-slate-200 pb-5 pt-7 first:pt-0"
                >
                  <h2 className="text-xl font-bold tracking-tight text-black sm:text-2xl">
                    {block.text}
                  </h2>
                </section>
              );
            }

            if (block.type === "subheading") {
              return (
                <h3
                  key={index}
                  className="pt-3 text-xl font-medium leading-7 tracking-tight text-slate-900 sm:text-2xl"
                >
                  {block.text}
                </h3>
              );
            }

            if (block.type === "bullet") {
              return (
                <div key={index} className="flex items-start gap-3 pl-2">
                  <span className="mt-[13px] h-1.5 w-1.5 shrink-0 rounded-full bg-black" />
                  <p className="min-w-0 text-base leading-8 text-slate-600 sm:text-[17px] lg:text-lg">
                    {block.text}
                  </p>
                </div>
              );
            }

            if (block.type === "number") {
              numberIndex += 1;

              return (
                <div key={index} className="flex items-start gap-3 pl-2">
                  <span className="w-6 shrink-0 pt-1 text-base leading-8 text-slate-700">
                    {numberIndex}.
                  </span>
                  <p className="min-w-0 text-base leading-8 text-slate-600 sm:text-[17px] lg:text-lg">
                    {block.text}
                  </p>
                </div>
              );
            }

            return (
              <p
                key={index}
                className="text-base leading-8 text-slate-600 sm:text-[17px] lg:text-lg"
              >
                {block.text}
              </p>
            );
          });
      })()}
    </div>
  </div>
</div>
          <div className="mt-8 border-t border-slate-200 pt-6 text-sm leading-7 text-slate-500 sm:text-base">
            <p className="font-semibold text-slate-700">DIGIBANDHAN TECHNOLOGY PRIVATE LIMITED</p>
            <p>Website: https://digibandhan.com/</p>
            <p>Email: info@digibandhan.com</p>
            <p>Registered/Corporate Office: DSM-367, 3rd Floor, DLF Tower, 15 Shivaji Marg, Moti Nagar, New Delhi – 110015, India</p>
            <p>Customer Support: support@digibandhan.com</p>
          </div>
        </article>
      </main>
      <FooterSection />
    </>
  );
}
