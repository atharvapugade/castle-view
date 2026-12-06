import PageHeader from "@/components/ui/PageHeader";
import GalleryClient from "@/components/gallery/GalleryClient";
import AdmissionsCta from "@/components/sections/AdmissionsCta";

export const metadata = {
  title: "Photo & Video Gallery",
  description:
    "Browse photographs and highlights from Castle View Academy, Gargoti.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        badge="Visual Showcase"
        title="Photo & Video Gallery"
        description="Explore our campus, academic wings, and community highlights at Castle View Academy, Gargoti."
        breadcrumbs={[{ label: "Gallery" }]}
      />

      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GalleryClient />
        </div>
      </section>

      <AdmissionsCta />
    </>
  );
}
