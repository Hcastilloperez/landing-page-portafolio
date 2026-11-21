'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/** Quita la clase que oculta los elementos [data-gsap] una vez fijados sus estados iniciales. */
export function releaseGsapPending() {
  requestAnimationFrame(() => document.documentElement.classList.remove('gsap-pending'));
}

export const REDUCED = '(prefers-reduced-motion: reduce)';
export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

export { gsap, ScrollTrigger, useGSAP };
