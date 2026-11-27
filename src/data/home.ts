import {
  Cpu, CircuitBoard, Server, Rocket, Gauge, Wrench,
  Database, Radio, HardDrive, Braces, Boxes,
} from 'lucide-react';
import type { AccentKey, Icon } from '@/lib/accents';

export const disciplines: {
  icon: Icon; accent: AccentKey; title: string; body: string; stack: string[];
}[] = [
  {
    icon: CircuitBoard,
    accent: 'emerald',
    title: 'Hardware & PCB Design',
    body:
      'Schematic capture and multi-layer board layout in KiCad — power paths, battery charging and protection, signal integrity, and design-for-manufacture against real fab constraints.',
    stack: ['KiCad', '4-Layer PCB', 'Li-Po / BMS', 'DFM & DRC'],
  },
  {
    icon: Cpu,
    accent: 'blue',
    title: 'Embedded & Firmware',
    body:
      'Bare-metal and HAL firmware on STM32 and ESP32 — DMA-driven peripherals, RTOS task design, sensor drivers, and machine learning small enough to run on the microcontroller itself.',
    stack: ['STM32 / ESP32', 'FreeRTOS', 'I²C · SPI · UART', 'TinyML'],
  },
  {
    icon: Server,
    accent: 'violet',
    title: 'Software & Cloud Architecture',
    body:
      'Four years building production backends in C#/.NET, Java and Python — service boundaries, caching and messaging, and APIs that hold up at over 100,000 requests a day.',
    stack: ['.NET · Spring Boot', 'Redis · Kafka', 'PostgreSQL', 'AWS · Azure · GCP'],
  },
  {
    icon: Rocket,
    accent: 'amber',
    title: 'Research & Venture Building',
    body:
      'MSc research in embedded intelligence, and founding Verdiq — turning engineering into a manufacturable product, a supply chain, and a business that reaches the farmers it was designed for.',
    stack: ['MSc Mechatronics', 'Edge AI', 'Product Strategy', 'Manufacturing'],
  },
];

export const projects: {
  title: string; domain: string; blurb: string; repo: string;
  language: string; tags: string[]; icon: Icon; accent: AccentKey;
}[] = [
  {
    title: 'BME280 / BMP280 Driver',
    domain: 'Firmware',
    blurb:
      'A reusable, HAL-friendly I²C driver for Bosch environmental sensors. Handle-based API, configurable oversampling and IIR filtering, altitude computation, and no dependencies beyond two files you drop into an STM32 project.',
    repo: 'https://github.com/Matthew-Oduamafu/bme280_bmp280_sensor_driver',
    language: 'C',
    tags: ['STM32 HAL', 'I²C', 'Sensor Driver', 'Portable'],
    icon: Gauge,
    accent: 'blue',
  },
  {
    title: 'ESP32 IoT Board',
    domain: 'Hardware',
    blurb:
      'A 4-layer IoT board designed from scratch in KiCad around the ESP32-C3-WROOM: BME280 environmental sensing, a microphone, MCP73871 Li-Po charging and USB-C. Schematics, layout and 3D renders are all in the repo.',
    repo: 'https://github.com/Matthew-Oduamafu/ESP32-IoT-Project',
    language: 'KiCad',
    tags: ['ESP32-C3', '4-Layer PCB', 'USB-C', 'Battery Charging'],
    icon: CircuitBoard,
    accent: 'emerald',
  },
  {
    title: 'Web.ControllerApi.Template',
    domain: 'Backend',
    blurb:
      'An opinionated ASP.NET Core API template that removes the first day of boilerplate — service registration, EF Core context, the repository pattern, standardised responses and centralised error handling, wired up and ready.',
    repo: 'https://github.com/Matthew-Oduamafu/Web.ControllerApi.Template',
    language: 'C#',
    tags: ['ASP.NET Core', 'EF Core', 'Repository Pattern', 'Project Template'],
    icon: Server,
    accent: 'violet',
  },
  {
    title: 'STM32 SVD Downloader',
    domain: 'Developer Tooling',
    blurb:
      'A VS Code extension that fetches the right STM32 System View Description file by part number or family and wires it into your launch configuration — so peripheral registers are readable the next time you attach a debugger.',
    repo: 'https://github.com/Matthew-Oduamafu/stm32-svd-downloader',
    language: 'JavaScript',
    tags: ['VS Code Extension', 'SVD', 'Debugging', 'ARM Cortex-M'],
    icon: Wrench,
    accent: 'amber',
  },
];

export const experience = [
  {
    period: '2025 — Present',
    location: 'Accra, Ghana',
    role: 'Founder & CEO',
    org: 'Verdiq Ltd',
    current: true,
    summary:
      'Leading a hardware venture end to end — product definition, electronics and firmware architecture, supplier and manufacturing strategy, and fundraising. Verdiq designs and builds battery- and solar-powered agricultural equipment for small-scale African farmers.',
  },
  {
    period: 'Oct 2024 — Aug 2025',
    location: 'La Rioja, Spain (Remote)',
    role: 'Java Software Engineer',
    org: 'Bosonit',
    summary:
      'Extended the Appolow low-code platform with a modular cloud-storage layer spanning S3, Azure Blob and Google Cloud Storage, and integrated third-party authentication through Keycloak. Designed the abstraction so new providers could be added without touching platform code.',
  },
  {
    period: 'May 2024 — Aug 2025',
    location: 'Accra, Ghana',
    role: 'Software Engineer II',
    org: 'Turntabl Ghana Ltd',
    summary:
      'Contributed to FINOS open-source projects — Perspective and FDC3 — advancing interoperability standards for financial services. Worked across Rust, Java and C# on data visualisation and standards tooling.',
  },
  {
    period: 'Jun 2023 — May 2024',
    location: 'Accra, Ghana',
    role: 'Software Engineer',
    org: 'Hubtel Ltd',
    summary:
      'Scaled e-commerce APIs past 100,000 requests a day and cut response times by 25% with a Redis caching layer. Built company-wide .NET SDKs that removed roughly 40% of duplicated integration code, and mentored four junior engineers.',
  },
  {
    period: 'Sep 2022 — May 2023',
    location: 'Accra, Ghana',
    role: 'Software Developer',
    org: 'Innorik Ghana Ltd',
    summary:
      'Worked in a ten-person team on a US-based ERP platform in C# and .NET, applying N-tier separation and SOLID principles to improve reliability and make the codebase easier to extend.',
  },
];

export const education = [
  {
    period: '2025 — Present',
    location: 'Berekuso, Ghana',
    degree: 'MSc Mechatronics Engineering',
    school: 'Ashesi University',
    summary:
      'Research at the intersection of embedded systems and machine learning — TinyML on resource-constrained microcontrollers, sensor instrumentation, and real-time control. Verdiq prototypes are developed alongside the coursework.',
    highlights: ['TinyML & Edge AI', 'Embedded Instrumentation', 'Robotics & Control'],
  },
  {
    period: '2018 — 2022',
    location: 'Kumasi, Ghana',
    degree: 'BSc Biomedical Engineering',
    school: 'KNUST',
    summary:
      'A grounding in analog electronics, instrumentation and signal processing that still underpins the hardware work today.',
    highlights: ['First Class Honours', "2× Provost's Award for Excellence"],
  },
];

/* ------------------------------------------------------------------ *
 *  CERTIFICATIONS
 *  Flat list + group metadata. Counts, totals and the filter chips are
 *  all derived, so adding a row here is the only edit needed.
 *  Each id resolves at https://ude.my/<id>.
 * ------------------------------------------------------------------ */

/* Everything previously listed, plus the additions from the CV, grouped:
   languages, software/tools, technologies, then data & cloud.
   `icon` is a lucide fallback used when there is no brand logo, or if the
   CDN image fails to load. */
export const skills: { name: string; logo?: string; icon?: Icon }[] = [
  // Programming languages
  { name: 'C', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg' },
  { name: 'C++', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
  { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
  { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
  { name: 'C#', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg' },
  { name: 'SQL', icon: Database },
  { name: 'Dart', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dart/dart-original.svg' },
  // { name: 'Rust', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rust/rust-original.svg' },

  // Software & tools
  { name: 'MATLAB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/matlab/matlab-original.svg' },
  { name: 'Simulink', logo: 'custom-simulink' },
  { name: 'KiCad', logo: 'https://cdn.simpleicons.org/kicad' },
  // { name: 'EasyEDA', logo: 'https://cdn.simpleicons.org/easyeda/00A4E4' },
  { name: 'Fusion 360', logo: 'https://cdn.simpleicons.org/autodesk/FF8200' },
  { name: 'STM32CubeMX', icon: Cpu },
  { name: 'STM32CubeIDE', icon: CircuitBoard },
  { name: 'JetBrains IDEs', logo: 'https://cdn.simpleicons.org/jetbrains', icon: Braces },
  { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg' },
  { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },

  // Technologies
  { name: 'Machine Learning', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg' },
  { name: 'Deep Learning', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg' },
  { name: 'CMake', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cmake/cmake-original.svg' },
  { name: 'Makefile', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bash/bash-original.svg' },
  { name: 'Spring Boot', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg' },
  { name: '.NET', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg' },
  { name: 'ASP.NET', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg' },
  { name: 'FastAPI', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg' },
  { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg' },
  { name: 'Kafka', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/apachekafka/apachekafka-original.svg' },
  { name: 'RabbitMQ', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/rabbitmq/rabbitmq-original.svg', icon: Radio },
  { name: 'MQTT', logo: 'https://cdn.simpleicons.org/mqtt/660066', icon: Radio },

  // Data & cloud
  { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
  { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg', icon: Database },
  { name: 'MS SQL Server', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/microsoftsqlserver/microsoftsqlserver-plain.svg', icon: Database },
  { name: 'Redis', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg' },
  { name: 'Elasticsearch', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/elasticsearch/elasticsearch-original.svg' },
  { name: 'Kibana', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kibana/kibana-original.svg' },
  { name: 'S3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg', icon: HardDrive },
  { name: 'EC2', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg', icon: Server },
  { name: 'AWS IoT', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg', icon: Radio },
  { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
  { name: 'Azure', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg' },
  { name: 'GCP', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg' },
];
