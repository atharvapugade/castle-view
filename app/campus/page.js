import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import AdmissionsCta from "@/components/sections/AdmissionsCta";
import { schoolConfig } from "@/config/school";

export const metadata = {
  title: "Campus & Facilities",
  description:
    "Explore the Castle View Academy campus in Hanbarwadi, Gargoti—landscaped gardens, academic wings, and student-friendly learning spaces.",
};

export default function CampusPage() {
  return (
    <>
      <PageHeader
        badge="Hanbarwadi, Gargoti"
        title="Our Campus & Facilities"
        description="A calm, spacious, and welcoming learning environment designed to support academic focus and student growth."
        breadcrumbs={[{ label: "Campus & Facilities" }]}
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {schoolConfig.campusMedia.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden border border-navy-900/10 shadow-sm"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                    {item.category}
                  </span>
                  <h2 className="font-serif text-xl font-bold text-navy-900 mt-1 mb-2">
                    {item.title}
                  </h2>
                  <p className="text-sm text-navy-700 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AdmissionsCta />
    </>
  );
}
