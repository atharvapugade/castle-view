import PageHeader from "@/components/ui/PageHeader";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Castle View Academy, Gargoti.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        badge="Legal"
        title="Privacy Policy"
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <section className="py-16 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-navy-800 text-sm sm:text-base leading-relaxed">
          <p>
            Castle View Academy, Gargoti respects the privacy of parents,
            students, and visitors using our website.
          </p>
          <p>
            Information submitted through our Admissions Enquiry or Contact
            forms (such as parent name, student name, phone number, email
            address, and class of interest) is used solely to respond to your
            academic or admissions enquiry.
          </p>
          <p>
            We do not sell or rent personal information to third parties. For
            any privacy-related questions, please contact the school office at
            Hanbarwadi, Gargoti, Maharashtra, India.
          </p>
        </div>
      </section>
    </>
  );
}
