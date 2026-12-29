import { site } from './content';
import { About } from './components/sections/About';
import { Blogs } from './components/sections/Blogs';
import { CaseStudy } from './components/sections/CaseStudy';
import { Contact } from './components/sections/Contact';
import { ExhibitionDesign } from './components/sections/ExhibitionDesign';
import { Hero, SiteHeader } from './components/sections/Hero';
import { MediaProduction } from './components/sections/MediaProduction';
import { Talks } from './components/sections/Talks';
import { DotNav } from './components/ui/DotNav';
import { useRevealOnScroll } from './lib/useRevealOnScroll';
import styles from './App.module.css';

export default function App() {
  useRevealOnScroll();

  return (
    <div className={styles.app}>
      {/* navy page background with soft ribbon shapes (stands in for the Wix stock video) */}
      <div className={styles.pageBg} aria-hidden="true" />
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className={styles.main} tabIndex={-1}>
        <Hero />
        <About />
        <ExhibitionDesign />
        <MediaProduction />
        {/* talks + blogs share one background */}
        <div className={styles.aurora}>
          <Talks />
          <Blogs />
        </div>
        <CaseStudy />
      </main>
      <Contact />
      <DotNav items={site.nav} />
    </div>
  );
}
