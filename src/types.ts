/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'en' | 'ar';

export interface SaaSProduct {
  id: string;
  name: string;
  nameAr: string;
  url: string;
  tagline: string;
  taglineAr: string;
  description: string;
  descriptionAr: string;
  metrics: {
    label: string;
    labelAr: string;
    value: string;
  }[];
  utilities: string[];
  utilitiesAr: string[];
  color: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  titleAr: string;
  desc: string;
  descAr: string;
  iconName: string;
}

export interface RoadmapPhase {
  phase: number;
  title: string;
  titleAr: string;
  status: 'completed' | 'in-progress' | 'upcoming' | 'future';
  statusLabel: string;
  statusLabelAr: string;
  details: string[];
  detailsAr: string[];
}

export interface FAQItem {
  question: string;
  questionAr: string;
  answer: string;
  answerAr: string;
}

export interface TechItem {
  name: string;
  category: string;
  categoryAr: string;
  desc: string;
  descAr: string;
  iconName: string;
}

export interface StatItem {
  value: string;
  label: string;
  labelAr: string;
  category: string;
  categoryAr: string;
}
