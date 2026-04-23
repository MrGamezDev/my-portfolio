/**
 * @infrastructure Static project data — bilingual (EN / ES)
 * Technical fields (stack names, layer names) are kept in English as they are
 * proper nouns and language-agnostic in a professional context.
 */

import { Project } from '../../domain/entities/project.entity';
import { ls } from '../../domain/entities/locale.entity';

export const PROJECTS_DATA: readonly Project[] = [
  {
    id: 'cancilleria-hrm',
    slug: 'cancilleria-enterprise-platform',
    title: ls('Enterprise HR & Asset Management Platform','Plataforma Empresarial de Gestión de Activos y Recursos Humanos'),
    organization: 'Ministerio de Relaciones Exteriores (Cancillería)',
    role: 'Fullstack Developer',
    period: { start: '2023-01', end: '2024-05' },
    status: 'production',
    category: 'public-sector',
    isFeatured: true,

    summary: ls(
      'Centralized platform developed to replace a legacy system, optimizing employee registration and data management for diplomatic representations and consulates.',
      'Plataforma centralizada desarrollada para sustituir un sistema legacy, optimizando el registro de empleados y la gestión de datos para representaciones diplomáticas y consulares.'
    ),

    problem: ls(
      'The Ministry managed employee data through a fragmented ecosystem of legacy systems and siloed desktop applications distributed across multiple departments and geographic locations. This infrastructure led to significant data inconsistencies, audit failures, and an inability to produce real-time consolidated reporting. Furthermore, the absence of a Single Source of Truth (SSOT) meant that information across different platforms was frequently outdated and out of sync, hindering operational reliability and data-driven decision-making.',
      'El Ministerio operaba bajo una infraestructura fragmentada, basada en sistemas legados y aplicaciones locales distribuidas en diversas dependencias y zonas geográficas. Esta descentralización provocaba graves inconsistencias en la información, vulnerabilidades en los procesos de auditoría y la imposibilidad de generar reportes consolidados en tiempo real. La falta de una Fuente Única de Verdad (Single Source of Truth) resultaba en datos desfasados y desincronizados, comprometiendo la integridad operativa y la toma de decisiones basada en evidencia.'
    ),

    solution: ls(
      'Designed and delivered a centralized web platform with role-based access control using Keycloak (IAM), a flexible GraphQL API layer via Hasura, and an Angular frontend. Deployed on-premises using Docker containers orchestrated behind an Nginx reverse proxy, ensuring data sovereignty compliance.',
      'Se diseñó y entregó una plataforma web centralizada con control de acceso basado en roles mediante Keycloak (IAM), una capa de API GraphQL flexible a través de Hasura y un frontend Angular. Desplegado on-premises con contenedores Docker orquestados detrás de un proxy inverso Nginx, garantizando el cumplimiento de soberanía de datos.'
    ),

    impact: {
      en: [
        'Reduced data entry lead times by implementing a user-centric interface tailored to streamline workflows.',
        'Deployed a dedicated audit schema to manage comprehensive transaction traceability and compliance monitoring.',
        'Implemented a robust identity management system with granular, Role-Based Access Control (RBAC).',
        'Successfully migrated data from legacy databases with zero data loss, maintaining absolute information integrity during the transition.',
      ],
      es: [
        'Reducción de los tiempos de registro mediante una interfaz intuitiva centrada en la experiencia de usuario (UX).',
        'Implementación de un esquema de auditoría dedicado (audit) para garantizar la trazabilidad completa de cada transacción.',
        'Administración centralizada de identidades con permisos granulares basados en roles (RBAC) y perfiles definidos.',
        'Ejecución de procesos de transición de datos desde sistemas legados con cero pérdida de integridad, asegurando la continuidad del negocio.',
      ],
    },

    techStack: {
      frontend: ['Angular 17', 'PrimeNG', 'RxJS', 'TypeScript'],
      backend: ['Hasura GraphQL Engine'],
      infrastructure: ['Docker', 'Docker Compose', 'Nginx', 'Reverse Proxy'],
      databases: ['PostgreSQL 15'],
    },
    architectureLayers: [
      { name: 'Client', technology: 'Angular 17 + PrimeNG', description: 'SPA with lazy-loaded modules, reactive forms and role-based UI guards.', icon: 'pi-desktop' },
      { name: 'Nginx Reverse Proxy', technology: 'Nginx 1.25', description: 'Terminates SSL, routes traffic to containers, serves static Angular build.', icon: 'pi-server' },
      { name: 'Identity Provider', technology: 'Keycloak 22', description: 'OpenID Connect / OAuth2 IAM. Issues JWTs consumed by Hasura permissions.', icon: 'pi-shield' },
      { name: 'GraphQL API', technology: 'Hasura GraphQL Engine', description: 'Auto-generated CRUD API with row-level security based on Keycloak JWT claims.', icon: 'pi-sitemap' },
      { name: 'Database', technology: 'PostgreSQL 15', description: 'Relational store with row-level security policies enforced at DB level.', icon: 'pi-database' },
    ],
    coverImage: 'assets/images/cancilleria-cover.webp',
  },

  {
    id: 'minsal-validation',
    slug: 'minsal-medical-validation',
    title: ls('Assets Management System','Sistema de Activo Fijo'),
    organization: 'Ministerio de Relaciones Exteriores (Cancillería)',
    role: 'Fullstack Developer',
    period: { start: '2024-08', end: '2025-06' },
    status: 'production',
    category: 'public-sector',
    isFeatured: true,

    summary: ls(
      'Comprehensive asset management system for El Salvador Ministry of Foreign Affairs, automating the control of property and vehicle fleets across headquarters and diplomatic missions, ensuring full compliance with public regulations.',
      'Sistema integral de gestión de activos diseñado para el Ministerio de Relaciones Exteriores de El Salvador, automatizando el control de bienes muebles y flota vehicular en sedes centrales y misiones diplomáticas, bajo estricto cumplimiento de la normativa pública.'
    ),

    problem: ls(
      'The previous system had security vulnerabilities and technical limitations; due to recent changes, it was no longer able to adapt to current requirements.',
      'El sistema anterior presentaba vulnerabilidades de seguridad y limitaciones técnicas; debido a cambios recientes en los requerimientos, ya no lograba adaptarse a las necesidades actuales de la institución.'
    ),

    solution: ls(
      'A new Angular-based system was developed, leveraging modern tools to implement robust authorization workflows, advanced reporting, and accessibility enhancements, along with new sections providing more granular detail.',
      'Se desarrolló un nuevo sistema basado en Angular que integra herramientas avanzadas para implementar flujos de autorización, sistemas de reportería moderna y mejoras significativas en la accesibilidad. Además, se incorporaron nuevas secciones con un mayor nivel de detalle para optimizar la experiencia del usuario.'
    ),

    impact: {
      en: [
        'Reduced average document processing time from 3 weeks to 4 business days',
        'Achieved 100% traceability for all document state transitions (audit log)',
        'Enabled parallel processing of 5 independent validation stages',
        'Integrated with existing MINSAL Active Directory for staff authentication',
      ],
      es: [
        'Redujo el tiempo promedio de procesamiento de documentos de 3 semanas a 4 días hábiles',
        'Logró trazabilidad del 100% para todas las transiciones de estado (registro de auditoría)',
        'Habilitó el procesamiento paralelo de 5 etapas de validación independientes',
        'Integrado con el Active Directory existente de MINSAL para autenticación de personal',
      ],
    },

    techStack: {
      frontend: ['Angular 15', 'PrimeNG'],
      backend: ['Hasura Graphql'],
      infrastructure: ['Linux Ubuntu Server', 'PM2', 'Nginx'],
      databases: ['PostgreSQL 15'],
    },
    architectureLayers: [
      { name: 'Client', technology: 'Angular 15', description: 'Form-driven SPA for document submission and real-time status tracking.', icon: 'pi-desktop' },
      { name: 'Reverse Proxy', technology: 'Nginx', description: 'Load balancer with process management for Node.js cluster.', icon: 'pi-server' },
      { name: 'Hasura Graphql', technology: 'GraphQL Engine', description: 'State-machine-based workflow engine with event-driven transitions.', icon: 'pi-cog' },
      { name: 'Database', technology: 'PostgreSQL 15', description: 'PostgreSQL for persistent state', icon: 'pi-database' },
    ],
    coverImage: 'assets/images/minsal-cover.webp',
  },
];
