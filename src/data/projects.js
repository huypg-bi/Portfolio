// `demo: ''` nghĩa là dự án chưa có link demo công khai — nút Live Demo sẽ được ẩn.
// `preview`: ảnh chụp giao diện thật, tỉ lệ khoảng 2.44:1 (ví dụ 1600×656).
export const projects = [
  {
    id: 'streetvibe',
    name: 'StreetVibe',
    kind: 'E-commerce',
    description:
      'Shop thời trang streetwear: giỏ hàng, wishlist, trang admin. Backend Go microservices qua API Gateway.',
    tags: ['React 19', 'Go', 'Gin', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/huypg-bi/StreetVibe',
    demo: 'https://street-vibe-hpg.vercel.app',
    preview: '/projects/streetvibe.jpg',
    color: '#f97316',
  },
  {
    id: 'veggiepal',
    name: 'VeggiePal',
    kind: 'Web App · Frontend',
    description:
      'Ứng dụng cho người ăn chay: theo dõi sức khỏe, thực đơn AI 7 ngày, công thức, bản đồ quán chay và trợ lý chat.',
    tags: ['React 19', 'Tailwind 4', 'TanStack Query', 'Zustand', 'Mapbox'],
    github: 'https://github.com/huypg-bi/VeggiePal_FE',
    demo: 'https://veggie-pal-fe.vercel.app',
    preview: '/projects/veggiepal.jpg',
    color: '#22c55e',
  },
  {
    id: 'atmos',
    name: 'Atmos Weather',
    kind: 'Web App',
    description:
      'Thời tiết tiếng Việt: định vị tự động, dự báo 24 giờ và 7 ngày, video nền theo thời tiết, giao diện sáng/tối.',
    tags: ['React 19', 'Vite', 'Axios', 'Open-Meteo'],
    github: 'https://github.com/huypg-bi/atmos-weather',
    demo: 'https://atmos-weather-mu.vercel.app',
    preview: '/projects/atmos.jpg',
    color: '#38bdf8',
  },
  {
    id: 'sportgo',
    name: 'SportGo',
    kind: 'Dự án nhóm',
    description:
      'Nền tảng thể thao cầu lông, pickleball, bóng đá: ghép người chơi cùng trình độ, tìm sân và đặt lịch.',
    tags: ['React 19', 'Tailwind 4', 'Leaflet', 'FastAPI', 'PostgreSQL'],
    github: 'https://github.com/EXE101-Tech/EXE',
    demo: 'https://sportgo.io.vn/',
    preview: '/projects/sportgo.jpg',
    color: '#a855f7',
  },
];
