
export default function DeleteAccountPage() {
  return (
    <main className="min-h-screen bg-[#06152B] px-5 py-12 text-white">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 text-gray-800 shadow-xl sm:p-10">
        <h1 className="mb-3 text-3xl font-bold text-[#06152B]">
          Account and Data Deletion
        </h1>

        <p className="mb-8 text-sm text-gray-500">
          GodSpeed Mobility | Last Updated: December 23, 2026
        </p>

        <section className="space-y-6 leading-7">
          <div>
            <h2 className="mb-2 text-xl font-semibold text-[#06152B]">
              1. About Account Deletion
            </h2>
            <p>
              GodSpeed Mobility respects your privacy and gives users the
              right to request deletion of their accounts and associated
              personal data.
            </p>
            <p>
              If you no longer wish to use GodSpeed Mobility, you can
              request permanent deletion of your passenger account and
              eligible associated information.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-xl font-semibold text-[#06152B]">
              2. How to Request Account Deletion
            </h2>
            <p>To request deletion of your account:</p>
            <ol className="list-decimal space-y-2 pl-6">
              <li>
                Send an email to{" "}
                <a
                  href="mailto:ebech@republic.beauty"
                  className="font-semibold text-blue-700 underline"
                >
                  ebech@republic.beauty
                </a>.
              </li>
              <li>
                Use the subject: GodSpeed Mobility Account Deletion Request.
              </li>
              <li>
                Include the email address associated with your account.
              </li>
              <li>
                We may contact you to verify your identity before
                processing your request.
              </li>
            </ol>
          </div>

          <div>
            <h2 className="mb-2 text-xl font-semibold text-[#06152B]">
              3. Information That Will Be Deleted
            </h2>
            <p>
              Once your request has been verified and processed, we will
              delete your account and eligible associated personal data,
              including:
            </p>
            <ul className="list-disc space-y-2 pl-6">
              <li>Passenger account information.</li>
              <li>Name, email address and phone number.</li>
              <li>Identity verification documents and uploaded images.</li>
              <li>Saved profile information.</li>
              <li>Other personal information not required to be retained by law.</li>
            </ul>
          </div>

          <div>
            <h2 className="mb-2 text-xl font-semibold text-[#06152B]">
              4. Information That May Be Retained
            </h2>
            <p>
              Certain information may be retained where necessary to
              comply with legal obligations, resolve disputes, prevent
              fraud, or maintain legitimate business records.
            </p>
            <p>
              Such information will only be retained for the period
              necessary for the applicable purpose and handled in
              accordance with our Privacy Policy.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-xl font-semibold text-[#06152B]">
              5. Deletion Processing
            </h2>
            <p>
              We will review and verify your request before processing it.
              Once approved, your account and eligible associated data
              will be permanently deleted.
            </p>
            <p>
              Some information may remain in secure backups for a limited
              period before being permanently removed.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-xl font-semibold text-[#06152B]">
              6. Contact Us
            </h2>
            <p>
              For account deletion requests or questions about your
              personal information, contact:
            </p>
            <p className="mt-3 font-semibold">GodSpeed Technologies</p>
            <p>GodSpeed Mobility Support</p>
            <p>Kumba, Cameroon</p>
            <p>
              Email:{" "}
              <a
                href="mailto:ebech@republic.beauty"
                className="text-blue-700 underline"
              >
               ebech@republic.beauty
              </a>
            </p>
          </div>

          <div className="border-t pt-5 text-sm text-gray-500">
            For more information about how we collect, use and protect
            your personal information, please read our Privacy Policy.
            <p className="mt-4">
              © 2026 GodSpeed Technologies. All rights reserved.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
