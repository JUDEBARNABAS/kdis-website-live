import React, { useMemo, useState } from 'react';
import {
  CAMPUS_ACTIVITIES,
  GLOBAL_SEARCH_INDEX,
  KDIS_IMAGES,
  NEWS_DISPATCHES,
  TERM_DATES_2025,
} from '../data/kdisData';
import { ModalType, NavigationOptions, PageRoute } from '../types';
import { SmartImage } from './SmartImage';

interface ModalsProps {
  modal: ModalType;
  onClose: () => void;
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
}

const POLICY_CONTENT: Record<
  'privacy' | 'safeguarding' | 'enrolment' | 'whistleblowing',
  { title: string; subtitle: string; body: string[] }
> = {
  privacy: {
    title: 'Data Protection & Diplomatic Privacy Policy',
    subtitle: 'Kampala Diplomatic International School · Uganda Data Protection & Privacy Act',
    body: [
      'KDIS processes admissions transcripts, diplomatic accreditation letters, medical records, and parent contact details solely for educational administration, student safeguarding, and statutory compliance.',
      'Access to student records is strictly limited to authorised academic leadership, pastoral nurses, and designated diplomatic liaison officers. No student data is ever shared with third-party marketers.',
    ],
  },
  safeguarding: {
    title: 'Child Safeguarding & Safer Recruitment Charter',
    subtitle: 'Aligned with UK Keeping Children Safe in Education & International Taskforce Standards',
    body: [
      'Every member of KDIS faculty, boarding staff, and transit personnel undergoes enhanced international criminal background checks, diplomatic reference verification, and annual Level 2 Safeguarding certification.',
      'Our Plot 3540 Magambo Road campus enforces biometric access gates, 24/7 security monitoring, and confidential student reporting channels led by our Designated Safeguarding Lead.',
    ],
  },
  enrolment: {
    title: 'Terms of Enrolment & Diplomatic Billing Protocol',
    subtitle: 'Academic Year 2025/2026 · Bursary & Registrar Desk',
    body: [
      'Tuition and boarding fees are payable termly in UGX or USD prior to the opening week of Michaelmas, Lent, and Trinity terms. Direct mission billing is supported upon submission of an embassy guarantee letter.',
      'One full term’s written notice is required prior to diplomatic reassignment withdrawal; emergency diplomatic redeployment waivers apply with official mission transfer orders.',
    ],
  },
  whistleblowing: {
    title: 'Institutional Integrity & Whistleblowing Charter',
    subtitle: 'Board of Governors Ethics & Compliance Committee',
    body: [
      'KDIS upholds the highest standards of institutional transparency, academic honesty, and financial governance across our Kampala campus.',
      'Parents, students, and faculty may raise protected disclosures directly with the Chair of the Board of Governors without fear of reprisal.',
    ],
  },
};

const VIRTUAL_TOUR_STOPS = [
  {
    name: 'KDIS Main Campus · Plot 3540 Magambo Road',
    campus: 'Senior & Sixth Form Wing · Years 7–13',
    description:
      'Panoramic campus featuring four analytical science laboratories, the Sixth Form Executive Study Lounge, and the 220-seat Black Box Theatre.',
    image: KDIS_IMAGES.heroCampus,
  },
  {
    name: 'Early Years & Junior Sanctuary',
    campus: 'Early Years & Primary Wing · Ages 3–11',
    description:
      'Botanical garden learning ateliers for Reggio-inspired Early Years discovery, Primary Checkpoint laboratories, and on-campus residential boarding suites.',
    image: KDIS_IMAGES.stageEyfs,
  },
  {
    name: 'Pan African Robotics Competition (PARC) Innovation Pavilion',
    campus: 'KDIS STEM & Innovation Wing',
    description:
      'Competition-grade robotics testing arena, 3D rapid prototyping bay, and Apple-equipped software engineering labs.',
    image: KDIS_IMAGES.roboticsLab,
  },
  {
    name: '25m Heated Aquatics & Athletics Complex',
    campus: 'Campus Sports Grounds · Magambo Road',
    description:
      'FINA-dimension heated 25-metre competition pool alongside floodlit all-weather basketball and lawn tennis courts.',
    image: KDIS_IMAGES.campusPool,
  },
];

export const Modals: React.FC<ModalsProps> = ({ modal, onClose, onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [portalEmail, setPortalEmail] = useState('');
  const [portalCode, setPortalCode] = useState('');
  const [portalSubmitted, setPortalSubmitted] = useState(false);
  const [tourStopIndex, setTourStopIndex] = useState(0);
  const [selectedDispatchId, setSelectedDispatchId] = useState<string | null>(null);
  const [prospectusDownloaded, setProspectusDownloaded] = useState(false);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return GLOBAL_SEARCH_INDEX.slice(0, 6);
    return GLOBAL_SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  if (modal.kind === 'none') return null;

  const handleDownloadProspectusText = () => {
    const summary = [
      'KAMPALA DIPLOMATIC INTERNATIONAL SCHOOL (KDIS)',
      '2025/2026 Institutional Prospectus & Academic Overview',
      'Motto: "Ad Gloriam Dei, Et Spes Futurae"',
      '',
      'CAMPUS ADDRESS:',
      'Plot 3540 Magambo Road, P.O. Box 36382, Kampala, Uganda',
      '- Early Years Foundation (Ages 3-5), Cambridge Primary (Ages 5-11), Lower Secondary & IGCSE (Ages 11-16), Sixth Form A-Levels (Ages 16-18), and On-Campus Executive Boarding',
      '',
      'ANNUAL TUITION OVERVIEW (UGX / USD @ 3,750 UGX):',
      '- Early Years (Ages 3-5): UGX 18,000,000 base tuition',
      '- Cambridge Primary (Years 1-6): UGX 27,600,000 base tuition',
      '- Lower Secondary & IGCSE (Years 7-11): UGX 36,000,000 base tuition',
      '- Sixth Form / A-Levels (Years 12-13): UGX 42,000,000 base tuition',
      '',
      'DIPLOMATIC ADMISSIONS DESK:',
      'Email: admissions@kdis.ac.ug',
      'Tel: +256 393 102 586',
    ].join('\n');

    const blob = new Blob([summary], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'KDIS_Prospectus_2025_2026.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setProspectusDownloaded(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-inverse-surface/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-surface-container-lowest text-on-surface rounded-xl shadow-2xl border border-outline-variant max-w-2xl w-full max-h-[88vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* SEARCH MODAL */}
        {modal.kind === 'search' && (
          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-outline-variant/50 pb-4">
              <div>
                <span className="text-[0.75rem] uppercase tracking-widest text-secondary font-bold block">
                  KDIS Directory
                </span>
                <h3 className="font-display-serif text-2xl font-bold text-primary">
                  Search Curriculum, Fees &amp; Campus Life
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center text-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline">
                search
              </span>
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Cambridge IGCSE, UGX fees, Executive Boarding, Robotics..."
                className="w-full pl-11 pr-4 py-3 rounded-lg bg-surface-container-low border border-outline-variant focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              />
            </div>
            <div className="space-y-2">
              {searchResults.length === 0 ? (
                <p className="text-sm text-on-surface-variant py-6 text-center">
                  No matching entries found for &ldquo;{searchQuery}&rdquo;. Try &ldquo;Cambridge&rdquo;,
                  &ldquo;Boarding&rdquo;, or &ldquo;Fees&rdquo;.
                </p>
              ) : (
                searchResults.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate(item.route, {
                        sectionId: item.sectionId,
                        academicStage: item.academicStage,
                        galleryFilter: item.galleryFilter,
                      });
                    }}
                    className="w-full text-left p-3.5 rounded-lg bg-surface-container-low hover:bg-primary-fixed/30 transition-colors flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div>
                      <span className="text-[0.7rem] uppercase tracking-wider font-bold text-secondary">
                        {item.category}
                      </span>
                      <p className="font-bold text-on-surface text-sm mt-0.5">{item.title}</p>
                      <p className="text-xs text-on-surface-variant mt-0.5">{item.subtitle}</p>
                    </div>
                    <span className="material-symbols-outlined text-primary shrink-0">
                      arrow_forward
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
        )}

        {/* PARENT PORTAL MODAL */}
        {modal.kind === 'portal' && (
          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-outline-variant/50 pb-4">
              <div>
                <span className="text-[0.75rem] uppercase tracking-widest text-secondary font-bold block">
                  Diplomatic Family Access
                </span>
                <h3 className="font-display-serif text-2xl font-bold text-primary">
                  KDIS Parent &amp; Envoy Portal
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close portal"
                className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            {portalSubmitted ? (
              <div className="p-5 rounded-lg bg-surface-container-low border border-outline-variant space-y-3">
                <div className="flex items-center gap-2 text-primary font-bold">
                  <span className="material-symbols-outlined">verified_user</span>
                  <span>Access Request Sent to Registrar</span>
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  A secure SSO activation link for <strong>{portalEmail}</strong> has been queued
                  with the KDIS Academic Registry. New families receive portal credentials upon
                  confirmation of enrolment.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPortalSubmitted(false);
                    onClose();
                  }}
                  className="px-5 py-2.5 rounded-full bg-primary text-on-primary text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  Return to Site
                </button>
              </div>
            ) : (
              <form
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  setPortalSubmitted(true);
                }}
              >
                <p className="text-sm text-on-surface-variant">
                  Sign in with your registered parent email and family reference code to view
                  Cambridge Checkpoint reports, shuttle GPS alerts, and termly fee statements.
                </p>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-on-surface-variant mb-1">
                    Registered Parent / Mission Email
                  </label>
                  <input
                    type="email"
                    required
                    value={portalEmail}
                    onChange={(e) => setPortalEmail(e.target.value)}
                    placeholder="parent@embassy.org"
                    className="w-full p-2.5 rounded border border-outline-variant bg-surface-container-lowest text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-on-surface-variant mb-1">
                    Family Reference Code
                  </label>
                  <input
                    type="text"
                    required
                    value={portalCode}
                    onChange={(e) => setPortalCode(e.target.value)}
                    placeholder="e.g. KDIS-2025-408"
                    className="w-full p-2.5 rounded border border-outline-variant bg-surface-container-lowest text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="flex items-center justify-between pt-2 gap-3">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-primary text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-primary-container transition-colors cursor-pointer"
                  >
                    Request Portal Access
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate(PageRoute.Admissions, { sectionId: 'visit-form' });
                    }}
                    className="text-xs font-bold text-primary hover:underline cursor-pointer"
                  >
                    Prospective Family? Book a Tour →
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* PROSPECTUS MODAL */}
        {modal.kind === 'prospectus' && (
          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-outline-variant/50 pb-4">
              <div>
                <span className="text-[0.75rem] uppercase tracking-widest text-secondary font-bold block">
                  2025/2026 Admissions Pack
                </span>
                <h3 className="font-display-serif text-2xl font-bold text-primary">
                  KDIS Official Prospectus &amp; Fee Guide
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close prospectus"
                className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface-container-low p-4 rounded-lg">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
                  Academic Continuum
                </p>
                <p className="text-sm text-on-surface-variant">
                  Early Years (3–5), Cambridge Primary Checkpoint (5–11), IGCSE (11–16), and Sixth
                  Form A-Levels (16–18).
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-secondary mb-1">
                  Diplomatic Provision
                </p>
                <p className="text-sm text-on-surface-variant">
                  Direct embassy billing in UGX or USD, rolling mid-term integration, and on-campus
                  full or weekly boarding at Plot 3540 Magambo Road.
                </p>
              </div>
            </div>
            {prospectusDownloaded && (
              <div className="p-3 rounded bg-secondary-fixed/40 text-on-secondary-fixed text-xs font-semibold flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">check_circle</span>
                <span>
                  KDIS_Prospectus_2025_2026.txt downloaded. Use our interactive calculator for custom
                  family quotes.
                </span>
              </div>
            )}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={handleDownloadProspectusText}
                className="px-5 py-3 rounded-full bg-primary text-on-primary text-xs font-bold uppercase tracking-wider hover:bg-primary-container transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">download</span>
                <span>Download Prospectus Summary</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate(PageRoute.Admissions, { sectionId: 'fee-calculator' });
                }}
                className="px-5 py-3 rounded-full border border-primary text-primary text-xs font-bold uppercase tracking-wider hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                Open Fee Calculator
              </button>
            </div>
          </div>
        )}

        {/* NEWS & TERM DATES MODAL */}
        {modal.kind === 'news' && (
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-outline-variant/50 pb-4">
              <div>
                <span className="text-[0.75rem] uppercase tracking-widest text-secondary font-bold block">
                  What&apos;s On at KDIS
                </span>
                <h3 className="font-display-serif text-2xl font-bold text-primary">
                  Campus Dispatch &amp; Term Calendar
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close news"
                className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {(() => {
              const activeId = selectedDispatchId ?? modal.dispatchId;
              const activeDispatch = NEWS_DISPATCHES.find((d) => d.id === activeId);
              if (activeDispatch) {
                return (
                  <div className="space-y-4">
                    <button
                      type="button"
                      onClick={() => setSelectedDispatchId(null)}
                      className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      ← All Dispatches &amp; Term Dates
                    </button>
                    <div className="h-52 rounded-lg overflow-hidden">
                      {activeDispatch.video ? (
                        <video
                          src={activeDispatch.video}
                          controls
                          autoPlay
                          muted
                          loop
                          playsInline
                          aria-label={activeDispatch.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <SmartImage
                          src={activeDispatch.image}
                          alt={activeDispatch.imageAlt}
                          fallbackLabel={activeDispatch.category}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <p className="text-xs uppercase tracking-widest text-secondary font-bold">
                      {activeDispatch.category} · {activeDispatch.dateLocation}
                    </p>
                    <h4 className="font-display-serif text-xl font-bold text-on-surface">
                      {activeDispatch.title}
                    </h4>
                    <div className="space-y-3 text-sm text-on-surface-variant leading-relaxed">
                      {activeDispatch.fullText.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <>
                  <div className="space-y-3">
                    <h4 className="text-xs uppercase tracking-widest font-bold text-primary">
                      Recent Campus Dispatches
                    </h4>
                    {NEWS_DISPATCHES.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedDispatchId(item.id)}
                        className="w-full text-left p-4 rounded-lg bg-surface-container-low hover:bg-primary-fixed/25 transition-colors flex items-start justify-between gap-4 cursor-pointer"
                      >
                        <div>
                          <span className="text-[0.7rem] uppercase tracking-wider font-bold text-secondary">
                            {item.category} · {item.dateLocation}
                          </span>
                          <p className="font-bold text-on-surface text-sm mt-1">{item.title}</p>
                        </div>
                        <span className="material-symbols-outlined text-primary shrink-0 mt-1">
                          arrow_forward
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="space-y-3 pt-2 border-t border-outline-variant/40">
                    <h4 className="text-xs uppercase tracking-widest font-bold text-primary">
                      Academic Term Dates (2025–2026)
                    </h4>
                    <div className="space-y-2">
                      {TERM_DATES_2025.map((t) => (
                        <div key={t.term} className="p-3.5 rounded-lg bg-surface-container-low">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-bold text-sm text-on-surface">{t.term}</span>
                            <span className="text-xs font-bold text-primary tabular-nums">
                              {t.dates}
                            </span>
                          </div>
                          <p className="text-xs text-on-surface-variant mt-1">{t.highlights}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        )}

        {/* VIRTUAL 360 TOUR MODAL */}
        {modal.kind === 'virtual-tour' && (
          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-outline-variant/50 pb-4">
              <div>
                <span className="text-[0.75rem] uppercase tracking-widest text-secondary font-bold block">
                  Plot 3540 Magambo Road · Kampala Exploration
                </span>
                <h3 className="font-display-serif text-2xl font-bold text-primary">
                  Virtual Campus Walkthrough
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close virtual tour"
                className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden bg-surface-container">
              <SmartImage
                src={VIRTUAL_TOUR_STOPS[tourStopIndex].image}
                alt={VIRTUAL_TOUR_STOPS[tourStopIndex].name}
                fallbackLabel={VIRTUAL_TOUR_STOPS[tourStopIndex].name}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-inverse-surface/90 to-transparent p-4 text-on-primary">
                <span className="text-[0.7rem] uppercase tracking-widest text-secondary-fixed font-bold block">
                  {VIRTUAL_TOUR_STOPS[tourStopIndex].campus}
                </span>
                <p className="font-bold text-base">{VIRTUAL_TOUR_STOPS[tourStopIndex].name}</p>
              </div>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {VIRTUAL_TOUR_STOPS[tourStopIndex].description}
            </p>
            <div className="flex flex-wrap gap-2">
              {VIRTUAL_TOUR_STOPS.map((stop, idx) => (
                <button
                  key={stop.name}
                  type="button"
                  onClick={() => setTourStopIndex(idx)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    tourStopIndex === idx
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-primary'
                  }`}
                >
                  0{idx + 1}. {stop.name.split(' ')[0]} {stop.name.split(' ')[1]}
                </button>
              ))}
            </div>
            <div className="pt-2 border-t border-outline-variant/40 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate(PageRoute.Admissions, { sectionId: 'visit-form' });
                }}
                className="px-5 py-2.5 rounded-full bg-primary text-on-primary text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Schedule In-Person Visit →
              </button>
            </div>
          </div>
        )}

        {/* CAREERS MODAL */}
        {modal.kind === 'careers' && (
          <div className="p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-outline-variant/50 pb-4">
              <div>
                <span className="text-[0.75rem] uppercase tracking-widest text-secondary font-bold block">
                  Faculty &amp; Pastoral Appointments
                </span>
                <h3 className="font-display-serif text-2xl font-bold text-primary">
                  Work at Kampala Diplomatic International School
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close careers"
                className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              KDIS recruits qualified Cambridge International educators, pastoral house parents, and
              STEM specialists committed to diplomatic scholarship and safeguarding excellence.
            </p>
            <div className="space-y-2.5">
              {[
                {
                  role: 'Senior Teacher of Cambridge A-Level Physics & Robotics',
                  campus: 'Plot 3540 Magambo Road · Full-Time',
                },
                {
                  role: 'Early Years Atelier Lead (Montessori / Reggio)',
                  campus: 'Plot 3540 Magambo Road · Full-Time',
                },
                {
                  role: 'Assistant House Parent (Resident Pastoral Fellow)',
                  campus: 'On-Campus Residence · Residential',
                },
              ].map((job) => (
                <div
                  key={job.role}
                  className="p-4 rounded-lg bg-surface-container-low flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-bold text-sm text-on-surface">{job.role}</p>
                    <p className="text-xs text-on-surface-variant mt-0.5">{job.campus}</p>
                  </div>
                  <span className="text-xs font-bold text-primary uppercase tracking-wider shrink-0">
                    August 2025
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs text-on-surface-variant">
              Send curriculum vitae and two safeguarding references to{' '}
              <strong className="text-primary">hr@kdis.ac.ug</strong>.
            </p>
          </div>
        )}

        {/* POLICY MODAL */}
        {modal.kind === 'policy' && (
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-outline-variant/50 pb-4">
              <div>
                <span className="text-[0.75rem] uppercase tracking-widest text-secondary font-bold block">
                  Governance &amp; Compliance
                </span>
                <h3 className="font-display-serif text-2xl font-bold text-primary">
                  {POLICY_CONTENT[modal.policyKey].title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close policy"
                className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
            <p className="text-xs uppercase tracking-wider font-bold text-on-surface-variant">
              {POLICY_CONTENT[modal.policyKey].subtitle}
            </p>
            <div className="space-y-3 text-sm text-on-surface-variant leading-relaxed">
              {POLICY_CONTENT[modal.policyKey].body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        )}

        {/* ACTIVITY DETAIL MODAL */}
        {modal.kind === 'activity' &&
          (() => {
            const activity = CAMPUS_ACTIVITIES.find((a) => a.id === modal.activityId);
            if (!activity) return null;
            return (
              <div className="p-6 space-y-5">
                <div className="flex items-center justify-between border-b border-outline-variant/50 pb-4">
                  <div>
                    <span className="text-[0.75rem] uppercase tracking-widest text-secondary font-bold block">
                      {activity.kicker}
                    </span>
                    <h3 className="font-display-serif text-2xl font-bold text-primary">
                      {activity.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close activity details"
                    className="w-9 h-9 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]">close</span>
                  </button>
                </div>
                <div className="h-56 rounded-lg overflow-hidden">
                  <SmartImage
                    src={activity.image}
                    alt={activity.imageAlt}
                    fallbackLabel={activity.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {activity.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-surface-container-low p-4 rounded-lg text-sm">
                  <div>
                    <span className="text-xs uppercase tracking-wider text-on-surface-variant font-bold block">
                      Weekly Schedule
                    </span>
                    <span className="font-semibold text-on-surface">{activity.schedule}</span>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-on-surface-variant font-bold block">
                      Faculty / Coach Lead
                    </span>
                    <span className="font-semibold text-on-surface">{activity.leadCoach}</span>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-on-surface-variant font-bold block">
                      Campus Venue
                    </span>
                    <span className="font-semibold text-on-surface">{activity.location}</span>
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider text-on-surface-variant font-bold block">
                      Eligibility
                    </span>
                    <span className="font-semibold text-primary">{activity.eligibility}</span>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate(PageRoute.Admissions, { sectionId: 'visit-form' });
                    }}
                    className="px-5 py-2.5 rounded-full bg-primary text-on-primary text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Enquire About Co-Curriculars →
                  </button>
                </div>
              </div>
            );
          })()}
      </div>
    </div>
  );
};
