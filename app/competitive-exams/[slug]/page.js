import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import AdmissionsCta from "@/components/sections/AdmissionsCta";
import { schoolConfig } from "@/config/school";

export function generateStaticParams() {
  return schoolConfig.competitiveExams.map((exam) => ({
    slug: exam.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const exam = schoolConfig.competitiveExams.find((e) => e.slug === slug);
  if (!exam) return {};
  return {
    title: `${exam.title} in Gargoti`,
    description: exam.description,
  };
}

export default async function CompetitiveExamDetailPage({ params }) {
  const { slug } = await params;
  const exam = schoolConfig.competitiveExams.find((e) => e.slug === slug);
  if (!exam) notFound();

  return (
    <>
      <PageHeader
        badge={exam.category}
        title={exam.title}
        description={exam.description}
        breadcrumbs={[
          { label: "Competitive Exams", href: "/competitive-exams" },
          { label: exam.shortTitle },
        ]}
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="bg-white rounded-2xl p-8 sm:p-10 border border-navy-900/10 shadow-sm">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 mb-4">
              Preparation Approach
            </h2>
            <p className="text-navy-700 leading-relaxed mb-6">{exam.approach}</p>

            <h3 className="font-serif text-xl font-bold text-navy-900 mb-4">
              Key Program Pillars
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {[
                "Strong conceptual clarity from fundamentals",
                "Regular practice sheets & timed mock tests",
                "Dedicated doubt-clearing & faculty mentoring",
                "Integrated alignment with board studies",
              ].map((pillar) => (
                <li key={pillar} className="flex items-center gap-2.5 text-sm text-navy-800">
                  <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-7 py-3.5 rounded-full transition-colors"
            >
              Enquire for {exam.shortTitle}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <AdmissionsCta />
    </>
  );
}
