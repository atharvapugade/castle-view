import PageHeader from "@/components/ui/PageHeader";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for Castle View Academy, Gargoti.",
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        badge="Legal"
        title="Terms & Conditions"
        breadcrumbs={[{ label: "Terms & Conditions" }]}
      />
      <section className="py-16 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-navy-800 text-sm sm:text-base leading-relaxed">
          <p>
            By accessing and using the Castle View Academy, Gargoti website,
            you agree to use the information provided for lawful, informational
            purposes.
          </p>
          <p>
            Academic programs, board offerings, and admission schedules are
            subject to official school policies and regulatory guidelines.
            Please confirm specific details directly with the school office.
          </p>
        </div>
      </section>
    </>
  );
}
