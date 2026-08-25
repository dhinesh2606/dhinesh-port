import React, { useEffect, useRef } from 'react';
import { usePortfolio } from '../context/PortfolioContext';

interface Star {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  alpha: number;
  twinkleSpeed: number;
  layer: number; // 1: far, 2: mid, 3: near
  vx: number;
  vy: number;
  hue: number;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  alpha: number;
  active: boolean;
}

interface CosmicDust {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
}

export const UniverseBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme, currentPreset, accentColor } = usePortfolio();
  const mousePos = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = window.innerWidth < 768;
    const starCount = isMobile ? 80 : 220;
    const dustCount = isMobile ? 12 : 30;

    const hues = currentPreset.starHues || [190, 210, 260];

    // Initialize Stars
    const stars: Star[] = [];
    for (let i = 0; i < starCount; i++) {
      const layer = Math.random() < 0.6 ? 1 : Math.random() < 0.85 ? 2 : 3;
      const hue = hues[Math.floor(Math.random() * hues.length)];
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: layer === 1 ? Math.random() * 1.2 + 0.5 : layer === 2 ? Math.random() * 1.8 + 1 : Math.random() * 2.4 + 1.5,
        baseAlpha: Math.random() * 0.6 + 0.2,
        alpha: Math.random() * 0.6 + 0.2,
        twinkleSpeed: Math.random() * 0.03 + 0.008,
        layer,
        vx: (Math.random() - 0.5) * 0.15 * layer,
        vy: (Math.random() - 0.5) * 0.15 * layer,
        hue,
      });
    }

    // Initialize Cosmic Dust Orbs
    const dusts: CosmicDust[] = [];
    const currentColors = theme === 'dark' ? currentPreset.dustColorsDark : currentPreset.dustColorsLight;

    for (let i = 0; i < dustCount; i++) {
      dusts.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * (isMobile ? 120 : 250) + 80,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.5 + 0.3,
        color: currentColors[Math.floor(Math.random() * currentColors.length)],
      });
    }

    // Shooting stars
    const shootingStars: ShootingStar[] = [];
    let nextShootingStarTime = Date.now() + Math.random() * 3000 + 2000;

    const spawnShootingStar = () => {
      shootingStars.push({
        x: Math.random() * width * 0.8 + width * 0.1,
        y: Math.random() * (height * 0.4),
        length: Math.random() * 80 + 60,
        speed: Math.random() * 8 + 12,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2, // ~45 deg
        alpha: 1,
        active: true,
      });
    };

    // Mouse movement listener with smooth interpolation
    const handleMouseMove = (e: MouseEvent) => {
      if (isMobile) return;
      mousePos.current.targetX = e.clientX;
      mousePos.current.targetY = e.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mousePos.current.targetX = e.touches[0].clientX;
        mousePos.current.targetY = e.touches[0].clientY;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Render loop
    let lastTime = performance.now();

    const render = (currentTime: number) => {
      const delta = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      // Mouse smooth interpolation
      mousePos.current.x += (mousePos.current.targetX - mousePos.current.x) * 0.05;
      mousePos.current.y += (mousePos.current.targetY - mousePos.current.y) * 0.05;

      // 1. Draw Background Gradient
      if (theme === 'dark') {
        const bgGrad = ctx.createRadialGradient(
          width / 2,
          height / 3,
          50,
          width / 2,
          height / 2,
          Math.max(width, height)
        );
        bgGrad.addColorStop(0, '#0a0d1e');
        bgGrad.addColorStop(0.5, '#060814');
        bgGrad.addColorStop(1, '#03040a');
        ctx.fillStyle = bgGrad;
      } else {
        const bgGrad = ctx.createLinearGradient(0, 0, width, height);
        bgGrad.addColorStop(0, '#f8fafc');
        bgGrad.addColorStop(0.5, '#f1f5f9');
        bgGrad.addColorStop(1, '#e2e8f0');
        ctx.fillStyle = bgGrad;
      }
      ctx.fillRect(0, 0, width, height);

      // 2. Draw Subtle Cosmic Nebula Dust Orbs
      dusts.forEach((dust) => {
        dust.x += dust.vx;
        dust.y += dust.vy;

        if (dust.x < -dust.radius) dust.x = width + dust.radius;
        if (dust.x > width + dust.radius) dust.x = -dust.radius;
        if (dust.y < -dust.radius) dust.y = height + dust.radius;
        if (dust.y > height + dust.radius) dust.y = -dust.radius;

        const radial = ctx.createRadialGradient(dust.x, dust.y, 0, dust.x, dust.y, dust.radius);
        radial.addColorStop(0, dust.color);
        radial.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = radial;
        ctx.beginPath();
        ctx.arc(dust.x, dust.y, dust.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // 3. Draw Stars & Particles
      const mouseX = mousePos.current.x;
      const mouseY = mousePos.current.y;

      stars.forEach((star) => {
        // Natural movement
        star.x += star.vx;
        star.y += star.vy;

        // Wrap around screen
        if (star.x < 0) star.x = width;
        if (star.x > width) star.x = 0;
        if (star.y < 0) star.y = height;
        if (star.y > height) star.y = 0;

        // Twinkle
        star.alpha += star.twinkleSpeed;
        if (star.alpha > star.baseAlpha + 0.35 || star.alpha < star.baseAlpha - 0.25) {
          star.twinkleSpeed = -star.twinkleSpeed;
        }

        // Parallax cursor reaction (gentle push/pull)
        let renderX = star.x;
        let renderY = star.y;

        if (mouseX > 0 && mouseY > 0 && !isMobile) {
          const dx = mouseX - star.x;
          const dy = mouseY - star.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 200;

          if (dist < maxDist) {
            const force = (1 - dist / maxDist) * (star.layer * 6);
            renderX -= (dx / dist) * force;
            renderY -= (dy / dist) * force;
          }
        }

        // Render Star
        ctx.save();
        ctx.beginPath();
        ctx.arc(renderX, renderY, star.size, 0, Math.PI * 2);

        if (theme === 'dark') {
          ctx.fillStyle = `hsla(${star.hue}, 85%, 85%, ${Math.max(0.08, Math.min(star.alpha, 0.95))})`;
          if (star.layer >= 2) {
            ctx.shadowBlur = star.size * 3;
            ctx.shadowColor = `hsla(${star.hue}, 100%, 75%, 0.6)`;
          }
        } else {
          ctx.fillStyle = `hsla(${star.hue}, 60%, 45%, ${Math.max(0.05, Math.min(star.alpha * 0.6, 0.5))})`;
        }

        ctx.fill();
        ctx.restore();
      });

      // 4. Update & Spawn Shooting Stars
      if (Date.now() > nextShootingStarTime) {
        spawnShootingStar();
        nextShootingStarTime = Date.now() + Math.random() * 6000 + 4000;
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        if (!s.active) continue;

        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.alpha -= 0.015;

        if (s.alpha <= 0 || s.x > width + 100 || s.y > height + 100) {
          s.active = false;
          shootingStars.splice(i, 1);
          continue;
        }

        // Draw trail
        const tailX = s.x - Math.cos(s.angle) * s.length;
        const tailY = s.y - Math.sin(s.angle) * s.length;

        const grad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        if (theme === 'dark') {
          grad.addColorStop(0, 'rgba(0, 0, 0, 0)');
          grad.addColorStop(0.7, `rgba(${currentPreset.primaryRgb}, ${s.alpha * 0.5})`);
          grad.addColorStop(1, `rgba(255, 255, 255, ${s.alpha})`);
        } else {
          grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
          grad.addColorStop(0.7, `rgba(${currentPreset.primaryRgb}, ${s.alpha * 0.4})`);
          grad.addColorStop(1, `rgba(30, 41, 59, ${s.alpha * 0.6})`);
        }

        ctx.save();
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        // Glowing head
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = theme === 'dark' ? `rgba(255, 255, 255, ${s.alpha})` : `rgba(15, 23, 42, ${s.alpha})`;
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [theme, accentColor]);

  return (
    <canvas
      id="universe-canvas"
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-700"
      aria-hidden="true"
    />
  );
};
