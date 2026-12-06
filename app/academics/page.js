import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import AdmissionsCta from "@/components/sections/AdmissionsCta";
import { schoolConfig } from "@/config/school";

export const metadata = {
  title: "Academics (KG – Class 12)",
  description:
    "Explore academic programs at Castle View Academy, Gargoti: Kindergarten, Primary, Secondary, and Higher Secondary (Classes 11 & 12) across CBSE, SSC, and HSC.",
};

export default function AcademicsPage() {
  return (
    <>
      <PageHeader
        badge={schoolConfig.academics.coverage}
        title="Academic Programs"
        description="Structured, student-centric learning from Kindergarten through Class 10 and Higher Secondary (Classes 11 & 12)."
        breadcrumbs={[{ label: "Academics" }]}
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Academic Levels */}
          <div className="space-y-8">
            {schoolConfig.academics.levels.map((level) => (
              <div
                key={level.id}
                id={level.id}
                className="scroll-mt-28 bg-white rounded-2xl p-8 border border-navy-900/10 shadow-sm"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="max-w-2xl">
                    <span className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                      {level.range}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 mt-1 mb-3">
                      {level.title}
                    </h2>
                    <p className="text-navy-700 leading-relaxed mb-5">
                      {level.description}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {level.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2 text-sm text-navy-800"
                        >
                          <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="shrink-0">
                    <Link
                      href="/admissions"
                      className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors"
                    >
                      Enquire for {level.title}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Education Boards */}
          <div>
            <h2 className="font-serif text-3xl font-bold text-navy-900 text-center mb-4">
              Education Boards
            </h2>
            <p className="text-center text-navy-700 max-w-2xl mx-auto mb-10">
              Castle View Academy supports CBSE, SSC, and HSC educational
              pathways. Contact our admissions office for exact class-to-board
              availability.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {schoolConfig.academics.boards.map((board) => (
                <div
                  key={board.id}
                  className="bg-navy-900 text-white rounded-2xl p-7 border border-gold-500/20"
                >
                  <span className="font-serif text-2xl font-bold text-gold-400">
                    {board.name}
                  </span>
                  <p className="text-xs text-ivory/75 mt-1 mb-3">
                    {board.fullName}
                  </p>
                  <p className="text-sm text-ivory/85 leading-relaxed">
                    {board.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <AdmissionsCta />
    </>
  );
}
