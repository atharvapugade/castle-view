import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Award,
  Compass,
  Users,
  ShieldCheck,
  Sparkles,
  Target,
  FlaskConical,
  Trophy,
  Music,
} from "lucide-react";
import HeroSection from "@/components/sections/HeroSection";
import InteractiveExamsSwitcher from "@/components/sections/InteractiveExamsSwitcher";
import AdmissionsCta from "@/components/sections/AdmissionsCta";
import {
  FadeInUp,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/MotionPrimitives";
import { schoolConfig } from "@/config/school";

const whyChooseItems = [
  {
    icon: Award,
    title: "Established Since 1992",
    description:
      "Over three decades of dedicated educational service in Hanbarwadi, Gargoti, nurturing generations of learners.",
  },
  {
    icon: BookOpen,
    title: "Academic-Focused Learning",
    description:
      "Strong emphasis on conceptual clarity, structured study habits, and consistent academic mentoring.",
  },
  {
    icon: Users,
    title: "Student-Centric Education",
    description:
      "Supportive classrooms where every student receives personal attention, encouragement, and guidance.",
  },
  {
    icon: Target,
    title: "Competitive Exam Readiness",
    description:
      "Integrated preparation for JEE, NEET, NDA, and MHT-CET alongside school board studies.",
  },
  {
    icon: ShieldCheck,
    title: "Values & Discipline",
    description:
      "Cultivating integrity, respect, responsibility, and self-confidence in every learner.",
  },
  {
    icon: Compass,
    title: "Holistic Development",
    description:
      "Balancing academics with sports, cultural celebrations, and co-curricular participation.",
  },
];

const studentLifeCategories = [
  {
    icon: Music,
    title: "Cultural Celebrations",
    description: "Annual functions, national festivals, and traditional Indian cultural programs.",
  },
  {
    icon: Trophy,
    title: "Sports & Physical Activities",
    description: "Encouraging teamwork, fitness, and sportsmanship through outdoor games.",
  },
  {
    icon: FlaskConical,
    title: "Academic & Science Activities",
    description: "Hands-on exhibitions, quizzes, and classroom competitions that spark curiosity.",
  },
  {
    icon: Sparkles,
    title: "Creative Expression",
    description: "Art, elocution, and leadership opportunities for confident all-round growth.",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* SECTION 1: INTRODUCTION */}
      <section id="introduction" className="py-20 lg:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <FadeInUp>
              <span className="inline-block text-xs font-semibold tracking-widest uppercase text-gold-600 mb-3">
                Welcome to Castle View Academy
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-900 leading-tight mb-6">
                An Institution Where Every Child Has the Opportunity to Shine.
              </h2>
              <p className="text-navy-700 text-base sm:text-lg leading-relaxed mb-5">
                Founded in 1992 in Hanbarwadi, Gargoti, Castle View Academy has
                stood as a pillar of quality education in the Bhudargad region
                of Kolhapur district. We believe true education unites strong
                academic foundations with character, discipline, and curiosity.
              </p>
              <p className="text-navy-700 text-base leading-relaxed mb-8">
                From early childhood in Kindergarten through Secondary and
                Higher Secondary (Classes 11 &amp; 12), our students grow in a
                warm, structured environment that prepares them for both board
                examinations and future opportunities.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-navy-900 font-semibold border-b-2 border-gold-500 pb-1 hover:text-gold-600 transition-colors"
              >
                Discover Our Story &amp; Philosophy
                <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeInUp>

            <FadeInUp delay={0.15}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-navy-900/10 aspect-[4/3]">
                <Image
                  src="/images/campus/main-building-terracotta.jpg"
                  alt="Castle View Academy campus building and landscaped lawn in Gargoti"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-navy-900/85 backdrop-blur-md text-white p-4 rounded-xl border border-gold-500/30">
                  <p className="font-serif text-base font-semibold text-gold-400">
                    Established 1992 · Hanbarwadi, Gargoti
                  </p>
                  <p className="text-xs text-ivory/80 mt-0.5">
                    Nurturing confident, responsible, and capable learners.
                  </p>
                </div>
              </div>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* SECTION 2: OUR ACADEMIC JOURNEY */}
      <section className="py-20 lg:py-24 bg-white border-y border-navy-900/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-gold-600 mb-3">
              Our Academic Journey
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
              {schoolConfig.academics.coverage}
            </h2>
            <p className="text-navy-700 text-base sm:text-lg">
              A seamless educational pathway supporting{" "}
              <span className="font-semibold text-navy-900">CBSE, SSC, and HSC</span>{" "}
              curricula with age-appropriate guidance at every stage.
            </p>
          </FadeInUp>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {schoolConfig.academics.levels.map((level) => (
              <StaggerItem key={level.id}>
                <div className="h-full bg-ivory rounded-2xl p-6 border border-navy-900/10 hover:border-gold-500/60 hover:shadow-lg transition-all flex flex-col">
                  <div className="w-11 h-11 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center mb-5">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold-600 mb-1">
                    {level.range}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-navy-900 mb-3">
                    {level.title}
                  </h3>
                  <p className="text-sm text-navy-700 leading-relaxed mb-5 flex-1">
                    {level.description}
                  </p>
                  <Link
                    href={`/academics#${level.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-gold-600 transition-colors"
                  >
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Boards Strip */}
          <FadeInUp delay={0.2} className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {schoolConfig.academics.boards.map((board) => (
              <div
                key={board.id}
                className="bg-navy-900 text-white rounded-2xl p-6 border border-gold-500/20"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-serif text-2xl font-bold text-gold-400">
                    {board.name}
                  </span>
                  <span className="text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/10 text-ivory/80">
                    Board
                  </span>
                </div>
                <p className="text-xs font-medium text-gold-400/90 mb-2">
                  {board.fullName}
                </p>
                <p className="text-sm text-ivory/80 leading-relaxed">
                  {board.description}
                </p>
              </div>
            ))}
          </FadeInUp>
        </div>
      </section>

      {/* SECTION 3: WHY CASTLE VIEW ACADEMY */}
      <section className="py-20 lg:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-gold-600 mb-3">
              Why Choose Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
              Why Castle View Academy?
            </h2>
            <p className="text-navy-700 text-base sm:text-lg">
              Combining decades of local trust in Gargoti with modern academic
              discipline and student-first care.
            </p>
          </FadeInUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseItems.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <div className="h-full bg-white rounded-2xl p-7 border border-navy-900/10 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 rounded-xl bg-gold-500/15 text-gold-600 flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-navy-900 mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-navy-700 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 4: ACADEMIC EXCELLENCE */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeInUp className="order-2 lg:order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
                <Image
                  src="/images/campus/academic-wing.jpg"
                  alt="Castle View Academy academic wing"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </FadeInUp>

            <FadeInUp delay={0.15} className="order-1 lg:order-2">
              <span className="inline-block text-xs font-semibold tracking-widest uppercase text-gold-600 mb-3">
                Academic Excellence
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mb-5">
                Building Strong Foundations for Lifelong Success.
              </h2>
              <p className="text-navy-700 text-base leading-relaxed mb-6">
                Our academic approach prioritizes deep conceptual understanding
                over rote memorization. Through structured classroom instruction,
                practical learning, and regular academic guidance, students
                develop the confidence to excel at every grade level.
              </p>
              <ul className="space-y-3 text-sm sm:text-base text-navy-800 mb-8">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-gold-500" />
                  Foundational literacy, numeracy, and scientific inquiry
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-gold-500" />
                  Interactive classroom learning and practical application
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-gold-500" />
                  Continuous mentoring and individual student development
                </li>
              </ul>
              <Link
                href="/academics"
                className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-semibold px-6 py-3 rounded-full transition-colors"
              >
                Explore Academic Programs
                <ArrowRight className="w-4 h-4" />
              </Link>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* SECTION 5: COMPETITIVE EXAMINATION PREPARATION */}
      <section className="py-20 lg:py-24 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-gold-400 mb-3">
              Competitive Exam Preparation
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">
              Preparing Students for Opportunities Beyond School.
            </h2>
            <p className="text-ivory/80 text-base sm:text-lg">
              Focused guidance for national and state entrance examinations,
              anchored by the disciplined{" "}
              <span className="text-gold-400 font-semibold">Latur Pattern</span>{" "}
              academic approach.
            </p>
          </FadeInUp>

          <InteractiveExamsSwitcher />
        </div>
      </section>

      {/* SECTION 6: OUR CAMPUS & FACILITIES (BENTO GRID) */}
      <section className="py-20 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <FadeInUp>
              <span className="inline-block text-xs font-semibold tracking-widest uppercase text-gold-600 mb-3">
                Campus &amp; Student Life
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
                Our Campus &amp; Everyday Moments
              </h2>
            </FadeInUp>
            <Link
              href="/campus"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-600 transition-colors"
            >
              View All Campus Spaces <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Large Featured Bento Card */}
            <FadeInUp className="md:col-span-7">
              <div className="group relative h-full min-h-[340px] rounded-3xl overflow-hidden shadow-md border border-navy-900/10">
                <Image
                  src="/images/campus/main-building-blue.jpg"
                  alt="Castle View Academy main campus building in Gargoti"
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-xs font-semibold uppercase tracking-widest text-gold-400">
                    Campus
                  </span>
                  <h3 className="font-serif text-2xl font-bold mt-1">
                    Main Academic Campus
                  </h3>
                  <p className="text-sm text-ivory/85 mt-1 max-w-lg">
                    Spacious classrooms surrounded by landscaped gardens in Hanbarwadi, Gargoti.
                  </p>
                </div>
              </div>
            </FadeInUp>

            {/* Right Stacked Bento Cards */}
            <div className="md:col-span-5 grid grid-cols-1 gap-6">
              <FadeInUp delay={0.1}>
                <div className="group relative min-h-[210px] rounded-3xl overflow-hidden shadow-md border border-navy-900/10">
                  <Image
                    src="/images/students/student-bus.jpg"
                    alt="Student arriving at school campus by bus"
                    fill
                    sizes="(max-width: 768px) 100vw, 42vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-400">
                      Student Life
                    </span>
                    <h3 className="font-serif text-lg font-bold mt-0.5">
                      Safe Morning Arrival
                    </h3>
                  </div>
                </div>
              </FadeInUp>

              <FadeInUp delay={0.18}>
                <div className="group relative min-h-[210px] rounded-3xl overflow-hidden shadow-md border border-navy-900/10">
                  <Image
                    src="/images/students/students-walking.jpg"
                    alt="Students walking together on campus"
                    fill
                    sizes="(max-width: 768px) 100vw, 42vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-400">
                      Community
                    </span>
                    <h3 className="font-serif text-lg font-bold mt-0.5">
                      Vibrant Student Community
                    </h3>
                  </div>
                </div>
              </FadeInUp>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: STUDENT LIFE */}
      <section className="py-20 lg:py-24 bg-white border-y border-navy-900/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-gold-600 mb-3">
              Student Life
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
              Learning Beyond the Classroom.
            </h2>
            <p className="text-navy-700 text-base sm:text-lg">
              School life at Castle View Academy encourages curiosity, cultural
              pride, teamwork, and joyful participation.
            </p>
          </FadeInUp>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {studentLifeCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <StaggerItem key={cat.title}>
                  <div className="h-full bg-ivory rounded-2xl p-6 border border-navy-900/10">
                    <div className="w-11 h-11 rounded-xl bg-green-600/15 text-green-700 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-navy-900 mb-2">
                      {cat.title}
                    </h3>
                    <p className="text-sm text-navy-700 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 8: OUR SCHOOL THROUGH THE YEARS */}
      <section className="py-20 lg:py-24 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-gold-600 mb-3">
              Our Heritage
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900 mb-4">
              Over Three Decades of Learning and Growth.
            </h2>
          </FadeInUp>

          <div className="space-y-6">
            {schoolConfig.timeline.map((entry) => (
              <FadeInUp key={entry.year}>
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-navy-900/10 shadow-sm flex flex-col sm:flex-row gap-4 sm:gap-8 items-start">
                  <div className="shrink-0 px-4 py-1.5 rounded-full bg-navy-900 text-gold-400 font-serif font-bold text-lg">
                    {entry.year}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-navy-900 mb-2">
                      {entry.title}
                    </h3>
                    <p className="text-sm sm:text-base text-navy-700 leading-relaxed">
                      {entry.description}
                    </p>
                  </div>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: TESTIMONIALS (Hidden until verified content is added) */}
      {schoolConfig.testimonials.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-bold text-center text-navy-900 mb-12">
              Voices from Our Community
            </h2>
          </div>
        </section>
      )}

      {/* SECTION 10: GALLERY PREVIEW */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <FadeInUp>
              <span className="inline-block text-xs font-semibold tracking-widest uppercase text-gold-600 mb-3">
                Gallery
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-900">
                Moments at Castle View Academy
              </h2>
            </FadeInUp>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors"
            >
              Explore Full Gallery <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {schoolConfig.campusMedia.slice(0, 3).map((media) => (
              <Link
                key={media.id}
                href="/gallery"
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md"
              >
                <Image
                  src={media.src}
                  alt={media.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent opacity-90" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-[11px] uppercase tracking-wider text-gold-400 font-semibold">
                    {media.category}
                  </span>
                  <p className="font-serif text-lg font-bold">{media.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: ADMISSIONS CTA */}
      <AdmissionsCta />
    </>
  );
}
