import Link from "next/link";
import Image from "next/image";
import { MapPin, Clock, ArrowUpRight } from "lucide-react";
import { schoolConfig } from "@/config/school";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-900 text-ivory border-t border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-gold-500/80 bg-white">
                <Image
                  src={schoolConfig.logo.src}
                  alt={schoolConfig.logo.alt}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-white">
                  {schoolConfig.name}
                </h3>
                <p className="text-xs text-gold-400 tracking-wider uppercase">
                  Est. {schoolConfig.established} · Gargoti
                </p>
              </div>
            </Link>
            <p className="text-sm text-ivory/75 leading-relaxed">
              An established educational institution in Hanbarwadi, Gargoti,
              combining strong academic foundations, holistic development, and
              competitive examination preparation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-base font-semibold text-gold-400 mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link href="/about" className="hover:text-gold-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/academics" className="hover:text-gold-400 transition-colors">
                  Academics (KG – Class 12)
                </Link>
              </li>
              <li>
                <Link href="/admissions" className="hover:text-gold-400 transition-colors">
                  Admissions Enquiry
                </Link>
              </li>
              <li>
                <Link href="/campus" className="hover:text-gold-400 transition-colors">
                  Campus & Facilities
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold-400 transition-colors">
                  Photo & Video Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-400 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Competitive Exams */}
          <div>
            <h4 className="font-serif text-base font-semibold text-gold-400 mb-4">
              Competitive Preparation
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              {schoolConfig.competitiveExams.map((exam) => (
                <li key={exam.slug}>
                  <Link
                    href={`/competitive-exams/${exam.slug}`}
                    className="inline-flex items-center gap-1 hover:text-gold-400 transition-colors"
                  >
                    {exam.title}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Hours */}
          <div>
            <h4 className="font-serif text-base font-semibold text-gold-400 mb-4">
              Campus Location
            </h4>
            <div className="space-y-3 text-sm text-ivory/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>{schoolConfig.location.fullAddress}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>{schoolConfig.contact.officeHours}</span>
              </div>
              {schoolConfig.contact.phone && (
                <p>
                  Phone:{" "}
                  <a
                    href={`tel:${schoolConfig.contact.phone}`}
                    className="text-gold-400 hover:underline"
                  >
                    {schoolConfig.contact.phone}
                  </a>
                </p>
              )}
              {schoolConfig.contact.email && (
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${schoolConfig.contact.email}`}
                    className="text-gold-400 hover:underline"
                  >
                    {schoolConfig.contact.email}
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/65">
          <p>
            © {currentYear} {schoolConfig.name}, Gargoti. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-gold-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-gold-400 transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
