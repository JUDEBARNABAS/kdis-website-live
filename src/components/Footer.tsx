import React from 'react';
import { KDIS_IMAGES } from '../data/kdisData';
import { ModalType, NavigationOptions, PageRoute } from '../types';
import { SmartImage } from './SmartImage';

interface FooterProps {
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
  onOpenModal: (modal: ModalType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenModal }) => {
  const go = (e: React.MouseEvent, page: PageRoute, options?: NavigationOptions) => {
    e.preventDefault();
    onNavigate(page, options);
  };

  return (
    <footer className="w-full bg-inverse-surface text-on-primary">
      {/* Crimson Pre-Footer CTA Strip */}
      <div className="bg-primary-container text-on-primary py-6 px-6 border-b border-outline/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-display-serif text-[1.75rem] md:text-[2rem] font-semibold leading-tight tracking-tight">
              Ready to experience Kampala Diplomatic International School?
            </h3>
            <p className="text-[1rem] text-on-primary-container mt-1">
              Schedule an exclusive campus tour at Plot 3540 Magambo Road or receive our academic
              prospectus directly.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#visit-form"
              onClick={(e) => go(e, PageRoute.Admissions, { sectionId: 'visit-form' })}
              className="px-5 py-3 rounded-full bg-surface-container-lowest text-primary text-[0.875rem] uppercase tracking-wider hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-all duration-200 font-bold shadow-sm whitespace-nowrap"
            >
              Book a Visit
            </a>
            <button
              type="button"
              onClick={() => onOpenModal({ kind: 'prospectus' })}
              className="px-5 py-3 rounded-full border border-secondary-fixed text-on-primary text-[0.875rem] uppercase tracking-wider hover:bg-secondary-fixed/20 transition-all duration-200 font-bold whitespace-nowrap cursor-pointer"
            >
              Download Prospectus
            </button>
          </div>
        </div>
      </div>

      {/* Main 4-Column Institutional Footer */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <SmartImage
                src={KDIS_IMAGES.crest}
                alt="KDIS Crest Logo"
                fallbackLabel="KDIS"
                fallbackIcon="shield"
                className="h-12 w-12 object-contain rounded-md bg-surface-container-lowest/95 p-0.5 shrink-0"
              />
              <div className="flex flex-col">
                <span className="text-[1.125rem] tracking-tight font-bold">KDIS</span>
                <span className="text-[0.75rem] text-outline-variant tracking-wider uppercase">
                  Kampala, Uganda
                </span>
              </div>
            </div>
            <div className="pt-1">
              <span className="block text-[0.7rem] uppercase tracking-widest text-outline-variant font-bold">
                School Motto
              </span>
              <p className="font-display-serif text-[1.25rem] italic text-secondary-fixed py-1">
                “Ad Gloriam Dei, Et Spes Futurae”
              </p>
            </div>
            <p className="text-[0.875rem] text-surface-variant/80 leading-relaxed">
              Academic prestige serving diplomatic missions, international families, and global
              scholars across East Africa from Early Years through Sixth Form.
            </p>
          </div>

          {/* Admissions & Visits Column */}
          <div>
            <h4 className="text-secondary-fixed font-bold mb-4 uppercase tracking-wider text-[0.875rem]">
              Admissions &amp; Visits
            </h4>
            <ul className="space-y-2 text-[0.875rem] text-surface-variant/80">
              <li>
                <a
                  href="#admissions"
                  onClick={(e) => go(e, PageRoute.Admissions)}
                  className="hover:text-secondary-fixed transition-colors block"
                >
                  Apply for 2025/2026 Academic Year
                </a>
              </li>
              <li>
                <a
                  href="#fee-calculator"
                  onClick={(e) => go(e, PageRoute.Admissions, { sectionId: 'fee-calculator' })}
                  className="hover:text-secondary-fixed transition-colors block"
                >
                  Term Fees in UGX &amp; USD
                </a>
              </li>
              <li>
                <a
                  href="#fee-calculator"
                  onClick={(e) => go(e, PageRoute.Admissions, { sectionId: 'fee-calculator' })}
                  className="hover:text-secondary-fixed transition-colors block"
                >
                  Interactive Fee Calculator
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ kind: 'virtual-tour' })}
                  className="hover:text-secondary-fixed transition-colors block text-left cursor-pointer"
                >
                  Virtual Campus Tour
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenModal({ kind: 'news' })}
                  className="hover:text-secondary-fixed transition-colors block text-left cursor-pointer"
                >
                  Term Dates &amp; Calendar
                </button>
              </li>
              <li>
                <a
                  href="#destinations"
                  onClick={(e) => go(e, PageRoute.Academic, { sectionId: 'destinations' })}
                  className="hover:text-secondary-fixed transition-colors block"
                >
                  Scholarship Programme
                </a>
              </li>
            </ul>
          </div>

          {/* Academic Excellence Column */}
          <div>
            <h4 className="text-secondary-fixed font-bold mb-4 uppercase tracking-wider text-[0.875rem]">
              Academic Excellence
            </h4>
            <ul className="space-y-2 text-[0.875rem] text-surface-variant/80">
              <li>
                <a
                  href="#eyfs"
                  onClick={(e) => go(e, PageRoute.Academic, { academicStage: 0 })}
                  className="hover:text-secondary-fixed transition-colors block"
                >
                  Cambridge Early Years Foundation
                </a>
              </li>
              <li>
                <a
                  href="#primary"
                  onClick={(e) => go(e, PageRoute.Academic, { academicStage: 1 })}
                  className="hover:text-secondary-fixed transition-colors block"
                >
                  Cambridge Primary (Checkpoint)
                </a>
              </li>
              <li>
                <a
                  href="#igcse"
                  onClick={(e) => go(e, PageRoute.Academic, { academicStage: 2 })}
                  className="hover:text-secondary-fixed transition-colors block"
                >
                  Cambridge Lower Secondary
                </a>
              </li>
              <li>
                <a
                  href="#igcse"
                  onClick={(e) => go(e, PageRoute.Academic, { academicStage: 2 })}
                  className="hover:text-secondary-fixed transition-colors block"
                >
                  Cambridge IGCSE Curriculum
                </a>
              </li>
              <li>
                <a
                  href="#sixthform"
                  onClick={(e) => go(e, PageRoute.Academic, { academicStage: 3 })}
                  className="hover:text-secondary-fixed transition-colors block"
                >
                  Cambridge International A-Levels
                </a>
              </li>
              <li>
                <a
                  href="#stem"
                  onClick={(e) => go(e, PageRoute.Academic, { sectionId: 'stem-innovation' })}
                  className="hover:text-secondary-fixed transition-colors block"
                >
                  STEM &amp; Robotics Research Lab
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Accreditation Column */}
          <div>
            <h4 className="text-secondary-fixed font-bold mb-4 uppercase tracking-wider text-[0.875rem]">
              Contact &amp; Accreditation
            </h4>
            <div className="space-y-3 text-[0.875rem] text-surface-variant/80">
              <p>
                <span className="block text-xs uppercase tracking-wider text-outline-variant font-bold">
                  Campus Address
                </span>
                Plot 3540 Magambo Road
                <br />
                P.O. Box 36382, Kampala
              </p>
              <p>
                <span className="block text-xs uppercase tracking-wider text-outline-variant font-bold">
                  Telephone
                </span>
                +256 393 102 586
              </p>
              <p>
                <span className="block text-xs uppercase tracking-wider text-outline-variant font-bold">
                  Diplomatic Enquiries
                </span>
                admissions@kdis.ac.ug
              </p>
              <div className="pt-2 border-t border-outline/30">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary-fixed text-[20px]">
                    verified
                  </span>
                  <span className="text-[0.75rem] font-bold uppercase tracking-wide text-on-primary">
                    Cambridge Assessment International Education Registered Centre
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Policies */}
        <div className="mt-12 pt-6 border-t border-outline/20 flex flex-col md:flex-row items-center justify-between text-[0.875rem] text-surface-variant/60 gap-4">
          <p>© 2025 Kampala Diplomatic International School. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenModal({ kind: 'policy', policyKey: 'privacy' })}
              className="hover:text-secondary-fixed transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => onOpenModal({ kind: 'policy', policyKey: 'safeguarding' })}
              className="hover:text-secondary-fixed transition-colors cursor-pointer"
            >
              Safeguarding Statement
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => onOpenModal({ kind: 'policy', policyKey: 'enrolment' })}
              className="hover:text-secondary-fixed transition-colors cursor-pointer"
            >
              Terms of Enrolment
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => onOpenModal({ kind: 'policy', policyKey: 'whistleblowing' })}
              className="hover:text-secondary-fixed transition-colors cursor-pointer"
            >
              Whistleblowing Charter
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
