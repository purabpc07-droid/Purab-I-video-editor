import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Workflow } from './components/Workflow';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CategoryPage } from './components/CategoryPage';
import {
  categoryToSlug,
  slugToCategory,
  type PortfolioCategory,
} from './data/siteConfig';

type ActiveCategory = Exclude<PortfolioCategory, 'All'> | null;

function readCategoryFromHash(): ActiveCategory {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  if (!hash.startsWith('#category/')) return null;
  const slug = hash.slice('#category/'.length);
  return slugToCategory(slug);
}

export default function App() {
  const [selectedProjectType, setSelectedProjectType] = useState<string>('Video Editing');
  const [activeCategory, setActiveCategory] = useState<ActiveCategory>(readCategoryFromHash);

  useEffect(() => {
    const onHashChange = () => {
      const next = readCategoryFromHash();
      setActiveCategory(next);
      if (next) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateToSection = (sectionId: string) => {
    if (activeCategory) {
      setActiveCategory(null);
      window.history.pushState(null, '', `#${sectionId}`);
      requestAnimationFrame(() => {
        setTimeout(() => {
          const target = document.getElementById(sectionId);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 40);
      });
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenCategory = (category: Exclude<PortfolioCategory, 'All'>) => {
    setActiveCategory(category);
    window.history.pushState(null, '', `#category/${categoryToSlug(category)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToContactWithType = (projectType: string) => {
    setSelectedProjectType(projectType);
    navigateToSection('contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-white">
        <a
          href={activeCategory ? '#portfolio' : '#home'}
          onClick={(e) => {
            e.preventDefault();
            navigateToSection(activeCategory ? 'portfolio' : 'home');
          }}
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-[#B8FF32] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#050505]"
        >
          Skip to main content
        </a>

        <Navbar
          isSubpage={Boolean(activeCategory)}
          onNavigateSection={navigateToSection}
        />

        <main>
          {activeCategory ? (
            <CategoryPage
              category={activeCategory}
              onBackToPortfolio={() => navigateToSection('portfolio')}
              onSelectCategory={handleOpenCategory}
              onDiscussCategory={handleJumpToContactWithType}
            />
          ) : (
            <>
              <Hero />
              <Portfolio onOpenCategory={handleOpenCategory} />
              <About />
              <Services onSelectProjectType={handleJumpToContactWithType} />
              <Workflow />
              <Testimonials />
              <Contact selectedProjectType={selectedProjectType} />
            </>
          )}
        </main>

        <Footer onNavigateSection={navigateToSection} />
      </div>
    </MotionConfig>
  );
}
