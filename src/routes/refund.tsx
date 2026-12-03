import { createFileRoute } from "@tanstack/react-router";
import { ContactBox, LegalPage, legalHead } from "@/components/legal-page";

export const Route = createFileRoute("/refund")({
  head: () =>
    legalHead(
      "Refund & Cancellation Policy",
      "Cancellation and refund policy for Vaultra's white-label digital gold platform services.",
    ),
  component: Refund,
});

function Refund() {
  return (
    <LegalPage title="Refund & Cancellation Policy" current="/refund">
      <p>
        This policy covers payments made to Vaultra for our software and services. All amounts are in
        Indian Rupees (INR).
      </p>

      <h2>1. Cancelling before work starts</h2>
      <p>
        If you cancel an order in writing before we have started the setup work, we refund the
        amount paid in full, less any payment-gateway charges and any third-party costs already paid
        on your behalf.
      </p>

      <h2>2. Setup and onboarding fees</h2>
      <p>
        Setup, branding and onboarding work is made to order for your business. Once this work has
        started, the setup fee is <strong>not refundable</strong>.
      </p>

      <h2>3. Subscription fees</h2>
      <p>
        You can cancel a subscription at any time by writing to us from your registered e-mail
        address. The cancellation takes effect at the end of the period already paid for; fees for a
        period that has started are not refunded, and no further fees are charged after it ends.
      </p>

      <h2>4. Duplicate or wrong payments</h2>
      <p>
        If you were charged twice, or charged a wrong amount, the extra amount is refunded in full
        once we have confirmed it.
      </p>

      <h2>5. If we cannot deliver</h2>
      <p>
        If we are unable to deliver the service you paid for, for a reason within our control, we
        refund the fees paid for the part that was not delivered.
      </p>

      <h2>6. How and when refunds are paid</h2>
      <p>
        Send your request to the e-mail address below with the invoice number, date and amount. We
        reply within 2 working days. Approved refunds are sent to the original payment method within{" "}
        <strong>5 to 7 working days</strong>; your bank may take a few more days to show the credit.
      </p>

      <h2>7. Purchases of gold, silver or jewellery inside a jeweller&rsquo;s app</h2>
      <p>
        Vaultra does not sell gold, silver or jewellery. A purchase made inside an app built on our
        platform is a purchase from the jeweller named on that app, and that jeweller&rsquo;s own
        refund policy (shown inside the app) applies. Please contact that jeweller for such refunds.
      </p>

      <h2>8. Contact</h2>
      <ContactBox />
    </LegalPage>
  );
}
