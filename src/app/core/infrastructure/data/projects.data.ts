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
    title: 'Enterprise HR & Asset Management Platform',
    organization: 'Ministerio de Relaciones Exteriores (Cancillería)',
    role: 'Fullstack Developer',
    period: { start: '2023-01', end: '2024-06' },
    status: 'production',
    category: 'public-sector',
    isFeatured: true,

    summary: ls(
      'Unified platform replacing dispersed spreadsheet-based systems for managing employee records and institutional assets across multiple embassy offices.',
      'Plataforma centralizada que reemplazó sistemas dispersos basados en hojas de cálculo para gestionar registros de empleados y activos institucionales en múltiples sedes diplomáticas.'
    ),

    problem: ls(
      'The Ministry managed employee data and physical assets through disconnected Excel files and legacy desktop tools spread across different departments and geographic locations. This caused data inconsistencies, audit failures, and an inability to produce consolidated reports in real time.',
      'El Ministerio gestionaba datos de empleados y activos físicos a través de archivos Excel desconectados y herramientas de escritorio heredadas distribuidas entre distintos departamentos y ubicaciones geográficas. Esto generaba inconsistencias de datos, fallas en auditorías e incapacidad para producir informes consolidados en tiempo real.'
    ),

    solution: ls(
      'Designed and delivered a centralized web platform with role-based access control using Keycloak (IAM), a flexible GraphQL API layer via Hasura, and an Angular frontend. Deployed on-premises using Docker containers orchestrated behind an Nginx reverse proxy, ensuring data sovereignty compliance.',
      'Se diseñó y entregó una plataforma web centralizada con control de acceso basado en roles mediante Keycloak (IAM), una capa de API GraphQL flexible a través de Hasura y un frontend Angular. Desplegado on-premises con contenedores Docker orquestados detrás de un proxy inverso Nginx, garantizando el cumplimiento de soberanía de datos.'
    ),

    impact: {
      en: [
        'Eliminated ~80% of manual data reconciliation workload across 3 departments',
        'Reduced asset audit time from 5 business days to under 4 hours',
        'Centralized access control with fine-grained permissions for 200+ staff members',
        'Zero data loss during migration from legacy Excel-based records',
      ],
      es: [
        'Eliminó ~80% de la carga de trabajo de conciliación manual en 3 departamentos',
        'Redujo el tiempo de auditoría de activos de 5 días hábiles a menos de 4 horas',
        'Control de acceso centralizado con permisos granulares para más de 200 empleados',
        'Cero pérdida de datos durante la migración desde registros legacy en Excel',
      ],
    },

    techStack: {
      frontend: ['Angular 17', 'PrimeNG', 'RxJS', 'TypeScript'],
      backend: ['Hasura GraphQL Engine', 'Node.js', 'NestJS'],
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
    title: 'Medical Document Validation Workflow System',
    organization: 'Ministerio de Salud (MINSAL)',
    role: 'Backend Developer',
    period: { start: '2022-06', end: '2023-01' },
    status: 'production',
    category: 'public-sector',
    isFeatured: true,

    summary: ls(
      'Streamlined multi-step validation pipeline for medical accreditation documents, reducing manual processing bottlenecks in the national health registry.',
      'Pipeline de validación multi-etapa para documentos de acreditación médica, reduciendo los cuellos de botella de procesamiento manual en el registro nacional de salud.'
    ),

    problem: ls(
      'Medical professionals submitting accreditation documents faced opaque, slow multi-stage validation processes with no status visibility. Staff manually tracked submissions in spreadsheets, creating processing delays of up to 3 weeks per application.',
      'Los profesionales de salud que enviaban documentos de acreditación enfrentaban procesos de validación opacos y lentos sin visibilidad del estado. El personal hacía seguimiento manual en hojas de cálculo, generando demoras de hasta 3 semanas por solicitud.'
    ),

    solution: ls(
      'Built a RESTful Node.js service with Sequelize ORM that modeled the validation workflow as a state machine. Implemented event-driven status transitions, automated notification emails at each stage, and an admin dashboard for queue management.',
      'Se construyó un servicio Node.js RESTful con Sequelize ORM que modela el flujo de validación como una máquina de estados. Se implementaron transiciones de estado orientadas a eventos, notificaciones automáticas por correo en cada etapa y un panel de administración para gestión de colas.'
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
      frontend: ['Angular 15', 'Bootstrap 5'],
      backend: ['Node.js 18', 'Express.js', 'Sequelize ORM'],
      infrastructure: ['Linux Ubuntu Server', 'PM2', 'Nginx'],
      databases: ['PostgreSQL 14', 'Redis (session cache)'],
    },
    architectureLayers: [
      { name: 'Client', technology: 'Angular 15', description: 'Form-driven SPA for document submission and real-time status tracking.', icon: 'pi-desktop' },
      { name: 'API Gateway', technology: 'Nginx + PM2', description: 'Load balancer with process management for Node.js cluster.', icon: 'pi-server' },
      { name: 'Validation Engine', technology: 'Node.js + Express', description: 'State-machine-based workflow engine with event-driven transitions.', icon: 'pi-cog' },
      { name: 'ORM Layer', technology: 'Sequelize 6', description: 'Model-driven DB access with migrations, scopes and hooks for audit logging.', icon: 'pi-table' },
      { name: 'Database', technology: 'PostgreSQL 14 + Redis', description: 'PostgreSQL for persistent state; Redis for session and queue caching.', icon: 'pi-database' },
    ],
    coverImage: 'assets/images/minsal-cover.webp',
  },
];
