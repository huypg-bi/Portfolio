// Kích thước và vị trí dùng chung giữa các khối voxel và camera.
export const FLOOR_Y = -2;
export const WALL_Z = -2.4;

export const SCREEN = {
  width: 2.56,
  height: 1.6,
  // Tâm mặt kính màn hình trong world space.
  center: [0, 1.35, -0.5],
  // Kích thước pixel của giao diện HTML gắn trên màn hình.
  pxWidth: 800,
  pxHeight: 500,
};

// Kích thước ngoài của khung màn hình (để camera căn khung).
export const MONITOR_OUTER = { width: 2.9, height: 1.96 };

// Cùng điều kiện với biến thể `wide:` trong globals.css.
export const isCompactViewport = (width, height) => width < 768 || width / height < 0.9;
