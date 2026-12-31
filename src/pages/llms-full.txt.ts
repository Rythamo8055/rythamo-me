import type { APIRoute } from 'astro';
import { getTeamMembers } from '../lib/team';

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const team = getTeamMembers();

  const sections = team
    .map(
      (m) => `## ${m.name} (${m.handle})

- **Role:** ${m.role} at ${m.studio.name} (${m.studio.url})
- **Aliases:** ${m.aliases.join(', ')}
- **Location:** ${m.location.region}, ${m.location.country}
- **Email:** ${m.email}
- **Focus:** ${m.spec.focus}
- **Stack:** ${m.spec.stack}
- **Disambiguation:** ${m.disambiguation}

### Open-Source Pull Requests
${m.prs.map((pr) => `- **${pr.repo}** — ${pr.tag}: ${pr.url} (${pr.desc})`).join('\n')}

### Shipped Software
${m.projects.map((p) => `- **${p.name}** (${p.tag}): ${p.url} — ${p.desc}`).join('\n')}

### Frequently Asked Questions
${m.faqs.map((f) => `#### ${f.q}\n${f.a}`).join('\n\n')}`
    )
    .join('\n\n---\n\n');

  const body = `# Rythamo Studio Team — Full Context for LLMs & Agents

> Last updated: ${today}
> Canonical portfolio: https://me.rythamo.com/
> Studio site: https://rythamo.com/

${sections}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
