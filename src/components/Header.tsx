import React, { useState } from 'react';
import { KDIS_IMAGES } from '../data/kdisData';
import { ModalType, NavigationOptions, PageRoute } from '../types';
import { SmartImage } from './SmartImage';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, options?: NavigationOptions) => void;
  onOpenModal: (modal: ModalType) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, onOpenModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [utilityOpen, setUtilityOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent,
    page: PageRoute,
    options?: NavigationOptions
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setUtilityOpen(false);
    onNavigate(page, options);
  };

  const navLinkClass = (isActive: boolean) =>
    `h-full flex items-center text-[0.875rem] leading-[1.2] font-semibold uppercase tracking-wider transition-colors border-b-2 whitespace-nowrap shrink-0 ${
      isActive
        ? 'text-primary font-bold border-primary'
        : 'text-on-surface-variant hover:text-primary border-transparent'
    }`;

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* Top Utility Bar */}
      <div className="h-10 bg-inverse-surface text-on-primary border-b border-outline/20">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between text-[0.75rem] font-bold tracking-wider">
          {/* Quick Finder Dropdown */}
          <div className="relative utility-group flex items-center h-full">
            <button
              type="button"
              onClick={() => setUtilityOpen((prev) => !prev)}
              aria-expanded={utilityOpen}
              className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-highest/20 hover:bg-surface-container-highest/30 text-on-primary transition-all duration-200 border border-outline-variant/30 whitespace-nowrap"
            >
              <span>I am looking for...</span>
              <span className="material-symbols-outlined text-[16px]">expand_more</span>
            </button>
            <div
              className={`utility-dropdown absolute top-full left-0 mt-1 w-64 bg-surface-container-lowest text-on-surface rounded shadow-md border border-outline-variant py-2 z-50 ${
                utilityOpen ? '!opacity-100 !visible !pointer-events-auto !translate-y-0' : ''
              }`}
            >
              <a
                href="#academic"
                onClick={(e) => handleLinkClick(e, PageRoute.Academic)}
                className="block px-4 py-2 text-[0.875rem] font-normal hover:bg-surface-container-low hover:text-primary transition-colors"
              >
                Cambridge Curriculum
              </a>
              <a
                href="#fee-calculator"
                onClick={(e) =>
                  handleLinkClick(e, PageRoute.Admissions, { sectionId: 'fee-calculator' })
                }
                className="block px-4 py-2 text-[0.875rem] font-normal hover:bg-surface-container-low hover:text-primary transition-colors"
              >
                Term Fees in UGX/USD
              </a>
              <a
                href="#boarding"
                onClick={(e) =>
                  handleLinkClick(e, PageRoute.CampusLife, { galleryFilter: 'boarding' })
                }
                className="block px-4 py-2 text-[0.875rem] font-normal hover:bg-surface-container-low hover:text-primary transition-colors"
              >
                Boarding Life
              </a>
              <a
                href="#visit-form"
                onClick={(e) =>
                  handleLinkClick(e, PageRoute.Admissions, { sectionId: 'visit-form' })
                }
                className="block px-4 py-2 text-[0.875rem] font-normal hover:bg-surface-container-low hover:text-primary transition-colors"
              >
                Book a Campus Tour
              </a>
              <button
                type="button"
                onClick={() => {
                  setUtilityOpen(false);
                  onOpenModal({ kind: 'news' });
                }}
                className="w-full text-left block px-4 py-2 text-[0.875rem] font-normal hover:bg-surface-container-low hover:text-primary transition-colors"
              >
                Term Dates
              </button>
            </div>
          </div>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-6 tracking-wider uppercase text-on-primary/90">
              <a
                href="#admissions"
                onClick={(e) => handleLinkClick(e, PageRoute.Admissions)}
                className="hover:text-secondary-fixed transition-colors whitespace-nowrap"
              >
                Admissions Welcome
              </a>
              <a
                href="#visit-form"
                onClick={(e) =>
                  handleLinkClick(e, PageRoute.Admissions, { sectionId: 'visit-form' })
                }
                className="hover:text-secondary-fixed transition-colors whitespace-nowrap"
              >
                Visit Us
              </a>
              <button
                type="button"
                onClick={() => onOpenModal({ kind: 'careers' })}
                className="hover:text-secondary-fixed transition-colors uppercase tracking-wider font-bold whitespace-nowrap cursor-pointer"
              >
                Work at KDIS
              </button>
              <button
                type="button"
                onClick={() => onOpenModal({ kind: 'portal' })}
                className="hover:text-secondary-fixed transition-colors uppercase tracking-wider font-bold whitespace-nowrap cursor-pointer"
              >
                Parent Portal
              </button>
              <a
                href="#visit-form"
                onClick={(e) =>
                  handleLinkClick(e, PageRoute.Admissions, { sectionId: 'visit-form' })
                }
                className="hover:text-secondary-fixed transition-colors whitespace-nowrap"
              >
                Contact Us
              </a>
            </div>
            <div className="h-4 w-px bg-outline/30 hidden md:block" />
            <button
              type="button"
              onClick={() => onOpenModal({ kind: 'search' })}
              aria-label="Search KDIS"
              className="p-1 text-on-primary hover:text-secondary-fixed transition-colors flex items-center justify-center cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">search</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="h-[84px] bg-surface-container-lowest border-b border-outline-variant/60 shadow-[0_1px_8px_rgba(24,26,31,0.05)]">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between gap-4">
          {/* Crest & Institutional Identity */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, PageRoute.Homepage)}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <SmartImage
              src={KDIS_IMAGES.crest}
              alt="KDIS Crest Logo"
              fallbackLabel="KDIS"
              fallbackIcon="shield"
              className="h-14 w-14 object-contain shrink-0"
            />
            <div className="flex flex-col">
              <span className="text-[1.1rem] xl:text-[1.25rem] font-bold text-primary group-hover:text-primary-container transition-colors tracking-tight leading-tight whitespace-nowrap">
                Kampala Diplomatic International School
              </span>
              <span className="text-[0.7rem] text-on-surface-variant uppercase tracking-widest font-bold">
                Plot 3540 Magambo Road, Kampala
              </span>
            </div>
          </a>

          {/* Desktop Mega-Menu Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6 h-full">
            {/* About Us */}
            <div className="nav-item-group h-full flex items-center">
              <a
                href="#about"
                onClick={(e) => handleLinkClick(e, PageRoute.Homepage)}
                className={navLinkClass(currentPage === PageRoute.Homepage)}
              >
                About Us
              </a>
              <div className="mega-menu absolute left-0 top-[124px] w-full bg-surface-container-lowest border-b border-outline-variant shadow-lg py-10 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-4 gap-8">
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      Governance &amp; Heritage
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <a
                          href="#welcome"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Homepage, { sectionId: 'head-welcome' })
                          }
                          className="hover:text-primary block"
                        >
                          Our Ethos &amp; Mission
                        </a>
                      </li>
                      <li>
                        <a
                          href="#accreditation"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Homepage, { sectionId: 'accreditations' })
                          }
                          className="hover:text-primary block"
                        >
                          Board of Governors
                        </a>
                      </li>
                      <li>
                        <a
                          href="#welcome"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Homepage, { sectionId: 'head-welcome' })
                          }
                          className="hover:text-primary block"
                        >
                          Leadership Team
                        </a>
                      </li>
                      <li>
                        <a
                          href="#voices"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Homepage, { sectionId: 'voices-of-kdis' })
                          }
                          className="hover:text-primary block"
                        >
                          Diplomatic Advisory Council
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      Kampala Campus
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <a
                          href="#eyfs"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Academic, { academicStage: 0 })
                          }
                          className="hover:text-primary block"
                        >
                          Early Years &amp; Junior Wing
                        </a>
                      </li>
                      <li>
                        <a
                          href="#igcse"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Academic, { academicStage: 2 })
                          }
                          className="hover:text-primary block"
                        >
                          Secondary &amp; Sixth Form Wing
                        </a>
                      </li>
                      <li>
                        <a
                          href="#routine"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.CampusLife, {
                              sectionId: 'daily-routines',
                            })
                          }
                          className="hover:text-primary block"
                        >
                          Diplomatic Shuttle Service
                        </a>
                      </li>
                      <li>
                        <a
                          href="#routine"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.CampusLife, {
                              sectionId: 'daily-routines',
                            })
                          }
                          className="hover:text-primary block"
                        >
                          Campus Security Protocols
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      Accreditation &amp; Trust
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <a
                          href="#accreditation"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Homepage, { sectionId: 'accreditations' })
                          }
                          className="hover:text-primary block"
                        >
                          Cambridge International Centre
                        </a>
                      </li>
                      <li>
                        <a
                          href="#destinations"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Academic, { sectionId: 'destinations' })
                          }
                          className="hover:text-primary block"
                        >
                          Global University Destinations
                        </a>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => onOpenModal({ kind: 'policy', policyKey: 'safeguarding' })}
                          className="hover:text-primary block text-left"
                        >
                          Safeguarding Charter
                        </button>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-surface-container-low p-4 rounded border border-outline-variant">
                    <span className="text-[0.75rem] uppercase tracking-widest text-secondary font-bold block mb-1">
                      Private Campus Tour
                    </span>
                    <h5 className="text-[1.15rem] font-bold text-on-surface mb-2">
                      Plot 3540 Magambo Road
                    </h5>
                    <p className="text-[0.875rem] text-on-surface-variant mb-3">
                      Experience our world-class educational spaces designed for global diplomats and
                      academic leaders.
                    </p>
                    <a
                      href="#visit-form"
                      onClick={(e) =>
                        handleLinkClick(e, PageRoute.Admissions, { sectionId: 'visit-form' })
                      }
                      className="inline-flex items-center gap-1 text-[0.875rem] text-primary font-bold hover:underline"
                    >
                      Book Private Visit →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Admissions */}
            <div className="nav-item-group h-full flex items-center">
              <a
                href="#admissions"
                onClick={(e) => handleLinkClick(e, PageRoute.Admissions)}
                className={navLinkClass(currentPage === PageRoute.Admissions)}
              >
                Admissions
              </a>
              <div className="mega-menu absolute left-0 top-[124px] w-full bg-surface-container-lowest border-b border-outline-variant shadow-lg py-10 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-4 gap-8">
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      Admissions Journey
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <a
                          href="#admissions"
                          onClick={(e) => handleLinkClick(e, PageRoute.Admissions)}
                          className="hover:text-primary block"
                        >
                          Apply for 2025/2026
                        </a>
                      </li>
                      <li>
                        <a
                          href="#timeline"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Admissions, { sectionId: 'timeline' })
                          }
                          className="hover:text-primary block"
                        >
                          Admissions Timeline
                        </a>
                      </li>
                      <li>
                        <a
                          href="#faqs"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Admissions, { sectionId: 'faqs' })
                          }
                          className="hover:text-primary block"
                        >
                          Diplomatic Liaison Desk
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      Fees &amp; Scholarships
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <a
                          href="#fee-calculator"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Admissions, {
                              sectionId: 'fee-calculator',
                            })
                          }
                          className="hover:text-primary block"
                        >
                          Interactive Fee Calculator
                        </a>
                      </li>
                      <li>
                        <a
                          href="#fee-calculator"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Admissions, {
                              sectionId: 'fee-calculator',
                            })
                          }
                          className="hover:text-primary block"
                        >
                          UGX &amp; USD Fee Structure
                        </a>
                      </li>
                      <li>
                        <a
                          href="#destinations"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Academic, { sectionId: 'destinations' })
                          }
                          className="hover:text-primary block"
                        >
                          Academic Scholarships
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      Prospectus &amp; Visits
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <a
                          href="#visit-form"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Admissions, { sectionId: 'visit-form' })
                          }
                          className="hover:text-primary block"
                        >
                          Book a Campus Tour
                        </a>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => onOpenModal({ kind: 'virtual-tour' })}
                          className="hover:text-primary block text-left"
                        >
                          Virtual Guided Tour
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => onOpenModal({ kind: 'prospectus' })}
                          className="hover:text-primary block text-left"
                        >
                          Download Prospectus
                        </button>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-surface-container-low p-4 rounded border border-outline-variant">
                    <span className="text-[0.75rem] uppercase tracking-widest text-primary font-bold block mb-1">
                      Enrolment Open
                    </span>
                    <h5 className="text-[1.15rem] font-bold text-on-surface mb-2">
                      Calculate 2025/2026 Tuition
                    </h5>
                    <p className="text-[0.875rem] text-on-surface-variant mb-3">
                      Instant itemised quotes for day, weekly, and full boarding in UGX or USD.
                    </p>
                    <a
                      href="#fee-calculator"
                      onClick={(e) =>
                        handleLinkClick(e, PageRoute.Admissions, { sectionId: 'fee-calculator' })
                      }
                      className="inline-flex items-center gap-1 text-[0.875rem] text-primary font-bold hover:underline"
                    >
                      Launch Fee Calculator →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Academic */}
            <div className="nav-item-group h-full flex items-center">
              <a
                href="#academic"
                onClick={(e) => handleLinkClick(e, PageRoute.Academic)}
                className={navLinkClass(currentPage === PageRoute.Academic)}
              >
                Academic
              </a>
              <div className="mega-menu absolute left-0 top-[124px] w-full bg-surface-container-lowest border-b border-outline-variant shadow-lg py-10 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-4 gap-8">
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      Curriculum Stages
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <a
                          href="#eyfs"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Academic, { academicStage: 0 })
                          }
                          className="hover:text-primary block"
                        >
                          Early Years Foundation (Ages 3–5)
                        </a>
                      </li>
                      <li>
                        <a
                          href="#primary"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Academic, { academicStage: 1 })
                          }
                          className="hover:text-primary block"
                        >
                          Cambridge Primary (Checkpoint)
                        </a>
                      </li>
                      <li>
                        <a
                          href="#igcse"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Academic, { academicStage: 2 })
                          }
                          className="hover:text-primary block"
                        >
                          Secondary &amp; Cambridge IGCSE
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      Senior &amp; Sixth Form
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <a
                          href="#sixthform"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Academic, { academicStage: 3 })
                          }
                          className="hover:text-primary block"
                        >
                          Cambridge International A-Levels
                        </a>
                      </li>
                      <li>
                        <a
                          href="#destinations"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Academic, { sectionId: 'destinations' })
                          }
                          className="hover:text-primary block"
                        >
                          University Placement &amp; UCAS
                        </a>
                      </li>
                      <li>
                        <a
                          href="#academic-matrix"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Academic, {
                              sectionId: 'academic-matrix',
                            })
                          }
                          className="hover:text-primary block"
                        >
                          Diplomatic Languages Matrix
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      STEM &amp; Innovation
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <a
                          href="#stem"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Academic, {
                              sectionId: 'stem-innovation',
                            })
                          }
                          className="hover:text-primary block"
                        >
                          Robotics &amp; AI Research Wing
                        </a>
                      </li>
                      <li>
                        <a
                          href="#academic-matrix"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Academic, {
                              sectionId: 'academic-matrix',
                            })
                          }
                          className="hover:text-primary block"
                        >
                          Advanced Science Laboratories
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-surface-container-low p-4 rounded border border-outline-variant">
                    <span className="text-[0.75rem] uppercase tracking-widest text-secondary font-bold block mb-1">
                      Academic Standards
                    </span>
                    <h5 className="text-[1.15rem] font-bold text-on-surface mb-2">
                      100% University Admission
                    </h5>
                    <p className="text-[0.875rem] text-on-surface-variant mb-3">
                      Our graduates consistently secure placements at Oxford, Cambridge, and Russell
                      Group universities.
                    </p>
                    <a
                      href="#destinations"
                      onClick={(e) =>
                        handleLinkClick(e, PageRoute.Academic, { sectionId: 'destinations' })
                      }
                      className="inline-flex items-center gap-1 text-[0.875rem] text-primary font-bold hover:underline"
                    >
                      View Academic Results →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Pastoral & Boarding */}
            <div className="nav-item-group h-full flex items-center">
              <a
                href="#boarding"
                onClick={(e) =>
                  handleLinkClick(e, PageRoute.CampusLife, { galleryFilter: 'boarding' })
                }
                className={navLinkClass(currentPage === PageRoute.CampusLife)}
              >
                Pastoral &amp; Boarding
              </a>
              <div className="mega-menu absolute left-0 top-[124px] w-full bg-surface-container-lowest border-b border-outline-variant shadow-lg py-10 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-4 gap-8">
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      Pastoral Framework
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <a
                          href="#pastoral"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.CampusLife, {
                              sectionId: 'pastoral-pillars',
                            })
                          }
                          className="hover:text-primary block"
                        >
                          House System &amp; Mentorship
                        </a>
                      </li>
                      <li>
                        <a
                          href="#routines"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.CampusLife, {
                              sectionId: 'daily-routines',
                            })
                          }
                          className="hover:text-primary block"
                        >
                          Health Centre &amp; Well-being
                        </a>
                      </li>
                      <li>
                        <a
                          href="#pastoral"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.CampusLife, {
                              sectionId: 'pastoral-pillars',
                            })
                          }
                          className="hover:text-primary block"
                        >
                          Nutritious Global Dining
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      Boarding Residences
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <a
                          href="#boarding"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.CampusLife, { galleryFilter: 'boarding' })
                          }
                          className="hover:text-primary block"
                        >
                          KDIS Executive Boarding
                        </a>
                      </li>
                      <li>
                        <a
                          href="#routines"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.CampusLife, {
                              sectionId: 'daily-routines',
                            })
                          }
                          className="hover:text-primary block"
                        >
                          Day vs Full Boarding Routines
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      Student Services
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <a
                          href="#faqs"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Admissions, { sectionId: 'faqs' })
                          }
                          className="hover:text-primary block"
                        >
                          Diplomatic Liaison Protocol
                        </a>
                      </li>
                      <li>
                        <a
                          href="#faqs"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Admissions, { sectionId: 'faqs' })
                          }
                          className="hover:text-primary block"
                        >
                          Escorted Diplomatic Shuttle
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-surface-container-low p-4 rounded border border-outline-variant">
                    <span className="text-[0.75rem] uppercase tracking-widest text-primary font-bold block mb-1">
                      Home from Home
                    </span>
                    <h5 className="text-[1.15rem] font-bold text-on-surface mb-2">
                      On-Campus Residence
                    </h5>
                    <p className="text-[0.875rem] text-on-surface-variant mb-3">
                      Safe, secure, and nurturing residential houses with panoramic views of
                      Kampala.
                    </p>
                    <a
                      href="#boarding"
                      onClick={(e) =>
                        handleLinkClick(e, PageRoute.CampusLife, { galleryFilter: 'boarding' })
                      }
                      className="inline-flex items-center gap-1 text-[0.875rem] text-primary font-bold hover:underline"
                    >
                      Explore Boarding Life →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Co-curricular & STEM */}
            <div className="nav-item-group h-full flex items-center">
              <a
                href="#cocurricular"
                onClick={(e) =>
                  handleLinkClick(e, PageRoute.CampusLife, { galleryFilter: 'all' })
                }
                className={navLinkClass(false)}
              >
                Co-curricular &amp; STEM
              </a>
              <div className="mega-menu absolute left-0 top-[124px] w-full bg-surface-container-lowest border-b border-outline-variant shadow-lg py-10 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-4 gap-8">
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      STEM &amp; Innovation
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <a
                          href="#stem"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Academic, {
                              sectionId: 'stem-innovation',
                            })
                          }
                          className="hover:text-primary block"
                        >
                          FIRST LEGO Robotics League
                        </a>
                      </li>
                      <li>
                        <a
                          href="#mun"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.CampusLife, { galleryFilter: 'stem' })
                          }
                          className="hover:text-primary block"
                        >
                          Model United Nations (MUN)
                        </a>
                      </li>
                      <li>
                        <a
                          href="#env"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.CampusLife, { galleryFilter: 'stem' })
                          }
                          className="hover:text-primary block"
                        >
                          Environmental Conservation Club
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      Arts &amp; Expression
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <a
                          href="#arts"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.CampusLife, { galleryFilter: 'arts' })
                          }
                          className="hover:text-primary block"
                        >
                          Symphonic Orchestra &amp; Choir
                        </a>
                      </li>
                      <li>
                        <a
                          href="#theatre"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.CampusLife, { galleryFilter: 'arts' })
                          }
                          className="hover:text-primary block"
                        >
                          Black Box Theatre &amp; Drama
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      Athletics &amp; Aquatics
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <a
                          href="#pool"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.CampusLife, { galleryFilter: 'sports' })
                          }
                          className="hover:text-primary block"
                        >
                          25m Heated Swimming Pool
                        </a>
                      </li>
                      <li>
                        <a
                          href="#courts"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.CampusLife, { galleryFilter: 'sports' })
                          }
                          className="hover:text-primary block"
                        >
                          Basketball &amp; Tennis Academies
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-surface-container-low p-4 rounded border border-outline-variant">
                    <span className="text-[0.75rem] uppercase tracking-widest text-secondary font-bold block mb-1">
                      Holistic Growth
                    </span>
                    <h5 className="text-[1.15rem] font-bold text-on-surface mb-2">
                      24+ Co-curricular Clubs
                    </h5>
                    <p className="text-[0.875rem] text-on-surface-variant mb-3">
                      Balancing academic prestige with leadership, creativity, and athletic grit.
                    </p>
                    <a
                      href="#cocurricular"
                      onClick={(e) =>
                        handleLinkClick(e, PageRoute.CampusLife, { galleryFilter: 'all' })
                      }
                      className="inline-flex items-center gap-1 text-[0.875rem] text-primary font-bold hover:underline"
                    >
                      Discover Activities →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* What's On */}
            <div className="nav-item-group h-full flex items-center">
              <a
                href="#news"
                onClick={(e) =>
                  handleLinkClick(e, PageRoute.Homepage, { sectionId: 'campus-dispatch' })
                }
                className={navLinkClass(false)}
              >
                What&apos;s On
              </a>
              <div className="mega-menu absolute left-0 top-[124px] w-full bg-surface-container-lowest border-b border-outline-variant shadow-lg py-10 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-4 gap-8">
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      Institutional News
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <button
                          type="button"
                          onClick={() => onOpenModal({ kind: 'news' })}
                          className="hover:text-primary block text-left"
                        >
                          Campus Dispatch Gazette
                        </button>
                      </li>
                      <li>
                        <a
                          href="#campus-dispatch"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Homepage, { sectionId: 'campus-dispatch' })
                          }
                          className="hover:text-primary block"
                        >
                          Academic Honours Roll
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      Calendar &amp; Fixtures
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <button
                          type="button"
                          onClick={() => onOpenModal({ kind: 'news' })}
                          className="hover:text-primary block text-left"
                        >
                          Term Dates 2025/2026
                        </button>
                      </li>
                      <li>
                        <a
                          href="#campus-dispatch"
                          onClick={(e) =>
                            handleLinkClick(e, PageRoute.Homepage, { sectionId: 'campus-dispatch' })
                          }
                          className="hover:text-primary block"
                        >
                          MUN &amp; Robotics Events
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[1.125rem] font-semibold text-primary mb-2 border-b border-outline-variant pb-1">
                      Publications
                    </h4>
                    <ul className="space-y-2 text-[0.875rem] text-on-surface-variant">
                      <li>
                        <button
                          type="button"
                          onClick={() => onOpenModal({ kind: 'prospectus' })}
                          className="hover:text-primary block text-left"
                        >
                          2025/2026 School Prospectus
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          onClick={() => onOpenModal({ kind: 'news' })}
                          className="hover:text-primary block text-left"
                        >
                          The Kampala Diplomat Review
                        </button>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-surface-container-low p-4 rounded border border-outline-variant">
                    <span className="text-[0.75rem] uppercase tracking-widest text-primary font-bold block mb-1">
                      Upcoming Event
                    </span>
                    <h5 className="text-[1.15rem] font-bold text-on-surface mb-2">
                      Annual Diplomatic Gala
                    </h5>
                    <p className="text-[0.875rem] text-on-surface-variant mb-3">
                      Celebrating multinational scholarship with foreign missions and regional
                      partners.
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenModal({ kind: 'news', dispatchId: 'mun-gala-2025' })}
                      className="inline-flex items-center gap-1 text-[0.875rem] text-primary font-bold hover:underline"
                    >
                      Event Details →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </nav>

          {/* Right CTA & Portal / Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#visit-form"
              onClick={(e) =>
                handleLinkClick(e, PageRoute.Admissions, { sectionId: 'visit-form' })
              }
              className="hidden sm:inline-flex items-center px-4 py-2.5 rounded-full bg-primary-container text-on-primary text-[0.875rem] font-semibold hover:bg-primary focus:outline-none focus:ring-2 focus:ring-secondary-fixed transition-all duration-200 tracking-wide uppercase shadow-sm whitespace-nowrap"
            >
              Book a Visit
            </a>
            <button
              type="button"
              onClick={() => onOpenModal({ kind: 'portal' })}
              aria-label="Open Parent Portal"
              className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary-container transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">person</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden w-9 h-9 rounded border border-outline-variant flex items-center justify-center text-primary hover:bg-surface-container-low"
            >
              <span className="material-symbols-outlined text-[22px]">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-lowest border-b border-outline-variant shadow-xl px-6 py-4 space-y-3 max-h-[75vh] overflow-y-auto">
          <div className="grid grid-cols-1 gap-2">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, PageRoute.Homepage)}
              className={`px-3 py-2.5 rounded font-semibold text-sm uppercase tracking-wider ${
                currentPage === PageRoute.Homepage
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface hover:bg-surface-container-low'
              }`}
            >
              About Us &amp; Home
            </a>
            <a
              href="#admissions"
              onClick={(e) => handleLinkClick(e, PageRoute.Admissions)}
              className={`px-3 py-2.5 rounded font-semibold text-sm uppercase tracking-wider ${
                currentPage === PageRoute.Admissions
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface hover:bg-surface-container-low'
              }`}
            >
              Admissions &amp; Fee Calculator
            </a>
            <a
              href="#academic"
              onClick={(e) => handleLinkClick(e, PageRoute.Academic)}
              className={`px-3 py-2.5 rounded font-semibold text-sm uppercase tracking-wider ${
                currentPage === PageRoute.Academic
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface hover:bg-surface-container-low'
              }`}
            >
              Academic Curriculum &amp; STEM
            </a>
            <a
              href="#campus-life"
              onClick={(e) => handleLinkClick(e, PageRoute.CampusLife)}
              className={`px-3 py-2.5 rounded font-semibold text-sm uppercase tracking-wider ${
                currentPage === PageRoute.CampusLife
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface hover:bg-surface-container-low'
              }`}
            >
              Pastoral, Boarding &amp; Co-Curricular
            </a>
          </div>
          <div className="pt-2 border-t border-outline-variant/40 flex flex-wrap gap-2">
            <a
              href="#visit-form"
              onClick={(e) =>
                handleLinkClick(e, PageRoute.Admissions, { sectionId: 'visit-form' })
              }
              className="flex-1 text-center px-4 py-2.5 rounded-full bg-primary text-on-primary text-xs font-bold uppercase tracking-wider"
            >
              Book a Visit
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal({ kind: 'prospectus' });
              }}
              className="flex-1 text-center px-4 py-2.5 rounded-full border border-primary text-primary text-xs font-bold uppercase tracking-wider"
            >
              Prospectus
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
