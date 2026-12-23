
export const metadata = {
  title: 'Privacy Policy | GodSpeed Mobility',
  description:
    'GodSpeed Mobility privacy policy explaining how passenger, account, booking and identity verification information is collected, used and protected.',
};

const sections = [
  {
    title: '1. About this policy',
    body: 'This Privacy Policy explains how GodSpeed Mobility collects, uses, stores and protects information when you use our passenger application and related transport services. By creating an account or using the service, you acknowledge the practices described in this policy.',
  },
  {
    title: '2. Information we collect',
    body: `Depending on how you use GodSpeed Mobility, we may collect:

• Account information: your name, phone number, email address and account identification details.
• Profile information: personal details you provide when creating or updating your passenger profile.
• Booking information: selected trips, departure and destination details, travel dates, seat selections, booking references, ticket information and booking status.
• Contact information: details needed to manage bookings and communicate with passengers.
• Identity verification information: document type and images submitted when verification is required. These may include National Identity Cards, driving licences, passports or other accepted identification documents.
• Service records: information associated with your use of bookings and other available platform services.

We collect information that you provide directly and information generated through your use of the platform.`,
  },
  {
    title: '3. Account registration and authentication',
    body: 'GodSpeed Mobility uses Firebase services to support account authentication and related account operations. Information associated with your account may be processed to register you, authenticate access, maintain your account and protect the platform against unauthorized use. You are responsible for keeping your account credentials secure and ensuring that the information you provide is accurate.',
  },
  {
    title: '4. Bookings, trips and tickets',
    body: 'When you search for or book a journey, we process relevant booking information to reserve seats, manage trips, generate booking references and tickets, and provide access to your journey records. Relevant passenger and booking details may be made available to the transport operator responsible for fulfilling your booking and to authorized GodSpeed Mobility administrators for service management, customer assistance and operational purposes.',
  },
  {
    title: '5. Identity verification and documents',
    body: 'GodSpeed Mobility may require passengers to submit identity documents to support passenger verification and platform security. Depending on the document selected, you may be asked to provide a passport, National Identity Card, driving licence or another accepted document. Some document types require images of both the front and back. Submitted documents and related verification information may be uploaded to and stored using Cloudinary infrastructure. Authorized GodSpeed Mobility administrators may access these documents to review submissions and approve or reject verification requests. Identity documents are used for verification and related security purposes and are not intended to be displayed publicly to other passengers.',
  },
  {
    title: '6. Location and journey tracking',
    body: 'GodSpeed Mobility includes a passenger journey-tracking interface intended to help passengers monitor their booked journeys. Live vehicle GPS tracking and associated live information, such as vehicle position and speed, are not currently connected. The tracking interface may therefore display journey and booking information without providing a live vehicle location. When live tracking is introduced, relevant location information may be processed to provide journey monitoring and related transport services. This policy will be updated to explain applicable location collection and use before that functionality is introduced.',
  },
  {
    title: '7. Payments and financial transactions',
    body: 'GodSpeed Mobility payment processing is currently pending implementation. Any payment-related demonstration currently presented in the application is not a completed live payment service. The platform does not currently represent demonstration transactions as confirmed real payments. When live payment functionality is introduced, relevant payment information may be processed through supported payment providers to initiate, verify and record transactions. This policy will be updated to identify the applicable payment arrangements and information practices before live payment processing is introduced.',
  },
  {
    title: '8. How we use information',
    body: `We may use collected information to:

• Create, authenticate and manage passenger accounts.
• Process and manage trip bookings and reservations.
• Provide tickets, booking references and journey information.
• Verify passenger identities and review submitted documents.
• Communicate booking updates and provide customer support.
• Maintain platform security and investigate suspected misuse.
• Operate, maintain and improve GodSpeed Mobility services.
• Meet applicable legal and regulatory obligations.

We use information for purposes related to providing and protecting the services you request.`,
  },
  {
    title: '9. Third-party services and information sharing',
    body: 'GodSpeed Mobility relies on selected third-party infrastructure providers to operate parts of the platform. These include Firebase for authentication and application database services, and Cloudinary for the storage and delivery of uploaded identity-document images. Information may also be shared with authorized transport operators when necessary to fulfil bookings, and with authorized administrators when necessary to manage the platform, review identity documents or provide support. Third-party providers process information in connection with the services they provide. Their own privacy policies and applicable terms may also apply. GodSpeed Mobility does not intend to sell passengers’ personal information.',
  },
  {
    title: '10. Data storage, retention and security',
    body: 'Account, booking and related service information is maintained using the platform’s connected infrastructure, including Firebase services. Submitted identity documents may be stored through Cloudinary. We apply reasonable technical and organizational measures intended to protect information against unauthorized access, disclosure, alteration, loss or misuse. Information is retained for as long as reasonably necessary to provide the services, maintain relevant account and booking records, complete verification processes, address disputes and meet applicable legal obligations. Retention periods may depend on the type of information and the purpose for which it was collected. No online storage or transmission system can be guaranteed to be completely secure.',
  },
  {
    title: '11. Your privacy choices and requests',
    body: 'You can update supported personal information through the Edit Profile section of the application and manage available account preferences through Settings. You may also contact GodSpeed Mobility through the application’s support section to ask questions about your personal information, request access to relevant information, or request correction or deletion where applicable. Some information may need to be retained where required for legitimate operational, security or legal purposes. We may need to verify your identity before acting on a privacy request.',
  },
  {
    title: '12. Children’s privacy',
    body: 'GodSpeed Mobility is not designed to knowingly collect personal information from children without appropriate authorization. Where a passenger is not legally able to provide consent independently, a parent or legal guardian should be involved as required by applicable law.',
  },
  {
    title: '13. Changes to this policy',
    body: 'We may update this Privacy Policy when our services, technology, data practices or legal obligations change. Updated versions will be published on this page with a revised update date. We encourage users to review this page periodically.',
  },
  {
    title: '14. Contact GodSpeed Mobility',
    body: 'If you have questions, concerns or requests relating to this Privacy Policy or the handling of your personal information, please contact the GodSpeed Mobility support team through the support section of the passenger application.',
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#F5F7FA] px-5 py-10 text-[#0B1F3A]">
      <div className="mx-auto max-w-3xl">
        <header className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8F1FB] text-3xl">
            🔒
          </div>

          <p className="mb-2 text-xs font-bold tracking-[0.2em] text-[#1976D2]">
            GODSPEED MOBILITY
          </p>

          <h1 className="text-3xl font-black">
            Privacy Policy
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#647386]">
            Your privacy matters. Learn how we collect, use, store
            and protect information associated with your account
            and use of GodSpeed Mobility.
          </p>

          <p className="mt-4 text-xs text-[#8793A2]">
            Last updated: December 23, 2026
          </p>
        </header>

        <div className="space-y-5">
          {sections.map((section) => (
            <section
              key={section.title}
              className="rounded-2xl border border-[#E7EBF0] bg-white p-6 shadow-sm"
            >
              <h2 className="mb-3 text-base font-extrabold">
                {section.title}
              </h2>

              <p className="whitespace-pre-line text-sm leading-7 text-[#526274]">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <footer className="mt-10 border-t border-[#E1E6EC] py-6 text-center">
          <p className="text-xs font-black tracking-[0.2em] text-[#8793A2]">
            GODSPEED MOBILITY
          </p>
          <p className="mt-2 text-xs text-[#8793A2]">
            Privacy and account information
          </p>
        </footer>
      </div>
    </main>
  );
}
