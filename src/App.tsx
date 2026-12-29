import type { CSSProperties } from 'react';
import { resolveMedia, site } from './content';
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

const RIBBONS = 'ff0023_1e33b6f274384605b2db485e4272f08e~mv2.png';

export default function App() {
  useRevealOnScroll();
  const ribbons = resolveMedia(RIBBONS);
  const vars = { '--ribbons': ribbons ? `url(${ribbons.url(1920)})` : 'none' } as CSSProperties;

  return (
    <div className={styles.app} style={vars}>
      {/* navy page background with soft ribbon shapes (stands in for the Wix stock video) */}
      <div className={styles.pageBg} aria-hidden="true" />
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className={styles.main}>
        <Hero />
        <div className="paper">
          <About />
        </div>
        <ExhibitionDesign />
        <MediaProduction />
        <Talks />
        <Blogs />
        <CaseStudy />
      </main>
      <Contact />
      <DotNav items={site.nav} />
    </div>
  );
}
