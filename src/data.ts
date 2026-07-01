/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceOffering, IndustrySector, CaseStudy, InsightArticle, PartnerBrand, TeamMember, CareerOpening } from './types';

export const STATS = [
  { value: '98%', label: 'Client Retention Rate', suffix: '' },
  { value: '350+', label: 'Enterprise Projects Delivered', suffix: '' },
  { value: '500+', label: 'Certified Consultants Globally', suffix: '' },
  { value: '45%', label: 'Avg. Client Cost Reductions', suffix: '' },
];

export const OFFICE_LOCATIONS = [
  { city: 'New York', country: 'United States', address: '530 Seventh Ave, Suite 1402, New York, NY 10018', phone: '+1 (212) 555-0190', timezone: 'EST', ping: '12ms' },
  { city: 'London', country: 'United Kingdom', address: '25 Canada Square, Canary Wharf, London E14 5LQ', phone: '+44 20 7946 0192', timezone: 'GMT', ping: '19ms' },
  { city: 'Singapore', country: 'Singapore', address: '1 Marina Boulevard, Level 20, Singapore 018989', phone: '+65 6789 0122', timezone: 'SGT', ping: '31ms' },
  { city: 'Munich', country: 'Germany', address: 'Maximilianstraße 35, 80539 München', phone: '+49 89 24440 230', timezone: 'CET', ping: '25ms' },
];

export const SERVICES: ServiceOffering[] = [
  {
    id: 'ai-solutions',
    title: 'AI & Generative AI Solutions',
    description: 'Empower your enterprise with scalable custom LLMs, predictive model architectures, computer vision pipelines, and intelligent process automation.',
    subServices: [
      'Generative AI Consulting & Strategy',
      'Large Language Model (LLM) Integration & Fine-Tuning',
      'Machine Learning Pipeline & Ops (MLOps)',
      'Computer Vision & Object Detection',
      'AI-Powered Automation & Robotic Process Automation (RPA)',
      'Natural Language Processing & Intelligent Chatbots'
    ],
    icon: 'Brain',
    features: [
      'Custom LLMs trained on corporate memory with enterprise-grade data guardrails',
      'Automated semantic document ingestion pipelines yielding 90%+ classification accuracy',
      'Real-time cognitive operations agents integrating smoothly with existing CRMs'
    ],
    metrics: [
      { label: 'Efficiency Gain', value: '40%' },
      { label: 'Deployment Time', value: '14 Days' },
      { label: 'Data Security Compliance', value: '100%' }
    ]
  },
  {
    id: 'cloud',
    title: 'Cloud Transformation & Managed Services',
    description: 'Optimize agility, cost, and resilience. We orchestrate AWS, Microsoft Azure, and Google Cloud multi-cloud infrastructures with frictionless migration frameworks.',
    subServices: [
      'Multi-Cloud Strategy & Governance',
      'Seamless Server/Database Cloud Migration',
      'Cloud-Native Application Architectures',
      'Hybrid Cloud Orchestration',
      'Cost Optimization & FinOps Audit',
      '24/7 Managed Cloud Infrastructure Support'
    ],
    icon: 'Cloud',
    features: [
      'Automated infrastructure provisioning using modular Terraform blueprints',
      'FinOps audits identifying average immediate savings of 30%',
      'SLA-backed active-active disaster recovery configurations'
    ],
    metrics: [
      { label: 'Infrastructure Cost Saved', value: '30%' },
      { label: 'System Uptime', value: '99.99%' },
      { label: 'Migration Velocity', value: '2.5x' }
    ]
  },
  {
    id: 'data-analytics',
    title: 'Data Engineering & Analytics',
    description: 'Construct resilient data pipelines, unified modern data warehouses, and custom interactive dashboards that convert raw bytes into high-velocity business intelligence.',
    subServices: [
      'Enterprise Data Warehousing & Lakes',
      'High-Throughput ETL/ELT Data Pipeline Design',
      'Predictive Modeling & Statistical Forecasting',
      'Real-Time Streaming Analytics',
      'Enterprise Data Governance & Quality Standards',
      'Power BI, Tableau, and Custom Visualization Suite'
    ],
    icon: 'BarChart3',
    features: [
      'Unified single source of truth architectures mapping unstructured data systems',
      'Sub-second query latencies over multi-terabyte datasets using vector indexes',
      'Real-time alert systems powered by predictive behavior classifiers'
    ],
    metrics: [
      { label: 'Reporting Speedup', value: '80%' },
      { label: 'Data Ingestion Rates', value: '10M/s' },
      { label: 'Query Performance Boost', value: '4x' }
    ]
  },
  {
    id: 'digital-transformation',
    title: 'Digital Consulting & Transformation',
    description: 'Reimagine core digital workflows. We optimize legacy architectures, align customer journeys, and modernise software strategies for ultimate business resilience.',
    subServices: [
      'Enterprise IT Modernization Architecture',
      'Digital Strategy & Technical Roadmap Planning',
      'Customer Experience (CX) & Brand Strategy',
      'Human-Centered UX/UI Design Frameworks',
      'Business Process Re-engineering Consulting'
    ],
    icon: 'Compass',
    features: [
      'Comprehensive technological assessment mapping critical technical debt hotspots',
      'Design sprints targeting key user friction factors across core internal tooling',
      'Executive workshops aligning board objectives with technical blueprints'
    ],
    metrics: [
      { label: 'User Satisfaction Gain', value: '65%' },
      { label: 'Legacy Cost Reduction', value: '35%' },
      { label: 'Agility Index Boost', value: '2x' }
    ]
  },
  {
    id: 'software-engineering',
    title: 'Enterprise Software Engineering',
    description: 'Deliver robust web platforms, native mobile applications, scalable API networks, and lightweight distributed microservices built for millions of active concurrent users.',
    subServices: [
      'Custom Full-Stack Web Applications',
      'Enterprise Mobile App Engineering (iOS/Android)',
      'Highly Available API Design & Integration',
      'Distributed Microservices Architecture',
      'Automated Quality Assurance Testing Suites'
    ],
    icon: 'Cpu',
    features: [
      'Type-safe, high-concurrency Node.js and Go microservices engines',
      'Progressive Web Apps utilizing offline caching for uninterrupted fieldwork',
      '100% test coverage benchmarks on transactional API interfaces'
    ],
    metrics: [
      { label: 'Feature Delivery Rate', value: '3x' },
      { label: 'Mean Time to Repair', value: '<5m' },
      { label: 'System Scalability Limit', value: '10M+' }
    ]
  },
  {
    id: 'devops',
    title: 'DevOps & Site Reliability Engineering',
    description: 'Accelerate cycle times. We deploy continuous delivery pipelines, elastic Kubernetes mesh systems, and fully declarative infrastructure-as-code definitions.',
    subServices: [
      'Automated CI/CD Pipeline Architectures',
      'Kubernetes, Docker, & Container Mesh Orchestration',
      'Declarative Infrastructure as Code (IaC)',
      'Site Reliability Engineering & Live Alert Systems',
      'GitHub Actions & Azure DevOps Standardisation'
    ],
    icon: 'GitBranch',
    features: [
      'Zero-downtime rolling canary deployments using Istio mesh architectures',
      'One-click regional cluster recovery drills with reproducible IaC states',
      'Comprehensive pre-commit static application security testing (SAST) hooks'
    ],
    metrics: [
      { label: 'Deployment Frequency', value: 'Hourly' },
      { label: 'Deployment Failure Rate', value: '<1%' },
      { label: 'Build Cycle Acceleration', value: '70%' }
    ]
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity & Threat Compliance',
    description: 'Construct impenetrable security postures. We deploy threat monitoring operations, conduct rigorous penetration testing, and secure industry-standard compliance certifications.',
    subServices: [
      'Managed Security Operations Center (SOC) as a Service',
      'Enterprise-Wide Penetration Testing & Red Teaming',
      'Identity & Access Governance (IAM/PAM)',
      'DevSecOps Continuous Pipeline Audit',
      'ISO 27001, SOC 2, HIPAA, GDPR Compliance Frameworks'
    ],
    icon: 'Shield',
    features: [
      'AI-enhanced anomaly threat detection monitoring gigabytes of perimeter traffic',
      'Multi-factor conditional identity rules protecting core code repository systems',
      'Rapid Incident Response SLA ensuring active mitigation under 15 minutes'
    ],
    metrics: [
      { label: 'Threat Mitigation SLA', value: '<15m' },
      { label: 'Intrusion Detection Accuracy', value: '99.8%' },
      { label: 'Compliance Audit Success', value: '100%' }
    ]
  },
  {
    id: 'infrastructure',
    title: 'Managed IT Infrastructure Services',
    description: 'Ensure operational business continuity with responsive virtualization layouts, unified software storage pools, and 24/7 technical helpdesk support services.',
    subServices: [
      'Managed Virtualization & Software Defined Networking',
      'Enterprise Storage Consolidation & SAN Systems',
      'Real-Time Performance Monitoring & Synthetic Alerts',
      'Automated Backups & Offsite Disaster Recovery',
      'Global 24/7/365 Tier-3 Technical Helpdesk Support'
    ],
    icon: 'Network',
    features: [
      'Sub-millisecond latency physical edge virtualization servers',
      'Fully automated daily disaster recovery site validation scripts',
      'Comprehensive synthetic user transaction monitoring for critical paths'
    ],
    metrics: [
      { label: 'Helpdesk Response SLA', value: '<5m' },
      { label: 'Backup Restoration Speed', value: '4TB/h' },
      { label: 'Virtual Server Provisioning', value: '90s' }
    ]
  }
];

export const INDUSTRIES: IndustrySector[] = [
  {
    id: 'banking',
    name: 'Banking & Financial Services',
    icon: 'Wallet',
    tagline: 'Modernize transactional backbones with secure, sub-millisecond payment networks and robust cloud cores.',
    overview: 'In an era of instant settlements and decentralized ledger pressure, classic banking operations must safely migrate to modular micro-service networks without risking daily transactional safety.',
    challenges: [
      'Monolithic COBOL-based mainframes slowing release cycles',
      'Strict regulatory requirements (Basel III, GDPR, PSD2)',
      'Escalating sophisticated distributed fraud attacks'
    ],
    solutions: [
      'Frictionless core banking modernization migrating services to secure cloud micro-containers',
      'Real-time behavioral transactional analytics pipeline spotting fraud under 12ms',
      'Unified customer interface portal with robust open-banking API support'
    ],
    outcomes: [
      'Accelerated product time-to-market by 3x',
      'Lowered operational overhead by 40%',
      'Identified and blocked 99.9% of payment security incidents'
    ],
    techStack: ['Java Spring', 'Azure', 'Kubernetes', 'Apache Kafka', 'PostgreSQL', 'Python ML'],
    techStackDetails: [
      { name: 'Java Spring', description: 'Leveraged to build high-performance, containerized core banking microservices with robust Spring Security and transaction management.' },
      { name: 'Azure', description: 'Provides HIPAA/PCI-compliant, active-active multi-region host infrastructure with instant database failover clusters.' },
      { name: 'Kubernetes', description: 'Orchestrates micro-container deployment scaling, allowing rolling updates and sub-second auto-scaling under peak payroll traffic.' },
      { name: 'Apache Kafka', description: 'Handles real-time ledger sync streams, enabling sub-millisecond change data capture between legacy mainframes and modern cloud databases.' },
      { name: 'PostgreSQL', description: 'Serves as the ACID-compliant cloud transactional data store, handling high-throughput ledgers with partitioned table spaces.' },
      { name: 'Python ML', description: 'Powers our real-time transactional fraud scoring engines, running anomaly classification in under 12 milliseconds.' }
    ],
    metrics: [
      { label: 'Transaction Latency', value: '4.2ms' },
      { label: 'Fraud Detection Accuracy', value: '99.95%' },
      { label: 'Compliance Audit Time', value: '-80%' }
    ]
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Life Sciences',
    icon: 'Stethoscope',
    tagline: 'Interoperable digital clinical operations, HIPAA-certified security, and accelerated research pipelines.',
    overview: 'Modern medicine demands high-throughput collaborative diagnostic interfaces, seamless patient file exchanges across different providers, and strict, absolute privacy configurations.',
    challenges: [
      'Highly fragmented and siloed patient EHR records across different regions',
      'Stringent HIPAA and FDA data privacy regulation enforcement',
      'Lengthy analytical workflows bottlenecking clinical trial operations'
    ],
    solutions: [
      'FHIR-compliant API middleware routing patient states securely across system silos',
      'Automated medical scanning diagnosis support built via advanced Computer Vision algorithms',
      'Encrypted cloud-native researcher portals ensuring zero raw patient data leakage'
    ],
    outcomes: [
      'Patient document access delay dropped from 4 days to instant',
      'Clinical trial data ingestion cycle shortened by 60%',
      'Improved diagnosis reliability scores in testing centers'
    ],
    techStack: ['AWS HealthLake', 'Node.js', 'React', 'TensorFlow', 'Terraform', 'Auth0'],
    techStackDetails: [
      { name: 'AWS HealthLake', description: 'Utilized to store, transform, and analyze multi-regional FHIR-compliant patient records with built-in medical natural language processing.' },
      { name: 'Node.js', description: 'Serves as the high-throughput, asynchronous API gateway routing electronic health records (EHR) securely across isolated systems.' },
      { name: 'React', description: 'Renders the medical practitioners\' unified dashboard with ultra-responsive, real-time diagnostic collaborative interfaces.' },
      { name: 'TensorFlow', description: 'Runs computer vision algorithms at the edge to support medical imaging diagnostic aids, achieving 94% screening accuracy.' },
      { name: 'Terraform', description: 'Ensures 100% HIPAA-compliant, auditable, and repeatable Infrastructure-as-Code deployments of all diagnostic services.' },
      { name: 'Auth0', description: 'Configures secure federated single sign-on (SSO), patient-level access lists, and strict multi-factor conditional identity guards.' }
    ],
    metrics: [
      { label: 'Interoperability SLA', value: '99.99%' },
      { label: 'Data Retrieval Latency', value: '<200ms' },
      { label: 'AI Diagnostic Aid', value: '94% Acc' }
    ]
  },
  {
    id: 'retail',
    name: 'Retail & Consumer Goods',
    icon: 'ShoppingBag',
    tagline: 'Connect physical showrooms with ultra-fast digital checkout experiences and hyper-personalized engines.',
    overview: 'Modern consumers demand immediate omnichannel experiences. We integrate inventory tracking engines with personalized suggestions to unlock modern conversions.',
    challenges: [
      'Fragmented stock level views leading to supply/demand mismatches',
      'Low digital cart retention rates due to high checkout friction',
      'High client retention costs under stiff direct-to-consumer competition'
    ],
    solutions: [
      'Real-time global inventory synchronization across all channels using distributed messaging',
      'AI-powered shopping recommendation models rendering updates in <30ms',
      'Extremely quick, responsive headless checkout platforms'
    ],
    outcomes: [
      'Spurred average order values by 22% using target suggestions',
      'Synchronized multi-national warehousing operations down to real-time status',
      'Reduced average checkout drop-off rates by 35%'
    ],
    techStack: ['React', 'Go', 'Redis', 'Google Cloud Spanner', 'Elasticsearch', 'GraphQL'],
    techStackDetails: [
      { name: 'React', description: 'Builds the ultra-fast, mobile-first responsive headless checkout client to reduce user friction and drop-offs.' },
      { name: 'Go', description: 'Powers high-concurrency microservices handling shopping cart computations, order placements, and payment integrations.' },
      { name: 'Redis', description: 'Serves as a global caching layer for real-time inventory counts and session state, ensuring sub-5ms lookup speeds.' },
      { name: 'Google Cloud Spanner', description: 'Delivers globally-consistent, horizontally-scalable transaction databases with 99.999% availability for stock tallies.' },
      { name: 'Elasticsearch', description: 'Implements fuzzy search matching and faceted product filtering to render relevant catalog updates in under 30 milliseconds.' },
      { name: 'GraphQL', description: 'Consolidates diverse backend inventory systems into a single efficient query gateway, reducing mobile data payloads.' }
    ],
    metrics: [
      { label: 'Stock Sync Update Speed', value: '1.2s' },
      { label: 'Recommendation Boost', value: '+22% AOV' },
      { label: 'Page Load Speed', value: '0.8s' }
    ]
  },
  {
    id: 'manufacturing',
    name: 'Advanced Manufacturing',
    icon: 'Factory',
    tagline: 'Leverage IoT predictive maintenance models, zero-waste supply loops, and smart warehouse solutions.',
    overview: 'Transition from traditional floor tracking to modern, software-guided, fully communicative automation nodes, mitigating unexpected machinery down-times.',
    challenges: [
      'Expensive unexpected machine malfunctions delaying delivery',
      'Opaque multi-tier supplier pathways creating distribution snags',
      'Legacy SCADA installations operating outside cloud security grids'
    ],
    solutions: [
      'High-frequency IoT sensor pipeline streaming temperature/vibration states to ML models',
      'End-to-end material flow visualization tracking supplier pathways in real-time',
      'Secure operational technology (OT) to IT network gateways utilizing custom firewall rules'
    ],
    outcomes: [
      'Reduced unexpected operational downtime by 38% via predictive alerts',
      'Enhanced inventory turnaround velocity by 25%',
      'Secured legacy manufacturing arrays under modern SOC compliance layers'
    ],
    techStack: ['MQTT Protocol', 'AWS IoT Core', 'TimescaleDB', 'Python', 'Docker', 'InfluxDB'],
    techStackDetails: [
      { name: 'MQTT Protocol', description: 'Enables low-bandwidth, light-weight telemetry streaming from 10,000+ floor-level machinery sensors directly to edge gateways.' },
      { name: 'AWS IoT Core', description: 'Safely connects and manages millions of industrial sensors, enforcing strict device-level certificates and encryption.' },
      { name: 'TimescaleDB', description: 'Saves high-frequency machine vibration, temperature, and performance telemetry, optimized for fast time-series analytical queries.' },
      { name: 'Python', description: 'Runs predictive machine learning models that process sensor data to alert operators of pending failure states 48 hours in advance.' },
      { name: 'Docker', description: 'Packages and deploys localized edge computing models onto factory-floor industrial gateways for offline resilience.' },
      { name: 'InfluxDB', description: 'Powers real-time SCADA tracking dashboards with real-time operational dashboard indicators.' }
    ],
    metrics: [
      { label: 'OEE Operational Gain', value: '+14%' },
      { label: 'Unplanned Downtime', value: '-38%' },
      { label: 'Sensor Data Points/Day', value: '150M' }
    ]
  },
  {
    id: 'telecom',
    name: 'Telecommunications',
    icon: 'Radio',
    tagline: 'Automated network operations pipelines, self-healing architectures, and high-velocity subscriber plans.',
    overview: 'With the global rollout of 5G networks, operators must manage massive packet scaling demands without compounding system administration team costs.',
    challenges: [
      'Complex manual cell configuration cycles slowing network rollouts',
      'High client turnover rates caused by slow dispute resolution',
      'Massive server telemetry volumes overwhelming conventional search grids'
    ],
    solutions: [
      'Automated zero-touch provisioning (ZTP) systems managing remote optical towers',
      'Generative AI subscriber assistant portals managing support disputes without queue delays',
      'Distributed streaming analytics pipelines analyzing multi-gigabyte network logs'
    ],
    outcomes: [
      'Accelerated cell tower commissioning timeline by 70%',
      'Enhanced direct customer satisfaction indices by 45%',
      'Identified and resolved transit node failures before customer impact'
    ],
    techStack: ['Kubernetes Slices', 'Scala', 'Apache Spark', 'Python NLP', 'Terraform', 'React'],
    techStackDetails: [
      { name: 'Kubernetes Slices', description: 'Enables virtual network slicing to isolate mission-critical low-latency 5G traffic from standard subscriber networks.' },
      { name: 'Scala', description: 'Handles rapid, type-safe multi-threaded stream parsing of high-volume telecommunication cell tower logs.' },
      { name: 'Apache Spark', description: 'Analyzes terabytes of historical subscriber usage logs to compute optimal regional cellular capacity routing rules.' },
      { name: 'Python NLP', description: 'Powers the virtual subscriber AI assistants, routing and solving billing/network disputes without human support queue times.' },
      { name: 'Terraform', description: 'Automates zero-touch provisioning (ZTP) of edge optical towers, ensuring standardized multi-region network rollouts.' },
      { name: 'React', description: 'Renders the network operations center (NOC) dashboard for live visual tracking of regional transmission nodes.' }
    ],
    metrics: [
      { label: 'Tower Comm. Time', value: '1.5 Hours' },
      { label: 'Self-Healed Network Nodes', value: '92%' },
      { label: 'Customer Retention', value: '+18%' }
    ]
  },
  {
    id: 'logistics',
    name: 'Logistics & Supply Chain',
    icon: 'Truck',
    tagline: 'Intelligent real-time routing engines, predictive delivery systems, and fully transparent warehousing.',
    overview: 'Consolidate multiple transport legs into unified, optimized delivery chains that adapt instantly to weather shifts, port congestions, and variable labor pools.',
    challenges: [
      'Suboptimal travel routing inflating fuel usage and transit windows',
      'Poor transparency over delicate cold-chain materials in transit',
      'Inflexible warehouse storage management bottlenecking active trucks'
    ],
    solutions: [
      'Genetic route-planning optimization engines computing dispatch orders in real-time',
      'Connected cellular IoT tracking monitors logging thermal variables to a tamper-proof database',
      'Dynamic space allocation systems managing cargo prioritization algorithms'
    ],
    outcomes: [
      'Saved average fleet fuel expenses by 18% via smart dispatching',
      'Secured zero-spoilage compliance across delicate pharmaceutical cargo',
      'Boosted average warehouse bay dispatch capacity by 30%'
    ],
    techStack: ['Python Optimization', 'AWS Serverless', 'PostgreSQL PostGIS', 'IoT cellular', 'React'],
    techStackDetails: [
      { name: 'Python Optimization', description: 'Runs complex multi-stop genetic vehicle routing algorithms to minimize fuel overhead and transit time.' },
      { name: 'AWS Serverless', description: 'Powers elastic, event-driven API backends that auto-scale instantly from zero to thousands of driver status updates.' },
      { name: 'PostgreSQL PostGIS', description: 'Executes fast spatial queries to compute dynamic geofences and fleet spatial tracking coordinates in real-time.' },
      { name: 'IoT cellular', description: 'Logs real-time temperature, humidity, and location variables from cold-chain pharmaceutical cargo onto global cell networks.' },
      { name: 'React', description: 'Builds the logistics coordinator control tower panel, visualizing fleet dispatching paths and automated delay alerts.' }
    ],
    metrics: [
      { label: 'Route Mileage Saved', value: '18%' },
      { label: 'Cold-Chain SLA', value: '99.98%' },
      { label: 'Dispatch Capacity', value: '+30%' }
    ]
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'apex-bank',
    title: 'Enterprise Application Migration: Core Banking to Cloud-Native Microservices',
    client: 'Apex International Bank',
    industry: 'Banking & Financial Services',
    service: 'Cloud Transformation & Managed Services',
    heroImage: 'https://images.unsplash.com/photo-1544377193-33dcf4d68fb5?auto=format&fit=crop&w=1200&q=80',
    tagline: 'A full-scale enterprise application modernization migrating core banking backbones to a high-availability cloud container infrastructure with zero disruption.',
    problem: 'Apex Bank relied on a legacy COBOL-based enterprise application and monolithic mainframes that bottlenecked digital banking rollouts, incurred massive licensing overhead, and was vulnerable to severe operational lag during peak transactional spikes.',
    solution: 'Our enterprise solutions architects orchestrated a multi-phased Enterprise Application Migration utilizing the Strangler Fig pattern. We mapped monolithic transactional interfaces, converted core modules into high-throughput containerized Go microservices, and synchronized databases continuously via secure real-time Kafka event streaming to successfully migrate 14 million active accounts with zero downtime.',
    architecture: {
      title: 'Enterprise Cloud-Native Migration Architecture',
      steps: [
        { title: 'Deconstruction & Domain Mapping', description: 'Audited monolithic enterprise dependencies and mapped core transactional paths to bounded DDD contexts.' },
        { title: 'Change Data Capture (CDC)', description: 'Deployed Debezium CDC engines to intercept mainframe updates and stream them with sub-millisecond latency.' },
        { title: 'Go & Spring Boot Microservices', description: 'Rebuilt ledger, payments, and account services into containerized microservices hosted on Azure Kubernetes Service.' },
        { title: 'Global Traffic Cutover', description: 'Integrated multi-region ingress controllers and real-time load balancing to phase out legacy applications seamlessly.' }
      ]
    },
    technologies: ['Go', 'Azure Kubernetes Service', 'Apache Kafka', 'PostgreSQL', 'Debezium CDC', 'Terraform', 'Spring Boot'],
    impact: [
      'Successfully migrated entire legacy core enterprise banking operations with 100% data consistency',
      'Eliminated monthly scheduled maintenance windows and enabled continuous daily code deployments',
      'Sustained transactional throughput rates exceeding 15,000 requests per second under peak loads'
    ],
    metrics: [
      { label: 'Core System Downtime', value: '0', suffix: ' min' },
      { label: 'API Response Time', value: '12', suffix: 'ms' },
      { label: 'Infrastructure Savings', value: '45', suffix: '%' }
    ],
    testimonial: {
      quote: 'DevCoWise executed a flawless enterprise application migration that modernised our transactional core. They achieved what other integrators deemed impossible, with absolutely zero disruption to our 14 million accounts.',
      author: 'Evelyn Vance',
      role: 'Chief Technology Officer',
      company: 'Apex International Bank'
    }
  },
  {
    id: 'optima-health',
    title: 'AI-Driven Automated Clinical Diagnosis Integration',
    client: 'Optima Health Network',
    industry: 'Healthcare & Life Sciences',
    service: 'AI & Generative AI Solutions',
    heroImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Deploying secure, HIPAA-compliant computer vision models that scan radiological files and identify anomalies under 4 seconds with 98.6% reliability.',
    problem: 'Radiological departments faced unprecedented backlogs, resulting in average patient report delays of 3 days. Clinicians needed an smart tool to triage urgent critical cases instantly.',
    solution: 'We engineered a HIPAA-certified deep learning pipeline integrated directly into the hospital PACS (Picture Archiving and Communication System). The model runs inference on incoming MRI and CT scans, automatically identifying anomalies and moving urgent scans to top of doctor queues.',
    architecture: {
      title: 'HIPAA-Compliant AI Inference Workflow',
      steps: [
        { title: 'Secure DICOM Receiver', description: 'Ingests clinical imaging files and strips patient identifying records (PHId) locally.' },
        { title: 'GPU Inference Engine', description: 'Runs ensemble PyTorch 3D Convolutional Neural Networks on localized HIPAA cloud nodes.' },
        { title: 'Triage Classifier', description: 'Flags potential anomalies and calculates priority scoring values.' },
        { title: 'EHR Hook Insertion', description: 'Inserts classification and visualization heatmaps directly into clinician portal UI.' }
      ]
    },
    technologies: ['Python', 'PyTorch', 'AWS HealthLake', 'FastAPI', 'Docker', 'React (Clinician Portal)'],
    impact: [
      'Reduced median diagnostic turnaround time for high-risk critical anomalies from 3 days to 4 minutes',
      'Empowered 80+ radiologists across 12 clinical branches',
      'Zero compliance leakage incidents recorded'
    ],
    metrics: [
      { label: 'Diagnostic Turnaround', value: '4', suffix: ' mins' },
      { label: 'Model Sensitivity', value: '98.6', suffix: '%' },
      { label: 'Physician Efficiency', value: '55', suffix: '%' }
    ],
    testimonial: {
      quote: 'The AI triage tool developed by DevCoWise has transformed our emergency workflow. High-severity scans are now flagged and read in minutes, saving actual lives.',
      author: 'Dr. Marcus Reyes',
      role: 'Director of Clinical Operations',
      company: 'Optima Health Network'
    }
  },
  {
    id: 'vortex-retail',
    title: 'Headless Omnichannel E-commerce Transformation',
    client: 'Vortex Consumer Brands',
    industry: 'Retail & Consumer Goods',
    service: 'Enterprise Software Engineering',
    heroImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Modernizing legacy e-commerce frontends into ultra-fast headless architectures, reducing global load times to sub-seconds.',
    problem: 'Vortex web storefronts loaded slowly (4.5s average), resulting in high cart abandonment rates and poor organic search engine placements.',
    solution: 'We decoupled the frontend and backend using a modern Headless CMS architecture. Built using React and Vite, the catalog is served globally from edge nodes via CDN caching, with live checkout handled by resilient GraphQL microservices.',
    architecture: {
      title: 'Headless Global Edge Architecture',
      steps: [
        { title: 'Edge CDN Caching', description: 'Pre-rendered static catalog views stored globally at Cloudflare network edge.' },
        { title: 'Interactive State Hydration', description: 'Fast client-side React code hydrates dynamic price and inventory variables.' },
        { title: 'GraphQL Gateway', description: 'Routes search, cart, and checkout requests to isolated transactional databases.' },
        { title: 'Distributed Inventory sync', description: 'Maintains instant sync across real-world brick-and-mortar storefronts.' }
      ]
    },
    technologies: ['React', 'TypeScript', 'GraphQL', 'Vite', 'Node.js', 'Redis', 'Cloudflare Workers'],
    impact: [
      'Boosted overall digital conversion rates across regions by 32%',
      'Drastically reduced mobile page loading times to 800ms',
      'Sustained high Black Friday customer traffic spikes without server fatigue'
    ],
    metrics: [
      { label: 'Page Load Time', value: '0.8', suffix: 's' },
      { label: 'E-commerce Conversion', value: '32', suffix: '%' },
      { label: 'Mobile Bounce Rate', value: '-45', suffix: '%' }
    ],
    testimonial: {
      quote: 'DevCoWise built a fast web engine that keeps our catalog responsive. Our global sales jumped instantly because the site feels fast and completely seamless.',
      author: 'Sarah Lin',
      role: 'VP of Digital Commerce',
      company: 'Vortex Retail Group'
    }
  },
  {
    id: 'luna-textiles',
    title: 'IoT-Enabled Smart Loom Modernization & Yield Optimization',
    client: 'Luna Weaving & Textiles Co.',
    industry: 'Textile & Manufacturing',
    service: 'Enterprise Software Engineering',
    heroImage: 'https://images.unsplash.com/photo-1524295928322-374225098b8c?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Equipping 4,200 industrial air-jet looms with telemetry sensors and ML edge models to automate real-time defect spotting and yarn tensioning.',
    problem: 'Luna Textiles suffered from an average fabric defect rate of 4.2%, which caused manual quality inspections to reject thousands of yards of finished yarn daily, creating bottlenecks and degrading operational margin.',
    solution: 'We engineered an end-to-end industrial IoT telemetry pipeline. By attaching high-speed micro-cameras and vibration sensors to the loom shafts, we deployed automated, localized Edge-ML classification models that detect microscopic tension anomalies and self-adjust spindle velocity in less than 20 milliseconds.',
    architecture: {
      title: 'Loom-Edge Telemetry & Control Architecture',
      steps: [
        { title: 'Edge Sensor Aggregation', description: 'Gathers high-speed camera streams and micro-vibration telemetry at the loom level.' },
        { title: 'Edge-ML Inference Layer', description: 'Runs real-time CNN models on localized NVIDIA Jetson chips to spot micro-fraying.' },
        { title: 'Pneumatic Actuator feedback', description: 'Triggers instant tension dampening to micro-adjust air pressure and spool speed.' },
        { title: 'Industrial Mesh Gateway', description: 'Streams summarized analytics to a central Scada dashboard via MQTT protocol.' }
      ]
    },
    technologies: ['C++', 'MQTT', 'NVIDIA Jetson Edge SDK', 'Node.js', 'InfluxDB', 'Grafana Scada Dashboard'],
    impact: [
      'Reduced raw fabric waste and yarn-breakage scrap by 78%',
      'Improved overall loom yield capacity from 86.5% to 94.2%',
      'Saved over $2.4M in manual inspection and quality remediation cycles annually'
    ],
    metrics: [
      { label: 'Yarn Defect Rate', value: '-78', suffix: '%' },
      { label: 'Overall Loom Yield', value: '94.2', suffix: '%' },
      { label: 'Annual Capital Savings', value: '2.4', suffix: 'M' }
    ],
    testimonial: {
      quote: 'DevCoWise modernized our weaving operations. Their edge sensor integration intercepts yarn tension faults before they turn into yard-long tears, completely revolutionizing our production speed.',
      author: 'Alessandro Moretti',
      role: 'VP of Manufacturing Systems',
      company: 'Luna Weaving & Textiles Co.'
    }
  },
  {
    id: 'quantum-it',
    title: 'Zero-Trust Cloud Identity Federation & Infrastructure Scaling',
    client: 'Quantum IT Solutions',
    industry: 'Information Technology Services',
    service: 'Cybersecurity & IAM Modernization',
    heroImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    tagline: 'Standardizing federated access and automated role propagation for 85,000 workforce nodes across three global cloud environments.',
    problem: 'Quantum IT struggled with disjointed identity management databases and a slow manual provisioning pipeline that required up to 14 days to onboard new engineering teams, raising critical access control risks.',
    solution: 'We deployed a unified Zero-Trust Enterprise Identity provider backed by automated Okta workflows, dynamic role-based access control (RBAC), and continuous infrastructure configuration audits. Onboarding cycles were reduced to minutes, with automated offboarding guaranteeing instant revocations.',
    architecture: {
      title: 'Zero-Trust Federation & Role Propagation',
      steps: [
        { title: 'Identity Consolidation', description: 'Merged disjointed Active Directory schemas into a single secure global Okta tenant.' },
        { title: 'Dynamic RBAC Provisioning', description: 'Propagates temporary least-privilege role permissions via Terraform Enterprise.' },
        { title: 'Continuous Compliance Scans', description: 'Queries all multi-cloud cloud assets hourly for unmapped identity permissions.' },
        { title: 'Instant Revocation Hook', description: 'Automates security tokens invalidation across SaaS tools upon employee termination.' }
      ]
    },
    technologies: ['Okta Workflows', 'Terraform Enterprise', 'AWS IAM', 'Azure Entra ID', 'HashiCorp Vault', 'Python Auditing Frameworks'],
    impact: [
      'Accelerated developer provisioning speeds from 14 days to less than 5 minutes',
      'Guaranteed 100% security revocation coverage for offboarded employees within 3 seconds',
      'Achieved a zero-audit-finding rating during strict SOC2 Type II compliance reviews'
    ],
    metrics: [
      { label: 'Employee Provisioning', value: '5', suffix: ' mins' },
      { label: 'Offboarding Coverage', value: '100', suffix: '%' },
      { label: 'Security Audit Findings', value: '0', suffix: '' }
    ],
    testimonial: {
      quote: 'We replaced our tangled legacy provisioning scripts with a clean Zero-Trust framework built by DevCoWise. It has drastically simplified developer onboarding while securing our global multi-cloud boundaries.',
      author: 'Nirmal Patel',
      role: 'Chief Information Security Officer',
      company: 'Quantum IT Solutions'
    }
  }
];

export const INSIGHTS: InsightArticle[] = [
  {
    id: 'generative-ai-playbook',
    title: 'The 2026 Enterprise Generative AI Implementation Playbook',
    category: 'Whitepaper',
    tags: ['AI Strategy', 'LLM', 'Enterprise Governance'],
    author: {
      name: 'Dr. Aris Thorne',
      role: 'Chief AI Scientist',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80'
    },
    date: 'June 18, 2026',
    readTime: '12 min read',
    summary: 'A step-by-step roadmap for CIOs to safely design, sandbox, fine-tune, and deploy large language models within existing corporate data perimeters without risking intellectual property leakages.',
    content: [
      'Enterprise generative AI is transitioning from exploratory pilot test labs to high-impact daily operational software. However, running LLMs within highly regulated settings demands a robust strategy.',
      'This comprehensive whitepaper outlines the critical steps to implement Retrieval-Augmented Generation (RAG) models, configure enterprise semantic guardrails, manage API cost quotas, and continuously evaluate accuracy metrics.',
      'We discuss how to secure private databases, establish token cost transparency, and choose between hosting proprietary models on private cloud GPUs versus third-party commercial endpoints.'
    ]
  },
  {
    id: 'finops-cloud-governance',
    title: 'Demystifying FinOps: Curbing Hidden Multi-Cloud Overspending',
    category: 'Research',
    tags: ['Cloud', 'FinOps', 'Infrastructure'],
    author: {
      name: 'Elena Rostova',
      role: 'VP of Cloud Infrastructure',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80'
    },
    date: 'May 22, 2026',
    readTime: '8 min read',
    summary: 'How multi-cloud enterprise topologies generate average waste margins of 32%, and the organizational structures required to curb unused cloud capacity.',
    content: [
      'Unused computing instances, orphaned database storage pools, and unoptimized geographical routing are causing enterprise cloud costs to escalate silently.',
      'FinOps is not simply a set of diagnostic scripts, but an ongoing organizational culture combining engineering responsibility with financial accounting transparency.',
      'This research paper highlights common cloud resource leakages and details automated policy workflows to clean up redundant systems automatically.'
    ]
  },
  {
    id: 'securing-the-pipeline',
    title: 'Modern DevSecOps: Injecting Security Checks directly into CI/CD',
    category: 'Blog',
    tags: ['Cybersecurity', 'DevOps', 'CI/CD'],
    author: {
      name: 'Liam Vance',
      role: 'Principal SRE Specialist',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80'
    },
    date: 'April 14, 2026',
    readTime: '5 min read',
    summary: 'Why auditing code security post-build is outdated. Implementing automated pre-commit and pipeline-level vulnerability scanners to catch vulnerabilities early.',
    content: [
      'Waiting for annual penetration testing cycles to find operational security gaps in your software application is a high-stakes vulnerability gamble.',
      'Modern teams secure applications continuously. By placing automated scanning tasks directly within standard Git actions, vulnerabilities are resolved before the codebase ever builds.',
      'We look at standard tools like SonarQube, Trivy container scanning, and dynamic configuration rules that protect production environments.'
    ]
  }
];

export const PARTNERS: PartnerBrand[] = [
  {
    name: 'Microsoft Partner Network',
    tier: 'Strategic',
    logoType: 'Microsoft Gold Certified',
    description: 'Gold Competency holder in Cloud Platform, Application Development, and Data Analytics.',
    certifications: ['350+ Azure Certified Engineers', 'Power BI Solution Partner Badge']
  },
  {
    name: 'AWS Partner Network',
    tier: 'Strategic',
    logoType: 'AWS Advanced Consulting',
    description: 'Elite deployment partner with recognized competencies in Financial Services and Migration delivery.',
    certifications: ['AWS Migration Delivery Competency', '200+ AWS Professional Certs']
  },
  {
    name: 'Google Cloud Partner',
    tier: 'Strategic',
    logoType: 'Google Cloud Premier',
    description: 'Premier status specializing in Google BigQuery data modernization and enterprise Kubernetes operations.',
    certifications: ['Data Analytics Specialization', '150+ GCP Architect Certifications']
  },
  {
    name: 'ServiceNow Partner',
    tier: 'Alliance',
    logoType: 'ServiceNow Premier',
    description: 'Accelerating digital workflow transformations and IT service desk automations across large operations.',
    certifications: ['ITSM & ITOM Implementation Badges']
  },
  {
    name: 'Salesforce Alliance',
    tier: 'Alliance',
    logoType: 'Salesforce Consulting Partner',
    description: 'Designing custom CRM layouts, Commerce Cloud portals, and high-velocity marketing pipelines.',
    certifications: ['Salesforce Accredited Consultants']
  },
  {
    name: 'Red Hat Partner',
    tier: 'Technology',
    logoType: 'Red Hat Advanced Partner',
    description: 'Delivering secure OpenShift container platforms and enterprise Linux administration tooling.',
    certifications: ['OpenShift Specialist Accreditation']
  }
];

export const CAREERS_LIST: CareerOpening[] = [
  {
    id: 'sr-ai-architect',
    title: 'Senior Enterprise AI & RAG Architect',
    department: 'AI & Data',
    location: 'New York Office',
    type: 'Hybrid',
    experience: '8+ Years',
    description: 'Lead the architecture, testing, and scaling of custom Large Language Model systems and secure Retrieval-Augmented Generation workflows for Fortune 500 customers.',
    responsibilities: [
      'Design modular enterprise RAG schemas mapping structured SQL databases and unstructured file systems.',
      'Direct software development teams tuning open weights models (Llama, Gemma) for custom clinical or operational vocabularies.',
      'Establish technical data guardrail guidelines protecting private customer credentials from model cache exposure.'
    ],
    requirements: [
      'Deep mastery of Python, PyTorch, LangChain, vector indexes (Pinecone, Qdrant), and cloud GPU environments.',
      'Proven experience deploying production-grade neural networks within high-concurrency environments.',
      'Excellent presentation skills articulating complex technical architectures to non-technical client leadership teams.'
    ],
    benefits: [
      'Premium health, dental, and vision insurance packages with 100% employer coverage.',
      'Generous hardware allowance (M-series MacBook Pro, high-end external setups).',
      'Flexible remote work days plus standard corporate matching retirement funds.'
    ]
  },
  {
    id: 'cloud-sre-lead',
    title: 'Principal Cloud SRE & DevOps Architect',
    department: 'Engineering',
    location: 'London Office',
    type: 'Full-time',
    experience: '10+ Years',
    description: 'Oversee multi-region Kubernetes configurations, declare infrastructure blueprints, and secure operational uptimes for transactional payment clients.',
    responsibilities: [
      'Formulate reproducible multi-cloud infrastructure environments using declarative Terraform modules.',
      'Lead incident response reviews and continuous improvements across internal Site Reliability Engineering divisions.',
      'Refine continuous deployment rules checking code compliance (SAST/DAST) automatically.'
    ],
    requirements: [
      'Elite expertise in Kubernetes (AKS/EKS/GKE), Terraform, Docker, and shell programming.',
      'Demonstrated experience handling live distributed clusters managing 5,000+ concurrent requests.',
      'Expert-level certifications in AWS, Azure, or Google Cloud architectures.'
    ],
    benefits: [
      'Competitive salary structure plus performance-based corporate profit-sharing bonuses.',
      'Unlimited professional development and certification exam funding budgets.',
      'Paid annual sabbatical opportunities for community social impact contributions.'
    ]
  },
  {
    id: 'cybersecurity-lead',
    title: 'Lead Cybersecurity Threat Analyst',
    department: 'Cybersecurity',
    location: 'Remote',
    type: 'Remote',
    experience: '7+ Years',
    description: 'Direct penetration testing missions, design secure application architectures, and configure automated threat monitoring centers for public sector clients.',
    responsibilities: [
      'Conduct deep-dive penetration tests mapping web apps, mobile services, and container clusters.',
      'Advise developer groups resolving structural vulnerabilities (OWASP Top 10) in active codebases.',
      'Formulate SOC dashboard metrics highlighting anomaly detections on network perimeters.'
    ],
    requirements: [
      'Active CISSP, OSCP, or CEH professional designations.',
      'Thorough understanding of modern threat detection software (SIEM, EDR) and network protocols.',
      'Clear, objective writing skills composing high-fidelity threat reporting files for executive teams.'
    ],
    benefits: [
      'Work from anywhere globally with active co-working space stipend allowances.',
      'Comprehensive mental health and physical fitness reimbursement budgets.',
      'Generous annual vacation allowances plus volunteer day allocations.'
    ]
  }
];

export const LEADERSHIP: TeamMember[] = [
  {
    name: 'Alistair Devlin',
    role: 'Chief Executive Officer & Founder',
    bio: 'Former Executive Partner at Accenture with 25+ years of digital transformation leadership across global banking operations.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80',
    socials: { linkedin: '#' }
  },
  {
    name: 'Dr. Evelyn Zhang',
    role: 'Chief Technology Officer',
    bio: 'MIT Computer Science PhD, former Lead AI researcher at Google. Pioneer in secure hybrid cloud deep learning architectures.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    socials: { linkedin: '#' }
  },
  {
    name: 'Marcus Sterling',
    role: 'Managing Director, Global Delivery',
    bio: 'Oversees 400+ delivery engineering clusters. Decades of SRE expertise directing high-reliability mission critical software rollout tasks.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    socials: { linkedin: '#' }
  }
];
