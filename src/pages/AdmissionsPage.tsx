import React, { useState } from 'react';
import { FEE_FX_RATE, FEE_STAGES, KDIS_IMAGES } from '../data/kdisData';
import { CurrencyCode, FeeStageKey, NavigationOptions, PageRoute } from '../types';
import { SmartImage } from '../components/SmartImage';

interface AdmissionsPageProps {
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
}

const ADMISSIONS_FAQS = [
  {
    question: 'How does KDIS handle mid-term transfers for diplomatic and expat families?',
    answer:
      'We understand diplomatic relocations rarely align perfectly with the academic calendar. KDIS operates a rolling mid-term admissions pathway with personalized bridging classes for mathematics, languages, and sciences to ensure frictionless integration into Cambridge Checkpoint, IGCSE, or A-Level cohorts.',
  },
  {
    question: 'Do you accept embassy direct billing and corporate education allowances?',
    answer:
      'Yes. Our Bursary Desk holds active corporate invoicing protocols with dozens of Foreign Missions, United Nations agencies (UNHCR, UNDP, WFP), EU Delegations, and multinational organizations in Kampala. Invoices can be furnished in USD or UGX with verified diplomatic documentation.',
  },
  {
    question:
      'What school bus and transport routes cover Kampala (Kololo, Nakasero, Muyenga, Naguru)?',
    answer:
      'Our secure, GPS-tracked diplomatic fleet operates across all key residential diplomatic enclaves: Zone 1 (Kololo, Nakasero, Naguru), Zone 2 (Bukoto, Ntinda, Kiwatule, Mbuya), and Zone 3 (Muyenga, Munyonyo, Lubowa). Every bus is staffed with a vetted pastoral chaperone and emergency communication equipment.',
  },
  {
    question: 'What are the visa and student pass requirements for international boarders?',
    answer:
      'Our specialized Diplomatic Liaison Officer assists incoming international families with Ministry of Internal Affairs Student Passes, Special Passes, and dependant regularisations. We issue formal letters of admission and ministerial support certificates upon confirmation of enrollment.',
  },
  {
    question: 'What is the school uniform requirement and where can it be purchased?',
    answer:
      'The KDIS formal uniform features our signature crimson blazer, tailored charcoal trousers/skirts, bespoke heraldic ties, and house sportswear. Uniform packages are measured and tailored on campus through our School Shop at Plot 3540 Magambo Road prior to term commencement.',
  },
];

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({ onNavigate }) => {
  const [currency, setCurrency] = useState<CurrencyCode>('UGX');
  const [stage, setStage] = useState<FeeStageKey>('primary');
  const [isBoarding, setIsBoarding] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Tour Request Form state
  const [parentName, setParentName] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [phoneWhatsapp, setPhoneWhatsapp] = useState('');
  const [formStage, setFormStage] = useState<string>('');
  const [visitDate, setVisitDate] = useState('');
  const [residencePref, setResidencePref] = useState<'day' | 'boarding' | 'virtual'>('day');
  const [notes, setNotes] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const stageData = FEE_STAGES[stage];
  const effectiveBoarding = isBoarding && stageData.boardingSupported;
  const factor = currency === 'USD' ? 1 / FEE_FX_RATE : 1;

  const formatMoney = (amountUGX: number) => {
    const val = Math.round(amountUGX * factor);
    return currency === 'USD' ? `$ ${val.toLocaleString()}` : `UGX ${val.toLocaleString()}`;
  };

  const boardingFeeUGX = effectiveBoarding ? stageData.boarding : 0;
  const totalAnnualUGX =
    stageData.tuition + stageData.capital + stageData.dining + stageData.ict + boardingFeeUGX;
  const termlyUGX = totalAnnualUGX / 3;

  const handleLockInEnrollment = () => {
    setFormStage(stage);
    setResidencePref(effectiveBoarding ? 'boarding' : 'day');
    const formEl = document.getElementById('visit-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmitTour = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`KDIS-TR-${randomCode}`);
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. COMPACT EDITORIAL PAGE HERO */}
      <section className="relative w-full bg-primary-container overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-8 lg:py-10 flex flex-col lg:flex-row items-center justify-between gap-6 min-h-[340px]">
          <div className="w-full lg:w-3/5 text-on-primary z-10 space-y-3">
            <nav className="flex items-center gap-2 text-[0.75rem] text-secondary-fixed tracking-wider uppercase font-bold">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(PageRoute.Homepage);
                }}
                className="hover:underline"
              >
                Home
              </a>
              <span>/</span>
              <span className="text-on-primary/90 font-bold">Admissions &amp; Tuition</span>
            </nav>
            <span className="block text-secondary-fixed text-[0.75rem] uppercase tracking-widest font-bold">
              Join the KDIS Family · Enrollment 2025/2026
            </span>
            <h1 className="font-display-serif text-[2.25rem] md:text-[2.5rem] text-on-primary tracking-tight font-semibold leading-tight">
              Admissions &amp; Transparent Fee Structure
            </h1>
            <p className="text-[1.125rem] text-on-primary-container max-w-xl leading-relaxed">
              Guiding diplomatic, expatriate, and resident families through seamless international
              enrollment in Kampala.
            </p>
          </div>
          <div className="w-full lg:w-2/5 h-64 lg:h-72 relative rounded-lg shadow-md overflow-hidden bg-surface-container-high">
            <SmartImage
              src={KDIS_IMAGES.admissionsBanner}
              alt="International admissions consultation room at Kampala Diplomatic International School at Plot 3540 Magambo Road."
              fallbackLabel="KDIS Diplomatic Admissions Desk"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. 4-STEP ADMISSIONS TIMELINE */}
      <section id="timeline" className="w-full bg-surface-container-lowest py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-[0.75rem] uppercase tracking-widest text-secondary font-bold block mb-1">
                Clear Journey
              </span>
              <h2 className="font-display-serif text-[2rem] text-primary tracking-tight font-semibold">
                Four Steps to Enrollment
              </h2>
            </div>
            <p className="text-[1rem] text-on-surface-variant max-w-md">
              Structured for relocating diplomatic corps and local students alike, ensuring rapid
              evaluation and bespoke induction.
            </p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-11 left-12 right-12 h-0.5 bg-secondary-fixed-dim z-0" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {[
                {
                  num: '01',
                  step: 'Step 1',
                  title: 'Inquiry & Campus Tour',
                  body: 'Connect with our Diplomatic Admissions Liaison and visit our unified campus at Plot 3540 Magambo Road, Kampala.',
                  gold: false,
                },
                {
                  num: '02',
                  step: 'Step 2',
                  title: 'Application & Records',
                  body: "Submit past two years' academic transcripts, immunization records, passport bio-data, and confidential teacher recommendation.",
                  gold: false,
                },
                {
                  num: '03',
                  step: 'Step 3',
                  title: 'Entrance Assessment',
                  body: 'Cambridge cognitive aptitude assessment (CAT4), writing evaluation, and student interview with our Pastoral Academic Head.',
                  gold: false,
                },
                {
                  num: '04',
                  step: 'Step 4',
                  title: 'Offer & Enrollment',
                  body: 'Formal placement letter, registration deposit, uniform fitting, and student orientation welcome pack for the new academic term.',
                  gold: true,
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="flex flex-col bg-surface-container-lowest p-5 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 border border-outline-variant/25"
                >
                  <div
                    className={`w-14 h-14 rounded-full flex items-center justify-center text-[1.25rem] font-bold mb-3 shadow-sm ring-4 ring-surface-container-lowest tabular-nums ${
                      item.gold
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-primary text-on-primary'
                    }`}
                  >
                    {item.num}
                  </div>
                  <span className="text-[0.75rem] uppercase tracking-wider text-secondary font-bold mb-1">
                    {item.step}
                  </span>
                  <h3 className="text-[1.125rem] text-on-surface font-bold mb-2">{item.title}</h3>
                  <p className="text-[0.875rem] text-on-surface-variant leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE TUITION & FEE ESTIMATOR WIDGET */}
      <section id="fee-calculator" className="w-full bg-surface-container-low py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-[0.75rem] uppercase tracking-widest text-primary font-bold block mb-1">
              Clarity &amp; Predictability
            </span>
            <h2 className="font-display-serif text-[2rem] text-on-surface tracking-tight font-semibold">
              Interactive Tuition &amp; Fee Estimator
            </h2>
            <p className="text-[1rem] text-on-surface-variant mt-2">
              Calculate comprehensive academic investments across every stage at Plot 3540 Magambo
              Road. Invoicing available directly to embassies, international NGOs, and multi-currency
              accounts.
            </p>
          </div>

          <div className="bg-surface-container-lowest rounded-lg shadow-lg p-5 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Controls Column */}
            <div className="lg:col-span-7 space-y-6">
              {/* Currency Toggle */}
              <div>
                <label className="block text-[0.75rem] uppercase tracking-wider text-on-surface-variant mb-2 font-bold">
                  1. Select Settlement Currency
                </label>
                <div className="grid grid-cols-2 gap-2 p-1 bg-surface-container rounded-lg">
                  <button
                    type="button"
                    onClick={() => setCurrency('UGX')}
                    className={`py-2.5 px-4 rounded text-[0.875rem] transition-all duration-200 cursor-pointer ${
                      currency === 'UGX'
                        ? 'bg-primary text-on-primary font-bold shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface font-semibold'
                    }`}
                  >
                    UGX (Ugandan Shilling)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrency('USD')}
                    className={`py-2.5 px-4 rounded text-[0.875rem] transition-all duration-200 cursor-pointer ${
                      currency === 'USD'
                        ? 'bg-primary text-on-primary font-bold shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface font-semibold'
                    }`}
                  >
                    USD (United States Dollar)
                  </button>
                </div>
              </div>

              {/* Stage Selector */}
              <div>
                <label className="block text-[0.75rem] uppercase tracking-wider text-on-surface-variant mb-2 font-bold">
                  2. Select Academic Stage
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(Object.keys(FEE_STAGES) as FeeStageKey[]).map((key) => {
                    const item = FEE_STAGES[key];
                    const selected = stage === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setStage(key)}
                        className={`text-left p-4 rounded-lg transition-all duration-200 focus:outline-none cursor-pointer ${
                          selected
                            ? 'bg-primary text-on-primary shadow-sm'
                            : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                        }`}
                      >
                        <span
                          className={`block text-[1.1rem] font-bold ${
                            selected ? 'text-secondary-fixed' : 'text-primary'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span
                          className={`block text-[0.875rem] ${
                            selected ? 'text-on-primary-container' : 'text-on-surface-variant'
                          }`}
                        >
                          {item.ages}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Residential Status Toggle */}
              <div>
                <label className="block text-[0.75rem] uppercase tracking-wider text-on-surface-variant mb-2 font-bold">
                  3. Residential Status
                </label>
                <div className="grid grid-cols-2 gap-2 p-1 bg-surface-container rounded-lg">
                  <button
                    type="button"
                    onClick={() => setIsBoarding(false)}
                    className={`py-2.5 px-4 rounded text-[0.875rem] transition-all duration-200 cursor-pointer ${
                      !isBoarding
                        ? 'bg-primary text-on-primary font-bold shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface font-semibold'
                    }`}
                  >
                    Day Student
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsBoarding(true)}
                    className={`py-2.5 px-4 rounded text-[0.875rem] transition-all duration-200 cursor-pointer ${
                      isBoarding
                        ? 'bg-primary text-on-primary font-bold shadow-sm'
                        : 'text-on-surface-variant hover:text-on-surface font-semibold'
                    }`}
                  >
                    Full Boarding (On-Campus Residence)
                  </button>
                </div>
                {isBoarding && !stageData.boardingSupported && (
                  <p className="text-xs text-primary font-semibold mt-2">
                    Note: Full residential boarding begins in Cambridge Primary (Year 1). Early
                    Years Foundation is Day attendance only.
                  </p>
                )}
              </div>

              {/* Concession & Sibling Policy */}
              <div className="p-4 rounded-lg bg-surface-container-low text-on-surface-variant space-y-1">
                <div className="flex items-center gap-1.5 text-primary font-bold text-[0.875rem]">
                  <span className="material-symbols-outlined text-[18px]">verified</span>
                  <span>Diplomatic Missions &amp; Sibling Policy</span>
                </div>
                <p className="text-[0.875rem] text-on-surface-variant leading-relaxed">
                  Second child receives a 5% tuition reduction; third and subsequent siblings receive
                  10%. Direct bilateral embassy billing agreements require certified VAT exemption
                  letters.
                </p>
              </div>
            </div>

            {/* Breakdown Display Column */}
            <div className="lg:col-span-5 bg-surface-container-low p-6 rounded-lg flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-outline-variant/40">
                  <span className="text-[0.75rem] uppercase tracking-wider text-on-surface-variant font-bold">
                    Estimated Itemised Breakdown
                  </span>
                  <span className="text-[0.75rem] font-bold uppercase text-primary">
                    {stageData.badgeTitle}
                  </span>
                </div>

                <div className="space-y-3 mt-4 text-[0.875rem] tabular-nums">
                  <div className="flex justify-between items-center py-1">
                    <span className="text-on-surface-variant">Annual Base Tuition:</span>
                    <span className="font-bold text-on-surface">
                      {formatMoney(stageData.tuition)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-on-surface-variant">Capital Development (One-time):</span>
                    <span className="font-bold text-on-surface">
                      {formatMoney(stageData.capital)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-on-surface-variant">Dining &amp; Nutritious Lunch:</span>
                    <span className="font-bold text-on-surface">
                      {formatMoney(stageData.dining)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-on-surface-variant">ICT, Robotics &amp; Lab Surcharge:</span>
                    <span className="font-bold text-on-surface">{formatMoney(stageData.ict)}</span>
                  </div>
                  {effectiveBoarding && (
                    <div className="flex justify-between items-center py-1">
                      <span className="text-on-surface-variant">
                        Residential Care &amp; Accommodation:
                      </span>
                      <span className="font-bold text-on-surface">
                        {formatMoney(boardingFeeUGX)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Grand Totals */}
                <div className="mt-6 pt-4 bg-surface-container-lowest p-4 rounded-lg shadow-sm tabular-nums">
                  <div className="flex items-baseline justify-between mb-1 gap-2">
                    <span className="text-[0.8rem] uppercase tracking-wider text-primary font-bold">
                      Total Annual Investment
                    </span>
                    <span className="text-[1.25rem] text-primary font-bold">
                      {formatMoney(totalAnnualUGX)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between text-on-surface-variant gap-2">
                    <span className="text-[0.875rem]">Termly Installment (3 terms/yr):</span>
                    <span className="text-[1.05rem] text-secondary font-bold">
                      {formatMoney(termlyUGX)} / term
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-2 space-y-2">
                <button
                  type="button"
                  onClick={handleLockInEnrollment}
                  className="w-full block text-center py-3 rounded-full bg-primary text-on-primary text-[0.875rem] uppercase tracking-wider font-bold hover:bg-primary-container transition-colors shadow-sm cursor-pointer"
                >
                  Lock In Enrollment for 2025/2026
                </button>
                <p className="text-[11px] text-center text-on-surface-variant">
                  *Estimates exclude optional bus transit zones and external Cambridge examination
                  registration fees.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ACCORDION FAQ & DIPLOMATIC FAMILY SUPPORT */}
      <section id="faqs" className="w-full bg-surface-container-lowest py-12">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <span className="text-[0.75rem] uppercase tracking-widest text-secondary font-bold block mb-1">
              Diplomatic Protocol &amp; Care
            </span>
            <h2 className="font-display-serif text-[2rem] text-primary tracking-tight font-semibold">
              Frequently Asked Questions
            </h2>
            <p className="text-[1rem] text-on-surface-variant mt-2">
              Tailored support for international ambassadors, high commission delegations, UN
              officials, and corporate expatriates.
            </p>
          </div>

          <div className="space-y-3">
            {ADMISSIONS_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={faq.question}
                  className={`rounded-lg transition-colors duration-200 ${
                    isOpen ? 'bg-surface-container-high' : 'bg-surface-container-low'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-4 md:p-5 text-left text-[1.05rem] font-bold text-on-surface hover:text-primary cursor-pointer gap-4"
                  >
                    <span>{faq.question}</span>
                    <span className="material-symbols-outlined text-secondary text-[24px] shrink-0">
                      {isOpen ? 'remove' : 'add'}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-4 md:px-5 pb-5 text-[0.95rem] text-on-surface-variant leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. BOOK A CAMPUS VISIT INLINE FORM */}
      <section id="visit-form" className="w-full bg-surface-container-low py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-primary-fixed/20 p-5 md:p-10 rounded-xl shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Tour Info & Contact */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <span className="text-[0.75rem] uppercase tracking-widest text-primary font-bold block">
                  Exclusive Admissions Discovery
                </span>
                <h2 className="font-display-serif text-[2rem] text-primary tracking-tight font-semibold leading-tight">
                  Schedule a Private Tour or Virtual Consultation
                </h2>
                <p className="text-[1rem] text-on-surface-variant leading-relaxed">
                  We invite your family to witness our teaching laboratories, meet subject
                  department chairs, and inspect the boarding halls overlooking Kampala.
                </p>
              </div>

              <div className="p-5 bg-surface-container-lowest rounded-lg shadow-sm space-y-4">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-[24px] mt-0.5">
                    location_on
                  </span>
                  <div>
                    <p className="text-[0.875rem] font-bold text-on-surface">Campus Address</p>
                    <p className="text-[0.875rem] text-on-surface-variant">
                      Plot 3540 Magambo Road, P.O. Box 36382, Kampala
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-[24px] mt-0.5">
                    call
                  </span>
                  <div>
                    <p className="text-[0.875rem] font-bold text-on-surface">
                      Diplomatic Admissions Hotline
                    </p>
                    <p className="text-[0.875rem] text-on-surface-variant tabular-nums">
                      +256 393 102 586
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-[24px] mt-0.5">
                    mail
                  </span>
                  <div>
                    <p className="text-[0.875rem] font-bold text-on-surface">Direct Inquiry Desk</p>
                    <p className="text-[0.875rem] text-on-surface-variant">admissions@kdis.ac.ug</p>
                  </div>
                </div>
              </div>

              <p className="text-[0.75rem] text-on-surface-variant italic">
                *Virtual meetings via Microsoft Teams/Zoom readily arranged for families
                transitioning from overseas.
              </p>
            </div>

            {/* Right: Intake Form */}
            <div className="lg:col-span-7 bg-surface-container-lowest p-5 md:p-7 rounded-lg shadow-sm">
              {submittedRef ? (
                <div className="h-full flex flex-col justify-center space-y-4 py-6">
                  <div className="w-12 h-12 rounded-full bg-primary-fixed text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-[26px]">verified</span>
                  </div>
                  <div>
                    <span className="text-[0.75rem] uppercase tracking-widest text-secondary font-bold block">
                      Appointment Request Logged · Ref {submittedRef}
                    </span>
                    <h3 className="font-display-serif text-2xl font-bold text-primary mt-1">
                      Thank You, {parentName}
                    </h3>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Our Diplomatic Liaison Officer will contact you at{' '}
                    <strong>{parentEmail}</strong> and <strong>{phoneWhatsapp}</strong> within 24
                    hours to confirm your{' '}
                    {residencePref === 'virtual' ? 'virtual consultation' : 'private campus tour'}{' '}
                    on <strong>{visitDate || 'your preferred date'}</strong>.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setNotes('');
                      }}
                      className="px-5 py-2.5 rounded-full bg-primary text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-primary-container transition-colors cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSubmitTour}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-[0.75rem] uppercase tracking-wider text-on-surface-variant font-bold mb-1"
                        htmlFor="parent-name"
                      >
                        Parent / Guardian Full Name *
                      </label>
                      <input
                        id="parent-name"
                        type="text"
                        required
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder="e.g. Amb. Sarah Jenkins"
                        className="w-full p-2.5 rounded border border-outline-variant/60 bg-surface-container-lowest text-on-surface text-[0.875rem] focus:outline-none focus:ring-2 focus:ring-secondary-fixed shadow-sm"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-[0.75rem] uppercase tracking-wider text-on-surface-variant font-bold mb-1"
                        htmlFor="parent-email"
                      >
                        Official Email Address *
                      </label>
                      <input
                        id="parent-email"
                        type="email"
                        required
                        value={parentEmail}
                        onChange={(e) => setParentEmail(e.target.value)}
                        placeholder="name@diplomacy.gov or private"
                        className="w-full p-2.5 rounded border border-outline-variant/60 bg-surface-container-lowest text-on-surface text-[0.875rem] focus:outline-none focus:ring-2 focus:ring-secondary-fixed shadow-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-[0.75rem] uppercase tracking-wider text-on-surface-variant font-bold mb-1"
                        htmlFor="phone-whatsapp"
                      >
                        WhatsApp / Phone (with Country Code) *
                      </label>
                      <input
                        id="phone-whatsapp"
                        type="tel"
                        required
                        value={phoneWhatsapp}
                        onChange={(e) => setPhoneWhatsapp(e.target.value)}
                        placeholder="+256 700 000 000"
                        className="w-full p-2.5 rounded border border-outline-variant/60 bg-surface-container-lowest text-on-surface text-[0.875rem] focus:outline-none focus:ring-2 focus:ring-secondary-fixed shadow-sm"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-[0.75rem] uppercase tracking-wider text-on-surface-variant font-bold mb-1"
                        htmlFor="student-stage"
                      >
                        Academic Level of Interest *
                      </label>
                      <select
                        id="student-stage"
                        required
                        value={formStage}
                        onChange={(e) => setFormStage(e.target.value)}
                        className="w-full p-2.5 rounded border border-outline-variant/60 bg-surface-container-lowest text-on-surface text-[0.875rem] focus:outline-none focus:ring-2 focus:ring-secondary-fixed shadow-sm"
                      >
                        <option value="">Select Level</option>
                        <option value="eyfs">Early Years Foundation (Ages 3-5)</option>
                        <option value="primary">Cambridge Primary (Years 1-6)</option>
                        <option value="secondary">Lower Secondary &amp; IGCSE (Years 7-11)</option>
                        <option value="sixthform">
                          Cambridge A-Levels / Sixth Form (Years 12-13)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-[0.75rem] uppercase tracking-wider text-on-surface-variant font-bold mb-1"
                        htmlFor="visit-date"
                      >
                        Preferred Campus Visit Date *
                      </label>
                      <input
                        id="visit-date"
                        type="date"
                        required
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="w-full p-2.5 rounded border border-outline-variant/60 bg-surface-container-lowest text-on-surface text-[0.875rem] focus:outline-none focus:ring-2 focus:ring-secondary-fixed shadow-sm"
                      />
                    </div>
                    <div>
                      <label
                        className="block text-[0.75rem] uppercase tracking-wider text-on-surface-variant font-bold mb-1"
                        htmlFor="residence-preference"
                      >
                        Residential Interest *
                      </label>
                      <select
                        id="residence-preference"
                        required
                        value={residencePref}
                        onChange={(e) =>
                          setResidencePref(e.target.value as 'day' | 'boarding' | 'virtual')
                        }
                        className="w-full p-2.5 rounded border border-outline-variant/60 bg-surface-container-lowest text-on-surface text-[0.875rem] focus:outline-none focus:ring-2 focus:ring-secondary-fixed shadow-sm"
                      >
                        <option value="day">Day Student with Diplomatic Shuttle</option>
                        <option value="boarding">Full Boarding (On-Campus Residence)</option>
                        <option value="virtual">Virtual Online Consultation Only</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-[0.75rem] uppercase tracking-wider text-on-surface-variant font-bold mb-1"
                      htmlFor="affiliation-message"
                    >
                      Embassy / Corporate Affiliation &amp; Notes
                    </label>
                    <textarea
                      id="affiliation-message"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Please mention any foreign mission affiliation, special language learning requirements, or expected transfer timelines..."
                      className="w-full p-2.5 rounded border border-outline-variant/60 bg-surface-container-lowest text-on-surface text-[0.875rem] focus:outline-none focus:ring-2 focus:ring-secondary-fixed shadow-sm"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 rounded-full bg-primary text-on-primary text-[0.875rem] uppercase tracking-wider font-bold hover:bg-primary-container focus:outline-none focus:ring-4 focus:ring-secondary-fixed transition-all duration-200 shadow-md cursor-pointer"
                    >
                      Submit Tour Request
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
