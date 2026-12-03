import { createFileRoute } from "@tanstack/react-router";
import { ContactBox, LegalPage, legalHead } from "@/components/legal-page";

export const Route = createFileRoute("/shipping")({
  head: () =>
    legalHead(
      "Shipping & Delivery Policy",
      "How Vaultra delivers its white-label digital gold platform services. No physical goods are shipped.",
    ),
  component: Shipping,
});

function Shipping() {
  return (
    <LegalPage title="Shipping & Delivery Policy" current="/shipping">
      <p>
        Vaultra provides software and services. <strong>We do not ship any physical goods</strong>,
        so there are no shipping or courier charges.
      </p>

      <h2>1. How our services are delivered</h2>
      <p>
        Everything we sell is delivered electronically: login details for the jeweller dashboard are
        sent to your registered e-mail address and phone number, and your branded app is published
        on Google Play and the Apple App Store under your business name.
      </p>

      <h2>2. Delivery time</h2>
      <ul>
        <li>
          <strong>Dashboard access</strong> - normally within 2 working days of receiving your
          payment and business documents.
        </li>
        <li>
          <strong>Branded app</strong> - normally live within 14 days of receiving your payment,
          brand kit (name, logo, colours) and the documents and accounts the app stores require. The
          review by Google and Apple is outside our control and can add time.
        </li>
        <li>
          <strong>Subscription renewals</strong> - take effect immediately on payment; the service
          continues without a break.
        </li>
      </ul>

      <h2>3. Where we serve</h2>
      <p>Our services are available to businesses anywhere in India.</p>

      <h2>4. Delays</h2>
      <p>
        If something is not delivered within the time above, write to us with your invoice number
        and we will tell you the status within 2 working days. If we cannot deliver for a reason
        within our control, our <a href="/refund">Refund &amp; Cancellation Policy</a> applies.
      </p>

      <h2>5. Gold, coins and jewellery bought in a jeweller&rsquo;s app</h2>
      <p>
        Vaultra does not sell, store or deliver gold, silver or jewellery. Digital gold bought in an
        app built on our platform is credited to the customer&rsquo;s vault by the jeweller named on
        that app, and coins or jewellery are handed over or delivered by that jeweller under the
        jeweller&rsquo;s own delivery policy shown inside the app.
      </p>

      <h2>6. Contact</h2>
      <ContactBox />
    </LegalPage>
  );
}
