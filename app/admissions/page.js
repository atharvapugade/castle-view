import PageHeader from "@/components/ui/PageHeader";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { schoolConfig } from "@/config/school";

export const metadata = {
  title: "Admissions",
  description:
    "Admissions enquiry for Castle View Academy, Gargoti (KG to Class 10 & Classes 11–12). Submit an online enquiry or visit our campus.",
};

const faqs = [
  {
    q: "Which classes are offered at Castle View Academy?",
    a: "We offer education from Kindergarten (Nursery, LKG, UKG) through Class 10, as well as Higher Secondary Classes 11 and 12.",
  },
  {
    q: "Which education boards are supported?",
    a: "Castle View Academy covers CBSE, SSC, and HSC pathways. Please contact our admissions office to confirm board availability for your child's specific grade.",
  },
  {
    q: "Does the school offer competitive exam preparation?",
    a: "Yes. We provide dedicated preparation for JEE, NEET, NDA, and MHT-CET, anchored by the Latur Pattern academic approach.",
  },
  {
    q: "How can parents apply or visit the campus?",
    a: "Parents can submit the Admissions Enquiry form on this page or visit our campus at Hanbarwadi, Gargoti during office hours.",
  },
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHeader
        badge="Admissions"
        title="Begin Your Child's Journey at Castle View Academy"
        description="We welcome applications from Kindergarten to Class 10 and Classes 11–12. Submit an enquiry below and our admissions team will guide you."
        breadcrumbs={[{ label: "Admissions" }]}
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Enquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-10 border border-navy-900/10 shadow-sm">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 mb-2">
                Admissions Enquiry Form
              </h2>
              <p className="text-sm text-navy-700 mb-8">
                Share your details below. Fields marked with * are required.
              </p>
              <EnquiryForm defaultType="Admissions Enquiry" />
            </div>

            {/* Process & FAQs */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-navy-900 text-white rounded-2xl p-7 border border-gold-500/20">
                <h3 className="font-serif text-xl font-bold text-gold-400 mb-4">
                  Admission Enquiry Process
                </h3>
                <ol className="space-y-4 text-sm text-ivory/85">
                  <li>
                    <span className="font-semibold text-white">1. Submit Enquiry:</span>{" "}
                    Complete the online enquiry form or visit the school office.
                  </li>
                  <li>
                    <span className="font-semibold text-white">2. Campus Visit &amp; Counselling:</span>{" "}
                    Meet our academic team to discuss grade placement, board options, and facilities.
                  </li>
                  <li>
                    <span className="font-semibold text-white">3. Document Verification:</span>{" "}
                    Complete the official admission formalities as guided by the office.
                  </li>
                </ol>
                <div className="mt-6 pt-5 border-t border-white/15 text-xs text-ivory/75">
                  <p className="font-semibold text-gold-400 mb-1">Campus Address</p>
                  <p>{schoolConfig.location.fullAddress}</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-7 border border-navy-900/10">
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-5">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-4">
                  {faqs.map((item) => (
                    <div key={item.q}>
                      <h4 className="font-semibold text-sm text-navy-900 mb-1">
                        {item.q}
                      </h4>
                      <p className="text-sm text-navy-700 leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
