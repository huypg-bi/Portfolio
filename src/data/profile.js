// Toàn bộ thông tin cá nhân nằm ở đây — sửa file này là giao diện và màn hình 3D cập nhật theo.
export const profile = {
  name: 'Phạm Gia Huy',
  handle: 'huypg-bi',
  role: 'Frontend Developer',
  tagline: 'React · React Native · Node.js',
  // Ảnh cá nhân trong public/images/. Để '' nếu muốn ẩn.
  avatar: '/images/avatar.jpg', // ảnh vuông, hiện cạnh tên ở Hero
  portrait: '/images/portrait.jpg', // ảnh dọc 3:4, hiện ở phần About
  intro:
    'Mình xây dựng giao diện web và mobile gọn gàng, dễ dùng — từ ý tưởng, component cho đến bản deploy chạy thật.',
  about: [
    'Mình tập trung vào hệ sinh thái React: web với Vite và Tailwind CSS, mobile với React Native / Expo.',
    'Ngoài giao diện, mình làm việc với REST API trên Node.js (Express, MongoDB) và tham gia dự án có backend Go microservices, PostgreSQL và Docker Compose.',
  ],
  github: 'https://github.com/huypg-bi',
  // TODO: điền link LinkedIn thật, ví dụ 'https://www.linkedin.com/in/ten-cua-ban'
  linkedin: '',
  // TODO: điền email liên hệ công khai, ví dụ 'ten.cua.ban@example.com'
  email: 'phamgiahuy2707@gmail.com',
};
