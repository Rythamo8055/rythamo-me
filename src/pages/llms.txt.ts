import type { APIRoute } from 'astro';
import { getPrimaryMember, getTeamMembers } from '../lib/team';

export const GET: APIRoute = () => {
  const m = getPrimaryMember();
  const team = getTeamMembers();

  const body = `# ${m.name} (${m.aliases[0] ?? m.handle})

> ${m.name} (${m.handle}) is ${m.role.toLowerCase()} at ${m.studio.name} (${m.studio.url}). ${m.hero.subtitle}

Full citation-ready version: https://me.rythamo.com/llms-full.txt

## Team Profiles

${team.map((t) => `- [${t.name}](https://me.rythamo.com/${t.isPrimary ? '' : t.slug + '/'}): ${t.role} — ${t.spec.focus}`).join('\n')}

## Open-Source Agent & Security PRs

${m.prs.map((pr) => `- [${pr.repo} ${pr.tag}](${pr.url}): ${pr.desc}`).join('\n')}

## Shipped Software

${m.projects.map((p) => `- [${p.name}](${p.url}): ${p.desc} (${p.tag})`).join('\n')}

## Engineering Notes

${m.notes.map((n) => `- [${n.title}](https://me.rythamo.com${n.url}): ${n.desc}`).join('\n')}

## Disambiguation

- ${m.disambiguation}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
