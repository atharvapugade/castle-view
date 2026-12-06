import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import AdmissionsCta from "@/components/sections/AdmissionsCta";
import { schoolConfig } from "@/config/school";

export const metadata = {
  title: "Competitive Exam Preparation (JEE, NEET, NDA, MHT-CET)",
  description:
    "Dedicated coaching for JEE, NEET, NDA, and MHT-CET at Castle View Academy, Gargoti, powered by the Latur Pattern academic methodology.",
};

export default function CompetitiveExamsPage() {
  return (
    <>
      <PageHeader
        badge="Competitive Excellence"
        title="Competitive Examination Preparation"
        description="Structured preparation for JEE, NEET, NDA, and MHT-CET—anchored by the disciplined Latur Pattern approach."
        breadcrumbs={[{ label: "Competitive Exams" }]}
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schoolConfig.competitiveExams.map((exam) => (
              <Link
                key={exam.slug}
                href={`/competitive-exams/${exam.slug}`}
                className="group bg-white rounded-2xl p-7 border border-navy-900/10 shadow-sm hover:shadow-xl hover:border-gold-500/60 transition-all flex flex-col"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-gold-600 mb-2">
                  {exam.category}
                </span>
                <h2 className="font-serif text-2xl font-bold text-navy-900 group-hover:text-gold-600 transition-colors mb-3">
                  {exam.title}
                </h2>
                <p className="text-sm text-navy-700 leading-relaxed mb-6 flex-1">
                  {exam.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900">
                  View Program Details <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <AdmissionsCta />
    </>
  );
}
