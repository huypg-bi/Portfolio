# Portfolio 3D Pixel / Voxel

Trang portfolio tương tác: một góc bàn làm việc IT dựng bằng voxel, camera chuyển cảnh theo cuộn trang, màn hình máy tính 3D hiển thị terminal và preview dự án.

**Công nghệ:** Next.js 16 (App Router, JavaScript) · Tailwind CSS 4 · Three.js · React Three Fiber · Drei · GSAP ScrollTrigger · lucide-react

## Chạy dự án

Yêu cầu Node.js 20.9 trở lên.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # kiểm tra bản production
npm run start    # chạy bản đã build
npm run lint
```

## Cập nhật nội dung

| Muốn sửa | File |
| :--- | :--- |
| Tên, chức danh, giới thiệu, ảnh, GitHub, LinkedIn, Email | `src/data/profile.js` |
| Danh sách dự án, link GitHub / Live Demo, ảnh preview | `src/data/projects.js` |
| Nhóm công nghệ | `src/data/skills.js` |

`linkedin` và `email` đang để trống nên hai nút tương ứng hiển thị mờ. Điền vào `profile.js` là nút hoạt động.

Ảnh preview dự án nằm trong `public/projects/`, nên dùng tỉ lệ khoảng 2.44:1 (ví dụ 1600×656) để không bị cắt trên màn hình 3D.

Ảnh cá nhân nằm trong `public/images/`: `avatar.jpg` (vuông, hiện ở Hero) và `portrait.jpg` (dọc 3:4, hiện ở About). Đổi ảnh bằng cách thay file hoặc sửa đường dẫn trong `profile.js`.

## Form liên hệ

Form hoạt động theo thứ tự ưu tiên:

1. Nếu có biến `NEXT_PUBLIC_CONTACT_ENDPOINT` (Formspree, Web3Forms, API riêng...): gửi `POST` JSON `{ name, email, message }`.
2. Nếu không, và `profile.email` đã điền: mở ứng dụng email với nội dung soạn sẵn.
3. Nếu cả hai đều trống: báo cho người xem rằng tin nhắn chưa được gửi.

```bash
cp .env.example .env.local
# rồi điền NEXT_PUBLIC_CONTACT_ENDPOINT, sau đó khởi động lại dev server / build lại
```

## Cấu trúc thư mục

```
src/
├── app/                    # layout, page, CSS toàn cục, icon
├── context/SceneContext.jsx  # trạng thái chung: dự án đang hover, Ngày/Đêm, đèn, zoom
├── data/                   # nội dung portfolio
└── components/
    ├── canvas/             # mọi thứ trong <Canvas>
    │   ├── CanvasWrapper.jsx   # 'use client' + next/dynamic ssr:false
    │   ├── Experience.jsx      # Canvas duy nhất
    │   ├── CameraRig.jsx       # ScrollTrigger + parallax + zoom
    │   ├── cameraShots.js      # góc máy của từng chặng (desktop và mobile)
    │   ├── Lighting.jsx        # ánh sáng Ngày/Đêm
    │   ├── VoxelDesk.jsx       # ghép các module trong desk/
    │   ├── VoxelRoom.jsx       # phòng, cửa sổ, LED
    │   ├── VoxelAccents.jsx    # { }, </>, chip, rubik, khối phát sáng
    │   ├── PixelParticles.jsx  # khói cà phê, bụi
    │   ├── Voxels.jsx          # helper InstancedMesh
    │   ├── pixelTextures.js    # CanvasTexture dùng NearestFilter
    │   ├── Swappable.jsx, modelConfig.js   # thay bằng .glb
    │   ├── desk/               # bàn, màn hình, bàn phím, đèn, đồ trang trí
    │   └── screen/             # giao diện terminal trên màn hình 3D
    ├── sections/           # Hero, About, Projects, Contact
    └── ui/                 # Header, Overlay, icon pixel
```

### Chỉnh góc máy

Mỗi chặng trong `cameraShots.js` được mô tả bằng: `focus` (điểm nhìn), `size` (vùng cần thấy trọn), `dir` (hướng đặt camera) và `region` `[tâm x, tâm y, rộng, cao]` — vị trí chủ thể trên màn hình theo tỉ lệ 0..1. Camera tự tính khoảng cách nên không cần chỉnh riêng cho từng độ phân giải. Bố cục `COMPACT` áp dụng khi rộng `< 768px` hoặc màn hình dọc.

## Thay voxel bằng file `.glb` tự dựng từ MagicaVoxel

MagicaVoxel không xuất thẳng `.glb`, cần đi qua Blender:

1. **MagicaVoxel:** dựng model, chọn *Export → obj* (sinh ra `.obj`, `.mtl` và ảnh palette `.png`).
2. **Blender:** *File → Import → Wavefront (.obj)*. Trong node Image Texture, đổi *Interpolation* thành **Closest**.
3. Đặt gốc tọa độ (origin) ở giữa đáy model, áp dụng transform (`Ctrl+A`).
4. *File → Export → glTF 2.0*, chọn định dạng **glTF Binary (.glb)**.
5. Chép file vào `public/models/`.
6. Khai báo trong `src/components/canvas/modelConfig.js`:

```js
export const MODELS = {
  // ...
  mug: { url: '/models/mug.glb', position: [-1.78, 0, 0.62], rotation: [0, 0, 0], scale: 1 },
};
```

Chỉnh `scale` cho tới khi vừa với bàn. Gốc tọa độ thế giới nằm giữa mặt bàn (`y = 0` là mặt trên).

| Khóa | Vị trí gợi ý `[x, y, z]` | Ghi chú |
| :--- | :--- | :--- |
| `desk` | `[0, 0, 0]` | mặt bàn tại `y = 0`, sàn tại `y = -2` |
| `monitor` | `[0, 0, -0.7]` | mặt kính phải khớp `SCREEN` trong `layout.js` (tâm `[0, 1.35, -0.5]`, rộng 2.56, cao 1.6) |
| `keyboard` | `[-0.15, 0, 0.66]` | bản `.glb` không có hiệu ứng phím lún |
| `mouse` | `[1.38, 0, 0.68]` | lót chuột vẫn giữ nguyên |
| `mug` | `[-1.78, 0, 0.62]` | khói vẫn bốc từ vị trí cũ |
| `cactus` | `[1.95, 0, -0.55]` | |
| `lamp` | `[-2.6, 0, -0.6]` | ánh sáng và bóng đèn giữ nguyên trong `DeskLamp.jsx` |

Màn hình HTML, khói và ánh sáng tách riêng khỏi phần thân nên vẫn hoạt động sau khi thay model. Nếu file `.glb` không tải được, trang tự dùng lại bản voxel.

## Ghi chú kỹ thuật

- **Chỉ một `<Canvas>`** cố định phía sau; lớp HTML dùng `pointer-events-none`, riêng panel, nút và form bật `pointer-events-auto`.
- **Hiệu năng:** `dpr={[1, 2]}`, voxel gộp bằng `InstancedMesh`, chỉ một đèn đổ bóng (shadow map 1024).
- **`three` được giữ ở dòng `0.182`** vì từ `0.183` trở đi `THREE.Clock` (React Three Fiber 9 đang dùng) bị đánh dấu deprecated và in cảnh báo ra console.
- **`reactStrictMode: false`** trong `next.config.mjs`: `<Html>` của Drei báo lỗi khi StrictMode chạy effect hai lần. StrictMode vẫn được bật cho lớp UI trong `src/app/page.jsx`.
- Trang tôn trọng `prefers-reduced-motion` (tắt parallax và hiệu ứng gõ chữ).
