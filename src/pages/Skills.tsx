import { SkillSection } from '../components/SkillSection';
import { skillGroups } from '../data/skills';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function Skills() {
  useDocumentMeta({
    title: 'Skills',
    description:
      'Categorized BIM technical capabilities across Architecture, Structure, MEP, Coordination, Visualization, and Documentation.',
    path: '/skills',
  });

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">Sheet 04 / Technical Capabilities</p>
            <h1 className="section-title">BIM Software &amp; Workflow Skills</h1>
            <p className="section-subtitle">
              Practical capabilities organized by AEC discipline and deliverable output—presented
              without arbitrary numerical ratings.
            </p>
          </div>
        </div>

        <SkillSection groups={skillGroups} />
      </div>
    </section>
  );
}
