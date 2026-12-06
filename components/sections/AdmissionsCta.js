import Link from "next/link";
import { ArrowRight, PhoneCall } from "lucide-react";
import { FadeInUp } from "@/components/animations/MotionPrimitives";

export default function AdmissionsCta() {
  return (
    <section className="relative py-20 lg:py-24 bg-navy-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,155,53,0.18),transparent_55%)]" />
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeInUp>
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-gold-400 mb-3">
            Admissions Open
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-5">
            Give Your Child a Strong Foundation for a Brighter Tomorrow.
          </h2>
          <p className="text-ivory/80 text-base sm:text-lg max-w-2xl mx-auto mb-9 leading-relaxed">
            Discover the Castle View Academy experience in Gargoti and take the
            first step towards your child&apos;s educational journey—from
            Kindergarten to Class 12.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-900 font-semibold px-8 py-4 rounded-full shadow-lg transition-all"
            >
              Enquire About Admissions
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold px-8 py-4 rounded-full transition-all"
            >
              <PhoneCall className="w-4 h-4" />
              Contact Our School
            </Link>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
