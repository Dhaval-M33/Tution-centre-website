import { MotionConfig } from 'motion/react';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { MarqueeBand } from './components/MarqueeBand';
import { WhatChangesSection } from './components/WhatChangesSection';
import { SampleBuildsSection } from './components/SampleBuildsSection';
import { FeeCalculatorSection } from './components/FeeCalculatorSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import {
  AuditCallSection,
  ClosingAndFooter,
  FounderSection,
  QuestionsSection,
} from './components/FounderAuditFaqClosing';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F4F2EC] text-[#0F2A22] overflow-x-clip">
        <TopBar />
        <main>
          <HeroSection />
          <MarqueeBand />
          <WhatChangesSection />
          <SampleBuildsSection />
          <FeeCalculatorSection />
          <HowItWorksSection />
          <FounderSection />
          <AuditCallSection />
          <QuestionsSection />
        </main>
        <ClosingAndFooter />
      </div>
    </MotionConfig>
  );
}
