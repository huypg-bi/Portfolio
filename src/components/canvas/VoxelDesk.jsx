'use client';

import DeskTable from './desk/DeskTable';
import Monitor from './desk/Monitor';
import Keyboard from './desk/Keyboard';
import DeskLamp from './desk/DeskLamp';
import DeskProps from './desk/DeskProps';

/**
 * Góc bàn làm việc voxel. Mỗi món đồ là một module riêng và được bọc bằng <Swappable>,
 * nên có thể thay từng món bằng file .glb mà không đụng tới ánh sáng, màn hình hay camera.
 */
export default function VoxelDesk() {
  return (
    <group>
      <DeskTable />
      <Monitor />
      <Keyboard />
      <DeskProps />
      <DeskLamp />
    </group>
  );
}
