import React from 'react';
import { CAMPUS_ACTIVITIES, KDIS_IMAGES } from '../data/kdisData';
import { GalleryCategory, ModalType, NavigationOptions, PageRoute } from '../types';
import { SmartImage } from '../components/SmartImage';

interface CampusLifePageProps {
  activeFilter: GalleryCategory;
  onChangeFilter: (filter: GalleryCategory) => void;
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
  onOpenModal: (modal: ModalType) => void;
}

const FILTER_OPTIONS: { key: GalleryCategory; label: string }[] = [
  { key: 'all', label: 'All Activities (24+)' },
  { key: 'boarding', label: 'Boarding Life (On-Campus)' },
  { key: 'sports', label: 'Sports & Swimming' },
  { key: 'arts', label: 'Arts & Music' },
  { key: 'stem', label: 'Clubs, STEM & Model UN' },
];

export const CampusLifePage: React.FC<CampusLifePageProps> = ({
  activeFilter,
  onChangeFilter,
  onNavigate,
  onOpenModal,
}) => {
  const filteredActivities =
    activeFilter === 'all'
      ? CAMPUS_ACTIVITIES
      : CAMPUS_ACTIVITIES.filter((item) => item.category === activeFilter);

  return (
    <div className="flex flex-col w-full">
      {/* 1. PAGE HERO */}
      <section className="w-full bg-surface-container-low py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-[0.75rem] text-on-surface-variant uppercase tracking-wider font-bold"
            >
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(PageRoute.Homepage);
                }}
                className="hover:text-primary transition-colors"
              >
                Home
              </a>
              <span className="text-outline-variant">/</span>
              <span className="text-primary font-bold">Campus Life &amp; Boarding</span>
            </nav>
            <span className="inline-flex items-center gap-1.5 text-secondary text-[0.75rem] tracking-widest uppercase font-bold">
              <span className="material-symbols-outlined text-[16px]">verified_user</span>
              Community &amp; Wellbeing · Plot 3540 Magambo Road, Kampala
            </span>
          </div>

          <div className="max-w-3xl mb-6">
            <h1 className="font-display-serif text-[2.25rem] md:text-[2.5rem] text-primary tracking-tight mb-2 font-semibold leading-tight">
              A Vibrant, Safe &amp; Culturally Rich School Community
            </h1>
            <p className="text-[1.125rem] text-on-surface-variant leading-relaxed">
              Developing compassionate global leaders through holistic boarding, championship
              athletics, performing arts, and diplomatic service at our Kampala campus.
            </p>
          </div>

          <div className="relative w-full h-[340px] md:h-[360px] rounded-xl overflow-hidden shadow-md bg-surface-container-high">
            <SmartImage
              src={KDIS_IMAGES.campusLifeHero}
              alt="Vibrant campus life at Kampala Diplomatic International School featuring students across manicured green gardens."
              fallbackLabel="KDIS Campus · Plot 3540 Magambo Road"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent flex items-end p-6">
              <div className="bg-surface-container-lowest/95 backdrop-blur-sm px-5 py-3 rounded-lg flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-[26px]">domain</span>
                <div>
                  <span className="block text-[0.75rem] uppercase tracking-widest text-primary font-bold">
                    Kampala Campus Sanctuary
                  </span>
                  <span className="text-[0.875rem] text-on-surface-variant">
                    Plot 3540 Magambo Road, P.O. Box 36382, Kampala
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY FILTER TABS & CO-CURRICULAR GALLERY */}
      <section className="w-full bg-surface-container-lowest py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-[0.75rem] text-secondary uppercase tracking-widest font-bold block mb-1">
                Enrichment &amp; Discovery
              </span>
              <h2 className="font-display-serif text-[2rem] text-primary tracking-tight font-semibold">
                Co-curricular Excellence &amp; Residential Life
              </h2>
            </div>
            <p className="text-[0.875rem] text-on-surface-variant max-w-md">
              Students select from over 24 termly disciplines spanning competitive sports, fine
              arts, STEM accelerators, and diplomatic simulations.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-10" role="tablist">
            {FILTER_OPTIONS.map((opt) => {
              const isSelected = activeFilter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onChangeFilter(opt.key)}
                  className={`px-4 py-2 rounded-full text-[0.8rem] uppercase tracking-wider transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-primary text-on-primary font-bold shadow-sm'
                      : 'bg-surface-container-low text-on-surface hover:bg-surface-container hover:text-primary font-medium'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Card Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredActivities.map((item) => (
              <article
                key={item.id}
                onClick={() => onOpenModal({ kind: 'activity', activityId: item.id })}
                className="group flex flex-col rounded-xl overflow-hidden bg-surface-container-lowest shadow-sm hover:shadow-md transition-all duration-300 border border-outline-variant/20 cursor-pointer"
              >
                <div className="relative w-full h-[260px] overflow-hidden bg-surface-container">
                  <SmartImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-surface-container-lowest/95 backdrop-blur-sm text-primary text-[0.7rem] uppercase tracking-wider font-bold">
                    {item.categoryLabel}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-1 justify-between bg-surface-container-low/40">
                  <div>
                    <span className="text-[0.75rem] text-secondary uppercase font-bold tracking-widest">
                      {item.kicker}
                    </span>
                    <h3 className="text-[1.2rem] font-bold text-on-surface mt-1 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[0.875rem] text-on-surface-variant mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-outline-variant/30 flex items-center justify-between">
                    <span className="text-[0.75rem] text-outline font-semibold">
                      {item.eligibility}
                    </span>
                    <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. DAY & BOARDING ROUTINE SPLIT */}
      <section id="daily-routines" className="w-full bg-surface-container-low py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[0.75rem] uppercase tracking-widest text-primary font-bold block mb-1">
              Daily Structure &amp; Rhythms
            </span>
            <h2 className="font-display-serif text-[2rem] text-on-surface tracking-tight font-semibold">
              Structured Days, Nurtured Minds
            </h2>
            <p className="text-[1rem] text-on-surface-variant mt-2">
              Whether commuting via our escorted Diplomatic Shuttle or residing in our on-campus
              Executive Boarding Residence, every student benefits from purposeful timetables that
              harmonize academic discipline and wellbeing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Day Student Routine */}
            <div className="bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-5 bg-surface-container-low/60 p-4 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[24px]">wb_sunny</span>
                    </div>
                    <div>
                      <h3 className="text-[1.125rem] text-primary font-bold">
                        Day Student Routine
                      </h3>
                      <p className="text-[0.75rem] text-on-surface-variant">
                        Monday through Friday · Plot 3540 Magambo Road
                      </p>
                    </div>
                  </div>
                  <span className="text-[0.75rem] uppercase tracking-wider text-primary font-bold whitespace-nowrap">
                    Day Scholar
                  </span>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      time: '07:45',
                      title: 'Morning Registration & Tutor Time',
                      desc: 'Arrival via private transit or Diplomatic Shuttle; pastoral check-in and house announcements.',
                    },
                    {
                      time: '08:15',
                      title: 'Cambridge Academics & Lab Sessions',
                      desc: 'Morning academic curriculum including STEM laboratories, humanities, and modern foreign languages.',
                    },
                    {
                      time: '12:45',
                      title: 'Healthy Hot Lunch & Recreation',
                      desc: 'Three-course dining hall lunch, courtyard recreation, library reading, and pastoral tutorials.',
                    },
                    {
                      time: '15:30',
                      title: 'Co-curricular Clubs & Sports',
                      desc: 'Choice of robotics, swimming gala squads, symphony orchestra, debate union, or court athletics.',
                    },
                    {
                      time: '16:30',
                      title: 'Supervised Homework / Bus Departure',
                      desc: 'Quiet study hour or escorted departure via secure campus transit shuttles to major embassies and residences.',
                    },
                  ].map((slot) => (
                    <div key={slot.time} className="flex gap-4 items-start">
                      <span className="text-[0.875rem] text-primary font-bold w-16 shrink-0 pt-0.5 tabular-nums">
                        {slot.time}
                      </span>
                      <div>
                        <h4 className="text-[1rem] font-bold text-on-surface">{slot.title}</h4>
                        <p className="text-[0.875rem] text-on-surface-variant leading-relaxed">
                          {slot.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 p-4 rounded-lg bg-surface-container-low flex items-center gap-3 text-on-surface-variant text-[0.875rem]">
                <span className="material-symbols-outlined text-primary shrink-0">
                  directions_bus
                </span>
                <span>
                  Comprehensive pickup coverage: Kololo, Nakasero, Muyenga, Ntinda, and Entebbe
                  transit hubs.
                </span>
              </div>
            </div>

            {/* Full Boarding Life */}
            <div className="bg-surface-container-lowest rounded-xl p-6 md:p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-5 bg-secondary-fixed/25 p-4 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[24px]">night_shelter</span>
                    </div>
                    <div>
                      <h3 className="text-[1.125rem] text-secondary font-bold">
                        Full Boarding Life at KDIS Residence
                      </h3>
                      <p className="text-[0.75rem] text-on-surface-variant">
                        7-Day Residential &amp; Pastoral Community
                      </p>
                    </div>
                  </div>
                  <span className="text-[0.75rem] uppercase tracking-wider text-secondary font-bold whitespace-nowrap">
                    Residential
                  </span>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      time: '07:00',
                      title: 'Balanced House Breakfast',
                      desc: 'Full English and East African breakfast options; room inspection and morning uniform check.',
                    },
                    {
                      time: '16:30',
                      title: 'House Tea & Afternoon Sports',
                      desc: 'Post-academic tea, fresh fruit, recreational swimming, jogging club, and campus gym access.',
                    },
                    {
                      time: '18:30',
                      title: 'Supervised Academic Prep with Resident Tutors',
                      desc: 'Dedicated, quiet prep block in house study carrels with subject specialists offering 1-on-1 tutoring.',
                    },
                    {
                      time: '19:45',
                      title: 'Community Dinner & Recreation',
                      desc: 'House sit-down dinner, communal games, music rehearsal, supervised phone calls with international families.',
                    },
                    {
                      time: '21:30',
                      title: 'Lights Out & Pastoral Care',
                      desc: 'Staggered bedtime routines by age division, device surrender protocol, and overnight House Parent security.',
                    },
                  ].map((slot) => (
                    <div key={slot.time} className="flex gap-4 items-start">
                      <span className="text-[0.875rem] text-secondary font-bold w-16 shrink-0 pt-0.5 tabular-nums">
                        {slot.time}
                      </span>
                      <div>
                        <h4 className="text-[1rem] font-bold text-on-surface">{slot.title}</h4>
                        <p className="text-[0.875rem] text-on-surface-variant leading-relaxed">
                          {slot.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 p-4 rounded-lg bg-surface-container-low flex items-center gap-3 text-on-surface-variant text-[0.875rem]">
                <span className="material-symbols-outlined text-secondary shrink-0">explore</span>
                <span>
                  Weekend Excursions: Jinja White Nile rafting, Entebbe Wildlife Education Centre,
                  and cultural gallery tours.
                </span>
              </div>
            </div>
          </div>

          {/* Medical, Wellness & Security Banner */}
          <div className="mt-6 bg-surface-container-lowest rounded-xl p-6 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined">health_and_safety</span>
              </div>
              <div>
                <h5 className="text-[1.05rem] font-bold text-on-surface">24/7 Registered Nursing</h5>
                <p className="text-[0.875rem] text-on-surface-variant">
                  Dedicated on-campus health wing with partner hospital protocols in Nakasero.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined">security</span>
              </div>
              <div>
                <h5 className="text-[1.05rem] font-bold text-on-surface">
                  Diplomatic Security Mesh
                </h5>
                <p className="text-[0.875rem] text-on-surface-variant">
                  Access control, biometric gates, perimeter monitoring, and vetted residential
                  personnel.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined">tour</span>
              </div>
              <div>
                <h5 className="text-[1.05rem] font-bold text-on-surface">
                  Curated Uganda Excursions
                </h5>
                <p className="text-[0.875rem] text-on-surface-variant">
                  Supervised weekend cultural, ecological, and outdoor leadership trips for
                  boarders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PASTORAL CARE & DIPLOMATIC WELLBEING PILLARS */}
      <section id="pastoral-pillars" className="w-full bg-[#f3e8ea] py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-[0.75rem] uppercase tracking-widest text-primary font-bold block mb-1">
              The Pastoral Charter
            </span>
            <h2 className="font-display-serif text-[2rem] text-primary tracking-tight font-semibold">
              Three Pillars of Wellbeing &amp; Care
            </h2>
            <p className="text-[1rem] text-on-surface-variant mt-2">
              Our pastoral network provides continuous, multi-tiered support to nurture
              self-reliance, cross-cultural empathy, and holistic emotional health.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest p-6 md:p-8 rounded-xl shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[24px]">diversity_3</span>
                </div>
                <span className="text-[0.75rem] uppercase tracking-wider text-secondary font-bold block mb-1">
                  Pillar I
                </span>
                <h3 className="text-[1.25rem] font-bold text-on-surface mb-2">
                  House System &amp; Cross-Age Mentorship
                </h3>
                <p className="text-[0.875rem] text-on-surface-variant leading-relaxed">
                  Every student belongs to one of four historic houses: Speke, Baker, Lugard, and
                  Stanley. Older scholars mentor junior peers, fostering familial accountability,
                  healthy inter-house sports competitions, and camaraderie.
                </p>
              </div>
              <div className="mt-5 p-3 rounded-lg bg-surface-container-low/60 flex items-center gap-2 text-primary text-[0.75rem] font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-[18px]">verified</span>
                <span>Vertical House Assemblies · Weekly</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-6 md:p-8 rounded-xl shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[24px]">psychology</span>
                </div>
                <span className="text-[0.75rem] uppercase tracking-wider text-secondary font-bold block mb-1">
                  Pillar II
                </span>
                <h3 className="text-[1.25rem] font-bold text-on-surface mb-2">
                  Emotional Wellbeing &amp; Dedicated Counseling
                </h3>
                <p className="text-[0.875rem] text-on-surface-variant leading-relaxed">
                  Full-time resident child psychologists and accredited school counselors offer
                  confidential guidance, stress management workshops, and specialized Third Culture
                  Kid (TCK) transition support for diplomatic relocations.
                </p>
              </div>
              <div className="mt-5 p-3 rounded-lg bg-surface-container-low/60 flex items-center gap-2 text-primary text-[0.75rem] font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-[18px]">lock</span>
                <span>Confidential 1-on-1 Sessions</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-6 md:p-8 rounded-xl shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[24px]">restaurant</span>
                </div>
                <span className="text-[0.75rem] uppercase tracking-wider text-secondary font-bold block mb-1">
                  Pillar III
                </span>
                <h3 className="text-[1.25rem] font-bold text-on-surface mb-2">
                  Nutritious Global Dining &amp; Certified Kitchens
                </h3>
                <p className="text-[0.875rem] text-on-surface-variant leading-relaxed">
                  Curated by executive chefs, our menus reflect the international palate of our
                  student body. Separate, certified Halal and Vegetarian preparation stations provide
                  wholesome organic nutrition sourced from regional Ugandan farms.
                </p>
              </div>
              <div className="mt-5 p-3 rounded-lg bg-surface-container-low/60 flex items-center gap-2 text-primary text-[0.75rem] font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-[18px]">eco</span>
                <span>Halal · Jain/Veg · Allergy Safe</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. VISIT OUR CAMPUS CALLOUT */}
      <section className="w-full bg-surface-container-lowest py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-primary text-on-primary rounded-xl p-8 md:p-12 shadow-lg relative overflow-hidden">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-secondary-fixed/10 pointer-events-none blur-3xl" />
            <div className="relative z-10 max-w-3xl">
              <span className="inline-flex items-center gap-1.5 text-secondary-fixed text-[0.75rem] tracking-widest uppercase font-bold mb-2">
                <span className="material-symbols-outlined text-[16px]">location_on</span>
                Plot 3540 Magambo Road, Kampala
              </span>
              <h2 className="font-display-serif text-[2rem] md:text-[2.5rem] text-on-primary tracking-tight mb-3 font-semibold leading-tight">
                Experience the Warmth and Vitality of KDIS First-Hand
              </h2>
              <p className="text-[1.05rem] text-primary-fixed leading-relaxed mb-6">
                We welcome prospective families, foreign mission delegations, and scholarship
                candidates year-round. Stroll through our state-of-the-art academic suites, meet
                our Resident House Parents, and witness our students in action.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(PageRoute.Admissions, { sectionId: 'visit-form' })
                  }
                  className="px-6 py-3 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[0.875rem] uppercase tracking-wider font-bold hover:bg-secondary-fixed-dim transition-all duration-200 shadow-sm flex items-center gap-2 cursor-pointer"
                >
                  <span>Book a Personal Campus Walkthrough</span>
                  <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal({ kind: 'virtual-tour' })}
                  className="px-6 py-3 rounded-full bg-surface-container-lowest/15 hover:bg-surface-container-lowest/25 text-on-primary text-[0.875rem] uppercase tracking-wider font-bold transition-all duration-200 flex items-center gap-2 cursor-pointer"
                >
                  <span>Virtual 360° Tour</span>
                  <span className="material-symbols-outlined text-[18px]">360</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
