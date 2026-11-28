import React from 'react';
import { HighlightsMarqueeSection } from './blocks/highlights-marquee';
import { engineeringHighlightsData } from '../data/portfolioData';

const EngineeringHighlights = () => {
  return (
    <HighlightsMarqueeSection
      eyebrow="// PROOF OF WORK"
      title="Engineering Impact & Milestones"
      description="Production scale, measurable performance gains, and recognized engineering work across 3+ years of full-stack development."
      highlights={engineeringHighlightsData}
    />
  );
};

export default EngineeringHighlights;
