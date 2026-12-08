import {
  FooterContact,
  HeroScrollytelling,
  ProjectShowcaseStream,
  SkillMatrixFilter,
  StickyExperienceTimeline,
} from '../components/organisms';
import { MainPortfolioTemplate } from '../components/templates';

export function HomePage() {
  return (
    <MainPortfolioTemplate
      hero={<HeroScrollytelling />}
      experience={<StickyExperienceTimeline />}
      projects={<ProjectShowcaseStream />}
      skills={<SkillMatrixFilter />}
      footer={<FooterContact />}
    />
  );
}
