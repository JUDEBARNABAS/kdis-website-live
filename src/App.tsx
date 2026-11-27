import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Modals } from './components/Modals';
import { AcademicPage } from './pages/AcademicPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { CampusLifePage } from './pages/CampusLifePage';
import { HomePage } from './pages/HomePage';
import {
  AcademicStageIndex,
  GalleryCategory,
  ModalType,
  NavigationOptions,
  PageRoute,
} from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(PageRoute.Homepage);
  const [academicStage, setAcademicStage] = useState<AcademicStageIndex>(0);
  const [galleryFilter, setGalleryFilter] = useState<GalleryCategory>('all');
  const [modal, setModal] = useState<ModalType>({ kind: 'none' });

  const handleNavigate = (page: PageRoute, options?: NavigationOptions) => {
    if (options?.academicStage !== undefined) {
      setAcademicStage(options.academicStage);
    }
    if (options?.galleryFilter !== undefined) {
      setGalleryFilter(options.galleryFilter);
    }

    setCurrentPage(page);

    if (options?.sectionId) {
      const targetId = options.sectionId;
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modal.kind !== 'none') {
        setModal({ kind: 'none' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal.kind]);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenModal={setModal}
      />

      <main className="w-full pt-[124px] flex-1 bg-surface">
        {currentPage === PageRoute.Homepage && (
          <HomePage onNavigate={handleNavigate} onOpenModal={setModal} />
        )}
        {currentPage === PageRoute.Academic && (
          <AcademicPage
            activeStage={academicStage}
            onChangeStage={setAcademicStage}
            onNavigate={handleNavigate}
            onOpenModal={setModal}
          />
        )}
        {currentPage === PageRoute.Admissions && (
          <AdmissionsPage onNavigate={handleNavigate} />
        )}
        {currentPage === PageRoute.CampusLife && (
          <CampusLifePage
            activeFilter={galleryFilter}
            onChangeFilter={setGalleryFilter}
            onNavigate={handleNavigate}
            onOpenModal={setModal}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} onOpenModal={setModal} />

      <Modals
        modal={modal}
        onClose={() => setModal({ kind: 'none' })}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
