import type { SkillGroup } from '../types/portfolio';

interface SkillSectionProps {
  groups: SkillGroup[];
  compact?: boolean;
}

export function SkillSection({ groups, compact = false }: SkillSectionProps) {
  return (
    <div className={compact ? 'grid-3' : 'grid-2'}>
      {groups.map((group) => (
        <article key={group.id} className="panel">
          <p className="eyebrow">{group.category}</p>
          <p style={{ margin: '0 0 18px', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            {group.summary}
          </p>

          <div style={{ display: 'grid', gap: '18px' }}>
            {group.tools.map((tool) => (
              <div
                key={tool.name}
                style={{
                  paddingTop: '14px',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <h3 style={{ margin: '0 0 8px', fontSize: '1rem', fontWeight: 600 }}>
                  {tool.name}
                </h3>
                {!compact && (
                  <ul className="tech-list">
                    {tool.capabilities.map((capability) => (
                      <li key={capability}>{capability}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
