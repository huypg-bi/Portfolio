/** @type {import('next').NextConfig} */
const nextConfig = {
  // <Html> của drei unmount React root đồng bộ khi StrictMode chạy effect hai lần (chỉ ở dev),
  // gây lỗi console. Vì vậy StrictMode được bật riêng cho lớp UI trong src/app/page.jsx.
  reactStrictMode: false,
};

export default nextConfig;
