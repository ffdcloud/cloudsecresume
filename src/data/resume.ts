export const meta = {
  name: 'Feb F. De La Cruz',
  title: 'Cloud Security Engineer',
  email: 'feb@delacruz.io',
  location: 'San Francisco, CA',
  linkedin: 'linkedin.com/in/febdelacruz',
  github: 'github.com/febdelacruz',
};

export const summary =
  'Cloud Security Engineer with 7+ years securing multi-cloud environments across AWS, GCP, and Azure. Specializes in zero-trust architecture, infrastructure-as-code security, and threat modeling for distributed systems. Passionate about building security tooling that empowers rather than obstructs.';

export interface Position {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
}

export const experience: Position[] = [
  {
    company: 'Cloudflare',
    role: 'Senior Cloud Security Engineer',
    period: 'Jan 2022 — Present',
    location: 'San Francisco, CA (Remote)',
    bullets: [
      'Designed organization-wide AWS SCPs reducing blast radius of credential compromise by 60%.',
      'Built an automated IaC scanning pipeline (Checkov + custom rules) in GitHub Actions, cutting policy violations in PRs by 85%.',
      'Led the migration of 200+ AWS accounts to a centralized Security Hub with EventBridge-driven auto-remediation.',
      'Authored the internal threat modeling framework adopted across 12 engineering teams.',
    ],
  },
  {
    company: 'Stripe',
    role: 'Cloud Security Engineer',
    period: 'Mar 2019 — Dec 2021',
    location: 'San Francisco, CA',
    bullets: [
      'Implemented runtime container security controls using Falco across 3,000+ ECS tasks in production.',
      'Drove GCP organization hardening: VPC Service Controls, CMEK rollout, and Cloud Armor WAF rules.',
      'Reduced mean time to detect IAM anomalies from 72h to under 4h via custom Panther detections.',
      'Collaborated with compliance to achieve and maintain SOC 2 Type II and PCI DSS v3.2 attestations.',
    ],
  },
  {
    company: 'Twilio',
    role: 'Security Engineer',
    period: 'Jun 2017 — Feb 2019',
    location: 'San Francisco, CA',
    bullets: [
      'Established the cloud security program from scratch, covering AWS and Azure footprints.',
      'Deployed CSPM tooling (Prisma Cloud) across all business units, remediating 1,200+ misconfigurations in 90 days.',
      'Built Terraform modules for secure-by-default VPCs, EKS clusters, and RDS instances used company-wide.',
    ],
  },
];

export interface SkillGroup {
  label: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    label: 'Cloud Platforms',
    items: ['AWS', 'Google Cloud', 'Azure', 'Cloudflare Workers', 'Terraform', 'Pulumi'],
  },
  {
    label: 'Security Tools',
    items: ['Falco', 'Checkov', 'Prisma Cloud', 'Panther', 'AWS Security Hub', 'Semgrep', 'Trivy', 'OPA/Rego'],
  },
  {
    label: 'Certifications',
    items: ['AWS Security Specialty', 'CCSP', 'CKS (Kubernetes Security)', 'GCP Professional Security Engineer'],
  },
  {
    label: 'Languages',
    items: ['Python', 'Go', 'Bash', 'TypeScript', 'HCL (Terraform)', 'Rego'],
  },
];

export interface EducationEntry {
  institution: string;
  degree: string;
  period: string;
  note?: string;
}

export const education: EducationEntry[] = [
  {
    institution: 'University of California, Davis',
    degree: 'B.S. Computer Science',
    period: '2013 — 2017',
    note: 'Focus: Systems Security, Distributed Computing',
  },
];
