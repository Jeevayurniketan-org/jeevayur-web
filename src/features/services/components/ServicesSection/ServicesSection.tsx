import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { ServiceCard } from '../ServiceCard';
import type { AyurvedaService } from '../../types';
import {
  staggerContainerVariants,
  fadeUpVariants,
  standardViewport,
} from '@/shared/lib/animations';
import './ServicesSection.css';

const CLINICAL_SERVICES: AyurvedaService[] = [
  {
    id: 'metabolic-health',
    title: 'Metabolic Health',
    categoryTag: 'Prameha & Agni',
    description:
      'Ayurvedic evaluation and management of Prameha, lipid imbalances, and metabolic sluggishness through Agni balancing.',
    icon: '🌿',
    benefits: ['Insulin sensitivity support', 'Lipid balance & circulation', 'Agni metabolic rejuvenation'],
    duration: 'Personalized Plan',
  },
  {
    id: 'womens-health',
    title: "Women's Health",
    categoryTag: 'Stree Roga',
    description:
      'Holistic care for menstrual regularities, hormonal harmony, PCOD/PCOS, and cyclical vitality through herbs and lifestyle.',
    icon: '🌸',
    benefits: ['Hormonal balance', 'Menstrual rhythm support', 'Holistic female vitality'],
    duration: 'Ongoing Care',
  },
  {
    id: 'musculoskeletal-care',
    title: 'Musculoskeletal Care',
    categoryTag: 'Sandhi Chikitsa',
    description:
      'Classical management of joint mobility, spine health, cervical & lumbar stiffness, and degenerative discomfort.',
    icon: '🦴',
    benefits: ['Joint flexibility & ease', 'Spinal alignment support', 'Herbal anti-inflammatory relief'],
    duration: 'Custom Protocol',
  },
  {
    id: 'mental-wellbeing',
    title: 'Mental Well-being',
    categoryTag: 'Satvavajaya',
    description:
      'Integrating classical Satvavajaya concepts, mindful counseling, and stress mitigation for emotional equilibrium.',
    icon: '🧠',
    benefits: ['Stress & burnout recovery', 'Emotional resilience', 'Nervous system relaxation'],
    duration: '45-60 mins',
  },
  {
    id: 'digestive-health',
    title: 'Digestive Health',
    categoryTag: 'Jatharagni',
    description:
      'Restoring gut digestive fire (Jatharagni) to relieve bloating, IBS tendencies, acidity, and metabolic toxin buildup.',
    icon: '🔥',
    benefits: ['Agni digestive optimization', 'Ama toxin elimination', 'Balanced nutrient assimilation'],
    duration: 'Structured Care',
  },
  {
    id: 'skin-hair-health',
    title: 'Skin & Hair Health',
    categoryTag: 'Twak & Kesa',
    description:
      'Root-cause management for chronic skin flare-ups, eczema, psoriasis tendencies, acne, and scalp nourishment.',
    icon: '✨',
    benefits: ['Blood purification (Rakta Sodhana)', 'Natural skin glow', 'Hair follicle revitalization'],
    duration: 'Custom Program',
  },
  {
    id: 'neurological-health',
    title: 'Neurological Health',
    categoryTag: 'Vata & Majja',
    description:
      'Supportive classical care for nerve vitality, chronic headaches, sleep disturbances, and sensory rejuvenation.',
    icon: '⚡',
    benefits: ['Nerve tone strengthening', 'Restful sleep regulation', 'Pranic vitality restoration'],
    duration: 'Holistic Plan',
  },
  {
    id: 'respiratory-health',
    title: 'Respiratory Health',
    categoryTag: 'Pranavaha Srotas',
    description:
      'Strengthening Pranavaha srotas to relieve recurrent allergies, chronic sinusitis, cough, and bronchial sensitivity.',
    icon: '🌬️',
    benefits: ['Clear airway flow', 'Pranayama lung expansion', 'Allergic sensitivity reduction'],
    duration: 'Targeted Plan',
  },
  {
    id: 'geriatric-health',
    title: 'Geriatric Health',
    categoryTag: 'Rasayana Chikitsa',
    description:
      'Promoting healthy aging, preserving tissue strength (Dhatus), bone density, and memory in elder years.',
    icon: '🪵',
    benefits: ['Longevity & vitality support', 'Mobility & joint ease', 'Cognitive sharpness'],
    duration: 'Ongoing Rejuvenation',
  },
  {
    id: 'preventive-healthcare',
    title: 'Preventive Healthcare',
    categoryTag: 'Swasthavritta',
    description:
      'Constitution analysis (Prakriti), Dinacharya daily routines, and Ritucharya seasonal adjustments to maintain health.',
    icon: '☀️',
    benefits: ['Prakriti self-awareness', 'Circadian lifestyle rhythm', 'Sustainable disease prevention'],
    duration: 'Foundational Care',
  },
];

export const ServicesSection: React.FC = React.memo(() => {
  const services = CLINICAL_SERVICES;
  const [showAll, setShowAll] = useState(false);

  // Show 6 treatments (2 rows of 3) by default, or all when expanded
  const visibleServices = showAll ? services : services.slice(0, 6);

  return (
    <section id="services" className="services-section">
      {/* Header */}
      <motion.div
        className="services-header text-center"
        variants={staggerContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={standardViewport}
      >
        <motion.h2 className="section-title" variants={fadeUpVariants}>
          Ayurvedic Clinical Services
        </motion.h2>

        <motion.p className="services-subtitle" variants={fadeUpVariants}>
          Individualized healthcare consultations, classical herbal formulations, and personalized lifestyle guidance across our specialized treatment domains.
        </motion.p>
      </motion.div>

      {/* 3-Cards-Per-Line Grid */}
      {visibleServices.length > 0 && (
        <motion.div
          className="treatments-grid-3col"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={standardViewport}
        >
          {visibleServices.map((service, index) => {
            // If the last card is alone in its row (e.g. 10th card in a 3-col grid), center it in column 2
            const isCenteredSingle =
              visibleServices.length % 3 === 1 && index === visibleServices.length - 1;

            return (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                isCenteredSingle={isCenteredSingle}
              />
            );
          })}
        </motion.div>
      )}

      {/* Toggle View More/Less Button if more than 6 treatments */}
      {services.length > 6 && (
        <div className="services-toggle-wrap">
          <button
            type="button"
            className="services-toggle-btn"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
          >
            <span>{showAll ? 'Show Fewer Treatments' : `Explore All ${services.length} Treatments`}</span>
            {showAll ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      )}
    </section>
  );
});

ServicesSection.displayName = 'ServicesSection';
