/**
 * About page content - SBA brand narrative.
 * Leadership: names + roles only as approved. No invented bios.
 */

export const ABOUT_PROOF = [
  { value: 30, suffix: '+', label: 'Years of Enterprise Trust' },
  { value: 300, suffix: '+', label: 'Enterprise Clients' },
  { value: 'Enduring', label: 'Client and OEM Partnerships' },
]

export const ABOUT_PILLARS = [
  {
    id: 'modern',
    title: 'Modern by design',
    description:
      'Modernise the systems, platforms, and workflows that power the business.',
  },
  {
    id: 'secure',
    title: 'Secure by default',
    description:
      'Embed security, governance, and protection across every layer.',
  },
  {
    id: 'resilient',
    title: 'Resilient by operation',
    description:
      'Keep critical services available, recoverable, and ready for disruption.',
  },
]

export const ABOUT_LAYERS = [
  'Modernize the Core',
  'Protect and Recover',
  'Make Data Actionable',
  'Build and Connect',
  'Operate with Assurance',
  'Accelerate Business AI',
]

export const ABOUT_CAPABILITIES = [
  {
    id: 'modernize-the-core',
    title: 'Modernize the Core',
    description:
      'Transform data centres, hybrid cloud, platforms, and workloads into a high-performance foundation built for change.',
    cta: 'Explore Modernization',
    href: '/solutions/modernize-the-core',
  },
  {
    id: 'protect-and-recover',
    title: 'Protect and Recover',
    description:
      'Secure every layer, strengthen cyber resilience, and maintain a tested path to recover critical services.',
    cta: 'Explore Cyber Resilience',
    href: '/solutions/protect-and-recover',
  },
  {
    id: 'make-data-actionable',
    title: 'Make Data Actionable',
    description:
      'Turn fragmented enterprise data into trusted intelligence, automation, and governed AI.',
    cta: 'Explore Data Solutions',
    href: '/solutions/make-data-actionable',
  },
  {
    id: 'build-and-connect',
    title: 'Build and Connect',
    description:
      'Modernise applications, engineer digital products, and connect systems, workflows, and customer experiences.',
    cta: 'Explore Digital Engineering',
    href: '/solutions/build-and-connect',
  },
  {
    id: 'operate with Assurance',
    title: 'Operate with Assurance',
    description:
      'Keep users productive, platforms available, and critical environments protected through SLA-backed operations.',
    cta: 'Explore Managed Services',
    href: '/solutions/operate-with-assurance',
  },
  {
    id: 'accelerate-business-ai',
    title: 'Accelerate Business AI',
    description:
      'Deploy focused, governed AI platforms and use cases that deliver measurable business value faster.',
    cta: 'Explore AI Solutions',
    href: '/solutions/accelerate-business-ai',
  },
]

export const ABOUT_COMPLEXITY_POINTS = [
  'Modernise core systems without unnecessary disruption',
  'Build security and recoverability into the enterprise foundation',
  'Connect data, workflows, applications, and teams',
  'Apply AI with governance, context, and measurable purpose',
  'Maintain performance through accountable, SLA-backed operations',
]

export const ABOUT_CASES = [
  {
    id: 'bfsi',
    title: 'Mission-critical operations in BFSI',
    description:
      'Modernised high-volume infrastructure, hybrid workloads, zero-trust security, backup, recovery, and continuous operations for banking and insurance environments.',
  },
  {
    id: 'manufacturing',
    title: 'Resilient manufacturing operations',
    description:
      'Strengthened ERP foundations, production-network security, centralised data protection, endpoint operations, and 24x7 observability across distributed environments.',
  },
  {
    id: 'ai-workflows',
    title: 'AI-enabled enterprise workflows',
    description:
      'Accelerated medico-legal documentation, automated contact-centre quality and campaign workflows, and deployed knowledge and project-management AI for real-estate operations.',
  },
]

export const ABOUT_VALUES = [
  {
    id: 'continuous-improvement',
    title: 'Continuous Improvement',
    description:
      'We learn from every engagement, refine how we work, and look for better ways to improve performance, value, and outcomes.',
  },
  {
    id: 'commitment',
    title: 'Commitment & Reliability',
    description:
      'We do what we say we will do. Our clients depend on us for critical systems, and we treat every commitment with the seriousness it deserves.',
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving & Customer Centricity',
    description:
      'We begin with the real business challenge-not a predetermined technology answer. We listen closely, think deeply, and design around what matters most to our clients.',
  },
  {
    id: 'adaptability',
    title: 'Adaptability',
    description:
      'Enterprise priorities, technologies, and risks evolve. We stay agile in our thinking, flexible in our delivery, and focused on helping clients respond with confidence.',
  },
  {
    id: 'teamwork',
    title: 'TeamWork',
    description:
      'Complex outcomes require diverse expertise working as one. We collaborate across teams, partners, and client stakeholders to solve the whole problem-not just our part of it.',
  },
]

export const ABOUT_LEADERSHIP = [
  {
    id: 'anantha',
    name: 'Anantha Narayanan Varadharajan',
    role: 'Chief Executive Officer',
    photo: '/images/leadership/Anantha Narayanan.jpg',
    linkedin: 'https://www.linkedin.com/in/anantha-narayanan-varadharajan-6b2bb9b',
    profile:
      "Leads SBA's strategic direction and growth, with a focus on building enduring client partnerships and expanding SBA's role as a trusted enterprise engineering partner.",
  },
  {
    id: 'venkatesh',
    name: 'Venkatesh Anantha Narayanan',
    role: 'Chief Technology Officer',
    photo: '/images/leadership/Venkatesh A.jpg',
    linkedin: 'https://www.linkedin.com/in/venkatesh-anantha-narayanan-13321a393',
    profile:
      "Leads SBA's growth agenda across markets and offerings-strengthening client relationships and expanding SBA's enterprise footprint.",
  },
  {
    id: 'sathyanathan',
    name: 'Sathyanathan Jayatheerthan',
    role: 'Senior VP of Global Sales',
    photo: '/images/leadership/Sathyanathan.jpg',
    linkedin: 'https://www.linkedin.com/in/sathyanathan',
    profile:
      'Leads global sales and strategic client engagement, helping enterprises identify and execute technology initiatives aligned to their business priorities.',
  },
  {
    id: 'sadeesh',
    name: 'Sadeesh Kumar Gopalan',
    role: 'Head of Delivery',
    photo: '/images/leadership/Sadeesh Kumar.jpg',
    linkedin: 'https://www.linkedin.com/in/sadeesh-kumar-gopalan-a6a60217',
    profile:
      'Leads delivery excellence across SBA engagements, ensuring strong execution, governance, quality, operational accountability, and sustained client outcomes.',
  },
]

/** Curated, non-dense partner sets for ecosystem tabs */
export const ABOUT_ECOSYSTEM = [
  {
    id: 'infra',
    label: 'Modern Infrastructure & Hybrid Cloud',
    logos: [
      'AWS.png',
      'Azure.png',
      'google.png',
      'Dell-Logo.png',
      'HPE.png',
      'NetApp.png',
      'Nutanix.png',
      'Vmware.png',
      'Redhat.png',
      'Oracle.png',
      'IBM.png',
      'Hitachi.png',
    ],
  },
  {
    id: 'cyber',
    label: 'Cybersecurity & Cyber Resilience',
    logos: [
      'Fortinet.png',
      'Paloalto.png',
      'Trend Micro.png',
      'Forcepoint.png',
      'Mcafee.png',
      'Imperva_logo.jpg',
      'Virsec.png',
      'Cortex.png',
      'F5.png',
      'Commvault.png',
      'Exagrid.png',
      'Cisco-logo.jpg',
    ],
  },
  {
    id: 'data-ai',
    label: 'Data, AI & Enterprise Automation',
    logos: [
      'ELK.png',
      'Autointelli.png',
      'Elevenlabs.png',
      'sarvam-ai.jpg',
      'Twilio.png',
      'Ansible.png',
      'ManageEngine.png',
      'Zoho.png',
      'Keycloak.png',
      'Site24x7.png',
      'Infinity Labs.png',
      'Radar.png',
    ],
  },
]
