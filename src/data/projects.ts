import type { AdditionalProject, ProjectItem } from '../types/portfolio';

const SHARED_DRIVE_DEMO_URL =
  'https://drive.google.com/drive/folders/1BKIAcYoMfpPgE7rFwkSzDd68toxIWnjb?usp=sharing';

export const featuredProjects: ProjectItem[] = [
  {
    id: 'aqua-intel-ai',
    index: '01',
    title: 'AQUA INTEL AI',
    subtitle: 'Maritime Intelligence & Oil Spill Detection Platform',
    category: 'AI · GEOSPATIAL · INTEGRITY',
    status: 'Working Model',
    roleNote: 'End-to-End ML & Full-Stack Build',
    summary:
      'AI-powered maritime intelligence platform processing dual-polarization SAR satellite imagery to detect oil spills while preserving geospatial context and cryptographic evidence integrity.',
    highlights: [
      'Dual-polarization Synthetic Aperture Radar (VV/VH) satellite imagery ingestion and preprocessing via Rasterio, OpenCV, and GeoTIFF.',
      'Custom PyTorch U-Net architecture trained for pixel-level oil spill segmentation and mask generation.',
      'FastAPI inference backend paired with a React and TypeScript interface, preserving geospatial metadata and generating SHA-256 evidence integrity hashes.',
    ],
    technologies: [
      'Python',
      'PyTorch',
      'U-Net',
      'FastAPI',
      'React',
      'TypeScript',
      'Rasterio',
      'OpenCV',
      'GeoTIFF',
    ],
    posterUrl: '/posters/aqua-intel-poster.svg',
    posterAlt:
      'AQUA INTEL AI architectural preview illustrating dual-polarization SAR VV/VH swath contours, U-Net segmentation overlay, and SHA-256 integrity hash.',
    videoSrc: '/Videos/Aqua-Intel-AI.mp4',
    externalDemoUrl: SHARED_DRIVE_DEMO_URL,
    externalDemoLabel: 'View Demo Video in Drive Folder',
  },
  {
    id: 'leetcode-ai-agent',
    index: '02',
    title: 'LeetCode AI Agent',
    subtitle: 'Local LLM Coding Assistant & Isolated Execution',
    category: 'AI TOOLING · EXECUTION ISOLATION',
    status: 'Working Project',
    roleNote: 'Architecture, Extension & Local Model Stack',
    summary:
      'A locally powered AI coding assistant that integrates with LeetCode, generates programming solutions and supports automated code evaluation through an isolated execution environment.',
    highlightsLabel: 'WHAT I BUILT',
    highlights: [
      'A Chrome extension that detects active LeetCode problems.',
      'Integration with a locally hosted Qwen model through Ollama.',
      'A FastAPI backend for AI-powered code generation and application communication.',
      'A multi-language solution architecture for Python, Java, C++ and JavaScript.',
      'Docker-based isolated code execution with resource restrictions.',
      'Automated test-case evaluation capabilities.',
      'Integration that places generated solutions into the LeetCode editor.',
    ],
    engineeringFocus: [
      'Local LLM integration and inference.',
      'Containerized code execution.',
      'Execution isolation and resource management.',
      'Browser-to-backend integration.',
      'Multi-language architecture.',
      'Automated code evaluation.',
    ],
    futureDevelopment: [
      'Improve test-case extraction and evaluation reliability.',
      'Strengthen execution isolation and security validation.',
      'Improve debugging and error feedback.',
      'Expand support for complex problem formats.',
      'Improve solution quality and response time.',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'Qwen3:8B',
      'Ollama',
      'Docker',
      'Chrome Extensions',
      'JavaScript',
      'HTML',
      'CSS',
    ],
    posterUrl: '/posters/leetcode-agent-poster.svg',
    posterAlt:
      'LeetCode AI Agent architecture preview showing Chrome extension problem detection, FastAPI service layer, local Ollama Qwen3:8B inference, and Docker-based isolated execution.',
    videoSrc: '/Videos/Leetcode-AI-Agent.mp4',
    externalDemoUrl: SHARED_DRIVE_DEMO_URL,
    externalDemoLabel: 'View Demo Video in Drive Folder',
  },
  {
    id: 'sih-2026-aicte',
    index: '03',
    title: 'SIH 2026 AICTE Workflow Automation',
    subtitle: 'SIH26262 · Approval, Compliance & Alert Management',
    category: 'SYSTEMS · WORKFLOW AUTOMATION',
    status: 'Complete Working Model',
    roleNote: 'Six-Member Team Project',
    summary:
      'Integrated approval workflow automation, compliance monitoring, and alert management platform built for Smart India Hackathon problem statement SIH26262.',
    highlights: [
      'Automated document verification and structured compliance monitoring across multi-stage institutional approval workflows.',
      'Application delay prediction module combined with EVC (Expert Visit Committee) scheduling support.',
      'Real-time alert management pipeline built collaboratively as a six-member engineering team.',
    ],
    technologies: ['Python', 'FastAPI', 'React', 'TypeScript', 'SQL'],
    posterUrl: '/posters/sih-workflow-poster.svg',
    posterAlt:
      'SIH 2026 AICTE Workflow Automation schematic detailing document verification, delay prediction, EVC scheduling, and alert routing.',
    githubUrl: 'https://github.com/Premkarthikeyan/SIH-2026',
  },
  {
    id: 'production-rca-analyzer',
    index: '04',
    title: 'Production RCA Analyzer',
    subtitle: 'AI-Assisted Root Cause Analysis Prototype',
    category: 'APPLIED AI · ANALYTICS PROTOTYPE',
    status: 'Hackathon Prototype',
    roleNote: 'Team Contribution · TCS Technology Day Hackathon',
    summary:
      'AI-assisted production root cause analysis prototype built as a team contribution for the TCS Technology Day Hackathon to structure multi-signal incident investigations.',
    highlights: [
      'Correlates production timelines and KPI anomalies using 6M evidence classification, lead-lag analysis, and counter-evidence checks.',
      'Ranks root cause hypotheses against structured evidence and historical incident references.',
      'Generates structured AI-assisted root-cause analysis drafts to support post-incident engineering reviews.',
    ],
    technologies: ['Python', 'Scikit-learn', 'FastAPI', 'React', 'TypeScript'],
    posterUrl: '/posters/rca-analyzer-poster.svg',
    posterAlt:
      'Production RCA Analyzer prototype diagram showing KPI timeline, 6M evidence classification, counter-evidence matrix, and hypothesis ranking.',
  },
  {
    id: 'stain-craze',
    index: '05',
    title: 'Stain Craze',
    subtitle: 'Mehendi Artist Service & Brand Showcase',
    category: 'WEB DESIGN / FRONTEND DEVELOPMENT',
    status: 'Live Website',
    roleNote: 'Web Development · UI/UX · Creative Landing Page',
    summary:
      'A visually engaging landing page designed for a Mehendi artist business, presenting its services and brand identity through a clean, responsive web experience.',
    highlights: [
      'Presents Mehendi services and brand identity through a clean, editorial landing-page layout.',
      'Responsive frontend structure built for clear browsing across desktop and mobile viewports.',
      'Deployed live web experience accessible at stain-craze-mehendi.ai.studio.',
    ],
    technologies: ['HTML', 'CSS', 'Google AI Studio'],
    posterUrl: '/posters/stain-craze-poster.svg',
    posterAlt:
      'Stain Craze editorial preview illustrating responsive desktop and mobile landing-page layout for a Mehendi artist business.',
    videoSrc: '/Videos/stain-craze-demo.mp4',
    liveUrl: 'https://stain-craze-mehendi.ai.studio/',
  },
];

export const additionalProjects: AdditionalProject[] = [];
