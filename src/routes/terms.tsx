import { createFileRoute } from "@tanstack/react-router";
import { COMPANY, ContactBox, LegalPage, legalHead } from "@/components/legal-page";

export const Route = createFileRoute("/terms")({
  head: () =>
    legalHead(
      "Terms & Conditions",
      "Terms and conditions for using the Vaultra website and the Vaultra white-label digital gold platform for jewellers.",
    ),
  component: Terms,
});

function Terms() {
  return (
    <LegalPage title="Terms & Conditions" current="/terms">
      <p>
        These Terms &amp; Conditions are an agreement between you and{" "}
        <strong>{COMPANY.legalName}</strong> (&ldquo;Vaultra&rdquo;, &ldquo;we&rdquo;,
        &ldquo;us&rdquo;) for the use of the website vaultragold.com and of the Vaultra platform. By
        using the website, sending us an inquiry or paying for our services you accept them.
      </p>

      <h2>1. What we do</h2>
      <p>
        Vaultra is a technology company. We build and run white-label digital gold software for
        jewellers: a branded mobile app (Android and iOS) for the jeweller&rsquo;s customers, a
        dashboard for the jeweller, and the related setup, hosting, maintenance and support.
      </p>
      <p>
        <strong>We do not sell gold or silver and we do not hold customers&rsquo; money.</strong> In
        every app built on our platform the gold, silver, coins and jewellery are sold by the
        jeweller whose name is on that app, payments go to that jeweller through the
        jeweller&rsquo;s own payment gateway, and that jeweller is responsible for the metal, its
        purity, its price and its delivery.
      </p>

      <h2>2. Who can use our services</h2>
      <p>
        Our services are for businesses in India: jewellers and bullion sellers who are legally
        allowed to sell precious metals and who hold a valid GST registration. The person who signs
        up must be 18 or older and authorised to act for the business.
      </p>

      <h2>3. Orders, fees and payment</h2>
      <ul>
        <li>
          Fees are quoted in <strong>Indian Rupees (INR)</strong> on our website or in a written
          quotation / order form, and GST is added as per law.
        </li>
        <li>
          Fees are payable in advance unless the order form says otherwise. Payments are taken
          through an RBI-authorised payment gateway or by bank transfer, and a tax invoice is issued
          for every payment.
        </li>
        <li>
          Third-party costs that belong to the jeweller - for example Google Play and Apple
          developer accounts, SMS / WhatsApp charges, KYC verification charges and payment gateway
          charges - are paid by the jeweller unless the order form includes them.
        </li>
        <li>Work starts, and services continue, only while fees are paid up to date.</li>
      </ul>

      <h2>4. What the jeweller is responsible for</h2>
      <ul>
        <li>Giving correct business, KYC and bank details, and keeping its login details secret</li>
        <li>
          The gold, silver and jewellery it sells, the rates and margins it sets, its schemes, its
          invoices and taxes, and all promises it makes to its customers
        </li>
        <li>
          Following the laws that apply to its business, including consumer, tax, KYC / anti-money
          laundering and data-protection laws
        </li>
        <li>Its own store listings, policies and customer support</li>
      </ul>

      <h2>5. Acceptable use</h2>
      <p>
        Do not use the website or the platform for anything unlawful or fraudulent, do not try to
        break, copy, reverse-engineer or overload it, and do not use it to sell anything other than
        what the order form covers. We may suspend an account where we reasonably believe it is
        being misused, and we will tell you why unless the law prevents it.
      </p>

      <h2>6. Intellectual property</h2>
      <p>
        The Vaultra platform, software, designs and the Vaultra name and logo belong to us. The
        jeweller&rsquo;s own name, logo, product photos and customer data belong to the jeweller.
        Paying our fees gives the jeweller a right to use the platform while the subscription is
        active; it does not transfer the software or its source code.
      </p>

      <h2>7. Service availability</h2>
      <p>
        We work to keep the platform available at all times, but we do not promise that it will
        never be interrupted. Planned maintenance, app-store review times, and failures of banks,
        payment gateways, telecom networks, rate feeds or other third parties are outside our
        control.
      </p>

      <h2>8. Cancellations and refunds</h2>
      <p>
        See our <a href="/refund">Refund &amp; Cancellation Policy</a> and our{" "}
        <a href="/shipping">Shipping &amp; Delivery Policy</a>, which form part of these Terms.
      </p>

      <h2>9. Market risk and no advice</h2>
      <p>
        Gold and silver prices go up and down. Nothing on this website or in any app built on our
        platform is investment, tax or legal advice, and we do not promise any return.
      </p>

      <h2>10. Liability</h2>
      <p>
        To the extent the law allows, our total liability for any claim connected with our services
        is limited to the fees you paid us for those services in the three months before the claim
        arose, and we are not liable for indirect losses, loss of profit or losses caused by price
        movements or by third parties.
      </p>

      <h2>11. Ending the agreement</h2>
      <p>
        Either side can end the agreement as described in the Refund &amp; Cancellation Policy. When
        it ends, the jeweller&rsquo;s app is taken offline and, on written request, we provide an
        export of the jeweller&rsquo;s customer and transaction records.
      </p>

      <h2>12. Law and disputes</h2>
      <p>
        These Terms are governed by the laws of India. Courts at {COMPANY.jurisdiction} have
        exclusive jurisdiction. Please contact us first; most issues are resolved quickly.
      </p>

      <h2>13. Changes</h2>
      <p>
        If we change these Terms we will publish the new version on this page with a new date. A
        signed order form or agreement, where there is one, prevails over these Terms.
      </p>

      <h2>14. Contact</h2>
      <ContactBox />
    </LegalPage>
  );
}
