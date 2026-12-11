"use client";

import React, { useEffect, useImperativeHandle, useRef, useState, forwardRef } from "react";
import * as THREE from "three";
import { RotateCcw, ZoomIn, ZoomOut } from "lucide-react";

export interface PoseAngleState {
  yawDeg: number; // 0 = front, 90 = right, 180 = back, -90 = left
  pitchDeg: number; // -20..25
  zoom: number; // 0.75..1.45
  label: string;
  promptHint: string;
}

export interface Mannequin3DHandle {
  captureSnapshot: () => string | null;
  getPoseState: () => PoseAngleState;
}

interface Props {
  onChange?: (pose: PoseAngleState) => void;
}

function describeAngle(yawDeg: number, pitchDeg: number, zoom: number): { label: string; promptHint: string } {
  const norm = ((yawDeg % 360) + 360) % 360;
  let viewVi = "Chính diện (Mặt trước)";
  let viewEn = "straight front-facing full-body view";

  if (norm >= 335 || norm < 25) {
    viewVi = "Chính diện (Mặt trước)";
    viewEn = "straight front-facing view, facing directly toward the camera";
  } else if (norm >= 25 && norm < 70) {
    viewVi = "Góc nghiêng 3/4 phải";
    viewEn = "three-quarter right angle view (body turned ~45 degrees to the right)";
  } else if (norm >= 70 && norm < 115) {
    viewVi = "Góc nghiêng ngang bên phải";
    viewEn = "right side profile view (body turned ~90 degrees)";
  } else if (norm >= 115 && norm < 155) {
    viewVi = "Góc lưng 3/4 phải";
    viewEn = "rear three-quarter right view showing the back design of the outfit";
  } else if (norm >= 155 && norm < 205) {
    viewVi = "Mặt sau (Lưng váy)";
    viewEn = "straight back view from behind, clearly showing the back silhouette and zipper/cape details of the garment";
  } else if (norm >= 205 && norm < 245) {
    viewVi = "Góc lưng 3/4 trái";
    viewEn = "rear three-quarter left view showing the back and side drape of the garment";
  } else if (norm >= 245 && norm < 290) {
    viewVi = "Góc nghiêng ngang bên trái";
    viewEn = "left side profile view (body turned ~90 degrees to the left)";
  } else {
    viewVi = "Góc nghiêng 3/4 trái";
    viewEn = "three-quarter left angle view (body turned ~45 degrees to the left)";
  }

  const framingEn =
    zoom > 1.2
      ? "medium close-up editorial framing from waist up"
      : zoom < 0.9
      ? "wide full-length runway framing from head to shoes"
      : "full-body studio portrait framing";

  const camPitchEn =
    pitchDeg > 10 ? "slightly high-angle camera" : pitchDeg < -8 ? "slightly low-angle elongating fashion camera" : "eye-level studio camera";

  return {
    label: `${viewVi} · ${Math.round(norm)}°`,
    promptHint: `${viewEn}, ${framingEn}, ${camPitchEn}`,
  };
}

export const Mannequin3D = forwardRef<Mannequin3DHandle, Props>(function Mannequin3D({ onChange }, ref) {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const groupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  const [yaw, setYaw] = useState(0);
  const [pitch, setPitch] = useState(0);
  const [zoom, setZoom] = useState(1);

  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const stateRef = useRef({ yaw: 0, pitch: 0, zoom: 1 });

  const syncState = (nextYaw: number, nextPitch: number, nextZoom: number) => {
    const clampedPitch = Math.max(-18, Math.min(24, nextPitch));
    const clampedZoom = Math.max(0.75, Math.min(1.45, nextZoom));
    stateRef.current = { yaw: nextYaw, pitch: clampedPitch, zoom: clampedZoom };
    setYaw(nextYaw);
    setPitch(clampedPitch);
    setZoom(clampedZoom);

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.degToRad(nextYaw);
      groupRef.current.rotation.x = THREE.MathUtils.degToRad(clampedPitch * 0.45);
    }
    if (cameraRef.current) {
      cameraRef.current.position.z = 4.6 / clampedZoom;
    }

    const desc = describeAngle(nextYaw, clampedPitch, clampedZoom);
    onChange?.({
      yawDeg: nextYaw,
      pitchDeg: clampedPitch,
      zoom: clampedZoom,
      ...desc,
    });
  };

  useImperativeHandle(ref, () => ({
    captureSnapshot: () => {
      if (!rendererRef.current) return null;
      return rendererRef.current.domElement.toDataURL("image/png");
    },
    getPoseState: () => {
      const { yaw: y, pitch: p, zoom: z } = stateRef.current;
      return { yawDeg: y, pitchDeg: p, zoom: z, ...describeAngle(y, p, z) };
    },
  }));

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 280;
    const height = container.clientHeight || 340;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#f3ece2");

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 4.6);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererRef.current = renderer;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.35);
    keyLight.position.set(3, 5, 4);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xc5a880, 0.75);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    // Stylized Luxury Fashion Mannequin Group
    const figure = new THREE.Group();
    groupRef.current = figure;

    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xdccab3,
      roughness: 0.42,
      metalness: 0.08,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: 0x2a231e,
      roughness: 0.35,
      metalness: 0.25,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xc5a880,
      roughness: 0.28,
      metalness: 0.65,
    });

    // Head
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 32, 32), bodyMat);
    head.scale.set(0.88, 1.08, 0.92);
    head.position.set(0, 1.38, 0);
    figure.add(head);

    // Subtle facial direction indicator (so user clearly sees Front vs Back)
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.09, 16), goldMat);
    nose.rotation.x = Math.PI / 2;
    nose.position.set(0, 1.36, 0.18);
    figure.add(nose);

    // Hair bun at back (clear visual cue for Back view)
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.095, 24, 24), accentMat);
    bun.position.set(0, 1.4, -0.17);
    figure.add(bun);

    // Neck
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.075, 0.18, 24), bodyMat);
    neck.position.set(0, 1.15, 0);
    figure.add(neck);

    // Upper Torso (Bust / Shoulders)
    const upperTorso = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.16, 0.5, 32), bodyMat);
    upperTorso.scale.set(1.05, 1, 0.68);
    upperTorso.position.set(0, 0.84, 0);
    figure.add(upperTorso);

    // Waist ring (gold couture detail)
    const waistBelt = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.014, 12, 32), goldMat);
    waistBelt.rotation.x = Math.PI / 2;
    waistBelt.scale.set(1.04, 0.72, 1);
    waistBelt.position.set(0, 0.58, 0);
    figure.add(waistBelt);

    // Hips / Skirt Silhouette
    const hips = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.27, 0.36, 32), bodyMat);
    hips.scale.set(1.06, 1, 0.74);
    hips.position.set(0, 0.4, 0);
    figure.add(hips);

    // Arms
    const armGeo = new THREE.CapsuleGeometry(0.052, 0.62, 12, 16);
    const leftArm = new THREE.Mesh(armGeo, bodyMat);
    leftArm.position.set(-0.34, 0.67, 0.02);
    leftArm.rotation.z = 0.14;
    figure.add(leftArm);

    const rightArm = new THREE.Mesh(armGeo, bodyMat);
    rightArm.position.set(0.34, 0.67, 0.02);
    rightArm.rotation.z = -0.14;
    figure.add(rightArm);

    // Legs
    const legGeo = new THREE.CapsuleGeometry(0.072, 0.98, 12, 20);
    const leftLeg = new THREE.Mesh(legGeo, bodyMat);
    leftLeg.position.set(-0.12, -0.35, 0);
    figure.add(leftLeg);

    const rightLeg = new THREE.Mesh(legGeo, bodyMat);
    rightLeg.position.set(0.12, -0.35, 0);
    figure.add(rightLeg);

    // Turntable pedestal with front arrow
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.62, 0.06, 48), accentMat);
    base.position.set(0, -0.95, 0);
    figure.add(base);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.012, 12, 48), goldMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, -0.92, 0);
    figure.add(ring);

    const frontMarker = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 16), goldMat);
    frontMarker.rotation.x = Math.PI / 2;
    frontMarker.position.set(0, -0.92, 0.66);
    figure.add(frontMarker);

    figure.position.y = -0.1;
    scene.add(figure);

    let animId = 0;
    const renderLoop = () => {
      animId = requestAnimationFrame(renderLoop);
      renderer.render(scene, camera);
    };
    renderLoop();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 280;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    syncState(stateRef.current.yaw + dx * 0.9, stateRef.current.pitch + dy * 0.35, stateRef.current.zoom);
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  const desc = describeAngle(yaw, pitch, zoom);

  return (
    <div className="border border-[#1a1614]/15 bg-[#f3ece2] p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] tracking-[0.24em] uppercase text-[#8f6e40] font-semibold">
            Định Hướng Góc 3D
          </p>
          <p className="text-xs font-medium text-[#1a1614] mt-0.5">{desc.label}</p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => syncState(yaw, pitch, zoom - 0.12)}
            className="p-1.5 border border-[#1a1614]/20 hover:bg-[#1a1614] hover:text-white transition cursor-pointer"
            title="Thu nhỏ"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => syncState(yaw, pitch, zoom + 0.12)}
            className="p-1.5 border border-[#1a1614]/20 hover:bg-[#1a1614] hover:text-white transition cursor-pointer"
            title="Phóng to"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => syncState(0, 0, 1)}
            className="p-1.5 border border-[#1a1614]/20 hover:bg-[#1a1614] hover:text-white transition cursor-pointer"
            title="Đặt lại góc chính diện"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive 3D Viewport */}
      <div
        ref={mountRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="w-full h-64 sm:h-72 cursor-grab active:cursor-grabbing touch-none relative overflow-hidden border border-[#1a1614]/10"
      />

      <p className="text-[11px] text-[#6f655c] text-center">
        Giữ &amp; kéo nhân vật để xoay 360° (Mũi tên vàng = Mặt trước · Búi tóc = Mặt sau)
      </p>

      {/* Preset Angle Quick Buttons */}
      <div className="grid grid-cols-4 gap-1.5">
        {[
          { label: "Trước", deg: 0 },
          { label: "3/4 Phải", deg: 45 },
          { label: "3/4 Trái", deg: 315 },
          { label: "Mặt Sau", deg: 180 },
        ].map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => syncState(preset.deg, 0, zoom)}
            className="py-1.5 text-[10px] tracking-[0.12em] uppercase border border-[#1a1614]/20 hover:bg-[#1a1614] hover:text-[#f7f3ec] transition cursor-pointer"
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
});
