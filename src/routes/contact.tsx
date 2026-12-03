import { createFileRoute } from "@tanstack/react-router";
import { COMPANY, LegalPage, legalHead } from "@/components/legal-page";

export const Route = createFileRoute("/contact")({
  head: () =>
    legalHead(
      "Contact Us",
      "Contact Vaultra Gold Private Limited: operating address, e-mail and phone number.",
    ),
  component: Contact,
});

function Contact() {
  return (
    <LegalPage title="Contact Us" current="/contact">
      <p>
        We are happy to help with a demo, an order, an invoice or a support question. We reply
        within one business day.
      </p>

      <table>
        <tbody>
          <tr>
            <th>Legal entity name</th>
            <td>{COMPANY.legalName}</td>
          </tr>
          <tr>
            <th>Brand</th>
            <td>{COMPANY.brand}</td>
          </tr>
          <tr>
            <th>GSTIN</th>
            <td>{COMPANY.gstin}</td>
          </tr>
          <tr>
            <th>Operating address</th>
            <td>{COMPANY.address}</td>
          </tr>
          <tr>
            <th>E-mail</th>
            <td>
              <a href={COMPANY.emailHref}>{COMPANY.email}</a>
            </td>
          </tr>
          <tr>
            <th>Phone</th>
            <td>
              <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
            </td>
          </tr>
        </tbody>
      </table>

      <h2>What we offer</h2>
      <p>
        White-label digital gold software for jewellers: a branded Android and iOS app for your
        customers, a jeweller dashboard, and setup, hosting and support. Fees are charged in Indian
        Rupees (INR) with GST as applicable, and are paid on the secure checkout page of our
        RBI-authorised payment gateway or by bank transfer against a tax invoice. See{" "}
        <a href="/#pricing">Pricing</a>.
      </p>

      <h2>Send an inquiry</h2>
      <p>
        Use the <a href="/#demo">inquiry form</a> on our home page and we will call you back, or
        write to <a href={COMPANY.emailHref}>{COMPANY.email}</a>.
      </p>
    </LegalPage>
  );
}
