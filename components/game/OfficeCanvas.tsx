'use client';

import React, { useRef, useEffect, useState } from 'react';
import { CompanyState, Employee, OfficeRoom, OfficeFurniture } from '@/types/game';
import { ROLE_INFO } from '@/lib/constants';
import { ZoomIn, ZoomOut, RotateCcw, Coffee, User } from 'lucide-react';
import { playSound } from '@/lib/sound';

interface OfficeCanvasProps {
  state: CompanyState;
  selectedEmployeeId: string | null;
  onSelectEmployee: (id: string | null) => void;
  selectedRoomId: string | null;
  onSelectRoom: (id: string | null) => void;
  onQuickRestEmployee?: (id: string) => void;
}

// Helper: Draw Office Furniture
const drawFurniture = (ctx: CanvasRenderingContext2D, item: OfficeFurniture, tick: number) => {
  ctx.save();

  if (item.type === 'desk') {
    const centerX = item.x + item.width / 2;

    // 1. Ergonomic Swivel Chair (drawn behind/under desk)
    // Caster wheel base
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(centerX - 10, item.y + item.height + 12);
    ctx.lineTo(centerX + 10, item.y + item.height + 12);
    ctx.moveTo(centerX, item.y + item.height + 4);
    ctx.lineTo(centerX, item.y + item.height + 14);
    ctx.stroke();

    // Chair seat cushion
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.roundRect(centerX - 11, item.y + item.height - 1, 22, 10, 3);
    ctx.fill();

    // Chair backrest
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.roundRect(centerX - 10, item.y + item.height + 7, 20, 4, 2);
    ctx.fill();

    // Armrests
    ctx.fillStyle = '#64748b';
    ctx.fillRect(centerX - 13, item.y + item.height, 2, 8);
    ctx.fillRect(centerX + 11, item.y + item.height, 2, 8);

    // 2. Desk Wooden Surface
    ctx.fillStyle = '#f1f5f9';
    ctx.beginPath();
    ctx.roundRect(item.x, item.y, item.width, item.height, 6);
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Subtle desk wood grain / border accent
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(item.x + 3, item.y + 3, item.width - 6, 2);

    // Desk accessory: Coffee mug
    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(item.x + 10, item.y + 12, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(item.x + 10, item.y + 12, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#78350f'; // coffee
    ctx.beginPath();
    ctx.arc(item.x + 10, item.y + 12, 2, 0, Math.PI * 2);
    ctx.fill();

    // 3. Monitor Stand & Screen (Centered with desk)
    // Pedestal base
    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.roundRect(centerX - 8, item.y + 22, 16, 4, 2);
    ctx.fill();

    // Stand neck
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(centerX - 2, item.y + 18, 4, 5);

    // Monitor Outer Bezel
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.roundRect(centerX - 18, item.y + 6, 36, 17, 3);
    ctx.fill();

    // Glowing Display Screen
    ctx.fillStyle = '#090d16';
    ctx.beginPath();
    ctx.roundRect(centerX - 16, item.y + 8, 32, 13, 2);
    ctx.fill();

    // Animated Code / Charts on Screen
    const screenPhase = Math.floor(tick / 20) % 3;
    if (screenPhase === 0) {
      // Syntax highlighting lines
      ctx.fillStyle = '#38bdf8'; // cyan
      ctx.fillRect(centerX - 14, item.y + 10, 12, 2);
      ctx.fillStyle = '#ec4899'; // pink
      ctx.fillRect(centerX - 14, item.y + 13, 8, 2);
      ctx.fillStyle = '#22c55e'; // green
      ctx.fillRect(centerX - 14, item.y + 16, 18, 2);
    } else if (screenPhase === 1) {
      // Bar chart lines
      ctx.fillStyle = '#a855f7';
      ctx.fillRect(centerX - 14, item.y + 14, 4, 5);
      ctx.fillStyle = '#3b82f6';
      ctx.fillRect(centerX - 8, item.y + 11, 4, 8);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(centerX - 2, item.y + 9, 4, 10);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(centerX + 4, item.y + 12, 4, 7);
    } else {
      // Terminal prompt with blinking cursor
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(centerX - 14, item.y + 10, 16, 2);
      ctx.fillStyle = '#38bdf8';
      ctx.fillRect(centerX - 14, item.y + 14, 10, 2);
      if (tick % 30 < 15) {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(centerX - 2, item.y + 14, 3, 2);
      }
    }

    // 4. Keyboard (Centered with desk)
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.roundRect(centerX - 13, item.y + 30, 26, 8, 2);
    ctx.fill();
    // Key highlights
    ctx.fillStyle = '#64748b';
    ctx.fillRect(centerX - 11, item.y + 31, 22, 2);
    ctx.fillRect(centerX - 8, item.y + 34, 16, 2);

    // 5. Mousepad & Ergonomic Mouse
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.roundRect(centerX + 15, item.y + 29, 11, 10, 2);
    ctx.fill();
    // Mouse
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.roundRect(centerX + 17, item.y + 31, 7, 6, 2);
    ctx.fill();
    // Mouse glowing wheel
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(centerX + 20, item.y + 32, 1.5, 2);
  } else if (item.type === 'coffee_machine') {
    // Coffee Bar Counter
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.roundRect(item.x, item.y, item.width, item.height, 6);
    ctx.fill();
    ctx.strokeStyle = '#64748b';
    ctx.stroke();

    // Machine Body
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(item.x + 8, item.y + 6, item.width - 16, item.height - 12);
    // Steam animation
    const steamOffset = Math.sin(tick * 0.08) * 3;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(item.x + item.width / 2, item.y + 4);
    ctx.bezierCurveTo(
      item.x + item.width / 2 - 4, item.y - 4 + steamOffset,
      item.x + item.width / 2 + 4, item.y - 8 + steamOffset,
      item.x + item.width / 2, item.y - 12 + steamOffset
    );
    ctx.stroke();

    // Label Icon
    ctx.font = '16px serif';
    ctx.fillText('☕', item.x + 16, item.y + 26);
  } else if (item.type === 'water_cooler') {
    ctx.fillStyle = '#93c5fd';
    ctx.beginPath();
    ctx.roundRect(item.x, item.y, item.width, item.height, 8);
    ctx.fill();
    ctx.font = '14px serif';
    ctx.fillText('🚰', item.x + 6, item.y + 25);
  } else if (item.type === 'server_rack') {
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.roundRect(item.x, item.y, item.width, item.height, 4);
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.stroke();

    // Blinking LEDs
    const isGreen = (tick + item.x) % 40 < 20;
    ctx.fillStyle = isGreen ? '#22c55e' : '#0ea5e9';
    ctx.fillRect(item.x + 6, item.y + 10, 6, 4);
    ctx.fillRect(item.x + 6, item.y + 22, 6, 4);
    ctx.fillRect(item.x + 6, item.y + 34, 6, 4);
    ctx.fillStyle = !isGreen ? '#22c55e' : '#f59e0b';
    ctx.fillRect(item.x + 20, item.y + 10, 6, 4);
    ctx.fillRect(item.x + 20, item.y + 22, 6, 4);
  } else if (item.type === 'couch') {
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.roundRect(item.x, item.y, item.width, item.height, 8);
    ctx.fill();
    ctx.strokeStyle = '#be123c';
    ctx.stroke();
  } else if (item.type === 'whiteboard') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(item.x, item.y, item.width, item.height, 3);
    ctx.fill();
    ctx.strokeStyle = '#94a3b8';
    ctx.stroke();
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(item.x + 5, item.y + 8);
    ctx.lineTo(item.x + item.width - 5, item.y + 8);
    ctx.moveTo(item.x + 8, item.y + 14);
    ctx.lineTo(item.x + item.width - 12, item.y + 14);
    ctx.stroke();
  }

  ctx.restore();
};

// Helper: Draw Animated Employee Sprite
const drawEmployee = (ctx: CanvasRenderingContext2D, emp: Employee, isSelected: boolean, tick: number) => {
  ctx.save();

  // Subtle breathing / working micro-bounce
  const isWorking = emp.status === 'working';
  const bounce = isWorking ? Math.sin(tick * 0.18 + emp.x) * 1.5 : Math.sin(tick * 0.08 + emp.x) * 0.8;
  const posX = emp.x;
  const posY = emp.y + bounce;

  // Ground / Chair Shadow
  ctx.beginPath();
  ctx.ellipse(posX, posY + 16, 14, 5, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
  ctx.fill();

  // Selection Ring
  if (isSelected) {
    ctx.beginPath();
    ctx.arc(posX, posY, 22, 0, Math.PI * 2);
    ctx.strokeStyle = '#C8A96B';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Role Color & Meta
  const roleMeta = ROLE_INFO[emp.role] || { icon: '💼', title: 'Staff' };

  // 1. Torso / Shirt
  ctx.fillStyle = emp.avatarColor || '#3b82f6';
  ctx.beginPath();
  ctx.roundRect(posX - 9, posY - 1, 18, 16, 5);
  ctx.fill();

  // 2. Arms & Hands (Animated typing forward on the keyboard if working)
  if (isWorking) {
    const leftArmOffset = Math.sin(tick * 0.4) * 1.5;
    const rightArmOffset = Math.cos(tick * 0.4) * 1.5;

    // Sleeves
    ctx.fillStyle = emp.avatarColor || '#3b82f6';
    ctx.fillRect(posX - 12, posY + 1, 4, 8);
    ctx.fillRect(posX + 8, posY + 1, 4, 8);

    // Hands reaching to keyboard
    ctx.fillStyle = '#fed7aa'; // Skin tone
    ctx.fillRect(posX - 10, posY - 3 + leftArmOffset, 5, 5);
    ctx.fillRect(posX + 5, posY - 3 + rightArmOffset, 5, 5);
  } else {
    // Resting arms
    ctx.fillStyle = emp.avatarColor || '#3b82f6';
    ctx.fillRect(posX - 12, posY + 2, 4, 9);
    ctx.fillRect(posX + 8, posY + 2, 4, 9);
    ctx.fillStyle = '#fed7aa';
    ctx.fillRect(posX - 12, posY + 9, 4, 4);
    ctx.fillRect(posX + 8, posY + 9, 4, 4);
  }

  // 3. Head & Face
  ctx.fillStyle = '#fed7aa'; // Skin tone
  ctx.beginPath();
  ctx.arc(posX, posY - 7, 9, 0, Math.PI * 2);
  ctx.fill();

  // Eyes (looking forward towards screen)
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(posX - 4, posY - 8, 2, 2);
  ctx.fillRect(posX + 2, posY - 8, 2, 2);

  // Hair / Hat
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(posX, posY - 10, 8.5, Math.PI, Math.PI * 2);
  ctx.fill();

  // Role Mini Badge Icon
  ctx.font = '11px serif';
  ctx.fillText(roleMeta.icon, posX - 17, posY - 11);

  // Name Label Pill
  ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
  ctx.beginPath();
  ctx.roundRect(posX - emp.name.length * 3.5 - 6, posY - 28, emp.name.length * 7 + 12, 15, 4);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 9px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(emp.name, posX, posY - 17);

  // Status Indicator Emoji
  if (emp.stress > 65) {
    ctx.font = '12px serif';
    ctx.fillText('⚠️', posX + 10, posY - 12);
  } else if (isWorking) {
    const sparkles = ['⚡', '💡', '🔥', '📈', '✨'];
    const icon = sparkles[(Math.floor(tick / 25) + emp.name.length) % sparkles.length];
    ctx.font = '12px serif';
    ctx.fillText(icon, posX + 10, posY - 12);
  } else if (emp.status === 'on_break') {
    ctx.font = '12px serif';
    ctx.fillText('☕', posX + 10, posY - 12);
  }

  // Energy / Morale Mini Bar
  const barWidth = 22;
  const barHeight = 2.5;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
  ctx.fillRect(posX - barWidth / 2, posY + 19, barWidth, barHeight);
  ctx.fillStyle = emp.energy > 50 ? '#22c55e' : emp.energy > 20 ? '#eab308' : '#ef4444';
  ctx.fillRect(posX - barWidth / 2, posY + 19, (barWidth * emp.energy) / 100, barHeight);

  // Speech Bubble
  if (emp.speechBubble && emp.speechBubble.expiresAt > Date.now()) {
    const bubbleText = emp.speechBubble.text;
    const bWidth = Math.max(bubbleText.length * 6 + 18, 60);
    const bHeight = 22;
    const bX = posX;
    const bY = posY - 45;

    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(bX - bWidth / 2, bY - bHeight / 2, bWidth, bHeight, 6);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(bX - 4, bY + bHeight / 2);
    ctx.lineTo(bX, bY + bHeight / 2 + 5);
    ctx.lineTo(bX + 4, bY + bHeight / 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 9px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(bubbleText, bX, bY + 3);
  }

  ctx.restore();
};

export const OfficeCanvas: React.FC<OfficeCanvasProps> = ({
  state,
  selectedEmployeeId,
  onSelectEmployee,
  selectedRoomId,
  onSelectRoom,
  onQuickRestEmployee
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Pan & Zoom Camera State
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hoveredEntity, setHoveredEntity] = useState<{
    type: 'employee' | 'room';
    id: string;
    name: string;
    x: number;
    y: number;
  } | null>(null);

  // Resize Canvas to fit container with high DPI support
  useEffect(() => {
    const handleResize = () => {
      if (!containerRef.current || !canvasRef.current) return;
      const container = containerRef.current;
      const dpr = window.devicePixelRatio || 1;
      const width = container.clientWidth;
      const height = container.clientHeight;

      canvasRef.current.width = width * dpr;
      canvasRef.current.height = height * dpr;
      canvasRef.current.style.width = `${width}px`;
      canvasRef.current.style.height = `${height}px`;

      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.scale(dpr, dpr);
      }
    };

    handleResize();
    const observer = new ResizeObserver(handleResize);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    return () => observer.disconnect();
  }, []);

  // Main Render Loop
  useEffect(() => {
    let animationFrameId: number;
    let tickCount = 0;

    const render = () => {
      tickCount++;
      const canvas = canvasRef.current;
      if (!canvas || !containerRef.current) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;

      // Clear Canvas
      ctx.clearRect(0, 0, width, height);

      // Save context for Pan & Zoom
      ctx.save();
      ctx.translate(pan.x + width / 2, pan.y + height / 2);
      ctx.scale(zoom, zoom);
      ctx.translate(-400, -280);

      // 1. Draw Office Foundation Floor Grid
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(20, 20, 770, 520, 16);
      ctx.fill();
      ctx.strokeStyle = '#C7D3C0';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Subtle floor tiles
      ctx.strokeStyle = 'rgba(199, 211, 192, 0.4)';
      ctx.lineWidth = 1;
      for (let x = 30; x < 780; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 20);
        ctx.lineTo(x, 540);
        ctx.stroke();
      }
      for (let y = 30; y < 540; y += 30) {
        ctx.beginPath();
        ctx.moveTo(20, y);
        ctx.lineTo(790, y);
        ctx.stroke();
      }

      // 2. Draw Office Rooms
      state.rooms.forEach((room: OfficeRoom) => {
        const isSelected = room.id === selectedRoomId;

        // Room Flooring
        ctx.fillStyle = room.color || '#F7F4ED';
        ctx.beginPath();
        ctx.roundRect(room.x, room.y, room.width, room.height, 12);
        ctx.fill();

        // Room Wall Border
        ctx.strokeStyle = isSelected ? '#8FA28A' : '#C7D3C0';
        ctx.lineWidth = isSelected ? 3 : 2;
        ctx.stroke();

        // Room Header Label Tag
        ctx.fillStyle = isSelected ? '#8FA28A' : '#5A6B56';
        ctx.beginPath();
        ctx.roundRect(room.x + 12, room.y + 10, room.name.length * 7 + 36, 22, 6);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 11px system-ui, sans-serif';
        ctx.fillText(room.name, room.x + 20, room.y + 25);

        // Draw Furniture in Room
        room.furniture.forEach((item) => {
          drawFurniture(ctx, item, tickCount);
        });
      });

      // 3. Draw Employees
      state.employees.forEach((emp) => {
        drawEmployee(ctx, emp, emp.id === selectedEmployeeId, tickCount);
      });

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animationFrameId);
  }, [state, selectedEmployeeId, selectedRoomId, zoom, pan]);

  // Convert Mouse Event Coordinates to Game World Coordinates
  const getCanvasCoords = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return { worldX: 0, worldY: 0, screenX: 0, screenY: 0 };
    const rect = canvasRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const width = rect.width;
    const height = rect.height;

    const worldX = (clickX - (pan.x + width / 2)) / zoom + 400;
    const worldY = (clickY - (pan.y + height / 2)) / zoom + 280;

    return { worldX, worldY, screenX: clickX, screenY: clickY };
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const zoomDelta = e.deltaY < 0 ? 0.08 : -0.08;
    setZoom((prev) => Math.min(2.5, Math.max(0.5, prev + zoomDelta)));
  };

  // Canvas Mouse Down
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (e.button === 0) {
      const { worldX, worldY } = getCanvasCoords(e);

      const clickedEmp = state.employees.find((emp) => {
        const dist = Math.hypot(emp.x - worldX, emp.y - worldY);
        return dist < 24;
      });

      if (clickedEmp) {
        onSelectEmployee(clickedEmp.id);
        onSelectRoom(null);
        return;
      }

      const clickedRoom = state.rooms.find((room) => {
        return (
          worldX >= room.x &&
          worldX <= room.x + room.width &&
          worldY >= room.y &&
          worldY <= room.y + room.height
        );
      });

      if (clickedRoom) {
        onSelectRoom(clickedRoom.id);
        onSelectEmployee(null);
        return;
      }

      setIsPanning(true);
      setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isPanning) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
      return;
    }

    const { worldX, worldY, screenX, screenY } = getCanvasCoords(e);
    const emp = state.employees.find((e) => Math.hypot(e.x - worldX, e.y - worldY) < 22);
    if (emp) {
      setHoveredEntity({
        type: 'employee',
        id: emp.id,
        name: `${emp.name} (${ROLE_INFO[emp.role]?.title || emp.role}) - Morale: ${emp.morale}% | Stress: ${emp.stress}%`,
        x: screenX,
        y: screenY
      });
      return;
    }

    const room = state.rooms.find(
      (r) => worldX >= r.x && worldX <= r.x + r.width && worldY >= r.y && worldY <= r.y + r.height
    );
    if (room) {
      setHoveredEntity({
        type: 'room',
        id: room.id,
        name: `${room.name} (Lvl ${room.level})`,
        x: screenX,
        y: screenY
      });
      return;
    }

    setHoveredEntity(null);
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  const handleZoom = (delta: number) => {
    setZoom((prev) => Math.min(2.2, Math.max(0.6, prev + delta)));
    playSound('click');
  };

  const handleResetCamera = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    playSound('click');
  };

  return (
    <div
      ref={containerRef}
      id="office_canvas_container"
      className="relative w-full h-full bg-[#ECE7DC] overflow-hidden select-none"
    >
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        className={`w-full h-full block touch-none ${isPanning ? 'cursor-grabbing' : 'cursor-grab'}`}
      />

      {/* Top Left Live Floor HUD */}
      <div
        id="canvas_floor_hud"
        className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-[#F7F4ED]/90 backdrop-blur-md border border-[#C7D3C0] shadow-sm text-xs"
      >
        <span className="w-2 h-2 rounded-full bg-[#8FA28A] animate-pulse" />
        <span className="font-bold text-[#243324]">2D Isometric Floor</span>
        <span className="text-[#C7D3C0]">|</span>
        <span className="text-[#5A6B56]">
          {state.employees.length} Staff · {state.rooms.length} Rooms
        </span>
      </div>

      {/* Floating Canvas Camera Controls */}
      <div
        id="canvas_camera_controls"
        className="absolute bottom-5 left-5 flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#F7F4ED]/90 backdrop-blur-md border border-[#C7D3C0] shadow-md z-20"
      >
        <button
          onClick={() => handleZoom(0.15)}
          title="Zoom In"
          className="p-2 rounded-xl text-[#243324] hover:text-[#8FA28A] hover:bg-[#C7D3C0]/40 transition-colors"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={() => handleZoom(-0.15)}
          title="Zoom Out"
          className="p-2 rounded-xl text-[#243324] hover:text-[#8FA28A] hover:bg-[#C7D3C0]/40 transition-colors"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={handleResetCamera}
          title="Reset Camera & Centering"
          className="p-2 rounded-xl text-[#243324] hover:text-[#8FA28A] hover:bg-[#C7D3C0]/40 transition-colors text-xs font-semibold flex items-center gap-1.5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{Math.round(zoom * 100)}%</span>
        </button>
      </div>

      {/* Hover Tooltip Overlay */}
      {hoveredEntity && (
        <div
          style={{
            left: `${hoveredEntity.x + 12}px`,
            top: `${hoveredEntity.y - 36}px`
          }}
          className="pointer-events-none absolute z-30 px-3 py-1.5 rounded-xl bg-[#243324] text-[#F7F4ED] text-xs font-semibold shadow-lg border border-[#8FA28A] backdrop-blur-xs whitespace-nowrap animate-fade-in"
        >
          {hoveredEntity.name}
        </div>
      )}
    </div>
  );
};
