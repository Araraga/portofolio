'use client';

import React from 'react';

export function TechIcon({ name, className = 'w-6 h-6' }: { name: string; className?: string }) {
  const key = name.toLowerCase();

  // ESP32 / Microcontroller Chip
  if (key.includes('esp32')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" fill="currentColor" fillOpacity="0.25" />
        <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
      </svg>
    );
  }

  // FreeRTOS (Real-time concentric clock/scheduler pulse)
  if (key.includes('freertos')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3.5 2" />
        <path d="M5.5 5.5 7 7M18.5 5.5 17 7" />
      </svg>
    );
  }

  // LoRa & GPS (RF wave + pin)
  if (key.includes('lora')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7" />
        <path d="M5.5 5.5a9.2 9.2 0 0 0 0 13M18.5 5.5a9.2 9.2 0 0 1 0 13" />
      </svg>
    );
  }

  // MQTT (Pub/Sub nodes)
  if (key.includes('mqtt')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M4 20h16V4" opacity="0.25" />
        <path d="M4 17a3 3 0 0 1 3 3" />
        <path d="M4 12a8 8 0 0 1 8 8" />
        <path d="M4 7a13 13 0 0 1 13 13" />
        <circle cx="18.5" cy="5.5" r="2" fill="currentColor" />
      </svg>
    );
  }

  // C / C++
  if (key.includes('c++') || key.includes('c /')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 2.5 20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5Z" />
        <path d="M13.5 9.2a3.3 3.3 0 1 0 0 5.6" />
        <path d="M15.5 12h3M17 10.5v3" />
      </svg>
    );
  }

  // CAD & 3D Print
  if (key.includes('cad')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" />
        <path d="M12 11.5 20 7M12 11.5 4 7M12 11.5V21.5" />
      </svg>
    );
  }

  // Next.js
  if (key.includes('next')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8.5 16V8.5l8.2 10.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15.5 8.5v5.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  // TypeScript
  if (key.includes('typescript')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <rect x="3" y="3" width="18" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.7" />
        <path d="M6.8 10.5h5.4M9.5 10.5v6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M17.4 11.6c-.4-.7-1.1-1.1-2-1.1-1.1 0-1.9.6-1.9 1.5 0 2.1 4.1 1.3 4.1 3.5 0 1.1-.9 1.8-2.2 1.8-1.1 0-1.9-.5-2.3-1.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  // Three.js
  if (key.includes('three')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M4 4.5 20 8.8 8.3 20.5 4 4.5Z" />
        <path d="M12 6.6 6.2 12.5 14.1 14.6 12 6.6Z" />
      </svg>
    );
  }

  // Flutter
  if (key.includes('flutter')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M14.5 3 5.5 12l2.8 2.8L20 3h-5.5Z" />
        <path d="M14.5 11.5 9.8 16.2 14.5 21H20l-4.7-4.8 4.7-4.7h-5.5Z" />
      </svg>
    );
  }

  // Node & Express
  if (key.includes('node')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 2.5 20.2 7.2v9.6L12 21.5 3.8 16.8V7.2L12 2.5Z" />
        <path d="M9 15V9l6 6V9" />
      </svg>
    );
  }

  // Laravel
  if (key.includes('laravel')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M3.5 6.5 8 4l4.5 2.5v5.5L8 14.5 3.5 12V6.5Z" />
        <path d="M12.5 12 17 9.5 21 11.8v5.2L16.5 19.5 8 14.5" />
        <path d="M16.5 14v5.5M8 9v5.5" />
      </svg>
    );
  }

  // Figma
  if (key.includes('figma')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M9 3h3v6H9a3 3 0 1 1 0-6Z" />
        <path d="M12 3h3a3 3 0 1 1 0 6h-3V3Z" />
        <path d="M9 9h3v6H9a3 3 0 1 1 0-6Z" />
        <circle cx="15" cy="12" r="3" />
        <path d="M9 15h3v3a3 3 0 1 1-3-3Z" />
      </svg>
    );
  }

  // Photoshop
  if (key.includes('photoshop')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className}>
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.7" />
        <path d="M7.5 16.5v-9h3a2.4 2.4 0 0 1 0 4.8h-3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16.8 11.4c-.4-.6-1-.9-1.7-.9-.9 0-1.6.5-1.6 1.3 0 1.7 3.4 1.1 3.4 3 0 .9-.8 1.6-1.9 1.6-.9 0-1.6-.4-2-1" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
      </svg>
    );
  }

  // User Research
  if (key.includes('research')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <circle cx="10.5" cy="10.5" r="6" />
        <path d="m15 15 5 5" />
        <circle cx="10.5" cy="10.5" r="2" fill="currentColor" fillOpacity="0.3" />
      </svg>
    );
  }

  // Prototyping
  if (key.includes('prototyp')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="3" y="4" width="7" height="7" rx="1.5" />
        <rect x="14" y="13" width="7" height="7" rx="1.5" />
        <path d="M10 7.5h4.5a3 3 0 0 1 3 3V13" />
        <path d="m15 10.5 2.5 2.5 2.5-2.5" />
      </svg>
    );
  }

  // Design Ops / Default Layers
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </svg>
  );
}
