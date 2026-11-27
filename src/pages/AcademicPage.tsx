import React from 'react';
import { KDIS_IMAGES } from '../data/kdisData';
import { AcademicStageIndex, ModalType, NavigationOptions, PageRoute } from '../types';
import { SmartImage } from '../components/SmartImage';

interface AcademicPageProps {
  activeStage: AcademicStageIndex;
  onChangeStage: (stage: AcademicStageIndex) => void;
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
  onOpenModal: (modal: ModalType) => void;
}

const STAGES_DATA = [
  {
    index: 0 as AcademicStageIndex,
    tabLabel: 'Early Years (Ages 3–5)',
    campusBadge: 'Plot 3540 Magambo Road · Foundation Wing',
    headline: 'Curiosity-Led Foundations & Sensory Discovery',
    description:
      'Grounding early learning in the Cambridge Early Years curriculum, our Reggio-inspired discovery zones foster linguistic dexterity, numeracy fundamentals, and joyful creative experimentation in a secured botanical garden enclave.',
    card1Title: 'Core Enquiries',
    card1Body:
      'Phonics (Jolly Phonics), Early Numeracy, Environmental Explorations, Physical Movement & Expressive Arts.',
    card2Title: 'Formative Milestone',
    card2Body:
      'Continuous developmental portfolio monitoring, holistic sensory evaluations, and smooth transition to Primary Stage 1.',
    ctaLabel: 'Tour Our Early Years Wing →',
    metaNote: 'Small cohorts: 14 learners maximum per atelier',
    image: KDIS_IMAGES.stageEyfs,
    imageTitle: 'Atelier-Style Early Childhood Suites',
    imageAlt:
      'Multinational preschool students engaged in hands-on botanical and sensory discovery inside a sunlit classroom at KDIS Magambo Road.',
  },
  {
    index: 1 as AcademicStageIndex,
    tabLabel: 'Cambridge Primary (Ages 5–11)',
    campusBadge: 'Plot 3540 Magambo Road · Checkpoint Stages 1–6',
    headline: 'Cambridge Primary & Formative Checkpoint',
    description:
      'Nurturing adaptable global thinkers through rigorous literacy, structured mathematics, investigative science, and Cambridge Global Perspectives. Learners sit internationally moderated Cambridge Primary Checkpoint examinations at the conclusion of Year 6.',
    card1Title: 'Academic Anchors',
    card1Body:
      'English First Language, Singapore Maths pedagogy, Combined Science, French/Swahili immersion, and Digital Citizenship.',
    card2Title: 'Assessment Benchmark',
    card2Body:
      'Cambridge Primary Checkpoint diagnostics; benchmark reports calibrated across 160+ international jurisdictions.',
    ctaLabel: 'Primary Prospectus →',
    metaNote: '100% Checkpoint pass rate 2024',
    image: KDIS_IMAGES.stagePrimary,
    imageTitle: 'Primary Checkpoint Science Laboratory',
    imageAlt:
      'Primary grade students conducting a collaborative science observation with measurement tablets in a modern Kampala classroom.',
  },
  {
    index: 2 as AcademicStageIndex,
    tabLabel: 'Secondary & IGCSE (Ages 11–16)',
    campusBadge: 'Plot 3540 Magambo Road · Secondary Wing (Years 7–11)',
    headline: 'Cambridge Lower Secondary to International GCSEs',
    description:
      'Cultivating scholarly discipline, critical debate, and independent investigative acumen. In Years 10 and 11, students select 8 to 10 rigorous Cambridge IGCSE subjects, preparing them flawlessly for international academic benchmarks.',
    card1Title: 'Subject Scope',
    card1Body:
      'Separate Sciences (Triple Award), Additional Mathematics, Economics, Global Perspectives, Mandarin, French, and Computer Science.',
    card2Title: 'Examinations',
    card2Body:
      'External June/November Cambridge IGCSE examinations. 92% of grades recorded at A*–B over the last three academic cycles.',
    ctaLabel: 'Explore IGCSE Subject Options →',
    metaNote: 'Dedicated science & humanities wing in Kampala',
    image: KDIS_IMAGES.stageIgcse,
    imageTitle: 'Debate & Global Perspectives Seminar Room',
    imageAlt:
      'Secondary scholars debating in a lecture-theatre style seminar room at KDIS Magambo Road campus.',
  },
  {
    index: 3 as AcademicStageIndex,
    tabLabel: 'Sixth Form A-Levels (Ages 16–18)',
    campusBadge: 'Plot 3540 Magambo Road · Sixth Form (Years 12–13)',
    headline: 'Cambridge International AS & A-Levels',
    description:
      'The gold standard for worldwide university matriculation. Sixth Formers enjoy bespoke academic mentorship, dedicated university guidance counsellors, high-level research dissertations (IPQ), and executive boarding privileges on campus.',
    card1Title: 'Advanced Specialisms',
    card1Body:
      'Further Maths, Advanced Physics, Law, International Relations, Psychology, and Cambridge International Project Qualification.',
    card2Title: 'Global Destinations',
    card2Body:
      '100% placement rate to Russell Group, Ivy League, Canadian U15, and elite medical and engineering faculties worldwide.',
    ctaLabel: 'Sixth Form Prospectus →',
    metaNote: 'Merit & Diplomatic Scholarships available',
    image: KDIS_IMAGES.stageSixthForm,
    imageTitle: 'KDIS Executive Sixth Form Lounge',
    imageAlt:
      'Senior A-Level students reviewing UCAS portfolios in the Sixth Form Executive Study Lounge in Kampala.',
  },
];

export const AcademicPage: React.FC<AcademicPageProps> = ({
  activeStage,
  onChangeStage,
  onNavigate,
  onOpenModal,
}) => {
  const currentStage = STAGES_DATA[activeStage] ?? STAGES_DATA[0];

  return (
    <div className="flex flex-col w-full">
      {/* 1. PAGE HERO */}
      <section className="relative w-full bg-inverse-surface text-on-primary py-10 overflow-hidden">
        <div className="absolute inset-0 opacity-15 pointer-events-none bg-gradient-to-r from-primary to-transparent" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col gap-5">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-secondary-fixed text-[0.75rem] tracking-wider uppercase font-bold"
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate(PageRoute.Homepage);
              }}
              className="hover:text-on-primary transition-colors"
            >
              Home
            </a>
            <span className="opacity-50">/</span>
            <span className="text-on-primary font-bold">Academic Excellence</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-2">
              <span className="inline-flex items-center gap-2 text-secondary-fixed text-[0.75rem] uppercase tracking-widest font-bold">
                <span className="material-symbols-outlined text-[16px]">school</span>
                Cambridge International Pathways · Ages 3–18
              </span>
              <h1 className="font-display-serif text-[2.25rem] md:text-[2.5rem] text-on-primary tracking-tight font-semibold [text-wrap:balance]">
                Academic Rigor, Global Fluency &amp; Innovation
              </h1>
              <p className="text-[1.125rem] text-surface-variant max-w-2xl leading-relaxed">
                Equipping curious minds with Cambridge qualifications, multilingual diplomacy, and
                advanced STEM fluency in Uganda.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate(PageRoute.Admissions)}
                className="px-5 py-3 rounded-full bg-primary-container text-on-primary text-[0.875rem] uppercase tracking-wider font-bold shadow-md hover:bg-primary transition-colors cursor-pointer whitespace-nowrap"
              >
                Admissions Intake 2025/26
              </button>
            </div>
          </div>

          {/* Hero Banner Frame */}
          <div className="mt-2 relative w-full h-[340px] md:h-[360px] rounded-xl overflow-hidden shadow-xl bg-surface-container-highest">
            <SmartImage
              src={KDIS_IMAGES.academicsHero}
              alt="International school students engaged in collaborative laboratory research and library seminars at KDIS."
              fallbackLabel="Cambridge Assessment International Education Registered Centre UG084"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/25 to-transparent flex items-end p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between w-full gap-3">
                <div className="text-on-primary">
                  <span className="text-[0.75rem] uppercase tracking-widest text-secondary-fixed font-bold block">
                    Registered Examination Centre
                  </span>
                  <p className="text-[1.125rem] font-bold">
                    Cambridge Assessment International Education Registered Centre UG084
                  </p>
                </div>
                <div className="flex items-center gap-4 text-on-primary text-[0.75rem] font-bold bg-inverse-surface/85 px-4 py-2 rounded backdrop-blur">
                  <span className="flex items-center gap-1.5 whitespace-nowrap">
                    <span className="material-symbols-outlined text-[16px] text-secondary-fixed">
                      verified
                    </span>
                    Campus: Plot 3540 Magambo Road, Kampala
                  </span>
                  <span className="opacity-30">|</span>
                  <span className="flex items-center gap-1.5 whitespace-nowrap">
                    <span className="material-symbols-outlined text-[16px] text-secondary-fixed">
                      language
                    </span>
                    5 World Languages
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STAGE FILTER TABS */}
      <section className="w-full bg-surface-container-lowest py-12 text-on-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div>
              <span className="text-[0.75rem] uppercase tracking-widest text-secondary font-bold block mb-1">
                Staged Progression
              </span>
              <h2 className="font-display-serif text-[2rem] text-primary tracking-tight font-semibold">
                Structured Cambridge Pathways
              </h2>
            </div>
            <p className="text-[1rem] text-on-surface-variant max-w-md">
              A coherent continuum ensuring seamless advancement from foundational enquiry to
              pre-university mastery.
            </p>
          </div>

          {/* Tab Buttons */}
          <div
            className="flex flex-wrap gap-2 p-1.5 rounded-xl lg:rounded-full bg-surface-container-low max-w-4xl"
            role="tablist"
          >
            {STAGES_DATA.map((stage) => {
              const isSelected = activeStage === stage.index;
              return (
                <button
                  key={stage.index}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onChangeStage(stage.index)}
                  className={`flex-1 min-w-[190px] text-center px-4 py-3 rounded-lg lg:rounded-full text-[0.875rem] font-bold transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-primary text-on-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {stage.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Active Stage Pane */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-2">
                <span className="text-[0.75rem] text-secondary uppercase tracking-widest font-bold block">
                  {currentStage.campusBadge}
                </span>
                <h3 className="font-display-serif text-[1.85rem] md:text-[2rem] text-on-surface font-semibold leading-tight">
                  {currentStage.headline}
                </h3>
                <p className="text-[1.05rem] text-on-surface-variant leading-relaxed">
                  {currentStage.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-surface-container-low">
                  <span className="text-[1.05rem] font-bold text-primary block mb-1">
                    {currentStage.card1Title}
                  </span>
                  <p className="text-[0.875rem] text-on-surface-variant leading-relaxed">
                    {currentStage.card1Body}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-surface-container-low">
                  <span className="text-[1.05rem] font-bold text-secondary block mb-1">
                    {currentStage.card2Title}
                  </span>
                  <p className="text-[0.875rem] text-on-surface-variant leading-relaxed">
                    {currentStage.card2Body}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(PageRoute.Admissions, { sectionId: 'visit-form' })
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary text-[0.875rem] uppercase tracking-wider font-bold shadow-sm hover:bg-primary-container transition-colors cursor-pointer"
                >
                  {currentStage.ctaLabel}
                </button>
                <span className="text-[0.875rem] text-on-surface-variant italic">
                  {currentStage.metaNote}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full h-[380px] rounded-xl overflow-hidden shadow-lg bg-surface-container">
                <SmartImage
                  src={currentStage.image}
                  alt={currentStage.imageAlt}
                  fallbackLabel={currentStage.imageTitle}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-inverse-surface/85 to-transparent p-5 text-on-primary">
                  <span className="text-[0.75rem] uppercase tracking-widest text-secondary-fixed font-bold block">
                    {currentStage.tabLabel}
                  </span>
                  <span className="text-[1.125rem] font-semibold">{currentStage.imageTitle}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SUBJECT MATRIX & MODERN LANGUAGES SHOWCASE */}
      <section id="academic-matrix" className="w-full bg-surface-container-low py-12 text-on-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mb-8">
            <span className="text-[0.75rem] uppercase tracking-widest text-secondary font-bold block mb-1">
              Curricular Breadth
            </span>
            <h2 className="font-display-serif text-[2rem] text-primary tracking-tight font-semibold">
              The KDIS Academic Matrix &amp; Diplomatic Languages
            </h2>
            <p className="text-[1rem] text-on-surface-variant mt-2 leading-relaxed">
              Designed specifically to prepare future ambassadors, researchers, and global leaders
              through uncompromising standards across core sciences, advanced computation, and five
              modern international languages.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Sciences */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[24px]">science</span>
                </div>
                <h3 className="text-[1.125rem] font-bold text-on-surface mb-2">
                  Core Experimental Sciences
                </h3>
                <p className="text-[0.875rem] text-on-surface-variant mb-4 leading-relaxed">
                  Laboratory-first pedagogy adhering strictly to Cambridge international syllabi.
                  Practical examinations carried out in four purpose-built analytical labs.
                </p>
                <ul className="space-y-2 text-[0.875rem] text-on-surface">
                  <li>· Cambridge IGCSE &amp; A-Level Physics</li>
                  <li>· Inorganic &amp; Organic Chemistry</li>
                  <li>· Molecular Biology &amp; Genetics</li>
                  <li>· Environmental Management</li>
                </ul>
              </div>
              <div className="mt-5 pt-3 border-t border-outline-variant/30 flex items-center justify-between">
                <span className="text-[0.75rem] uppercase tracking-wider text-on-surface-variant font-bold">
                  100% Practical Labs
                </span>
                <span className="material-symbols-outlined text-primary text-[20px]">biotech</span>
              </div>
            </div>

            {/* Modern Foreign Languages */}
            <div className="bg-primary text-on-primary p-6 rounded-xl shadow-md flex flex-col justify-between relative overflow-hidden">
              <div className="absolute -right-6 -bottom-6 w-36 h-36 rounded-full bg-primary-container/30 pointer-events-none" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-secondary-fixed/20 text-secondary-fixed flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[24px]">translate</span>
                </div>
                <span className="text-[0.75rem] uppercase tracking-widest text-secondary-fixed font-bold block mb-1">
                  Diplomatic Core
                </span>
                <h3 className="text-[1.125rem] font-bold text-on-primary mb-2">
                  Modern Foreign Languages
                </h3>
                <p className="text-[0.875rem] text-primary-fixed-dim mb-4 leading-relaxed">
                  Every student masters at least two modern languages alongside English, preparing
                  them for diplomatic missions, global NGO leadership, and multi-country careers.
                </p>
                <div className="grid grid-cols-2 gap-2 text-[0.875rem]">
                  <div className="p-2.5 rounded bg-primary-container/50">
                    <span className="font-bold block">French</span>
                    <span className="text-xs opacity-80">DELF / IGCSE</span>
                  </div>
                  <div className="p-2.5 rounded bg-primary-container/50">
                    <span className="font-bold block">Mandarin</span>
                    <span className="text-xs opacity-80">HSK / Cambridge</span>
                  </div>
                  <div className="p-2.5 rounded bg-primary-container/50">
                    <span className="font-bold block">Arabic</span>
                    <span className="text-xs opacity-80">Diplomatic Track</span>
                  </div>
                  <div className="p-2.5 rounded bg-primary-container/50">
                    <span className="font-bold block">German</span>
                    <span className="text-xs opacity-80">Goethe Partner</span>
                  </div>
                </div>
              </div>
              <div className="mt-5 pt-3 border-t border-on-primary/15 flex items-center justify-between text-secondary-fixed relative z-10">
                <span className="text-[0.75rem] uppercase tracking-wider font-bold">
                  Multilingual Certificate
                </span>
                <span className="material-symbols-outlined text-[20px]">public</span>
              </div>
            </div>

            {/* Mathematics */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-full bg-secondary/10 text-secondary flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[24px]">functions</span>
                </div>
                <h3 className="text-[1.125rem] font-bold text-on-surface mb-2">
                  Mathematics &amp; Computation
                </h3>
                <p className="text-[0.875rem] text-on-surface-variant mb-4 leading-relaxed">
                  From Singapore Mathematics mastery in primary years through to Further
                  Mathematics, Mechanics, and Statistics at A-Level.
                </p>
                <ul className="space-y-2 text-[0.875rem] text-on-surface">
                  <li>· Pure Mathematics 1, 2, 3</li>
                  <li>· Cambridge Additional Mathematics</li>
                  <li>· Mechanics &amp; Probability Theory</li>
                  <li>· Algorithmic Discrete Mathematics</li>
                </ul>
              </div>
              <div className="mt-5 pt-3 border-t border-outline-variant/30 flex items-center justify-between">
                <span className="text-[0.75rem] uppercase tracking-wider text-on-surface-variant font-bold">
                  National Math Olympiad Host
                </span>
                <span className="material-symbols-outlined text-secondary text-[20px]">
                  calculate
                </span>
              </div>
            </div>

            {/* Humanities */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-full bg-tertiary-container/20 text-tertiary flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[24px]">menu_book</span>
                </div>
                <h3 className="text-[1.125rem] font-bold text-on-surface mb-2">
                  Humanities &amp; Global Perspectives
                </h3>
                <p className="text-[0.875rem] text-on-surface-variant mb-4 leading-relaxed">
                  Developing persuasive oratory, nuanced geopolitical awareness, and historical
                  evidence analysis suited for future legal, governance, and diplomatic paths.
                </p>
                <ul className="space-y-2 text-[0.875rem] text-on-surface">
                  <li>· Cambridge Global Perspectives (Y7–Y13)</li>
                  <li>· Macro &amp; Micro Economics</li>
                  <li>· Twentieth Century World History</li>
                  <li>· Human &amp; Economic Geography</li>
                </ul>
              </div>
              <div className="mt-5 pt-3 border-t border-outline-variant/30 flex items-center justify-between">
                <span className="text-[0.75rem] uppercase tracking-wider text-on-surface-variant font-bold">
                  UN Mock Delegations
                </span>
                <span className="material-symbols-outlined text-primary text-[20px]">forum</span>
              </div>
            </div>

            {/* Creative Arts */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-full bg-primary-container/10 text-primary-container flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[24px]">palette</span>
                </div>
                <h3 className="text-[1.125rem] font-bold text-on-surface mb-2">
                  Creative Arts, Drama &amp; Orchestra
                </h3>
                <p className="text-[0.875rem] text-on-surface-variant mb-4 leading-relaxed">
                  Cultivating the expressive voice through classical instrumentation, choral
                  discipline, dramatic production, and fine art studio masterclasses.
                </p>
                <ul className="space-y-2 text-[0.875rem] text-on-surface">
                  <li>· Cambridge IGCSE Art &amp; Design</li>
                  <li>· ABRSM Graded Instrumental Music</li>
                  <li>· KDIS Symphonic Ensemble &amp; Brass Band</li>
                  <li>· Dramatic Arts &amp; Theatrical Stagecraft</li>
                </ul>
              </div>
              <div className="mt-5 pt-3 border-t border-outline-variant/30 flex items-center justify-between">
                <span className="text-[0.75rem] uppercase tracking-wider text-on-surface-variant font-bold">
                  Annual Gala Showcases
                </span>
                <span className="material-symbols-outlined text-secondary text-[20px]">
                  music_note
                </span>
              </div>
            </div>

            {/* Computer Science */}
            <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-[24px]">terminal</span>
                </div>
                <h3 className="text-[1.125rem] font-bold text-on-surface mb-2">
                  Computer Science &amp; Systems
                </h3>
                <p className="text-[0.875rem] text-on-surface-variant mb-4 leading-relaxed">
                  Deep foundational fluency in software engineering, algorithmic logic, and
                  artificial intelligence safety starting in primary years.
                </p>
                <ul className="space-y-2 text-[0.875rem] text-on-surface">
                  <li>· Python &amp; Java Programming (IGCSE/A-Level)</li>
                  <li>· Data Structures &amp; Relational Databases</li>
                  <li>· Computer Networks &amp; Cybersecurity Basics</li>
                  <li>· Autonomous Robotics Architecture</li>
                </ul>
              </div>
              <div className="mt-5 pt-3 border-t border-outline-variant/30 flex items-center justify-between">
                <span className="text-[0.75rem] uppercase tracking-wider text-on-surface-variant font-bold">
                  Apple Distinguished Pathway
                </span>
                <span className="material-symbols-outlined text-primary text-[20px]">memory</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STEM, ROBOTICS & DIGITAL LAB FEATURE BLOCK */}
      <section
        id="stem-innovation"
        className="w-full bg-inverse-surface text-on-primary py-12 md:py-16 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-2 text-secondary-fixed text-[0.75rem] uppercase tracking-widest font-bold">
                  <span className="material-symbols-outlined text-[16px]">
                    precision_manufacturing
                  </span>
                  Innovation Centre of Excellence
                </span>
                <h2 className="font-display-serif text-[2.25rem] md:text-[2.5rem] text-on-primary tracking-tight leading-tight font-semibold">
                  Pan African Robotics Competition (PARC)
                </h2>
                <p className="text-[1.05rem] text-surface-variant leading-relaxed">
                  At KDIS, technological literacy is treated as a fundamental modern language.
                  Our scholars take part in the Pan African Robotics Competition (PARC),
                  applying robotics, AI-assisted data modelling, and engineering design to
                  real African challenges.
                </p>
              </div>

              <p className="text-[1rem] text-surface-variant/90 leading-relaxed">
                The Pan-African Robotics Competition (PARC) is Africa’s premier annual robotics and
                STEM championship, bringing together middle school, high school, university, and
                young professional teams from over 35 countries. Participants design, build, and
                program autonomous robots, drones, and AI systems to solve real-world continental
                challenges—fostering hands-on engineering skills, regional collaboration, and the
                next generation of African tech leaders.
              </p>

              {/* Metric Counters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 tabular-nums">
                <div className="p-3.5 rounded bg-surface-container-highest/10">
                  <span className="font-display-serif text-[2rem] text-secondary-fixed font-bold block leading-none mb-1">
                    100%
                  </span>
                  <span className="text-[0.7rem] text-surface-variant uppercase tracking-wider font-semibold">
                    Computer Literacy
                  </span>
                </div>
                <div className="p-3.5 rounded bg-surface-container-highest/10">
                  <span className="font-display-serif text-[2rem] text-secondary-fixed font-bold block leading-none mb-1">
                    1:1
                  </span>
                  <span className="text-[0.7rem] text-surface-variant uppercase tracking-wider font-semibold">
                    iPad &amp; MacBook
                  </span>
                </div>
                <div className="p-3.5 rounded bg-surface-container-highest/10">
                  <span className="font-display-serif text-[2rem] text-secondary-fixed font-bold block leading-none mb-1">
                    4
                  </span>
                  <span className="text-[0.7rem] text-surface-variant uppercase tracking-wider font-semibold">
                    Advanced Labs
                  </span>
                </div>
                <div className="p-3.5 rounded bg-surface-container-highest/10">
                  <span className="font-display-serif text-[2rem] text-secondary-fixed font-bold block leading-none mb-1">
                    1st
                  </span>
                  <span className="text-[0.7rem] text-surface-variant uppercase tracking-wider font-semibold">
                    Robotics 2024
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(PageRoute.CampusLife, { galleryFilter: 'stem' })
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-on-primary text-[0.875rem] uppercase tracking-wider font-bold hover:bg-primary-container transition-colors shadow-lg cursor-pointer"
                >
                  Explore STEM &amp; Co-Curricular →
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative w-full h-[420px] rounded-xl overflow-hidden shadow-2xl bg-surface-container-highest">
                <video
                  src="/parc-video.mp4"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-label="Pan African Robotics Competition highlights"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-transparent to-transparent flex flex-col justify-end p-6 text-on-primary">
                  <span className="text-[0.75rem] uppercase tracking-widest text-secondary-fixed font-bold">
                    KDIS STEM &amp; Innovation Wing
                  </span>
                  <h4 className="text-[1.15rem] font-bold mt-1">
                    Pan African Robotics Competition (PARC)
                  </h4>
                  <p className="text-[0.875rem] text-surface-variant mt-1">
                    Open to Junior &amp; Senior Engineering Fellows
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HIGHER EDUCATION & UNIVERSITY DESTINATIONS */}
      <section id="destinations" className="w-full bg-surface-container-lowest py-12 text-on-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="text-[0.75rem] uppercase tracking-widest text-secondary font-bold block mb-1">
                  Global Pathways
                </span>
                <h2 className="font-display-serif text-[2rem] text-primary tracking-tight font-semibold">
                  Destinations of Distinction
                </h2>
                <p className="text-[1rem] text-on-surface-variant mt-2">
                  KDIS graduates consistently gain unconditional entry into the world&apos;s most
                  prestigious institutions, supported by personalized UCAS and Common Application
                  admissions advisors.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {[
                  { name: 'Oxford', country: 'United Kingdom', icon: 'school', accent: 'primary' },
                  {
                    name: 'Cambridge',
                    country: 'United Kingdom',
                    icon: 'account_balance',
                    accent: 'primary',
                  },
                  {
                    name: 'Imperial College',
                    country: 'London',
                    icon: 'biotech',
                    accent: 'primary',
                  },
                  { name: 'Harvard', country: 'United States', icon: 'domain', accent: 'primary' },
                  {
                    name: 'Toronto',
                    country: 'Canada',
                    icon: 'workspace_premium',
                    accent: 'secondary',
                  },
                  {
                    name: 'Cape Town',
                    country: 'South Africa',
                    icon: 'history_edu',
                    accent: 'secondary',
                  },
                  {
                    name: 'Nairobi',
                    country: 'Kenya',
                    icon: 'military_tech',
                    accent: 'secondary',
                  },
                  {
                    name: 'Melbourne',
                    country: 'Australia',
                    icon: 'explore',
                    accent: 'secondary',
                  },
                ].map((uni) => (
                  <div
                    key={uni.name}
                    className="p-4 rounded bg-surface-container-low text-center flex flex-col items-center justify-center"
                  >
                    <span
                      className={`material-symbols-outlined mb-1 ${
                        uni.accent === 'primary' ? 'text-primary' : 'text-secondary'
                      }`}
                    >
                      {uni.icon}
                    </span>
                    <span className="text-[0.875rem] font-bold text-on-surface">{uni.name}</span>
                    <span className="text-xs text-on-surface-variant">{uni.country}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-[0.875rem] text-on-surface-variant tabular-nums">
                <span className="flex items-center gap-1 font-bold text-primary">
                  <span className="material-symbols-outlined text-[18px]">verified</span>
                  100% University Matriculation
                </span>
                <span className="opacity-30">•</span>
                <span>$2.4M+ Academic Scholarships Awarded 2024</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-surface-container-low p-6 md:p-8 rounded-xl shadow-sm">
                <span className="material-symbols-outlined text-secondary text-[40px] opacity-40 mb-2 block">
                  format_quote
                </span>
                <p className="font-display-serif text-[1.35rem] italic text-on-surface leading-snug">
                  “Our commitment is never generic. Each student receives an individualized
                  university blueprint starting from Year 10, calibrating Cambridge subject choices,
                  mock interviews, and personal statements to the exacting criteria of Oxbridge, Ivy
                  League, and regional African flagships.”
                </p>
                <div className="mt-5 pt-4 border-t border-outline-variant/30 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold shrink-0">
                    EV
                  </div>
                  <div>
                    <h4 className="text-[1.05rem] font-bold text-primary">
                      Dr. Eleanor Vance, PhD
                    </h4>
                    <p className="text-[0.75rem] text-on-surface-variant uppercase tracking-wider font-semibold">
                      Dean of Global University Placement &amp; UCAS Fellow
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ACADEMIC CTA STRIP */}
      <section className="w-full bg-primary text-on-primary py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-[1.25rem] text-on-primary font-bold">
              Begin Your Scholar’s Cambridge Journey
            </h3>
            <p className="text-[0.875rem] text-primary-fixed-dim">
              Book a confidential consultation with our Director of Academic Curriculum.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onNavigate(PageRoute.Admissions, { sectionId: 'visit-form' })
              }
              className="px-5 py-3 rounded-full bg-surface-container-lowest text-primary text-[0.875rem] uppercase tracking-wider font-bold shadow hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-colors cursor-pointer whitespace-nowrap"
            >
              Apply Online 2025/26
            </button>
            <button
              type="button"
              onClick={() => onOpenModal({ kind: 'prospectus' })}
              className="px-5 py-3 rounded-full border border-on-primary/30 text-on-primary text-[0.875rem] uppercase tracking-wider font-bold hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap"
            >
              Download Curriculum Guide
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
