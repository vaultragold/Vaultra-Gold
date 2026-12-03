import { createFileRoute } from "@tanstack/react-router";
import { COMPANY, ContactBox, LegalPage, legalHead } from "@/components/legal-page";

export const Route = createFileRoute("/privacy")({
  head: () =>
    legalHead(
      "Privacy Policy",
      "How Vaultra Gold Private Limited collects, uses and protects information on vaultragold.com and on the Vaultra platform.",
    ),
  component: Privacy,
});

function Privacy() {
  return (
    <LegalPage title="Privacy Policy" current="/privacy">
      <p>
        This Privacy Policy explains what information <strong>{COMPANY.legalName}</strong>{" "}
        (&ldquo;Vaultra&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects through the website
        vaultragold.com and the Vaultra platform, why, and the choices you have. It is published
        under the Information Technology Act, 2000, the IT (Reasonable Security Practices and
        Procedures and Sensitive Personal Data or Information) Rules, 2011 and the Digital Personal
        Data Protection Act, 2023.
      </p>

      <h2>1. Information we collect</h2>
      <table>
        <tbody>
          <tr>
            <th>From visitors to this website</th>
            <td>
              The details you type in the inquiry form: your name, phone number, showroom name and
              city. Basic technical data such as browser type and pages visited.
            </td>
          </tr>
          <tr>
            <th>From jewellers who become our clients</th>
            <td>
              Business name, owner&rsquo;s name, phone, e-mail, address, GSTIN and other business
              KYC details, bank details for invoicing, and login details for the jeweller dashboard.
            </td>
          </tr>
          <tr>
            <th>From customers of a jeweller&rsquo;s app</th>
            <td>
              Account, KYC and transaction information that the customer gives to that jeweller
              through the app. We process this only on behalf of that jeweller, to run the app.
            </td>
          </tr>
        </tbody>
      </table>
      <p>
        We do not store card numbers, UPI PINs or net-banking passwords. Payments are handled by
        RBI-authorised payment gateways on their own secure pages.
      </p>

      <h2>2. How we use it</h2>
      <ul>
        <li>To reply to inquiries and show a demo of the platform</li>
        <li>To set up, run, support and bill the services a jeweller has ordered</li>
        <li>To meet legal, tax and anti-fraud obligations</li>
        <li>To keep the website and the platform secure and working</li>
      </ul>
      <p>
        We do not sell or rent personal information, and we do not use the data of a
        jeweller&rsquo;s customers for our own marketing.
      </p>

      <h2>3. Our role for apps built on the platform</h2>
      <p>
        Each app built on Vaultra belongs to a jeweller. That jeweller decides what customer data is
        collected and why, and publishes its own privacy policy inside its app. We act as the
        jeweller&rsquo;s technology provider. If you are a customer of such an app, please contact
        that jeweller first for questions about your data; we will help the jeweller respond.
      </p>

      <h2>4. Who we share it with</h2>
      <ul>
        <li>
          Hosting, SMS / WhatsApp / e-mail, KYC verification and payment providers that help us run
          the services, under confidentiality obligations
        </li>
        <li>The jeweller concerned, for data belonging to that jeweller&rsquo;s app</li>
        <li>Government authorities or courts, only when the law requires it</li>
      </ul>

      <h2>5. Security</h2>
      <p>
        Data travels over encrypted connections (HTTPS/TLS), sensitive details are stored encrypted,
        each jeweller&rsquo;s data is kept separate, and access is limited to authorised staff. No
        system is perfectly secure; please keep your passwords and OTPs private.
      </p>

      <h2>6. How long we keep it</h2>
      <p>
        Inquiry details are kept for up to 24 months unless you ask us to delete them sooner. Client
        and transaction records are kept while the services are active and afterwards for the period
        tax and accounting law requires (currently up to 8 years), and are then deleted.
      </p>

      <h2>7. Your choices and rights</h2>
      <p>
        You can ask us for a copy of your personal information, ask us to correct or delete it, or
        withdraw your consent, by writing to us at the address below. We reply within 30 days.
      </p>

      <h2>8. Cookies</h2>
      <p>
        This website uses only the cookies and local storage needed for it to work and to remember
        your preferences. It does not use advertising cookies.
      </p>

      <h2>9. Children</h2>
      <p>Our services are for businesses and for persons aged 18 or above.</p>

      <h2>10. Changes</h2>
      <p>If we change this policy we will publish the new version on this page with a new date.</p>

      <h2>11. Grievance officer and contact</h2>
      <p>
        Complaints about personal data can be sent to the Grievance Officer at the address below. We
        acknowledge complaints within 48 hours and resolve them within 30 days.
      </p>
      <ContactBox />
    </LegalPage>
  );
}
