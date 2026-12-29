type LocalizedText = { id: string; en: string };

export interface Award {
  id: string;
  title: string;
  level: 'national' | 'regional';
  achievement: LocalizedText;
  description: LocalizedText;
  role: string;
  image: string;
  width: number;
  height: number;
  alt: LocalizedText;
}

export const awards: Award[] = [
  {
    id: 'gamblock-ai',
    title: 'Gamblock-AI',
    level: 'national',
    achievement: {
      id: 'Pendanaan PKM-KC 2026',
      en: 'PKM-KC Funding 2026',
    },
    description: {
      id: 'Saya bersama tim berhasil meraih pendanaan Program Kreativitas Mahasiswa (PKM) bidang Karsa Cipta (KC) untuk proyek Gamblock-AI.',
      en: 'My team and I secured funding through the Student Creativity Program (PKM), in the Karsa Cipta (KC) category, for the Gamblock-AI project.',
    },
    role: 'Creative & UI/UX Specialist',
    image: '/award/Gamblock-AI.png',
    width: 1122,
    height: 791,
    alt: {
      id: 'Sertifikat pendanaan PKM-KC 2026 untuk tim Gamblock-AI',
      en: '2026 PKM-KC funding certificate for the Gamblock-AI team',
    },
  },
  {
    id: 'himatic',
    title: 'Himatic — Web Development',
    level: 'regional',
    achievement: {
      id: 'Juara 2',
      en: '2nd Place',
    },
    description: {
      id: 'Meraih juara 2 dalam kompetisi Web Development pada acara Himatic yang diselenggarakan oleh Himpunan Mahasiswa Informatika Universitas Teknologi Yogyakarta.',
      en: 'Won second place in the Web Development competition at Himatic, organized by the Informatics Student Association of Universitas Teknologi Yogyakarta.',
    },
    role: 'Backend Developer',
    image: '/award/Himatic.png',
    width: 2268,
    height: 1590,
    alt: {
      id: 'Foto penyerahan penghargaan juara 2 Web Development Himatic',
      en: 'Himatic Web Development second-place award presentation',
    },
  },
  {
    id: 'mit-week',
    title: 'MIT-Week 2026 — Web Development',
    level: 'national',
    achievement: {
      id: 'Juara 2',
      en: '2nd Place',
    },
    description: {
      id: 'Meraih juara 2 dalam kompetisi Web Development pada Mulawarman Informatics Tech Week (MIT-Week) 2026 yang diselenggarakan oleh Universitas Mulawarman.',
      en: 'Won second place in the Web Development competition at Mulawarman Informatics Tech Week (MIT-Week) 2026, organized by Universitas Mulawarman.',
    },
    role: 'Frontend & Backend Developer',
    image: '/award/MIT-Week.png',
    width: 1126,
    height: 794,
    alt: {
      id: 'Sertifikat juara 2 Web Development MIT-Week 2026',
      en: 'MIT-Week 2026 Web Development second-place certificate',
    },
  },
];
