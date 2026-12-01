'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { useScene } from '@/context/SceneContext';
import { getShots } from './cameraShots';
import { isCompactViewport } from './layout';
import { deskDim, stage } from './sceneStore';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SECTIONS = ['hero', 'about', 'projects', 'contact'];
const { lerp } = THREE.MathUtils;

const goalPosition = new THREE.Vector3();
const goalTarget = new THREE.Vector3();
const right = new THREE.Vector3();
const up = new THREE.Vector3();
const forward = new THREE.Vector3();
const deskCenter = new THREE.Vector3(0, 0.7, 0);
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function CameraRig() {
  const size = useThree((s) => s.size);
  const fov = useThree((s) => s.camera.fov);
  const { zoomed, setZoomed, enterSection } = useScene();
  const shots = useMemo(() => getShots(size.width, size.height, fov), [size.width, size.height, fov]);
  const look = useRef(new THREE.Vector3());
  const base = useRef(new THREE.Vector3());
  const started = useRef(false);
  const parallax = useRef(true);

  // Scroll: mỗi section đẩy một biến tiến độ riêng từ 0 -> 1.
  useGSAP(() => {
    const reduced = prefersReducedMotion();
    parallax.current = !reduced;

    SECTIONS.forEach((id) => {
      const trigger = document.getElementById(id);
      if (!trigger) return;
      if (id !== 'hero') {
        gsap.fromTo(
          stage,
          { [id]: 0 },
          {
            [id]: 1,
            ease: 'power1.inOut',
            immediateRender: false,
            scrollTrigger: { trigger, start: 'top bottom', end: 'top 15%', scrub: reduced ? true : 0.6 },
          },
        );
      }
      ScrollTrigger.create({
        trigger,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (self) => self.isActive && enterSection(id),
      });
    });

    // Chiều cao trang có thể đổi khi font tải xong.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  useEffect(() => {
    const onMove = (event) => {
      if (event.pointerType !== 'mouse') return;
      stage.pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      stage.pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // Click vào màn hình -> zoom; cuộn trang hoặc Esc để thoát.
  useEffect(() => {
    const tween = gsap.to(stage, {
      zoom: zoomed ? 1 : 0,
      duration: prefersReducedMotion() ? 0 : 1.1,
      ease: 'power3.inOut',
    });
    if (!zoomed) return () => tween.kill();

    const startY = window.scrollY;
    const onScroll = () => Math.abs(window.scrollY - startY) > 40 && setZoomed(false);
    const onKey = (event) => event.key === 'Escape' && setZoomed(false);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      tween.kill();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, [zoomed, setZoomed]);

  // Priority âm: camera cập nhật trước các component khác (gồm cả <Html>).
  useFrame(({ camera, scene }, delta) => {
    const { about, projects, contact, zoom, pointer } = stage;

    goalPosition.copy(shots.hero.position).lerp(shots.about.position, about);
    goalTarget.copy(shots.hero.target).lerp(shots.about.target, about);
    goalPosition.lerp(shots.projects.position, projects);
    goalTarget.lerp(shots.projects.target, projects);
    goalPosition.lerp(shots.contact.position, contact);
    goalTarget.lerp(shots.contact.target, contact);
    goalPosition.lerp(shots.zoom.position, zoom);
    goalTarget.lerp(shots.zoom.target, zoom);

    const ease = started.current ? 1 - Math.exp(-delta * 6) : 1;
    started.current = true;

    // Parallax theo chuột; giảm mạnh khi đang đọc màn hình.
    if (parallax.current && !isCompactViewport(size.width, size.height)) {
      const reading = Math.max(projects * (1 - contact), zoom);
      const amplitude = lerp(0.55, 0.08, reading);
      forward.subVectors(goalTarget, goalPosition).normalize();
      right.crossVectors(forward, camera.up).normalize();
      up.crossVectors(right, forward);
      goalPosition.addScaledVector(right, pointer.x * amplitude).addScaledVector(up, -pointer.y * amplitude * 0.6);
    }

    base.current.lerp(goalPosition, ease);
    look.current.lerp(goalTarget, ease);
    camera.position.copy(base.current);
    camera.lookAt(look.current);

    // Sương mù làm mờ bàn làm việc khi nhường chỗ cho phần kỹ năng.
    const dim = deskDim();
    const distance = camera.position.distanceTo(deskCenter);
    scene.fog.near = lerp(60, distance * 0.5, dim);
    scene.fog.far = lerp(120, distance * 1.28, dim);
  }, -1);

  return null;
}
