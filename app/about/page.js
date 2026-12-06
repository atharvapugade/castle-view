import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import AdmissionsCta from "@/components/sections/AdmissionsCta";
import { schoolConfig } from "@/config/school";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Castle View Academy in Hanbarwadi, Gargoti—established in 1992, our vision, mission, educational philosophy, and commitment to students.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        badge="Established 1992"
        title="About Castle View Academy"
        description="Over three decades of nurturing knowledgeable, confident, and responsible learners in Hanbarwadi, Gargoti."
        breadcrumbs={[{ label: "About Us" }]}
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* History & Introduction */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                Our Story
              </span>
              <h2 className="font-serif text-3xl font-bold text-navy-900 mt-2 mb-5">
                Rooted in Gargoti Since 1992
              </h2>
              <p className="text-navy-700 leading-relaxed mb-4">
                Established in 1992 in Hanbarwadi, Gargoti (Tal. Bhudargad,
                Dist. Kolhapur, Maharashtra), Castle View Academy was founded
                with a clear purpose: to bring quality, value-driven education
                to families in the region.
              </p>
              <p className="text-navy-700 leading-relaxed">
                Today, the institution serves students from Kindergarten to
                Class 10 and Classes 11–12, bridging strong foundational
                schooling across CBSE, SSC, and HSC pathways with focused
                preparation for JEE, NEET, NDA, and MHT-CET.
              </p>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/campus/main-building-blue.jpg"
                alt="Castle View Academy main campus in Gargoti"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-navy-900/10 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-600">
                Our Vision
              </span>
              <h3 className="font-serif text-2xl font-bold text-navy-900 mt-2 mb-4">
                Shaping Responsible Citizens
              </h3>
              <p className="text-navy-700 leading-relaxed">
                To nurture knowledgeable, confident, responsible, and capable
                individuals who contribute positively to society.
              </p>
            </div>

            <div className="bg-navy-900 text-white rounded-2xl p-8 border border-gold-500/20 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold-400">
                Our Mission
              </span>
              <h3 className="font-serif text-2xl font-bold text-white mt-2 mb-4">
                Excellence &amp; Holistic Growth
              </h3>
              <p className="text-ivory/85 leading-relaxed">
                To provide a supportive educational environment that encourages
                academic excellence, personal growth, discipline, and lifelong
                learning.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div>
            <h2 className="font-serif text-3xl font-bold text-navy-900 text-center mb-10">
              Our Core Values
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Academic Integrity",
                  desc: "Encouraging honest effort, curiosity, and conceptual mastery.",
                },
                {
                  title: "Discipline & Respect",
                  desc: "Building character through mutual respect, punctuality, and responsibility.",
                },
                {
                  title: "Student-First Care",
                  desc: "Supporting every learner's unique pace, strengths, and aspirations.",
                },
                {
                  title: "Community Connection",
                  desc: "Serving Gargoti and surrounding communities with dedication since 1992.",
                },
              ].map((val) => (
                <div
                  key={val.title}
                  className="bg-white rounded-2xl p-6 border border-navy-900/10"
                >
                  <h3 className="font-serif text-lg font-bold text-navy-900 mb-2">
                    {val.title}
                  </h3>
                  <p className="text-sm text-navy-700 leading-relaxed">{val.desc}</p>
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
