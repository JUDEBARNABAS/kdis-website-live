import React, { useState } from 'react';
import { KDIS_IMAGES, NEWS_DISPATCHES, TESTIMONIALS } from '../data/kdisData';
import { ModalType, NavigationOptions, PageRoute } from '../types';
import { SmartImage } from '../components/SmartImage';

interface HomePageProps {
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
  onOpenModal: (modal: ModalType) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenModal }) => {
  const [motionActive, setMotionActive] = useState(true);
  const [activeTestimonial, setActiveTestimonial] = useState<'student' | 'parent' | 'faculty'>(
    'student'
  );

  const currentTestimonial =
    TESTIMONIALS.find((t) => t.key === activeTestimonial) ?? TESTIMONIALS[0];

  const scrollToWelcome = () => {
    const el = document.getElementById('head-welcome');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. FULL-BLEED AMBIENT HERO SECTION */}
      <section className="relative w-full min-h-[680px] lg:min-h-[calc(100vh-40px)] -mt-[124px] overflow-hidden flex items-end bg-inverse-surface">
        {/* Ambient Panoramic Backdrop */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <SmartImage
            src={KDIS_IMAGES.heroCampus}
            alt="Expansive panoramic view of Kampala Diplomatic International School at Plot 3540 Magambo Road with crimson brick architecture and tropical gardens."
            fallbackLabel="Kampala Diplomatic International School · Plot 3540 Magambo Road"
            className={`w-full h-full object-cover ${
              motionActive ? 'animate-ken-burns' : 'animate-ken-burns-paused'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181a1f]/90 via-[#181a1f]/50 to-[#181a1f]/45 pointer-events-none" />
        </div>

        {/* Hero Content Overlay */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-[156px] pb-16 flex flex-col justify-end">
          <div className="max-w-[760px] space-y-4">
            <p className="text-[0.75rem] uppercase tracking-[0.16em] text-secondary-fixed font-bold">
              Cambridge International Curriculum · Ages 3–18 · Plot 3540 Magambo Road, Kampala
            </p>

            <h1 className="font-display-serif text-[clamp(2.35rem,4.4vw,3.5rem)] text-on-primary font-bold tracking-tight leading-[1.12] [text-wrap:balance]">
              A Future of Hope. <br />
              <span className="font-normal italic text-secondary-fixed">Global Outlook</span>,
              Rooted in Kampala.
            </h1>

            <p className="text-[1.125rem] text-on-primary/90 max-w-2xl leading-relaxed">
              Welcoming diplomatic, expatriate, and Ugandan day and boarding scholars from Early
              Years Foundation through rigorous Cambridge Checkpoint, IGCSE, and A-Levels.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() =>
                  onNavigate(PageRoute.Admissions, { sectionId: 'visit-form' })
                }
                className="px-7 py-3.5 rounded-full bg-primary-container text-on-primary text-[0.875rem] uppercase tracking-wider font-bold shadow-lg hover:bg-primary transition-all duration-200 inline-flex items-center gap-2 group cursor-pointer whitespace-nowrap"
              >
                <span>Book a Campus Visit</span>
                <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate(PageRoute.Academic)}
                className="px-7 py-3.5 rounded-full bg-surface-container-lowest/15 backdrop-blur-sm border border-on-primary/25 text-on-primary text-[0.875rem] uppercase tracking-wider font-bold hover:bg-surface-container-lowest/25 transition-all duration-200 cursor-pointer whitespace-nowrap"
              >
                Explore Cambridge Pathways
              </button>
            </div>
          </div>

          {/* Bottom Controls & Scroll Indicator */}
          <div className="mt-10 pt-4 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={scrollToWelcome}
              className="flex items-center gap-2 text-on-primary/85 hover:text-secondary-fixed text-[0.75rem] uppercase tracking-widest font-bold transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-secondary-fixed text-[20px]">
                expand_more
              </span>
              <span>Scroll to Discover KDIS</span>
            </button>

            <div className="flex items-center gap-3 bg-surface-container-lowest/15 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-on-primary/15">
              <button
                type="button"
                onClick={() => setMotionActive((prev) => !prev)}
                aria-label={
                  motionActive ? 'Pause ambient campus motion' : 'Resume ambient campus motion'
                }
                className="w-9 h-9 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center hover:bg-secondary-fixed-dim transition-all duration-200 shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">
                  {motionActive ? 'pause' : 'play_arrow'}
                </span>
              </button>
              <span className="text-[0.75rem] uppercase tracking-wider text-on-primary font-semibold whitespace-nowrap pr-1">
                {motionActive ? 'Ambient Motion Active' : 'Motion Paused'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL WELCOME & MISSION STATEMENT */}
      <section id="head-welcome" className="w-full bg-surface-container-lowest py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Latin Motto Architectural Banner */}
          <div className="mb-10 pb-6 border-b border-outline-variant/40 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[0.75rem] text-secondary uppercase tracking-[0.2em] font-bold block mb-1">
                School Motto
              </span>
              <p className="font-display-serif italic text-primary font-normal text-2xl md:text-3xl">
                “Ad Gloriam Dei, Et Spes Futurae”
              </p>
            </div>
            <p className="text-[0.875rem] uppercase tracking-widest text-on-surface-variant font-semibold">
              To the Glory of God, and Hope for the Future
            </p>
          </div>

          {/* Asymmetric 2-Column Split: Editorial & Visual Frame */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 space-y-5 flex flex-col justify-center">
              <span className="text-[0.75rem] text-primary uppercase tracking-widest font-bold">
                Principal&apos;s Welcome
              </span>
              <h2 className="font-display-serif text-[2rem] md:text-[2.5rem] text-on-surface tracking-tight leading-tight font-semibold [text-wrap:balance]">
                Cultivating global statesmen, scientific pioneers, and principled leaders in East
                Africa.
              </h2>
              <div className="space-y-4 text-on-surface-variant text-[1rem] leading-relaxed">
                <p>
                  At Kampala Diplomatic International School, we blend British academic tradition
                  with the dynamic spirit of East Africa. Nestled within our tranquil learning
                  sanctuary at Plot 3540 Magambo Road, Kampala, KDIS educates students from more
                  than 25 sovereign states, intergovernmental missions, and visionary Ugandan
                  families.
                </p>
                <p>
                  Across our unified campus continuum, young minds flourish through Cambridge
                  Checkpoint, Cambridge IGCSE, and A-Levels. Here, scholarship is inseparable from
                  character: young scholars debate international diplomacy, program competitive
                  robotics, and immerse themselves in the arts within a secure, culturally rich
                  learning family.
                </p>
              </div>
              <div className="pt-2 flex items-center gap-4">
                <SmartImage
                  src={KDIS_IMAGES.principalPortrait}
                  alt="Portrait of Mrs. Nyeko Venturina Angee, Principal of Kampala Diplomatic International School (KDIS)."
                  fallbackLabel="Mrs. Nyeko Venturina Angee"
                  fallbackIcon="person"
                  className="w-16 h-16 rounded-full object-cover object-[50%_20%] shrink-0 ring-2 ring-primary/15 shadow-sm"
                />
                <div>
                  <p className="text-[1.125rem] font-bold text-on-surface">
                    Mrs. Nyeko Venturina Angee
                  </p>
                  <p className="text-[0.75rem] text-on-surface-variant uppercase tracking-wider font-semibold">
                    Principal · Kampala Diplomatic International School (KDIS)
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-lg overflow-hidden shadow-xl group h-full min-h-[420px]">
                <SmartImage
                  src={KDIS_IMAGES.campusArchitecture}
                  alt="Main entrance facade of Kampala Diplomatic International School at Plot 3540 Magambo Road featuring the KDIS crest and crimson architectural pillars."
                  fallbackLabel="KDIS Campus · Plot 3540 Magambo Road"
                  className="w-full h-full lg:h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/50 to-transparent p-5 text-on-primary">
                  <span className="text-[0.75rem] uppercase tracking-widest text-secondary-fixed block font-bold">
                    Architectural Sanctuary
                  </span>
                  <p className="text-[1.15rem] font-semibold">
                    KDIS Campus · Plot 3540 Magambo Road, Kampala
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Institutional Pillar Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-8 border-t border-outline-variant/30">
            <button
              type="button"
              onClick={() => onNavigate(PageRoute.Academic)}
              className="text-left bg-surface-container-low p-6 rounded-lg shadow-sm hover:-translate-y-1 transition-all duration-200 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-primary mb-4">
                <span className="material-symbols-outlined text-[26px]">school</span>
              </div>
              <h3 className="text-[1.25rem] font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">
                Cambridge Academic Rigor
              </h3>
              <p className="text-[0.875rem] text-on-surface-variant leading-relaxed mb-4">
                Fully certified Cambridge International Pathway from Primary Checkpoint through IGCSE
                to A-Levels, benchmarked against top British boarding institutions.
              </p>
              <span className="text-[0.75rem] uppercase tracking-wider text-primary font-bold inline-flex items-center gap-1">
                Official Exam Centre →
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate(PageRoute.CampusLife)}
              className="text-left bg-surface-container-low p-6 rounded-lg shadow-sm hover:-translate-y-1 transition-all duration-200 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-full bg-secondary-fixed/50 flex items-center justify-center text-secondary mb-4">
                <span className="material-symbols-outlined text-[26px]">public</span>
              </div>
              <h3 className="text-[1.25rem] font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">
                Diplomatic &amp; Cultural Diversity
              </h3>
              <p className="text-[0.875rem] text-on-surface-variant leading-relaxed mb-4">
                Serving foreign missions, multilateral agencies, and civic leaders. A proud
                cosmopolitan cohort representing over 25 sovereign nations.
              </p>
              <span className="text-[0.75rem] uppercase tracking-wider text-secondary font-bold inline-flex items-center gap-1">
                Global Citizenship →
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                onNavigate(PageRoute.Academic, { sectionId: 'stem-innovation' })
              }
              className="text-left bg-surface-container-low p-6 rounded-lg shadow-sm hover:-translate-y-1 transition-all duration-200 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-primary mb-4">
                <span className="material-symbols-outlined text-[26px]">precision_manufacturing</span>
              </div>
              <h3 className="text-[1.25rem] font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">
                STEM &amp; Robotics Innovation
              </h3>
              <p className="text-[0.875rem] text-on-surface-variant leading-relaxed mb-4">
                FIRST LEGO League Regional Champions, advanced AI programming studios, and bespoke
                biotechnology laboratory spaces built for inquiry.
              </p>
              <span className="text-[0.75rem] uppercase tracking-wider text-primary font-bold inline-flex items-center gap-1">
                Innovation Hub →
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. ACADEMIC PATHWAYS EXPLORER */}
      <section className="w-full bg-surface-container-low py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-[0.75rem] text-primary uppercase tracking-widest font-bold block mb-1.5">
                Educational Trajectory
              </span>
              <h2 className="font-display-serif text-[2rem] md:text-[2.5rem] text-on-surface tracking-tight font-semibold">
                Academic Pathways at KDIS
              </h2>
              <p className="text-[1.05rem] text-on-surface-variant max-w-2xl mt-1">
                Nurturing intellectual curiosity, linguistic competence, and leadership grit from
                foundation stages to world-leading universities.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(PageRoute.Academic)}
              className="px-5 py-3 rounded-full bg-surface text-primary text-[0.875rem] uppercase tracking-wider font-bold hover:bg-primary hover:text-on-primary transition-all duration-200 inline-flex items-center gap-2 self-start md:self-auto shadow-sm cursor-pointer whitespace-nowrap"
            >
              <span>Full Curriculum Matrix</span>
              <span className="material-symbols-outlined text-[18px]">menu_book</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                stageIndex: 0 as const,
                ages: 'Ages 3–5',
                kicker: 'Foundation Stage',
                title: 'Early Years Discovery',
                description:
                  'Child-centered inquiry, phonics fluency, emotional security, and play-based learning in our dedicated Early Years green garden wing.',
                image: KDIS_IMAGES.pathwayEarlyYears,
                alt: 'KDIS Early Years pupils engaged in creative painting and hands-on studio learning with faculty.',
              },
              {
                stageIndex: 1 as const,
                ages: 'Ages 5–11',
                kicker: 'Junior School',
                title: 'Cambridge Primary',
                description:
                  'Cambridge Primary Checkpoint standards across English, Mathematics, Sciences, Global Perspectives, plus French and Swahili immersion.',
                image: KDIS_IMAGES.pathwayPrimary,
                alt: 'KDIS Junior School pupils in red tartan uniforms with Principal Mrs. Nyeko Venturina Angee on campus.',
              },
              {
                stageIndex: 2 as const,
                ages: 'Ages 11–16',
                kicker: 'Middle School',
                title: 'Cambridge IGCSE',
                description:
                  'A rigorous 10-subject academic breadth preparing students for external international board assessments and global secondary recognition.',
                image: KDIS_IMAGES.pathwayIgcse,
                alt: 'KDIS Middle and Senior School scholars celebrating academic milestones at the Kampala campus.',
              },
              {
                stageIndex: 3 as const,
                ages: 'Ages 16–18',
                kicker: 'Senior Scholars',
                title: 'Sixth Form & A-Levels',
                description:
                  'Specialised Cambridge International AS & A-Levels, UCAS advisement, SAT testing pathways, and leadership seminars for Ivy League & Oxbridge.',
                image: KDIS_IMAGES.pathwaySixthForm,
                alt: 'KDIS Senior Scholars receiving recognition at the Chevening Alumni Uganda sustainability symposium.',
              },
            ].map((pathway) => (
              <article
                key={pathway.title}
                onClick={() =>
                  onNavigate(PageRoute.Academic, { academicStage: pathway.stageIndex })
                }
                className="group bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col cursor-pointer"
              >
                <div className="relative h-[240px] overflow-hidden bg-surface-container">
                  <SmartImage
                    src={pathway.image}
                    alt={pathway.alt}
                    fallbackLabel={pathway.title}
                    className="w-full h-full object-cover object-[50%_30%] group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded bg-inverse-surface/85 backdrop-blur-sm text-secondary-fixed text-[0.7rem] uppercase font-bold tracking-wider">
                      {pathway.ages}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[0.75rem] uppercase tracking-wider text-secondary font-bold block mb-1">
                      {pathway.kicker}
                    </span>
                    <h3 className="text-[1.25rem] font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">
                      {pathway.title}
                    </h3>
                    <p className="text-[0.875rem] text-on-surface-variant leading-relaxed mb-4">
                      {pathway.description}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[0.875rem] text-primary font-bold group-hover:translate-x-1 transition-transform">
                    <span>Explore Curriculum</span>
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VOICES OF KDIS COMMUNITY SPOTLIGHT */}
      <section id="voices-of-kdis" className="w-full bg-primary-fixed/20 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[0.75rem] text-primary uppercase tracking-widest font-bold block mb-1.5">
              Community Perspectives
            </span>
            <h2 className="font-display-serif text-[2.25rem] text-on-surface font-semibold">
              Voices of KDIS
            </h2>
            <p className="text-[1rem] text-on-surface-variant mt-1">
              Hear from the scholars, parents, and faculty shaping our global diplomatic standard.
            </p>
          </div>

          <div className="bg-surface-container-lowest rounded-lg p-6 md:p-10 shadow-md max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <span className="font-display-serif text-5xl text-primary leading-none select-none">
                “
              </span>
              <div className="flex flex-wrap gap-2" role="tablist">
                {TESTIMONIALS.map((item) => {
                  const isActive = item.key === activeTestimonial;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTestimonial(item.key)}
                      className={`px-4 py-1.5 rounded-full text-[0.75rem] uppercase tracking-wider font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-primary text-on-primary shadow-sm'
                          : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <blockquote className="font-display-serif text-[1.35rem] md:text-[1.5rem] italic text-on-surface leading-relaxed min-h-[120px] transition-opacity duration-200">
              {currentTestimonial.quote}
            </blockquote>

            <div className="mt-6 pt-5 border-t border-outline-variant/30 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <SmartImage
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.avatarAlt}
                  fallbackLabel={currentTestimonial.author}
                  fallbackIcon="person"
                  className="w-14 h-14 rounded-full object-cover shrink-0"
                />
                <div>
                  <p className="text-[1.125rem] font-bold text-on-surface">
                    {currentTestimonial.author}
                  </p>
                  <p className="text-[0.75rem] text-primary uppercase tracking-wider font-semibold">
                    {currentTestimonial.role}
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-secondary text-3xl shrink-0">
                verified
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. RECOGNITION, ACCREDITATIONS & ACHIEVEMENTS STRIP */}
      <section id="accreditations" className="w-full bg-surface-container-lowest py-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-4 flex flex-col justify-between">
              <div className="flex items-center gap-2 text-primary mb-2">
                <span className="material-symbols-outlined text-[26px]">verified</span>
                <span className="text-[0.75rem] uppercase tracking-widest font-bold">
                  Accredited Centre
                </span>
              </div>
              <h4 className="text-[1.125rem] font-bold text-on-surface">
                Cambridge Assessment International Education
              </h4>
              <p className="text-[0.875rem] text-on-surface-variant mt-2">
                Registered Cambridge Centre UG045 for Primary Checkpoint, Cambridge IGCSE, and
                A-Levels examination delivery.
              </p>
            </div>

            <div className="p-4 flex flex-col justify-between">
              <div className="flex items-center gap-2 text-secondary mb-2">
                <span className="material-symbols-outlined text-[26px]">trophy</span>
                <span className="text-[0.75rem] uppercase tracking-widest font-bold">
                  STEM Laurels
                </span>
              </div>
              <h4 className="text-[1.125rem] font-bold text-on-surface">
                Robotics &amp; Innovation Champions
              </h4>
              <p className="text-[0.875rem] text-on-surface-variant mt-2">
                National FIRST LEGO League Champions 2024; regional delegations to Geneva and
                Silicon Valley youth summits.
              </p>
            </div>

            <div className="p-4 flex flex-col justify-between">
              <div className="flex items-center gap-2 text-primary mb-2">
                <span className="material-symbols-outlined text-[26px]">language</span>
                <span className="text-[0.75rem] uppercase tracking-widest font-bold">
                  Multinational Body
                </span>
              </div>
              <h4 className="text-[1.125rem] font-bold text-on-surface">
                Diplomatic &amp; Regional Community
              </h4>
              <p className="text-[0.875rem] text-on-surface-variant mt-2">
                Over 25 nationalities represented across diplomatic corps, international agencies,
                and pan-African scholarship.
              </p>
            </div>

            <div className="p-4 flex flex-col justify-between">
              <div className="flex items-center gap-2 text-secondary mb-2">
                <span className="material-symbols-outlined text-[26px]">apartment</span>
                <span className="text-[0.75rem] uppercase tracking-widest font-bold">
                  Kampala Campus
                </span>
              </div>
              <h4 className="text-[1.125rem] font-bold text-on-surface">
                Holistic Day &amp; Boarding
              </h4>
              <p className="text-[0.875rem] text-on-surface-variant mt-2">
                Safe, purpose-built learning wings and residential suites at Plot 3540 Magambo
                Road, P.O. Box 36382, Kampala.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. RELATED NEWS & CAMPUS EVENTS GRID */}
      <section id="campus-dispatch" className="w-full bg-surface-container-low py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-[0.75rem] text-secondary uppercase tracking-widest font-bold block mb-1">
                Life at KDIS
              </span>
              <h2 className="font-display-serif text-[2rem] md:text-[2.5rem] text-on-surface tracking-tight font-semibold">
                Campus Dispatch &amp; Upcoming Events
              </h2>
              <p className="text-[1rem] text-on-surface-variant max-w-2xl mt-1">
                Stay informed on institutional milestones, diplomatic symposiums, and our academic
                triumphs.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenModal({ kind: 'news' })}
              className="px-5 py-3 rounded-full bg-surface text-primary text-[0.875rem] uppercase tracking-wider font-bold hover:bg-primary hover:text-on-primary transition-all duration-200 inline-flex items-center gap-2 shadow-sm self-start md:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>View All News &amp; Calendar</span>
              <span className="material-symbols-outlined text-[18px]">calendar_month</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NEWS_DISPATCHES.map((item) => (
              <article
                key={item.id}
                onClick={() => onOpenModal({ kind: 'news', dispatchId: item.id })}
                className="bg-surface-container-lowest rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col cursor-pointer"
              >
                <div className="relative h-[220px] overflow-hidden bg-surface-container">
                  {item.video ? (
                    <video
                      src={item.video}
                      muted
                      loop
                      autoPlay
                      playsInline
                      aria-label={item.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <SmartImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackLabel={item.category}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                    />
                  )}
                  <div className="absolute top-3 left-3">
                    <span
                      className={`px-2.5 py-1 rounded bg-surface-container-lowest/95 backdrop-blur-sm text-[0.7rem] uppercase font-bold tracking-wider ${
                        item.categoryAccent === 'secondary' ? 'text-secondary' : 'text-primary'
                      }`}
                    >
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <time className="text-[0.75rem] uppercase tracking-widest text-on-surface-variant font-semibold block mb-1.5">
                      {item.dateLocation}
                    </time>
                    <h3 className="text-[1.125rem] font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-[0.875rem] text-on-surface-variant mt-2 line-clamp-3">
                      {item.summary}
                    </p>
                  </div>
                  <div className="pt-4 mt-4">
                    <span className="text-[0.75rem] uppercase tracking-wider text-primary font-bold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Read Dispatch →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
