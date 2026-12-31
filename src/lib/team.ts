import fs from 'node:fs';
import path from 'node:path';

export interface TeamMember {
  slug: string;
  isPrimary?: boolean;
  name: string;
  shortName: string;
  handle: string;
  aliases: string[];
  role: string;
  studio: {
    name: string;
    domain: string;
    url: string;
    deckUrl: string;
  };
  location: {
    region: string;
    country: string;
    nationality: string;
  };
  alumniOf?: string;
  email: string;
  primaryCta: {
    label: string;
    mobileLabel: string;
    subject: string;
  };
  secondaryCta: {
    label: string;
    subject: string;
  };
  spec: {
    focus: string;
    stack: string;
    method: string;
  };
  hero: {
    kicker: string;
    statValue: string;
    statLabel: string;
    statSub: string;
    statPercent: number;
    headlineTop: string;
    headlineBottom: string;
    subtitle: string;
    avatar: string;
    seatedIllustration: string;
    railLeftLabel: string;
    railLeftValue: string;
    railSteps: string[];
  };
  disambiguation: string;
  sameAs: string[];
  knowsAbout: string[];
  prs: { repo: string; desc: string; tag: string; url: string }[];
  projects: { name: string; desc: string; tag: string; cat: 'studio' | 'app' | 'system'; url: string }[];
  notes: { title: string; desc: string; meta: string; url: string }[];
  faqs: { q: string; a: string }[];
}

export function getTeamMembers(): TeamMember[] {
  const dir = path.resolve(process.cwd(), 'src/data/team');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
  return files.map((file) => JSON.parse(fs.readFileSync(path.join(dir, file), 'utf-8')) as TeamMember);
}

export function getPrimaryMember(): TeamMember {
  const members = getTeamMembers();
  return members.find((m) => m.isPrimary) ?? members[0];
}
