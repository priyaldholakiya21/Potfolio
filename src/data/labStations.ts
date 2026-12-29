export type LabStationId =
  | 'overview'
  | 'workstation'
  | 'avatar'
  | 'neural-core'
  | 'server-bay'
  | 'contact-terminal';

export type DrawerSectionId =
  | 'about'
  | 'projects'
  | 'timeline'
  | 'statement'
  | 'toolkit'
  | 'resume'
  | 'contact';

export interface LabStation {
  id: LabStationId;
  label: string;
  shortLabel: string;
  code: string;
  description: string;
  cameraPos: [number, number, number];
  targetPos: [number, number, number];
  hotspotPos: [number, number, number];
  drawerSection?: DrawerSectionId;
}

export const LAB_STATIONS: LabStation[] = [
  {
    id: 'overview',
    label: 'Research Lab Overview',
    shortLabel: 'Lab',
    code: '00',
    description: 'Full spatial view of Priyal Dholakiya’s AI & Computing Research Lab.',
    cameraPos: [0, 2.25, 6.2],
    targetPos: [0, 1.15, -1.2],
    hotspotPos: [0, 2.9, -2.5],
  },
  {
    id: 'workstation',
    label: 'PRIYAL.OS Workstation',
    shortLabel: 'Workstation',
    code: '01',
    description: '5-monitor panoramic command desk — TrustScan, CareerSphere & EdTube.',
    cameraPos: [0, 1.58, 1.35],
    targetPos: [0, 1.34, -1.35],
    hotspotPos: [0, 1.92, -1.45],
    drawerSection: 'projects',
  },
  {
    id: 'avatar',
    label: 'Researcher Profile',
    shortLabel: 'Profile',
    code: '02',
    description: 'Priyal Dholakiya · B.E. Mathematics & Computing (CGPA 9.76).',
    cameraPos: [-2.15, 1.55, 2.15],
    targetPos: [-3.25, 1.32, -0.35],
    hotspotPos: [-3.25, 2.15, -0.35],
    drawerSection: 'about',
  },
  {
    id: 'neural-core',
    label: 'Central Neural Core',
    shortLabel: 'Neural Core',
    code: '03',
    description: 'AI, Machine Learning, BERT & Computational Systems Toolkit.',
    cameraPos: [0, 2.05, 1.8],
    targetPos: [0, 2.35, -3.55],
    hotspotPos: [0, 2.35, -3.3],
    drawerSection: 'toolkit',
  },
  {
    id: 'server-bay',
    label: 'Compute Cluster & Timeline',
    shortLabel: 'Cluster',
    code: '04',
    description: '2024–2027 Academic Milestones & ICRAET 2026 Research Recognition.',
    cameraPos: [1.65, 1.7, 1.9],
    targetPos: [3.85, 1.65, -0.8],
    hotspotPos: [3.65, 2.1, -0.8],
    drawerSection: 'timeline',
  },
  {
    id: 'contact-terminal',
    label: 'Communications Terminal',
    shortLabel: 'Connect',
    code: '05',
    description: 'Direct email, GitHub & LinkedIn for Summer 2027 research collaboration.',
    cameraPos: [-1.45, 1.48, 1.85],
    targetPos: [-3.65, 1.45, -1.5],
    hotspotPos: [-3.65, 1.95, -1.5],
    drawerSection: 'contact',
  },
];

export type WorkstationTab =
  | 'overview'
  | 'trustscan'
  | 'careersphere'
  | 'edtube'
  | 'toolkit'
  | 'resume'
  | 'contact';
