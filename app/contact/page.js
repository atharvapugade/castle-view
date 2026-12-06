import { MapPin, Clock, Phone, Mail } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { schoolConfig } from "@/config/school";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Castle View Academy in Hanbarwadi, Gargoti, Maharashtra. Submit an enquiry or visit our campus.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        badge="Get in Touch"
        title="Contact Castle View Academy"
        description="Have questions about admissions, academics, or competitive exam programs? Reach out to our team."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-10 border border-navy-900/10 shadow-sm">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 mb-2">
                Send Us a Message
              </h2>
              <p className="text-sm text-navy-700 mb-8">
                Fill out the form below and our office will respond as soon as possible.
              </p>
              <EnquiryForm defaultType="General Enquiry" />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-navy-900 text-white rounded-2xl p-8 border border-gold-500/20 space-y-6">
                <h3 className="font-serif text-2xl font-bold text-gold-400">
                  School Office
                </h3>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Address</p>
                    <p className="text-sm text-ivory/80">
                      {schoolConfig.location.fullAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm">Office Hours</p>
                    <p className="text-sm text-ivory/80">
                      {schoolConfig.contact.officeHours}
                    </p>
                  </div>
                </div>

                {schoolConfig.contact.phone && (
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm">Phone</p>
                      <a
                        href={`tel:${schoolConfig.contact.phone}`}
                        className="text-sm text-gold-400 hover:underline"
                      >
                        {schoolConfig.contact.phone}
                      </a>
                    </div>
                  </div>
                )}

                {schoolConfig.contact.email && (
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm">Email</p>
                      <a
                        href={`mailto:${schoolConfig.contact.email}`}
                        className="text-sm text-gold-400 hover:underline"
                      >
                        {schoolConfig.contact.email}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
