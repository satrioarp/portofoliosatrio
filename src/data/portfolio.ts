export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  type: string;
  year: string;
  url: string;
  tagsLabel: string;
  stackList: string[];
  description: string;
  previewImage: string;
  mockupType: 'wargalapor' | 'sipkt';
}

export const PROFILE = {
  brand: 'MADE BY SATRIO',
  version: 'PORTFOLIO V04',
  fullName: 'SATRIO ARIL PANGESTU',
  email: 'satriopangestu554@gmail.com',
  monthYear: 'DECEMBER 2026',
  whatsapp: 'https://wa.me/6288242691630?s=p',
  instagram: 'https://www.instagram.com/satrioarp/',
  socials: [
    { label: 'INSTAGRAM', href: 'https://www.instagram.com/satrioarp/' },
    { label: 'WHATSAPP', href: 'https://wa.me/6288242691630?s=p' },
    { label: 'EMAIL', href: 'mailto:satriopangestu554@gmail.com' },
  ],
};

export const TECH_STACK = [
  'TYPESCRIPT',
  'REACT',
  'NEXT.JS',
  'NODE.JS',
  'POSTGRESQL',
  'SUPABASE',
  'TAILWIND CSS',
  'GSAP',
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'wargalapor',
    index: '01',
    title: 'WargaLapor (E-Gov)',
    type: 'E-GOVERNMENT / PUBLIC SERVICE',
    year: '2026',
    url: 'https://tugas-egov-wargalapor.netlify.app/',
    tagsLabel: 'REACT, TAILWIND CSS, NETLIFY',
    stackList: ['REACT', 'TAILWIND CSS', 'JAVASCRIPT', 'NETLIFY'],
    description:
      'SISTEM LAYANAN PENGADUAN DAN PELAPORAN MASYARAKAT BERBASIS WEB (E-GOVERNMENT).',
    previewImage: '/previews/wargalapor.jpg',
    mockupType: 'wargalapor',
  },
  {
    id: 'sipkt-tongkang',
    index: '02',
    title: 'SIPKT Kapal Tongkang',
    type: 'MARITIME MONITORING SYSTEM',
    year: '2026',
    url: 'https://sipkt-kapal-tongkang.netlify.app/',
    tagsLabel: 'REACT, SUPABASE, TAILWIND CSS',
    stackList: ['REACT', 'TAILWIND CSS', 'SUPABASE', 'JAVASCRIPT'],
    description:
      'SISTEM INFORMASI PENGAWASAN DAN PENCATATAN KAPAL TONGKANG BERBASIS WEB.',
    previewImage: '/previews/sipkt.jpg',
    mockupType: 'sipkt',
  },
];
