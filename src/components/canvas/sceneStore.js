// Giá trị thay đổi mỗi khung hình (scroll, ánh sáng, chuột...) được giữ ngoài React state
// để không gây re-render. Các component 3D đọc trực tiếp trong useFrame.
export const stage = {
  about: 0, // tiến độ chuyển Hero -> About (0..1)
  projects: 0, // About -> Projects
  contact: 0, // Projects -> Contact
  zoom: 0, // zoom vào màn hình
  night: 0, // 0 = ngày, 1 = đêm (đã làm mượt)
  keystrokes: 0, // tăng mỗi ký tự được gõ trên màn hình 3D
  pointer: { x: 0, y: 0 }, // vị trí chuột chuẩn hóa -1..1
};

/** Độ "lùi xa" của bàn làm việc ở chặng About (0..1). */
export const deskDim = () => stage.about * (1 - stage.projects) * (1 - stage.zoom);
