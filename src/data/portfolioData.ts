import {
  ContactLinksConfig,
  EducationField,
  Language,
  LocalizedText,
  ProficiencyLevel,
  ProjectCaseStudy,
  ProjectStatus,
  SkillCategory,
  ToolboxCategory,
} from '../types/portfolio';

export const DEFAULT_COVER_PATH =
  'assets/images/flexdrive-cover.jpg';
export const MRI_LUMBAR_SCREENSHOT_PATH =
  'assets/images/mri-viewer.png';
export const MRI_LUMBAR_ERROR_MAP_PATH =
  'assets/images/mri-error-map.png';
export const MRI_ARCH_DIAGRAM_PATH: LocalizedText = {
  fr: 'assets/images/mri-architecture-fr.png',
  en: 'assets/images/mri-architecture-en.png',
};
export const MRI_TEST_EXAMPLE_PATH: LocalizedText = {
  fr: 'assets/images/mri-test-fr.png',
  en: 'assets/images/mri-test-en.png',
};
export const ROS2_GRASP_PATH =
  'assets/images/ros2-grasp.png';
export const ROS2_DEPOT_PATH =
  'assets/images/ros2-depot.png';
export const ROS2_NAV2_MAP_PATH =
  'assets/images/ros2-nav2-map.png';
export const ROS2_ARENA_PATH =
  'assets/images/ros2-arena.png';
export const ROS2_VIDEO_PATH =
  'assets/videos/ros2-robot.mp4';
export const ROS2_ARCH_DIAGRAM_PATH: LocalizedText = {
  fr: 'assets/images/ros2-architecture-fr.png',
  en: 'assets/images/ros2-architecture-en.png',
};
export const FLEXDRIVE_VIDEO_PATH =
  'assets/videos/flexdrive-scenes.mp4';
export const FLEXDRIVE_ARCH_DIAGRAM_PATH: LocalizedText = {
  fr: 'assets/images/flexdrive-architecture-fr.png',
  en: 'assets/images/flexdrive-architecture-en.png',
};
export const AIRGUARD_SCREENSHOT_PATH =
  'assets/images/airguard-dashboard.png';
export const AIRGUARD_HARDWARE_PATH =
  'assets/images/airguard-hardware.png';
export const AIRGUARD_ARCH_DIAGRAM_PATH: LocalizedText = {
  fr: 'assets/images/airguard-architecture-fr.png',
  en: 'assets/images/airguard-architecture-en.png',
};

export const DRONE_FIRE_AERIAL_PATH =
  'assets/images/drone-fire-aerial.png';
export const DRONE_FIRE_LAKE_PATH =
  'assets/images/drone-fire-lake.png';
export const DRONE_ARCH_DIAGRAM_PATH: LocalizedText = {
  fr: 'assets/images/drone-architecture-fr.png',
  en: 'assets/images/drone-architecture-en.png',
};
export const TPE_AGRISCAN_NDVI_PATH =
  'assets/images/drone-ndvi.jpg';
export const TPE_AGRODRONE_GRID_PATH =
  'assets/images/drone-grid.jpg';
export const TPE_AGRODRONE_CAM_PATH =
  'assets/images/drone-live-cam.jpg';
export const TPE_TOMATOSCAN_LEAF_PATH =
  'assets/images/tomato-leaf.jpg';
export const TPE_TOMATOSCAN_FRUIT_PATH =
  'assets/images/tomato-fruit.jpg';
export const TPE_DRONE_FIRE_HUD_PATH =
  'assets/images/drone-fire-hud.png';
export const TPE_DRONE_HARDWARE_PATH =
  'assets/images/drone-hardware.png';
export const TPE_YOLOV8_CURVES_PATH =
  'assets/images/yolov8-leaf-curves.jpg';

export const SOLAR_TRACKER_PHOTO_PATH =
  'assets/images/solar-tracker.jpg';
export const SOLAR_TRACKER_TINKERCAD_PATH =
  'assets/images/solar-tracker-tinkercad.png';
export const SOLAR_TRACKER_ARCH_DIAGRAM_PATH: LocalizedText = {
  fr: 'assets/images/solar-architecture-fr.png',
  en: 'assets/images/solar-architecture-en.png',
};

export const PPG_OXIMETER_PHOTO_PATH =
  'assets/images/ppg-monitor.jpg';
export const PPG_ARCH_DIAGRAM_PATH: LocalizedText = {
  fr: 'assets/images/ppg-architecture-fr.png',
  en: 'assets/images/ppg-architecture-en.png',
};

export const OFFICIAL_CV_PDF_PATH =
  'assets/docs/CV_Nour_Ben_Achour_FR.pdf';
export const OFFICIAL_CV_PDF_EN_PATH =
  'assets/docs/CV_Nour_Ben_Achour_EN.pdf';

export function t(text: LocalizedText, lang: Language): string {
  return text[lang];
}

export function tOpt(
  value: string | LocalizedText | undefined,
  lang: Language,
): string {
  if (!value) return '';
  return typeof value === 'string' ? value : value[lang];
}

export const PORTFOLIO_PROFILE = {
  fullName: 'Nour Ben Achour',
  institution: {
    en: "École Nationale d'Ingénieurs de Monastir (ENIM), Tunisia",
    fr: "École Nationale d'Ingénieurs de Monastir (ENIM), Tunisie",
  },
  institutionShort: 'ENIM · Monastir, Tunisia',
  academicField: {
    en: '3rd-Year Electrical Engineering Student (ENIM) · Industrial Computing & Instrumentation',
    fr: 'Élève-Ingénieure 3ème année Génie Électrique (ENIM) · Informatique Industrielle & Instrumentation',
  },
  positioning: {
    en: '3rd-Year Engineering Student (ENIM) · AI Applied to Automotive · Computer Vision · Autonomous & Embedded Systems',
    fr: 'Élève-Ingénieure 3ème année (ENIM) · IA Appliquée à l’Automobile · Vision par Ordinateur · Systèmes Autonomes & Embarqués',
  },
  pfeIndicator: {
    en: 'Seeking a 6-month Final-Year Graduation Internship (PFE) in AI applied to Automotive, Computer Vision, Autonomous Systems, or Intelligent Embedded Systems',
    fr: "Candidate à un Stage de Projet de Fin d'Études (PFE) de 6 mois en IA appliquée à l'automobile, vision par ordinateur, systèmes autonomes ou embarqué intelligent",
  },
  heroIntro: {
    en: 'Focused on AI applied to automotive, computer vision, autonomous robotics, and embedded systems. Seeking a 6-month final-year internship (PFE), available from February.',
    fr: "Orientée vers l'IA appliquée à l'automobile, la vision par ordinateur, la robotique autonome et les systèmes embarqués. À la recherche d'un stage PFE de 6 mois, disponible à partir de février.",
  },
  interests: [
    { en: 'AI Applied to Automotive', fr: 'IA Appliquée à l’Automobile' },
    { en: 'Computer Vision & Multimodal VLMs', fr: 'Vision par Ordinateur & VLM' },
    { en: 'Autonomous Driving (CARLA)', fr: 'Véhicule Autonome (CARLA)' },
    { en: 'Medical Image Processing', fr: 'Traitement d’Images Médicales' },
    { en: 'Robotics & Control (PID / Pure Pursuit)', fr: 'Robotique & Commande (PID / Pure Pursuit)' },
    { en: 'Embedded Systems & IoT (STM32 / ESP32)', fr: 'Systèmes Embarqués & IoT (STM32 / ESP32)' },
    { en: 'Industrial Computing & Instrumentation', fr: 'Informatique Industrielle & Instrumentation' },
  ],
  about: {
    headline: {
      en: 'Bridging electrical engineering & instrumentation foundations with verified intelligent systems.',
      fr: "Relier les fondamentaux du génie électrique et de l'instrumentation aux systèmes intelligents évalués avec rigueur.",
    },
    paragraphs: [
      {
        en: "After completing the Mathematics-Physics (MP) preparatory cycle at IPEIB (2022–2024), I joined the Electrical Engineering cycle at the École Nationale d'Ingénieurs de Monastir (ENIM, 2024–2027), specializing in Industrial Computing and Instrumentation—where I ranked 3rd in 1st year and 2nd in 2nd year and participate in the ENIM Aerospace Club.",
        fr: "Après un cycle préparatoire Mathématiques-Physique (MP) à l'IPEIB (2022–2024), j'ai intégré le cycle ingénieur en Génie Électrique à l'École Nationale d'Ingénieurs de Monastir (ENIM, 2024–2027), spécialité Informatique Industrielle et Instrumentation, où j'ai été classée 3ème en 1ère année et 2ème en 2ème année, tout en étant membre du Club Aérospatial de l'ENIM.",
      },
      {
        en: 'When tackling an engineering problem, I anchor decisions in physical constraints and honest quantitative evaluation—from 2D lumbar MRI Rician denoising at CHU Fattouma Bourguiba (Monastir) and electrical network protection at STEG (Tabarka) to FlexDrive, a 3-tier autonomous driving architecture combining PAC-calibrated risk triggering, a LoRA-adapted Qwen3-VL-2B agent, and a non-learned RSS safety veto in CARLA.',
        fr: "Face à un défi technique, j'ancre mes choix dans les contraintes physiques et une évaluation quantitative honnête : du débruitage d'IRM lombaires par ResNet au CHU Fattouma Bourguiba (Monastir) et la découverte du réseau électrique à la STEG (Tabarka) jusqu'à FlexDrive, une architecture de conduite autonome à trois niveaux combinant déclencheur PAC, agent Qwen3-VL-2B adapté par LoRA et veto RSS indépendant de l'apprentissage sous CARLA.",
      },
      {
        en: 'I enjoy combining embedded hardware intuition (STM32, ESP32, FreeRTOS, I2C/SPI/UART/CAN, real-time biomedical sensors) with modern PyTorch vision and control stacks. For my 6-month PFE graduation internship, I am looking to join an R&D or engineering team working on AI applied to automotive, autonomous driving, computer vision, or intelligent embedded systems.',
        fr: "J'aime associer la maîtrise du matériel embarqué (STM32, ESP32, FreeRTOS, bus I2C/SPI/UART/CAN, capteurs biomédicaux temps réel) aux architectures modernes de vision et de commande sous PyTorch. Pour mon PFE de 6 mois, je souhaite rejoindre une équipe R&D ou d'ingénierie en IA appliquée à l'automobile, conduite autonome, vision par ordinateur ou systèmes embarqués intelligents.",
      },
    ],
    principles: [
      {
        index: '01',
        title: { en: 'Analytical Framing', fr: 'Approche Analytique' },
        detail: {
          en: 'Decompose complex engineering problems into measurable stages—from data and sensor behavior to system constraints.',
          fr: 'Décomposer les problèmes complexes en étapes mesurables, de la compréhension des données et capteurs aux contraintes système.',
        },
      },
      {
        index: '02',
        title: { en: 'Iterative Experimentation', fr: 'Expérimentation Itérative' },
        detail: {
          en: 'Validate hypotheses through reproducible code, simulation environments, and controlled baseline comparisons.',
          fr: 'Valider les hypothèses par du code reproductible, des environnements de simulation et des comparaisons contrôlées.',
        },
      },
      {
        index: '03',
        title: { en: 'Interdisciplinary Systems', fr: 'Systèmes Interdisciplinaires' },
        detail: {
          en: 'Connect hardware intuition from electrical engineering with modern deep learning and robotics software stacks.',
          fr: "Associer l'intuition matérielle du génie électrique aux environnements modernes de deep learning et de robotique.",
        },
      },
    ],
  },
};

export const PROFICIENCY_LABELS: Record<ProficiencyLevel, LocalizedText> = {
  currently_using: { en: 'Currently using', fr: 'Utilisation active' },
  comfortable_with: { en: 'Comfortable with', fr: "À l'aise" },
  familiar_with: { en: 'Familiar with', fr: 'Notions acquises' },
  currently_learning: { en: 'Currently learning', fr: 'En apprentissage' },
};

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, LocalizedText> = {
  completed: { en: 'Completed', fr: 'Terminé' },
  in_progress: { en: 'In Progress', fr: 'En cours' },
  in_development: { en: 'In Development', fr: 'En développement' },
  experimental: { en: 'Experimental', fr: 'Expérimental' },
  planned: { en: 'Planned', fr: 'Planifié' },
};

export const INITIAL_SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: {
      en: 'Programming & Software Development',
      fr: 'Programmation & Développement Logiciel',
    },
    description: {
      en: 'Core programming languages, Linux workflows, and reproducible experimentation tools.',
      fr: 'Langages principaux, environnement Linux et outils d’expérimentation reproductible.',
    },
    skills: [
      { id: 'python', name: 'Python', proficiency: 'currently_using' },
      { id: 'c-cpp', name: 'C / C++', proficiency: 'currently_using' },
      { id: 'java', name: 'Java', proficiency: 'comfortable_with' },
      { id: 'sql', name: 'SQL / SQLite', proficiency: 'familiar_with' },
      { id: 'linux', name: 'Linux (Ubuntu)', proficiency: 'currently_using' },
      { id: 'git', name: 'Git & Jupyter', proficiency: 'currently_using' },
    ],
  },
  {
    id: 'ai-ds',
    title: {
      en: 'Artificial Intelligence & Deep Learning',
      fr: 'Intelligence Artificielle & Deep Learning',
    },
    description: {
      en: 'Deep neural networks, multimodal VLM fine-tuning (LoRA), PAC calibration, and experiment tracking.',
      fr: 'Réseaux profonds, adaptation de VLM multimodaux (LoRA), calibration PAC et suivi d’essais.',
    },
    skills: [
      { id: 'pytorch', name: 'PyTorch', proficiency: 'currently_using' },
      { id: 'mlflow', name: 'MLflow', proficiency: 'currently_using' },
      { id: 'vlm-lora', name: 'Multimodal VLMs (LoRA · 4-bit)', proficiency: 'currently_using' },
      { id: 'sklearn', name: 'Scikit-learn & GBDT', proficiency: 'currently_using' },
      { id: 'numpy', name: 'NumPy & Pandas', proficiency: 'currently_using' },
      { id: 'matplotlib', name: 'Matplotlib', proficiency: 'currently_using' },
    ],
  },
  {
    id: 'cv-medical',
    title: {
      en: 'Computer Vision & Medical Imaging',
      fr: 'Vision par Ordinateur & Imagerie Médicale',
    },
    description: {
      en: 'Real-time object detection, CNN/ResNet/U-Net models, and anonymized DICOM MRI pipelines.',
      fr: "Détection d'objets temps réel, architectures CNN/ResNet/U-Net et traitement DICOM IRM.",
    },
    skills: [
      { id: 'opencv', name: 'OpenCV', proficiency: 'currently_using' },
      { id: 'yolo', name: 'YOLOv8 / YOLO11 / YOLO26', proficiency: 'currently_using' },
      { id: 'onnx', name: 'ONNX', proficiency: 'currently_using' },
      { id: 'rfdetr', name: 'RF-DETR', proficiency: 'currently_using' },
      { id: 'cnn', name: 'CNN (ResNet, U-Net)', proficiency: 'currently_using' },
      { id: 'dicom', name: 'DICOM & Medical MRI Processing', proficiency: 'currently_using' },
      { id: 'ndvi', name: 'Multispectral NDVI Analysis', proficiency: 'comfortable_with' },
    ],
  },
  {
    id: 'robotics',
    title: {
      en: 'Autonomous Driving & Robotics',
      fr: 'Véhicule Autonome & Robotique',
    },
    description: {
      en: 'Closed-loop autonomous driving simulation, ROS 2 Jazzy mobile manipulation, Nav2 navigation, and vehicle control.',
      fr: 'Simulation de conduite autonome en boucle fermée, manipulation mobile sous ROS 2 Jazzy, navigation Nav2 et commande.',
    },
    skills: [
      { id: 'carla', name: 'CARLA 0.9.16', proficiency: 'currently_using' },
      { id: 'pid-pp', name: 'PID & Adaptive Pure Pursuit', proficiency: 'currently_using' },
      { id: 'kalman-rss', name: 'Kalman Filter & RSS Safety Veto', proficiency: 'currently_using' },
      { id: 'ros2', name: 'ROS 2 Jazzy · Gazebo Harmonic', proficiency: 'currently_using' },
      { id: 'nav2-ik', name: 'Nav2 · LiDAR · UR5e IK', proficiency: 'currently_using' },
      { id: 'rerun', name: 'Rerun & RViz2 Telemetry', proficiency: 'currently_using' },
    ],
  },
  {
    id: 'embedded',
    title: {
      en: 'Embedded Systems & IoT',
      fr: 'Systèmes Embarqués & IoT',
    },
    description: {
      en: 'Microcontroller firmware, real-time OS, industrial buses, optical/environmental sensors, and MQTT.',
      fr: 'Firmware microcontrôleurs, RTOS, bus industriels, capteurs biomédicaux/environnementaux et MQTT.',
    },
    skills: [
      { id: 'stm32', name: 'STM32 & FreeRTOS', proficiency: 'comfortable_with' },
      { id: 'esp32', name: 'ESP32', proficiency: 'currently_using' },
      { id: 'arduino', name: 'Arduino', proficiency: 'comfortable_with' },
      { id: 'buses', name: 'I2C · SPI · UART · CAN', proficiency: 'currently_using' },
      { id: 'mqtt', name: 'MQTT & Wi-Fi IoT', proficiency: 'currently_using' },
      { id: 'sensors', name: 'Biomedical & Environmental Sensors', proficiency: 'currently_using' },
    ],
  },
  {
    id: 'engineering-sim',
    title: {
      en: 'Engineering & Signal Processing',
      fr: 'Ingénierie & Traitement du Signal',
    },
    description: {
      en: 'Signal filtering, numerical modeling, and electrical instrumentation foundations.',
      fr: 'Filtrage du signal, modélisation numérique et bases d’instrumentation électrique.',
    },
    skills: [
      { id: 'matlab', name: 'MATLAB & Simulink', proficiency: 'comfortable_with' },
      { id: 'signal-proc', name: 'Real-Time DSP & Filtering', proficiency: 'currently_using' },
      { id: 'instrumentation', name: 'Industrial Instrumentation', proficiency: 'comfortable_with' },
      { id: 'latex', name: 'LaTeX Documentation', proficiency: 'currently_using' },
    ],
  },
];

export const INITIAL_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'flexdrive-autonomous-simulation',
    indexLabel: '01',
    title: {
      en: 'FlexDrive — Adaptive 3-Tier Multimodal AI for Autonomous Driving (CARLA)',
      fr: 'FlexDrive — Architecture IA Multimodale à 3 Niveaux pour Véhicule Autonome (CARLA)',
    },
    category: [
      { en: 'Autonomous Driving', fr: 'Véhicule Autonome' },
      { en: 'Multimodal VLM · PAC · Safety', fr: 'VLM Multimodal · PAC · Sûreté' },
    ],
    status: 'completed',
    shortDescription: {
      en: 'Flagship CARLA 0.9.16 architecture uniting 20 Hz ECO control (PID + Pure Pursuit), an independent RSS safety veto, a PAC-calibrated risk trigger (114/115 hazards covered on eval_1), SMART planning (2.6× fewer vetoes in final evaluation), and a 4-bit LoRA Qwen3-VL-2B agent.',
      fr: "Projet le plus avancé, validé en boucle fermée sous CARLA 0.9.16 : conduite ECO à 20 Hz (PID + Pure Pursuit), veto physique RSS indépendant de l'IA, déclencheur calibré PAC (114/115 dangers couverts sur eval_1), planificateur SMART (vetos divisés par 2,6 en évaluation finale) et agent Qwen3-VL-2B LoRA 4-bit.",
    },
    coverVideo: FLEXDRIVE_VIDEO_PATH,
    coverCaption: {
      en: 'FlexDrive real-time telemetry in Rerun on CARLA 0.9.16 (Town10HD, Tesla Model 3): YOLO26n perception, 3D trajectory, ECO/SMART/COMPLEX HUD, PAC score, and RSS/DRAC envelopes.',
      fr: 'Visualisation temps réel FlexDrive sous Rerun dans CARLA 0.9.16 (Town10HD, Tesla Model 3) : perception YOLO26n, trajectoire 3D, HUD ECO/SMART/COMPLEX, score PAC et marges RSS/DRAC.',
    },
    coverIsIllustrative: false,
    diagramType: 'flexdrive_3tier',
    architectureImage: FLEXDRIVE_ARCH_DIAGRAM_PATH,
    overview: {
      en: 'Vision-Language Models (VLMs) understand road scenes well, but they are too slow and too heavy to drive a car continuously. Classical methods are fast, but they do not understand scene context.\n\nFlexDrive combines both. Fast modules drive continuously, and the VLM is only called when the situation becomes risky. An emergency braking layer, independent of the VLM, always remains active. The system is developed and tested in the CARLA simulator.',
      fr: "Les modèles de vision et de langage (VLM) comprennent bien une scène de route, mais ils sont trop lents et trop lourds pour piloter une voiture en continu. Les méthodes classiques sont rapides, mais elles ne comprennent pas le contexte de la scène.\n\nFlexDrive combine les deux. Des blocs rapides conduisent en permanence, et le VLM n'est appelé que lorsque la situation devient risquée. Un freinage d'urgence, indépendant du VLM, reste toujours actif. Le système est développé et testé dans le simulateur CARLA.",
    },
    architectureSummary: {
      en: '',
      fr: '',
    },
    architectureModules: [],
    tools: ['CARLA 0.9.16', 'Python', 'PyTorch', 'Qwen3-VL-2B (LoRA 4-bit)', 'YOLO26n', 'Kalman', 'GBDT / PAC', 'PID & Pure Pursuit', 'Rerun'],
    mediaGallery: [],
    evaluationNotes: {
      en: "Evaluated on disjoint-seed splits, including 2 out-of-distribution families, then on 128 fresh episodes against an equal-budget random baseline. The PAC guarantee holds on eval_1. SMART reduces vetoes from 141 to 37 on eval_1 and from 74 to 28 in the final evaluation. The agent's gain over the random baseline is not proven: collision analysis shows that STOP caps speed at 30% instead of stopping the car.",
      fr: "Évalué sur des jeux à graines disjointes, dont 2 familles hors distribution, puis sur 128 épisodes neufs face à un témoin aléatoire de même budget. La garantie PAC est vérifiée sur eval_1. SMART réduit les vetos de 141 à 37 sur eval_1 et de 74 à 28 sur l'évaluation finale. Le gain de l'agent face au hasard n'est pas démontré : l'analyse des collisions indique que STOP limite la vitesse à 30 % au lieu d'arrêter la voiture.",
    },
    evaluationMetrics: [
      {
        id: 'flex-pac-eval1',
        metric: { en: 'Hazards detected in time', fr: 'Dangers détectés à temps' },
        definition: {
          en: 'anticipable hazards (eval_1 · final)',
          fr: 'dangers anticipables (eval_1 · final)',
        },
        statusValue: {
          en: '114 / 115 (99.1%) · 98.2%',
          fr: '114 / 115 (99,1 %) · 98,2 %',
        },
      },
      {
        id: 'flex-alert-lead',
        metric: { en: 'Alert lead time', fr: "Avance de l'alerte" },
        definition: {
          en: 'median, before emergency braking (eval_1)',
          fr: "médiane, avant le freinage d'urgence (eval_1)",
        },
        statusValue: { en: '2.4 s', fr: '2,4 s' },
      },
      {
        id: 'flex-pac-ood',
        metric: { en: 'Unseen situations', fr: 'Situations jamais vues' },
        definition: {
          en: 'occluded pedestrian, degraded intersection (eval_2)',
          fr: 'piéton caché, croisement dégradé (eval_2)',
        },
        statusValue: { en: '16 / 17 (94.1%)', fr: '16 / 17 (94,1 %)' },
      },
      {
        id: 'flex-smart-veto',
        metric: { en: 'Emergency vetoes with SMART', fr: "Freinages d'urgence avec SMART" },
        definition: {
          en: 'eval_1, then final evaluation',
          fr: 'eval_1, puis évaluation finale',
        },
        statusValue: {
          en: '141 → 37 (÷3.8) · 74 → 28 (÷2.6)',
          fr: '141 → 37 (÷ 3,8) · 74 → 28 (÷ 2,6)',
        },
      },
      {
        id: 'flex-vlm',
        metric: { en: 'Qwen3-VL-2B Agent (LoRA 4-bit)', fr: 'Agent Qwen3-VL-2B (LoRA 4-bit)' },
        definition: {
          en: 'STOP recall, median latency, 0 invalid outputs',
          fr: 'rappel STOP, latence médiane, 0 sortie invalide',
        },
        statusValue: { en: '0.81 · 411 ms', fr: '0,81 · 411 ms' },
      },
      {
        id: 'flex-eco-ctrl',
        metric: { en: 'Control & trajectory (20 Hz)', fr: 'Commande & trajectoire (20 Hz)' },
        definition: {
          en: 'PID (ITAE -13%) and Pure Pursuit (mean lateral error)',
          fr: 'PID (ITAE -13 %) et Pure Pursuit (écart latéral moy.)',
        },
        statusValue: { en: '8.8 cm', fr: '8,8 cm' },
      },
    ],
    lessonsHeading: { en: 'Limits', fr: 'Limites' },
    lessonsAndFutureWork: [
      {
        en: "STOP limits speed to 30% instead of stopping the car, and the agent's gain over a random baseline is not proven.",
        fr: "STOP limite la vitesse à 30 % au lieu d'arrêter la voiture, et le gain de l'agent face au hasard n'est pas démontré.",
      },
      {
        en: 'The agent only sees one frame at a time, so it cannot perceive motion.',
        fr: "L'agent ne voit qu'une image à la fois, donc pas le mouvement.",
      },
      {
        en: 'Tests are run in simulation, mostly with simulated perception: the real YOLO detector was only tested closed-loop on 48 episodes.',
        fr: "Les tests sont en simulation, surtout avec une perception simulée : le vrai YOLO n'a été testé en boucle que sur 48 épisodes.",
      },
    ],
    codeExcerpts: [],
    links: {
      githubUrl: null,
      demoUrl: null,
      documentationUrl: null,
    },
  },
  {
    id: 'mri-image-reconstruction',
    indexLabel: '02',
    title: {
      en: 'Lumbar Spine MRI Denoising via Residual Network (CHU Monastir)',
      fr: "Débruitage d'IRM lombaires par réseau résiduel (CHU Monastir)",
    },
    category: [
      { en: 'Medical Imaging', fr: 'Imagerie Médicale' },
      { en: 'Deep Learning · Internship', fr: 'Deep Learning · Stage CHU' },
    ],
    status: 'completed',
    shortDescription: {
      en: 'Internship at the Radiology Department of CHU Fattouma Bourguiba (Monastir): Rician noise removal on T2 sagittal lumbar MRI with ResNetDenoiser (8 residual blocks, 592,065 parameters), achieving +7.66 dB PSNR (34.48 dB) and 0.943 SSIM on the test set.',
      fr: "Projet de stage au service de radiologie du CHU Fattouma Bourguiba de Monastir : débruitage du bruit de Rice sur IRM lombaires T2 sagittales par réseau résiduel (ResNetDenoiser, 8 blocs résiduels, 592 065 paramètres), atteignant +7,66 dB de PSNR moyen (34,48 dB) et un SSIM de 0,943.",
    },
    coverImage: MRI_LUMBAR_SCREENSHOT_PATH,
    coverCaption: {
      en: 'Anonymized web Medical DICOM Viewer comparing Original vs. ResNet 2D denoised sagittal lumbar MRI.',
      fr: 'Interface web Viewer DICOM anonymisée comparant une coupe sagittale lombaire originale et sa version débruitée par ResNet 2D.',
    },
    coverIsIllustrative: false,
    diagramType: 'unet_mri',
    architectureImage: MRI_ARCH_DIAGRAM_PATH,
    overview: {
      en: 'Internship project carried out at the Radiology Department of CHU Fattouma Bourguiba in Monastir (July–August 2026). A lumbar MRI exam lasts 10 to 20 minutes: a shorter acquisition produces more noise, which hides fine anatomical details and hinders diagnosis.\n\nThe objective is to recover a clean image from a noisy one using a 2D residual network (ResNetDenoiser) trained on T2 sagittal DICOM MRIs following a CRISP-DM workflow.',
      fr: "Projet de stage réalisé au service de radiologie du CHU Fattouma Bourguiba de Monastir (juillet à août 2026). Un examen IRM lombaire dure 10 à 20 minutes : une acquisition plus courte donne plus de bruit, ce qui masque les détails fins et gêne le diagnostic.\n\nL'objectif est de retrouver une image nette à partir d'une image bruitée à l'aide d'un réseau résiduel 2D (ResNetDenoiser) entraîné sur des IRM T2 sagittales au format DICOM selon une démarche CRISP-DM.",
    },
    architectureSummary: {
      en: '',
      fr: '',
    },
    architectureModules: [
      {
        name: { en: 'Data', fr: 'Les données' },
        detail: {
          en: '29 patients, 474 T2 sagittal DICOM MRI slices, and 451 valid pairs. Patient-level split: 5 test patients and 24 patients in 5-fold cross-validation.',
          fr: '29 patients, 474 coupes IRM T2 sagittales au format DICOM et 451 paires valides. Découpage par patient : 5 patients de test et 24 en validation croisée à 5 folds.',
        },
      },
      {
        name: { en: 'Synthetic Noise', fr: 'Le bruit synthétique' },
        detail: {
          en: 'Rician noise M = √((A + nᵣ)² + nᵢ²) added strictly to the anatomical region of clean slices, with σ = k · μ_signal and k from 0.053 to 0.348.',
          fr: 'Bruit de Rice M = √((A + nᵣ)² + nᵢ²) ajouté sur la zone anatomique des images propres, avec σ = k · μ_signal et k de 0,053 à 0,348.',
        },
      },
    ],
    tools: ['Python', 'PyTorch', 'DICOM', 'pydicom', 'NumPy', 'MLflow', 'CRISP-DM'],
    mediaGallery: [
      {
        id: 'mri-resnet-test-example',
        type: 'image',
        title: {
          en: 'Test Set Example (k = 0.28)',
          fr: 'Exemple sur le jeu de test (k = 0,28)',
        },
        caption: {
          en: 'Noisy input, ResNetDenoiser output, clean reference, and absolute error map on a held-out test slice.',
          fr: "Image bruitée, image débruitée par ResNetDenoiser, référence propre et carte d'erreur absolue sur une coupe du jeu de test.",
        },
        src: MRI_TEST_EXAMPLE_PATH,
        slotTag: { en: 'Jeu de test (k = 0,28)', fr: 'Jeu de test (k = 0,28)' },
      },
    ],
    evaluationNotes: {
      en: 'Measured on 71 analyzed test slices (5 held-out patients), alongside the 5-fold test average.',
      fr: 'Mesures réalisées sur 71 coupes analysées du jeu de test (5 patients indépendants), complétées par la moyenne des 5 folds en test.',
    },
    evaluationMetrics: [
      {
        id: 'mri-psnr',
        metric: { en: 'Mean PSNR', fr: 'PSNR moyen' },
        definition: {
          en: 'from 26.82 to 34.48 dB (71 analyzed slices)',
          fr: 'de 26,82 à 34,48 dB (71 coupes analysées)',
        },
        statusValue: { en: '+7.66 dB', fr: '+7,66 dB' },
      },
      {
        id: 'mri-ssim',
        metric: { en: 'Mean SSIM', fr: 'SSIM moyen' },
        definition: {
          en: 'versus 0.792 before denoising',
          fr: 'contre 0,792 avant débruitage',
        },
        statusValue: { en: '0.943', fr: '0,943' },
      },
      {
        id: 'mri-l1',
        metric: { en: 'L1 Error', fr: 'Erreur L1' },
        definition: {
          en: 'reduction relative to noisy input',
          fr: "par rapport à l'image bruitée",
        },
        statusValue: { en: '-60%', fr: '-60 %' },
      },
      {
        id: 'mri-5fold',
        metric: { en: 'Test, 5-fold mean', fr: 'Test, moyenne des 5 folds' },
        definition: {
          en: 'mean ± std across the 5 cross-validation folds',
          fr: 'moyenne ± écart-type sur les 5 folds',
        },
        statusValue: {
          en: 'PSNR 34.13 ± 0.19 dB · SSIM 0.9408 ± 0.0024',
          fr: 'PSNR 34,13 ± 0,19 dB · SSIM 0,9408 ± 0,0024',
        },
      },
    ],
    lessonsHeading: { en: 'Limits', fr: 'Limites' },
    lessonsAndFutureWork: [
      {
        en: 'Slight blurring on edges and fine structures.',
        fr: 'Léger flou sur les contours et les structures fines.',
      },
      {
        en: 'Synthetic noise, not a real fast MRI acquisition.',
        fr: "Bruit synthétique, pas d'acquisition rapide réelle.",
      },
      {
        en: 'No evaluation by a radiologist.',
        fr: "Pas d'évaluation par un radiologue.",
      },
    ],
    codeExcerpts: [],
    links: {
      githubUrl: null,
      demoUrl: null,
      documentationUrl: null,
    },
  },
  {
    id: 'ai-drone-wildfire-tomato-diseases',
    indexLabel: '03',
    title: {
      en: 'Simulated AI Drone — Wildfire Detection & Tomato Disease Classification',
      fr: "Drone IA Simulé — Détection d'Incendies & Maladies de la Tomate",
    },
    category: [
      { en: 'Computer Vision', fr: 'Vision par Ordinateur' },
      { en: 'Deep Learning · ENIM TPE', fr: 'Deep Learning · TPE ENIM' },
    ],
    status: 'completed',
    shortDescription: {
      en: 'Dual-mission vision system combining RF-DETR fire/smoke detection (89.7% mAP@50) with a 3-level tomato crop diagnosis pipeline: NDVI mapping, Flask/YOLOv8s-CLS flight simulator, and offline Flutter/TFLite mobile app (99% leaves, 98% fruits).',
      fr: "Système IA double mission combinant détection feu/fumée par RF-DETR (89,7 % mAP@50) et diagnostic tomate en 3 niveaux : NDVI multispectral, simulateur Flask/YOLOv8s-CLS et application mobile hors-ligne Flutter/TFLite (99 % feuilles, 98 % fruits).",
    },
    coverImage: DRONE_FIRE_AERIAL_PATH,
    coverCaption: {
      en: 'Aerial wildfire & smoke detection inference showing simultaneous Smoke (94%) and Fire (74%–80%) detections.',
      fr: "Inférence aérienne de détection d'incendie affichant simultanément Fumée (94 %) et foyers de Feu (74 %–80 %).",
    },
    coverIsIllustrative: false,
    diagramType: 'drone_agri_fire',
    architectureImage: DRONE_ARCH_DIAGRAM_PATH,
    overview: {
      en: "Tomato diseases and wildfires cause greater damage when detected late. This project proposes a drone that monitors crops and forests using computer vision. The system has three functions:\n\nTomato health: the drone switches analysis methods according to its altitude. It maps the field, classifies parcels, then identifies the disease on the plant.\nWildfire detection: an object detection model frames flames and smoke on the image, then alerts the operator.\nFarmer app: an image classification model provides a diagnosis from a leaf or fruit photo, without Internet.\n\nThe models were trained and the drone flight was simulated.",
      fr: "Les maladies de la tomate et les feux de forêt causent plus de dégâts quand ils sont repérés tard. Ce projet propose un drone qui surveille les cultures et les forêts grâce à la vision par ordinateur. Le système a trois fonctions :\n\nSanté des tomates : le drone change de méthode d'analyse selon sa hauteur. Il cartographie le champ, classe les parcelles, puis identifie la maladie sur la plante.\nDétection d'incendie : un modèle de détection d'objets encadre les flammes et la fumée sur l'image, puis l'opérateur est alerté.\nApplication du fermier : un modèle de classification d'images donne un diagnostic à partir d'une photo de feuille ou de fruit, sans Internet.\n\nLes modèles ont été entraînés et le vol du drone a été simulé.",
    },
    architectureSummary: {
      en: 'The drone switches computer-vision models (NDVI, YOLOv8s-CLS, RF-DETR) according to its mission and altitude. On the ground, the mobile app runs YOLOv8s-CLS (TFLite) models offline.',
      fr: "Le drone adapte ses modèles de vision par ordinateur (NDVI, YOLOv8s-CLS, RF-DETR) selon sa mission et son altitude. Au sol, l'application mobile exécute les modèles YOLOv8s-CLS (TFLite) hors-ligne.",
    },
    architectureModules: [
      {
        name: { en: 'Wildfire & Smoke Detection (RF-DETR)', fr: 'Détection Incendie & Fumée (RF-DETR)' },
        detail: {
          en: 'Transformer detector (89.7% mAP@50, 88.6% F1) integrated in a multi-threaded OpenCV tactical HUD with 5-frame alert stabilization.',
          fr: 'Détecteur RF-DETR (89,7 % mAP@50, F1 88,6 %) intégré dans un HUD tactique OpenCV avec stabilisation sur 5 trames.',
        },
      },
      {
        name: { en: 'Level 1 — AgriScan NDVI (Macro)', fr: 'Niveau 1 — AgriScan NDVI (Macro)' },
        detail: {
          en: 'Python + rasterio pipeline computing multispectral NDVI over 25 TIFF tiles (5×5 grid, 95.2% global health score).',
          fr: 'Pipeline Python + rasterio calculant le NDVI multispectral sur 25 tuiles TIFF (grille 5×5, score santé 95,2 %).',
        },
      },
      {
        name: { en: 'Level 2 — AgroDrone Sim (Meso)', fr: 'Niveau 2 — Simulateur AgroDrone (Méso)' },
        detail: {
          en: 'Web boustrophedon flight simulator querying a Flask REST API running YOLOv8s-CLS (96% Top-1 accuracy).',
          fr: 'Simulateur web en boustrophédon relié à une API Flask exécutant YOLOv8s-CLS (96 % Top-1).',
        },
      },
      {
        name: { en: 'Level 3 — TomatoScan App (Micro)', fr: 'Niveau 3 — App Mobile TomatoScan (Micro)' },
        detail: {
          en: 'Offline Flutter app with two TFLite models (11 leaf classes: 99%, 8 fruit classes: 98%) and RGB color pre-filtering.',
          fr: 'Application Flutter hors-ligne avec 2 modèles TFLite (11 classes feuilles : 99 %, 8 classes fruits : 98 %) et pré-filtrage couleur.',
        },
      },
    ],
    tools: ['Python', 'PyTorch', 'RF-DETR', 'YOLOv8s-CLS', 'TFLite', 'Flutter', 'Flask', 'OpenCV', 'Roboflow'],
    mediaGallery: [
      {
        id: 'tpe-fire-aerial',
        type: 'image',
        title: { en: 'Wildfire & Smoke — Aerial Forest', fr: 'Détection Incendie — Vue Aérienne' },
        caption: {
          en: 'Simultaneous Smoke (94%) and Fire (74%–80%) bounding boxes on forest terrain.',
          fr: 'Détection simultanée Fumée (94 %) et foyers de Feu (74 %–80 %) sur massif forestier.',
        },
        src: DRONE_FIRE_AERIAL_PATH,
        slotTag: { en: 'RF-DETR', fr: 'RF-DETR' },
      },
      {
        id: 'tpe-fire-lake',
        type: 'image',
        title: { en: 'Wildfire & Smoke — Shoreline Scene', fr: 'Détection Incendie — Bord de Lac' },
        caption: {
          en: 'Smoke (87%) and Fire (76%, 67%) localization tested against water reflections.',
          fr: 'Localisation Fumée (87 %) et Feu (76 %, 67 %) face aux reflets aquatiques.',
        },
        src: DRONE_FIRE_LAKE_PATH,
        slotTag: { en: 'RF-DETR', fr: 'RF-DETR' },
      },
      {
        id: 'tpe-drone-fire-hud',
        type: 'image',
        title: { en: 'OpenCV Fire Monitoring HUD', fr: 'HUD OpenCV — Mode Incendie' },
        caption: {
          en: 'Unified Python supervision window displaying fire alerts and confidence scores.',
          fr: 'Fenêtre Python de supervision affichant les alertes incendie et scores de confiance.',
        },
        src: TPE_DRONE_FIRE_HUD_PATH,
        slotTag: { en: 'HUD OpenCV', fr: 'HUD OpenCV' },
      },
      {
        id: 'tpe-agriscan-ndvi',
        type: 'image',
        title: { en: 'Level 1 — AgriScan NDVI Mosaic', fr: 'Niveau 1 — Carte NDVI AgriScan' },
        caption: {
          en: '25 multispectral TIFF tiles yielding 95.2% global field health.',
          fr: '25 tuiles TIFF multispectrales donnant un score de santé global de 95,2 %.',
        },
        src: TPE_AGRISCAN_NDVI_PATH,
        slotTag: { en: 'AgriScan NDVI', fr: 'AgriScan NDVI' },
      },
      {
        id: 'tpe-agrodrone-grid',
        type: 'image',
        title: { en: 'Level 2 — AgroDrone Flight Grid', fr: 'Niveau 2 — Grille de Vol AgroDrone' },
        caption: {
          en: 'Web boustrophedon flight simulation connected to Flask + YOLOv8s-CLS.',
          fr: 'Simulation web de vol en boustrophédon reliée au backend Flask + YOLOv8s-CLS.',
        },
        src: TPE_AGRODRONE_GRID_PATH,
        slotTag: { en: 'AgroDrone', fr: 'AgroDrone' },
      },
      {
        id: 'tpe-agrodrone-cam',
        type: 'image',
        title: { en: 'Level 2 — AgroDrone Camera View', fr: 'Niveau 2 — Vue Caméra AgroDrone' },
        caption: {
          en: 'Live parcel diagnosis with coordinates and altitude telemetry.',
          fr: 'Diagnostic parcelle en direct avec coordonnées et altitude.',
        },
        src: TPE_AGRODRONE_CAM_PATH,
        slotTag: { en: 'AgroDrone', fr: 'AgroDrone' },
      },
      {
        id: 'tpe-tomatoscan-leaf',
        type: 'image',
        title: { en: 'Level 3 — TomatoScan (Leaves)', fr: 'Niveau 3 — TomatoScan (Feuilles)' },
        caption: {
          en: 'Offline Flutter/TFLite diagnosis across 11 leaf classes (99% val Top-1).',
          fr: 'Diagnostic mobile hors-ligne Flutter/TFLite sur 11 classes foliaires (99 % Top-1).',
        },
        src: TPE_TOMATOSCAN_LEAF_PATH,
        slotTag: { en: 'TomatoScan', fr: 'TomatoScan' },
      },
      {
        id: 'tpe-tomatoscan-fruit',
        type: 'image',
        title: { en: 'Level 3 — TomatoScan (Fruits)', fr: 'Niveau 3 — TomatoScan (Fruits)' },
        caption: {
          en: 'Offline Flutter/TFLite diagnosis across 8 fruit classes (98% val Top-1).',
          fr: 'Diagnostic mobile hors-ligne Flutter/TFLite sur 8 classes de fruits (98 % Top-1).',
        },
        src: TPE_TOMATOSCAN_FRUIT_PATH,
        slotTag: { en: 'TomatoScan', fr: 'TomatoScan' },
      },
      {
        id: 'tpe-yolov8-curves',
        type: 'image',
        title: { en: 'YOLOv8s-CLS Training Curves', fr: 'Courbes d’Entraînement YOLOv8s-CLS' },
        caption: {
          en: 'Loss and Top-1 convergence (~99%) on the 11-class tomato leaf dataset.',
          fr: 'Convergence des pertes et précision Top-1 (~99 %) sur le jeu de données feuilles.',
        },
        src: TPE_YOLOV8_CURVES_PATH,
        slotTag: { en: 'Courbes IA', fr: 'Courbes IA' },
      },
      {
        id: 'tpe-drone-hardware',
        type: 'image',
        title: { en: 'Drone Hardware Feasibility Layout', fr: 'Étude Matérielle du Drone' },
        caption: {
          en: 'Conceptual Raspberry Pi 5 + Coral TPU + Pixhawk + RGB/NoIR quadcopter sizing study.',
          fr: 'Architecture matérielle conceptuelle Raspberry Pi 5 + Coral TPU + Pixhawk + caméras RGB/NoIR.',
        },
        src: TPE_DRONE_HARDWARE_PATH,
        slotTag: { en: 'Étude matérielle', fr: 'Étude matérielle' },
      },
    ],
    evaluationMetrics: [
      {
        id: 'tpe-rfdetr',
        metric: { en: 'Fire & smoke detection (RF-DETR)', fr: 'Détection feu et fumée (RF-DETR)' },
        definition: {
          en: '~2,300 images, including 444 without fire',
          fr: '~2 300 images, dont 444 sans feu',
        },
        statusValue: {
          en: 'mAP@50 89.7% · F1 88.6%',
          fr: 'mAP@50 89,7 % · F1 88,6 %',
        },
      },
      {
        id: 'tpe-leaves',
        metric: { en: 'Leaf diseases (YOLOv8s-CLS)', fr: 'Maladies des feuilles (YOLOv8s-CLS)' },
        definition: {
          en: '~40,000 images, 11 classes',
          fr: '~40 000 images, 11 classes',
        },
        statusValue: { en: '99%', fr: '99 %' },
      },
      {
        id: 'tpe-fruits',
        metric: { en: 'Fruit diseases (YOLOv8s-CLS)', fr: 'Maladies des fruits (YOLOv8s-CLS)' },
        definition: {
          en: '~1,300 images, 8 classes',
          fr: '~1 300 images, 8 classes',
        },
        statusValue: { en: '98%', fr: '98 %' },
      },
      {
        id: 'tpe-parcels',
        metric: { en: 'Plot health (YOLOv8s-CLS)', fr: 'État des parcelles (YOLOv8s-CLS)' },
        definition: {
          en: '~600 images, 2 classes',
          fr: '~600 images, 2 classes',
        },
        statusValue: { en: '96%', fr: '96 %' },
      },
      {
        id: 'tpe-ndvi',
        metric: { en: 'Field health map (NDVI)', fr: 'Carte de santé du champ (NDVI)' },
        definition: {
          en: '25 images, 5 × 5 grid',
          fr: '25 images, grille 5 × 5',
        },
        statusValue: { en: '5-level map', fr: 'Carte en 5 niveaux' },
      },
    ],
    lessonsHeading: { en: 'Limits', fr: 'Limites' },
    lessonsAndFutureWork: [
      {
        en: 'Drone flight is simulated. The physical drone remains a feasibility study, estimated at 2,945 TND.',
        fr: 'Le vol du drone est simulé. Le drone réel reste une étude de faisabilité, estimée à 2 945 TND.',
      },
      {
        en: 'Scores are measured on validation images, not in field conditions.',
        fr: 'Les scores sont mesurés sur des images de validation, pas sur le terrain.',
      },
      {
        en: 'In the simulation, wildfire detection depends on an Internet connection.',
        fr: "Dans la simulation, la détection d'incendie dépend d'une connexion Internet.",
      },
    ],
    codeExcerpts: [],
    links: {
      githubUrl: null,
      demoUrl: null,
      documentationUrl: null,
    },
  },
  {
    id: 'ros2-autonomous-collection-robot',
    indexLabel: '04',
    title: {
      en: 'Autonomous Mobile Object Collection Robot (ROS 2 Jazzy · Nav2 · YOLO11 · UR5e)',
      fr: "Robot Mobile Autonome de Collecte d'Objets (ROS 2 Jazzy · Nav2 · YOLO11 · UR5e)",
    },
    category: [
      { en: 'Mobile Robotics', fr: 'Robotique Mobile' },
      { en: 'ROS 2 · Vision · UR5e', fr: 'ROS 2 · Vision · UR5e' },
    ],
    status: 'in_progress',
    shortDescription: {
      en: 'Simulated mobile manipulator exploring a 5-room indoor space without knowing object positions: Nav2 + LiDAR navigation, YOLO11 (ONNX) + depth camera vision, and UR5e IK grasping (11/11 delivered, 33/33 re-measured grasps).',
      fr: "Robot mobile avec bras simulé sous ROS 2 Jazzy et Gazebo Harmonic explorant 5 pièces reliées par un couloir sans connaître la position des objets : Nav2 + LiDAR, YOLO11 (ONNX) + caméra de profondeur et bras UR5e (11 objets livrés, 33/33 saisies réussies).",
    },
    coverImage: ROS2_GRASP_PATH,
    coverVideo: ROS2_VIDEO_PATH,
    coverCaption: {
      en: 'Excerpts from a simulated mission: the robot explores the rooms, detects the cubes, grasps them, and delivers them to the depot two at a time.',
      fr: "Extraits d'une mission en simulation : le robot explore les pièces, détecte les cubes, les saisit et les livre au dépôt, deux par deux.",
    },
    coverIsIllustrative: false,
    diagramType: 'ros2_nav',
    overview: {
      en: "How can a robot collect objects without knowing where they are?\n\nIn this project, built entirely in simulation, a mobile robot equipped with an arm knows the floor plan of a 5-room space and the number of objects in each room, but not their positions. It explores the rooms, spots objects with its camera, grasps them, and brings them back to the depot two at a time.",
      fr: "Comment un robot peut-il ramasser des objets sans savoir où ils se trouvent ?\n\nDans ce projet, réalisé entièrement en simulation, un robot mobile équipé d'un bras connaît le plan d'un espace de 5 pièces et le nombre d'objets dans chacune, mais pas leur position. Il explore les pièces, repère les objets avec sa caméra, les saisit et les rapporte au dépôt, deux par deux.",
    },
    architectureImage: ROS2_ARCH_DIAGRAM_PATH,
    architectureSummary: {
      en: 'A mission manager coordinates three ROS 2 Jazzy subsystems: navigation, vision, and grasping.\n\nGazebo Harmonic simulates the robot, its sensors, and its 5-room environment.',
      fr: 'Un gestionnaire de mission coordonne trois sous-systèmes sous ROS 2 Jazzy : la navigation, la vision et la saisie.\n\nGazebo Harmonic simule le robot, ses capteurs et son environnement.',
    },
    architectureModules: [
      {
        name: { en: 'Mission Manager (Python)', fr: 'Gestionnaire de mission (Python)' },
        detail: {
          en: 'Selects the closest room with A*, picks up an object as soon as it is confirmed, and returns to the depot when the tray is full.',
          fr: "Choisit la pièce la plus proche avec A*, ramasse un objet dès qu'il est confirmé et retourne au dépôt quand le plateau est plein.",
        },
      },
      {
        name: { en: 'Navigation (Nav2 · AMCL)', fr: 'Navigation (Nav2 · AMCL)' },
        detail: {
          en: 'Matches LiDAR scans against the map to localize the robot, then drives it to its destination while avoiding obstacles.',
          fr: "Compare le lidar à la carte pour situer le robot, puis le conduit jusqu'à sa destination en évitant les obstacles.",
        },
      },
      {
        name: { en: 'Vision (YOLO11 ONNX · Depth)', fr: 'Vision (YOLO11 ONNX · Profondeur)' },
        detail: {
          en: 'Detects objects in about 20 ms per frame, computes their map coordinates, and confirms them after three observations.',
          fr: 'Détecte les objets en environ 20 ms par image, calcule leur position sur la carte et les confirme après trois observations.',
        },
      },
      {
        name: { en: 'Grasping (UR5e · Inverse Kinematics)', fr: 'Saisie (Bras UR5e · Cinématique inverse)' },
        detail: {
          en: 'Computes the six arm joint angles, grasps the object, verifies grip via finger opening, then loads the two-slot tray.',
          fr: "Calcule les six angles du bras, saisit l'objet et vérifie la prise à l'ouverture des doigts, puis charge le plateau à deux places.",
        },
      },
    ],
    tools: ['ROS 2 Jazzy', 'Gazebo Harmonic', 'Nav2', 'YOLO11', 'ONNX', 'OpenCV', 'Python', 'UR5e'],
    mediaGallery: [
      {
        id: 'ros2-grasp-ik',
        type: 'image',
        title: { en: 'UR5e Inverse Kinematics Grasp', fr: 'Saisie par Bras UR5e (Cinématique Inverse)' },
        caption: {
          en: 'UR5e arm grasping a re-measured red cube while one collected cube sits in the yellow tray.',
          fr: 'Le bras UR5e saisit un objet après nouvelle mesure alors qu’un premier objet est déjà sur le plateau jaune.',
        },
        src: ROS2_GRASP_PATH,
        slotTag: { en: 'Gazebo Harmonic', fr: 'Gazebo Harmonic' },
      },
      {
        id: 'ros2-depot-delivery',
        type: 'image',
        title: { en: 'Two-at-a-Time Depot Delivery', fr: 'Livraison au Dépôt Deux par Deux' },
        caption: {
          en: 'Robot parked on the green depot zone beside the collection bin carrying two objects on its tray.',
          fr: 'Le robot arrivé sur la zone de dépôt verte devant le bac, avec deux objets sur son plateau embarqué.',
        },
        src: ROS2_DEPOT_PATH,
        slotTag: { en: 'Gazebo Harmonic', fr: 'Gazebo Harmonic' },
      },
      {
        id: 'ros2-nav2-rviz',
        type: 'image',
        title: { en: 'Nav2 Path & LiDAR Scan (RViz2)', fr: 'Navigation Nav2 & LiDAR (RViz2)' },
        caption: {
          en: '5-room map, red LiDAR scan points, local costmap, and planned Nav2 path entering a room.',
          fr: 'Plan des 5 pièces, points LiDAR en rouge, costmap locale et trajectoire Nav2 vers une pièce.',
        },
        src: ROS2_NAV2_MAP_PATH,
        slotTag: { en: 'RViz2 · Nav2', fr: 'RViz2 · Nav2' },
      },
      {
        id: 'ros2-five-room-world',
        type: 'image',
        title: { en: '5-Room Indoor Simulation World', fr: 'Environnement Simulé à 5 Pièces' },
        caption: {
          en: 'Full overview of the 5 rooms connected by the corridor, obstacles, objects, and central depot.',
          fr: "Vue d'ensemble des 5 pièces reliées par le couloir, des obstacles, des objets et du dépôt central.",
        },
        src: ROS2_ARENA_PATH,
        slotTag: { en: 'Plan 5 Pièces', fr: 'Plan 5 Pièces' },
      },
    ],
    evaluationNotes: {
      en: 'The robot spots an object from afar, but its own pose drifts during travel. Once in front of the object, it looks at it a second time and recomputes its position right before grasping.',
      fr: "Le robot repère un objet de loin, mais sa propre position devient imprécise pendant le trajet. Une fois devant l'objet, il le regarde donc une deuxième fois et recalcule sa position juste avant de le saisir.",
    },
    evaluationMetrics: [
      {
        id: 'delivered-objects',
        metric: { en: 'Intermediate scenario', fr: 'Scénario intermédiaire' },
        definition: { en: 'Objects found, grasped & delivered', fr: 'Objets collectés et livrés au dépôt' },
        statusValue: { en: '11 / 11 delivered', fr: '11 / 11 livrés' },
      },
      {
        id: 'grasp-success',
        metric: { en: 'Grasps after re-measurement', fr: 'Saisies après nouvelle mesure' },
        definition: { en: 'UR5e grasps following object re-measurement', fr: 'Saisies UR5e après nouvelle mesure de l’objet' },
        statusValue: { en: '33 / 33 (100%)', fr: '33 / 33 (100 %)' },
      },
      {
        id: 'environment-layout',
        metric: { en: 'Arena & Capacity', fr: 'Espace & Capacité' },
        definition: { en: 'Known floor plan, unknown object positions', fr: 'Plan connu, positions inconnues, retour 2 par 2' },
        statusValue: { en: '5 rooms · 2 objects', fr: '5 pièces · 2 objets' },
      },
    ],
    lessonsHeading: { en: 'Limit', fr: 'Limite' },
    lessonsAndFutureWork: [
      {
        en: 'Localization drift causes some missions in longer scenarios to fail.',
        fr: 'La dérive de la localisation fait échouer certaines missions des scénarios plus longs.',
      },
    ],
    codeExcerpts: [],
    links: {
      githubUrl: null,
      demoUrl: null,
      documentationUrl: null,
    },
  },
  {
    id: 'airguard-environmental-monitoring',
    indexLabel: '05',
    title: {
      en: 'AirGuard — Wi-Fi & MQTT Indoor Air Quality Station (ESP32 · BME680)',
      fr: "AirGuard — Station IoT de Qualité de l'Air (ESP32 · BME680 · MQTT)",
    },
    category: [
      { en: 'IoT & MQTT', fr: 'IoT & MQTT' },
      { en: 'Embedded Systems', fr: 'Systèmes Embarqués' },
    ],
    status: 'completed',
    shortDescription: {
      en: 'Connected ESP32 + BME680 (Bosch BSEC2) indoor air quality station measuring temperature, humidity, pressure, and air quality (IAQ / eCO₂), with an onboard HTTP web page and MQTT publishing to Mosquitto.',
      fr: "Station IoT ESP32 + BME680 (Bosch BSEC2) mesurant température, humidité, pression et qualité de l'air (IAQ / CO₂ eq.), avec page web hébergée sur la carte (HTTP) et publication MQTT sur Mosquitto.",
    },
    coverImage: AIRGUARD_SCREENSHOT_PATH,
    coverCaption: {
      en: 'AirGuard web dashboard hosted on the ESP32 displaying live readings (24.2 °C, 60% RH, 549 ppm eCO₂ · Bonne).',
      fr: "Tableau de bord web AirGuard hébergé sur l'ESP32 affichant les mesures en direct (24,2 °C, humidité 60 %, 549 ppm CO₂ eq. · Bonne).",
    },
    coverIsIllustrative: false,
    architectureImage: AIRGUARD_ARCH_DIAGRAM_PATH,
    overview: {
      en: 'Connected indoor air quality monitoring station pairing an ESP32 and a BME680 environmental sensor over I2C with the Bosch BSEC2 library. Measurements are displayed live on a web page hosted directly on the board (HTTP) and published every 5 s over Wi-Fi to a Mosquitto MQTT broker.',
      fr: "Station connectée de surveillance de la qualité de l'air intérieur associant un ESP32 et un capteur environnemental BME680 sur bus I2C, avec la bibliothèque Bosch BSEC2. Les mesures sont affichées en direct sur une page web hébergée sur la carte (HTTP) et publiées toutes les 5 s en Wi-Fi sur un broker MQTT Mosquitto.",
    },
    architectureSummary: {
      en: '',
      fr: '',
    },
    architectureModules: [
      {
        name: { en: 'ESP32 + BME680 Node', fr: 'Nœud ESP32 + BME680' },
        detail: {
          en: 'BME680 sensor interfaced over I2C with an ESP32 to measure temperature, humidity, pressure, and volatile organic compounds (VOC). The Bosch BSEC2 library derives the indoor air quality index (IAQ) and equivalent CO₂ every 3 s.',
          fr: "Capteur BME680 interfacé en I2C sur ESP32 pour mesurer la température, l'humidité, la pression et les composés organiques volatils (COV). La bibliothèque Bosch BSEC2 en déduit l'indice de qualité de l'air (IAQ) et le CO₂ équivalent toutes les 3 s.",
        },
      },
      {
        name: { en: 'Wi-Fi and MQTT Transmission', fr: 'Transmission Wi-Fi et MQTT' },
        detail: {
          en: 'Publishes measurements every 5 s to the Mosquitto broker, along with board connection status (MQTT Last Will).',
          fr: "Publie les mesures toutes les 5 s sur le broker Mosquitto, ainsi que l'état de connexion de la carte (testament MQTT).",
        },
      },
    ],
    tools: [
      'ESP32',
      'BME680',
      'I2C',
      'Wi-Fi',
      'MQTT',
      { en: 'Web Interface', fr: 'Interface Web' },
    ],
    mediaGallery: [
      {
        id: 'airguard-dashboard-capture',
        type: 'image',
        title: {
          en: 'AirGuard Live Web Dashboard',
          fr: 'Interface Web Temps Réel AirGuard',
        },
        caption: {
          en: 'Live readings on the ESP32 web page: 24.2 °C, 60% relative humidity, atmospheric pressure, and 549 ppm eCO₂ (Bonne).',
          fr: "Mesures en direct sur la page web de l'ESP32 : 24,2 °C, 60 % humidité relative, pression atmosphérique et 549 ppm CO₂ eq. (Bonne).",
        },
        src: AIRGUARD_SCREENSHOT_PATH,
        slotTag: { en: 'Live Dashboard', fr: 'Interface temps réel' },
      },
      {
        id: 'airguard-hardware-breadboard',
        type: 'image',
        title: {
          en: 'ESP32 & BME680 Hardware Node',
          fr: 'Montage Matériel ESP32 & BME680',
        },
        caption: {
          en: 'ESP32 wired over I2C to the BME680 sensor module on breadboard.',
          fr: 'Carte ESP32 reliée en I2C au capteur BME680 sur breadboard.',
        },
        src: AIRGUARD_HARDWARE_PATH,
        slotTag: { en: 'Hardware Prototype', fr: 'Prototype matériel' },
      },
    ],
    evaluationMetrics: [
      {
        id: 'ag-low-power',
        metric: { en: 'Low power', fr: 'Basse consommation' },
        definition: {
          en: 'CPU runs at 80 MHz and Wi-Fi enters modem sleep between exchanges.',
          fr: 'Le processeur tourne à 80 MHz et le Wi-Fi est en mode veille (modem sleep) entre deux échanges.',
        },
        statusValue: { en: '80 MHz · Modem sleep', fr: '80 MHz · Modem sleep' },
      },
      {
        id: 'ag-temp-hum-comp',
        metric: { en: 'Temp. & humidity compensation', fr: 'Compensation T° & humidité' },
        definition: {
          en: 'Bosch BSEC2 compensates sensor self-heating to report true ambient temperature and humidity.',
          fr: "La bibliothèque Bosch BSEC2 corrige l'échauffement propre du capteur, pour donner la vraie température et la vraie humidité de la salle.",
        },
        statusValue: { en: 'Bosch BSEC2', fr: 'Bosch BSEC2' },
      },
      {
        id: 'ag-gas-comp',
        metric: { en: 'Gas measurement compensation', fr: 'Compensation de la mesure de gaz' },
        definition: {
          en: 'Gas readings are compensated for temperature and humidity so IAQ reflects pollutants rather than room humidity.',
          fr: "La mesure de gaz est corrigée selon la température et l'humidité, pour que l'indice IAQ reflète les polluants et non l'humidité de la salle.",
        },
        statusValue: { en: 'IAQ compensé', fr: 'IAQ compensé' },
      },
      {
        id: 'ag-freertos',
        metric: { en: 'FreeRTOS multitasking', fr: 'Multitâche FreeRTOS' },
        definition: {
          en: 'MQTT publishing runs in a separate task linked by a single-slot queue: a network drop never blocks sensing or the web page.',
          fr: "L'envoi MQTT tourne dans une tâche séparée, reliée par une file d'une seule mesure : une coupure réseau ne bloque jamais la mesure ni la page web.",
        },
        statusValue: { en: 'Tâche MQTT · File ×1', fr: 'Tâche MQTT · File ×1' },
      },
    ],
    codeExcerpts: [],
    links: {
      githubUrl: null,
      demoUrl: null,
      documentationUrl: null,
    },
  },
  {
    id: 'ppg-heart-rate-spo2-monitor',
    indexLabel: '06',
    title: {
      en: 'OxyPouls (ESP32 · MAX30102 · OLED)',
      fr: 'OxyPouls (ESP32 · MAX30102 · OLED)',
    },
    category: [
      { en: 'Biomedical Instrumentation', fr: 'Instrumentation Biomédicale' },
      { en: 'Real-Time DSP', fr: 'Traitement du Signal' },
    ],
    status: 'completed',
    shortDescription: {
      en: 'ESP32 pulse oximeter reading a MAX30102 optical sensor (100 samples/s) and plotting a live 20 FPS PPG waveform, median-filtered BPM, and smoothed SpO2 on an SSD1306 OLED.',
      fr: 'Oxymètre de pouls sur ESP32 reliant un capteur optique MAX30102 (100 éch./s) et un écran OLED SSD1306 : courbe PPG en direct à 20 FPS, fréquence cardiaque filtrée (médiane) et SpO2 lissée.',
    },
    coverImage: PPG_OXIMETER_PHOTO_PATH,
    coverCaption: {
      en: 'ESP32 + MAX30102 + SSD1306 OLED monitor displaying live PPG waveform, heart rate (FC: 75 BPM), and oxygen saturation (SpO2: 99%).',
      fr: 'Prototype ESP32 + MAX30102 + OLED SSD1306 affichant la courbe PPG, la fréquence cardiaque (FC : 75 BPM) et la saturation en oxygène (SpO2 : 99 %).',
    },
    coverIsIllustrative: false,
    diagramType: 'ppg_oximeter',
    overview: {
      en: 'Biomedical pulse oximeter prototype built on an ESP32. It measures pulse rate and blood oxygen from a finger placed on an optical sensor, then displays the live PPG waveform, heart rate, and SpO₂ in real time on a small OLED screen.',
      fr: "Prototype biomédical d'oxymètre, embarqué sur ESP32. Il mesure le pouls et l'oxygène dans le sang à partir d'un doigt posé sur un capteur optique, puis affiche en temps réel le signal PPG, la fréquence cardiaque et la SpO₂ sur un petit écran OLED.",
    },
    architectureImage: PPG_ARCH_DIAGRAM_PATH,
    architectureSummary: {
      en: '',
      fr: '',
    },
    architectureModules: [
      {
        name: { en: 'Measurement & Self-Test', fr: 'Mesure et auto-test' },
        detail: {
          en: 'The MAX30102 sends 100 samples per second to the ESP32 over I2C (400 kHz). The ESP32 tests it at startup and resets it if data stops for more than one second.',
          fr: "Le capteur MAX30102 envoie 100 mesures par seconde à l'ESP32 par liaison I2C (400 kHz). L'ESP32 le teste au démarrage et le réinitialise si les données s'arrêtent plus d'une seconde.",
        },
      },
      {
        name: { en: 'Heart Rate & Oxygen Calculation', fr: "Calcul du pouls et de l'oxygène" },
        detail: {
          en: 'A finger is detected when the infrared signal reaches 10,000. The ESP32 then detects beats and computes heart rate (40 to 180 BPM) and SpO₂, smoothed for stability.',
          fr: "Un doigt est détecté quand le signal infrarouge atteint 10 000. L'ESP32 repère alors les battements et calcule la fréquence cardiaque (de 40 à 180 BPM) et la SpO₂, lissées pour rester stables.",
        },
      },
      {
        name: { en: 'Real-Time Display', fr: 'Affichage en temps réel' },
        detail: {
          en: 'Refreshed 20 times per second, the OLED screen displays the PPG waveform, heart rate, and SpO₂. A small heart icon blinks on each beat.',
          fr: "L'écran OLED, rafraîchi 20 fois par seconde, montre le signal PPG, la fréquence cardiaque et la SpO₂. Un petit cœur clignote à chaque battement.",
        },
      },
    ],
    tools: ['ESP32', 'C++', 'MAX30102', 'OLED SSD1306', 'I2C'],
    mediaGallery: [],
    evaluationMetrics: [
      {
        id: 'ppg-bus',
        metric: { en: 'I2C Bus & Acquisition', fr: 'Bus I2C & Acquisition' },
        definition: { en: 'Shared ESP32 GPIO 21/22 bus', fr: 'Bus partagé GPIO 21 (SDA) / GPIO 22 (SCL)' },
        statusValue: { en: '400 kHz · 100 samples/s', fr: '400 kHz · 100 éch./s' },
      },
      {
        id: 'ppg-hr',
        metric: { en: 'Heart Rate (HR)', fr: 'Fréquence Cardiaque (FC)' },
        definition: { en: 'Physiological gate 40–180 BPM', fr: 'Plage 40–180 BPM avec rejet de valeurs aberrantes' },
        statusValue: { en: '7-beat median', fr: 'Médiane sur 7 battements' },
      },
      {
        id: 'ppg-spo2',
        metric: { en: 'SpO₂ Saturation', fr: 'Saturation SpO₂' },
        definition: { en: 'Maxim algorithm over 4 s of signal, then smoothing', fr: 'Algorithme Maxim sur 4 s de signal, puis lissage' },
        statusValue: { en: 'Updated / 1 s', fr: 'Mise à jour / 1 s' },
      },
      {
        id: 'ppg-oled',
        metric: { en: 'Display & Robustness', fr: 'Affichage & Robustesse' },
        definition: { en: 'OLED refresh rate & fault watchdog', fr: 'Cadence OLED & détection coupure capteur' },
        statusValue: { en: '20 FPS · Auto-recovery', fr: '20 FPS · Reprise >1 s' },
      },
    ],
    codeExcerpts: [],
    links: {
      githubUrl: null,
      demoUrl: null,
      documentationUrl: null,
    },
  },
  {
    id: 'single-axis-solar-tracker',
    indexLabel: '07',
    title: {
      en: 'Single-Axis Solar Tracker (Arduino Uno · Dual LDR · SG90)',
      fr: 'Suiveur Solaire Uniaxial (Arduino Uno · Double LDR · SG90)',
    },
    category: [
      { en: 'Embedded Electronics', fr: 'Électronique Embarquée' },
      { en: 'Closed-Loop Control', fr: 'Commande en Boucle Fermée' },
    ],
    status: 'completed',
    shortDescription: {
      en: 'Closed-loop single-axis solar tracker simulated in Tinkercad and built on an Arduino Uno with two LDR sensors (A0/A1) and an SG90 servo (PWM ~9).',
      fr: "Prototype de suiveur solaire uniaxial simulé sous Tinkercad puis réalisé sur Arduino Uno avec deux capteurs LDR (A0/A1) et un servomoteur SG90 (PWM ~9).",
    },
    coverImage: SOLAR_TRACKER_PHOTO_PATH,
    coverCaption: {
      en: 'Physical single-axis solar tracker prototype combining an Arduino Uno, breadboard wiring, SG90 micro-servo actuator, and pivoted photovoltaic panel.',
      fr: 'Prototype physique réunissant une carte Arduino Uno, un câblage sur breadboard, un micro-servomoteur SG90 et un panneau photovoltaïque articulé sur un axe.',
    },
    coverIsIllustrative: false,
    diagramType: 'solar_tracker',
    overview: {
      en: 'Embedded electronics prototype designed in Tinkercad and built physically. Two photoresistors (LDRs), placed at the top and bottom of the panel and wired as voltage dividers, continuously measure light intensity. An Arduino Uno compares both readings and drives a servo motor that tilts the panel toward the brighter side.',
      fr: "Prototype d'électronique embarquée conçu sous Tinkercad puis assemblé physiquement. Deux photorésistances (LDR), placées en haut et en bas du panneau et montées en ponts diviseurs, mesurent l'éclairement en permanence. Une carte Arduino Uno compare les deux mesures et commande un servomoteur qui incline le panneau vers le côté le plus éclairé.",
    },
    architectureImage: SOLAR_TRACKER_ARCH_DIAGRAM_PATH,
    architectureSummary: {
      en: '',
      fr: '',
    },
    architectureModules: [
      {
        name: { en: 'Dual LDR Optical Sensing (A0 / A1)', fr: 'Double Capteur LDR (A0 / A1)' },
        detail: {
          en: 'Two photoresistors with 10 kΩ series resistors on the breadboard measure light intensity at the top and bottom of the panel.',
          fr: "Deux photorésistances avec résistances de 10 kΩ mesurent la lumière reçue en haut et en bas du panneau.",
        },
      },
      {
        name: { en: 'Arduino Uno Comparison Logic', fr: 'Commande Arduino Uno' },
        detail: {
          en: 'Reads A0/A1 on a 0–1023 scale: above a difference of 50 it tracks the brighter side; at 50 or less it steps back toward 90°.',
          fr: 'Lit A0/A1 (échelle de 0 à 1023) : au-delà d’un écart de 50 le panneau suit la lumière ; à 50 ou moins il revient vers 90°.',
        },
      },
      {
        name: { en: 'SG90 Servo (PWM ~9) & Pivot', fr: 'Servomoteur SG90 (PWM ~9)' },
        detail: {
          en: 'Starts at 90° and adjusts 1° at a time across a 0° to 180° range.',
          fr: 'Démarre à 90° et ajuste l’inclinaison 1° à la fois sur une course de 0 à 180°.',
        },
      },
      {
        name: { en: 'Mini Solar Panel (6 V, 1 W)', fr: 'Mini panneau solaire (6 V, 1 W)' },
        detail: {
          en: '110 × 60 mm panel pivoting with both LDRs. Used for demonstration and does not power the Arduino.',
          fr: "Panneau de 110 × 60 mm qui pivote avec les deux LDR. Il sert à la démonstration et n'alimente pas l'Arduino.",
        },
      },
    ],
    tools: [
      'Arduino Uno',
      'C / C++',
      '2× LDR',
      { en: 'SG90 Servo', fr: 'Servomoteur SG90' },
      'Tinkercad',
    ],
    mediaGallery: [
      {
        id: 'solar-physical-prototype',
        type: 'image',
        title: {
          en: 'Physical Bench Prototype',
          fr: 'Prototype Matériel Réel',
        },
        caption: {
          en: 'Physical single-axis solar tracker prototype combining an Arduino Uno, breadboard wiring, SG90 micro-servo actuator, and pivoted photovoltaic panel.',
          fr: 'Prototype physique réunissant une carte Arduino Uno, un câblage sur breadboard, un micro-servomoteur SG90 et un panneau photovoltaïque articulé sur un axe.',
        },
        src: SOLAR_TRACKER_PHOTO_PATH,
        slotTag: { en: 'Hardware Prototype', fr: 'Prototype matériel' },
      },
      {
        id: 'solar-tinkercad-schematic',
        type: 'image',
        title: {
          en: 'Tinkercad Circuit Schematic',
          fr: 'Schéma de Câblage Tinkercad',
        },
        caption: {
          en: 'Breadboard 5 V / GND wiring, two LDR voltage dividers on A0/A1, and SG90 servo driven by PWM pin ~9.',
          fr: 'Câblage 5 V / GND sur breadboard, deux ponts diviseurs LDR sur A0/A1 et commande PWM ~9 vers le SG90.',
        },
        src: SOLAR_TRACKER_TINKERCAD_PATH,
        slotTag: { en: 'Tinkercad Schematic', fr: 'Schéma Tinkercad' },
      },
    ],
    evaluationMetrics: [
      {
        id: 'solar-mcu',
        metric: { en: 'Microcontroller', fr: 'Microcontrôleur' },
        definition: { en: '10-bit ADC & PWM control', fr: 'CAN 10 bits & sortie PWM' },
        statusValue: { en: 'Arduino Uno', fr: 'Arduino Uno' },
      },
      {
        id: 'solar-sensors',
        metric: { en: 'Sensors', fr: 'Capteurs' },
        definition: { en: 'Differential light sensing', fr: "Mesure différentielle d'éclairement" },
        statusValue: { en: '2× LDR (A0 / A1)', fr: '2× LDR (A0 / A1)' },
      },
      {
        id: 'solar-actuator',
        metric: { en: 'Actuator', fr: 'Actionneur' },
        definition: { en: 'Single-axis panel orientation', fr: 'Orientation uniaxiale du panneau' },
        statusValue: { en: 'SG90 · PWM ~9', fr: 'SG90 · PWM ~9' },
      },
      {
        id: 'solar-step',
        metric: { en: 'Tilt step', fr: 'Inclinaison' },
        definition: { en: 'Incremental panel adjustment', fr: 'Pas de rotation du panneau' },
        statusValue: { en: '1° at a time', fr: '1° à la fois' },
      },
      {
        id: 'solar-range',
        metric: { en: 'Servo range', fr: 'Course du servomoteur' },
        definition: { en: 'Angular range and initial position', fr: 'Plage angulaire et position initiale' },
        statusValue: { en: '0 to 180°, start at 90°', fr: 'de 0 à 180°, départ à 90°' },
      },
      {
        id: 'solar-threshold',
        metric: { en: 'Threshold', fr: 'Seuil' },
        definition: { en: '> 50: tracks light · ≤ 50: returns toward 90° (1° at a time, 0–1023 scale)', fr: '> 50 : suit la lumière · ≤ 50 : revient vers 90° (1° à la fois, échelle de 1023)' },
        statusValue: { en: '50 / 1023', fr: 'écart de 50 / 1023' },
      },
    ],
    codeExcerpts: [],
    links: {
      githubUrl: null,
      demoUrl: null,
      documentationUrl: null,
    },
  },
];

export const UPCOMING_PROJECT_DOMAINS: {
  id: string;
  domain: LocalizedText;
  focusAreas: LocalizedText;
}[] = [
  {
    id: 'cv-yolo',
    domain: { en: 'Computer Vision & Multimodal AI', fr: 'Vision par Ordinateur & IA Multimodale' },
    focusAreas: {
      en: 'Multi-frame VLM driving agents, object detection, and edge-optimized inference.',
      fr: 'Agents VLM multi-trames pour la conduite, détection d’objets et inférence optimisée.',
    },
  },
  {
    id: 'ml-projects',
    domain: { en: 'Safety-Critical & Calibrated ML', fr: 'ML Calibré & Systèmes Critiques' },
    focusAreas: {
      en: 'Conformal / PAC risk guarantees, uncertainty calibration, and paired experimental validation.',
      fr: 'Garanties statistiques PAC, calibration d’incertitude et protocoles d’évaluation rigoureux.',
    },
  },
  {
    id: 'embedded-iot',
    domain: { en: 'Embedded Systems, RTOS & Automotive Buses', fr: 'Systèmes Embarqués, RTOS & Bus' },
    focusAreas: {
      en: 'STM32, ESP32, FreeRTOS, I2C/SPI/UART/CAN interfacing, and biomedical/IoT instrumentation.',
      fr: 'STM32, ESP32, FreeRTOS, bus I2C/SPI/UART/CAN et instrumentation biomédicale/IoT.',
    },
  },
  {
    id: 'signal-java-openmp',
    domain: { en: 'Signal Processing & Control', fr: 'Traitement du Signal & Commande' },
    focusAreas: {
      en: 'Real-time filtering, MATLAB/Simulink modeling, and closed-loop vehicle control.',
      fr: 'Filtrage temps réel, modélisation MATLAB/Simulink et commande en boucle fermée.',
    },
  },
];

export const TOOLBOX_CATEGORIES: ToolboxCategory[] = [
  {
    id: 'languages',
    title: { en: 'Programming Languages', fr: 'Langages de Programmation' },
    tools: [
      { name: 'Python', detail: { en: 'AI, computer vision & CARLA', fr: 'IA, vision & CARLA' }, iconKey: 'code' },
      { name: 'C / C++', detail: { en: 'STM32, ESP32 & Arduino firmware', fr: 'Firmware STM32, ESP32 & Arduino' }, iconKey: 'code' },
      { name: 'Java & SQL', detail: { en: 'Software & relational datasets', fr: 'Logiciel & bases relationnelles' }, iconKey: 'database' },
    ],
  },
  {
    id: 'ai-ml',
    title: { en: 'AI & ML Frameworks', fr: 'Frameworks IA & ML' },
    tools: [
      { name: 'PyTorch & LoRA', detail: { en: 'ResNet, U-Net & 4-bit Qwen3-VL-2B', fr: 'ResNet, U-Net & Qwen3-VL-2B 4-bit' }, iconKey: 'brain' },
      { name: 'Scikit-learn & GBDT', detail: { en: 'Monotonic risk triggers & PAC', fr: 'Déclencheurs monotones & PAC' }, iconKey: 'brain' },
      { name: 'ONNX & TFLite', detail: { en: 'Fast vision & edge model export', fr: 'Export rapide vision & embarqué' }, iconKey: 'layers' },
    ],
  },
  {
    id: 'vision',
    title: { en: 'Computer Vision Libraries', fr: 'Bibliothèques de Vision' },
    tools: [
      { name: 'OpenCV & rasterio', detail: { en: 'Image processing, RGB-D & NDVI', fr: "Traitement d'images, RGB-D & NDVI" }, iconKey: 'eye' },
      { name: 'YOLOv8 / YOLO11 / YOLO26 & RF-DETR', detail: { en: 'Real-time detection & classification', fr: 'Détection temps réel & classification' }, iconKey: 'eye' },
      { name: 'pydicom & Matplotlib', detail: { en: 'DICOM parsing & scientific plotting', fr: 'Lecture DICOM & graphiques' }, iconKey: 'activity' },
    ],
  },
  {
    id: 'robotics-fw',
    title: { en: 'Autonomous Driving & Robotics', fr: 'Véhicule Autonome & Robotique' },
    tools: [
      { name: 'CARLA, PID & Pure Pursuit', detail: { en: '20 Hz closed-loop control & RSS veto', fr: 'Boucle fermée 20 Hz & veto RSS' }, iconKey: 'compass' },
      { name: 'ROS 2 Jazzy, Nav2 & UR5e IK', detail: { en: 'LiDAR navigation & arm manipulation', fr: 'Navigation LiDAR & saisie par bras' }, iconKey: 'bot' },
    ],
  },
  {
    id: 'simulation',
    title: { en: 'Simulation & Visualization', fr: 'Simulation & Visualisation' },
    tools: [
      { name: 'CARLA 0.9.16 & Rerun', detail: { en: 'Autonomous driving & live telemetry', fr: 'Conduite autonome & télémétrie temps réel' }, iconKey: 'box' },
      { name: 'Gazebo Harmonic & RViz2', detail: { en: 'ROS 2 mobile manipulator & costmaps', fr: 'Manipulateur mobile ROS 2 & costmaps' }, iconKey: 'box' },
      { name: 'Webots & Tinkercad', detail: { en: 'Mobile robotics & circuit simulation', fr: 'Simulation robotique & électronique' }, iconKey: 'box' },
    ],
  },
  {
    id: 'embedded-dev',
    title: { en: 'Embedded & IoT Development', fr: 'Embarqué & IoT' },
    tools: [
      { name: 'STM32, ESP32 & FreeRTOS', detail: { en: 'Real-time firmware, BME680 & MAX30102', fr: 'Firmware temps réel, BME680 & MAX30102' }, iconKey: 'cpu' },
      { name: 'I2C · SPI · UART · CAN · MQTT', detail: { en: 'Industrial buses & Wi-Fi telemetry', fr: 'Bus embarqués & télémétrie Wi-Fi' }, iconKey: 'cpu' },
      { name: 'Arduino, Flask & Flutter', detail: { en: 'Prototyping, REST APIs & edge apps', fr: 'Prototypage, API REST & apps mobiles' }, iconKey: 'layers' },
    ],
  },
  {
    id: 'engineering-sw',
    title: { en: 'Engineering Software', fr: 'Logiciels d’Ingénierie' },
    tools: [
      { name: 'MATLAB & Simulink', detail: { en: 'Numerical computing & system modeling', fr: 'Calcul numérique & modélisation' }, iconKey: 'waveform' },
      { name: 'Jupyter & LaTeX', detail: { en: 'Reproducible experiments & technical reports', fr: 'Expériences reproductibles & rapports' }, iconKey: 'code' },
    ],
  },
  {
    id: 'devtools',
    title: { en: 'MLOps, Version Control & Dev Tools', fr: 'MLOps, Versioning & Outils Dev' },
    tools: [
      { name: 'MLflow', detail: { en: 'Experiment tracking & fold logging', fr: "Suivi d'essais & gestion des plis" }, iconKey: 'activity' },
      { name: 'Git & Linux (Ubuntu)', detail: { en: 'Version control & engineering environment', fr: 'Versioning & environnement Linux' }, iconKey: 'git' },
    ],
  },
];

export const EDUCATION_DATA = {
  institution: {
    en: "École Nationale d'Ingénieurs de Monastir (ENIM)",
    fr: "École Nationale d'Ingénieurs de Monastir (ENIM)",
  },
  location: { en: 'Monastir, Tunisia', fr: 'Monastir, Tunisie' },
  degree: {
    en: 'Engineering Cycle — Electrical Engineering (Industrial Computing & Instrumentation) · 2024–2027',
    fr: 'Cycle Ingénieur — Génie Électrique (Informatique Industrielle et Instrumentation) · 2024–2027',
  },
  summary: {
    en: '3rd-year engineering curriculum specializing in Industrial Computing and Instrumentation (2024–2027), following the Mathematics-Physics (MP) preparatory cycle at IPEIB (2022–2024). Unites electronics, instrumentation, signal processing, automatic control, embedded systems, and applied AI.',
    fr: "Cycle ingénieur en Génie Électrique, spécialité Informatique Industrielle et Instrumentation (2024–2027), après un cycle préparatoire Mathématiques-Physique (MP) à l'IPEIB (2022–2024). Réunit électronique, instrumentation, traitement du signal, automatique, systèmes embarqués et IA appliquée.",
  },
  rankings: [
    {
      id: 'rank-y2',
      rank: { en: '2nd in class', fr: '2ème de promotion' },
      year: {
        en: '2nd Year — Electrical Engineering (Engineering Cycle)',
        fr: '2ème année Génie Électrique (Cycle Ingénieur)',
      },
    },
    {
      id: 'rank-y1',
      rank: { en: '3rd in class', fr: '3ème de promotion' },
      year: {
        en: '1st Year — Electrical Engineering (Engineering Cycle)',
        fr: '1ère année Génie Électrique (Cycle Ingénieur)',
      },
    },
  ],
  internships: [
    {
      id: 'chu-monastir',
      role: {
        en: 'Engineering Internship',
        fr: 'Stage de perfectionnement',
      },
      organization: {
        en: 'Radiology Department — CHU Fattouma Bourguiba, Monastir',
        fr: 'Service de Radiologie — CHU Fattouma Bourguiba, Monastir',
      },
      period: {
        en: '2025–2026',
        fr: '2025–2026',
      },
      summary: {
        en: 'Developed a 2D lumbar spine MRI Rician denoising solution based on a residual neural network (ResNet), paired with accelerated k-space simulation, MLflow experiment tracking, and a web visualization interface to support radiologist interpretation.',
        fr: "Développement d'une solution de débruitage d'images IRM lombaires affectées par un bruit de Rice, basée sur un réseau résiduel ResNet, accompagnée d'une simulation d'espace k accélérée, d'un suivi MLflow et d'une interface web pour faciliter l'interprétation par le radiologue.",
      },
    },
    {
      id: 'steg-tabarka',
      role: {
        en: 'Introductory Internship',
        fr: "Stage d'initiation",
      },
      organization: {
        en: 'STEG — Tabarka District',
        fr: 'STEG — District de Tabarka',
      },
      period: {
        en: '2024–2025',
        fr: '2024–2025',
      },
      summary: {
        en: 'Field discovery of electrical power distribution network architecture and grid protection equipment (surge arresters, circuit breakers, fuses, and distribution safety procedures).',
        fr: "Découverte de l'architecture du réseau de distribution électrique et des dispositifs de protection (parafoudres, disjoncteurs, fusibles, etc.).",
      },
    },
  ],
  coreSubjects: [
    { en: 'Industrial Computing & Instrumentation', fr: 'Informatique Industrielle & Instrumentation' },
    { en: 'Electronics & Analog/Digital Circuits', fr: 'Électronique & Circuits Analogiques/Numériques' },
    { en: 'Signal Processing & Numerical Analysis', fr: 'Traitement du Signal & Analyse Numérique' },
    { en: 'Embedded Systems, STM32 & FreeRTOS', fr: 'Systèmes Embarqués, STM32 & FreeRTOS' },
    { en: 'Control Systems & Automation', fr: 'Automatique & Commande de Systèmes' },
    { en: 'Artificial Intelligence, Vision & Autonomous Driving', fr: 'Intelligence Artificielle, Vision & Véhicule Autonome' },
  ],
  fields: [
    {
      id: 'academic-year',
      label: { en: 'Engineering Cycle (ENIM)', fr: 'Cycle Ingénieur (ENIM)' },
      value: {
        en: '2024–2027 · Electrical Engineering — Industrial Computing & Instrumentation (3rd Year)',
        fr: '2024–2027 · Génie Électrique — Informatique Industrielle et Instrumentation (3ème année)',
      },
    },
    {
      id: 'previous-education',
      label: { en: 'Preparatory Cycle (IPEIB)', fr: 'Cycle Préparatoire (IPEIB)' },
      value: {
        en: '2022–2024 · Mathematics-Physics (MP) Preparatory Engineering Cycle',
        fr: '2022–2024 · Cycle Préparatoire Mathématiques-Physique (MP)',
      },
    },
    {
      id: 'languages',
      label: { en: 'Languages', fr: 'Langues' },
      value: {
        en: 'Arabic (native), French, English',
        fr: 'Arabe (maternelle), Français, Anglais',
      },
    },
    {
      id: 'activities',
      label: { en: 'Activities', fr: 'Activités' },
      value: {
        en: 'Member of the ENIM Aerospace Club (Club Aérospatial de l’ENIM)',
        fr: "Membre du Club Aérospatial de l'ENIM",
      },
    },
  ] as EducationField[],
};

export const CONTACT_CONFIG: ContactLinksConfig = {
  email: 'benachournour38@gmail.com',
  phone: '+216 92 734 590',
  linkedinUrl: 'https://www.linkedin.com/in/nour-ben-achour-7627a1342/',
  githubUrl: 'https://github.com/benachournour38-blip',
  location: { en: 'Tunis, Tunisia', fr: 'Tunis, Tunisie' },
};

export const UI_COPY = {
  nav: {
    about: { en: 'About', fr: 'À propos' },
    skills: { en: 'Skills', fr: 'Compétences' },
    projects: { en: 'Projects', fr: 'Projets' },
    education: { en: 'Education', fr: 'Formation' },
    contact: { en: 'Contact', fr: 'Contact' },
  },
  hero: {
    exploreProjects: { en: 'Explore My Projects', fr: 'Explorer mes projets' },
    downloadCv: { en: 'Download My CV', fr: 'Télécharger mon CV' },
    contactShortcut: { en: 'Get in touch', fr: 'Me contacter' },
    focusLabel: { en: 'Primary Technical Focus', fr: 'Domaines techniques clés' },
    visualCaption: {
      en: 'Intelligent systems · Computer vision · Autonomous robotics',
      fr: 'Systèmes intelligents · Vision par ordinateur · Robotique autonome',
    },
  },
  sections: {
    about: { en: 'About', fr: 'À propos' },
    skills: { en: 'Technical Skills', fr: 'Compétences Techniques' },
    projects: { en: 'Featured Projects', fr: 'Projets Sélectionnés' },
    toolbox: { en: 'Technical Toolbox', fr: 'Environnement Technique' },
    education: { en: 'Education & Academic Background', fr: 'Formation & Parcours Académique' },
    cv: { en: 'CV & Technical Documents', fr: 'CV & Documents Techniques' },
    contact: { en: "Let's Build Something Meaningful.", fr: 'Construisons quelque chose de concret.' },
  },
  contactDescription: {
    en: 'I am currently looking for a final-year graduation internship (PFE) where I can contribute to challenging engineering projects, strengthen my technical depth, and deliver practical solutions.',
    fr: "Je suis actuellement à la recherche d'un stage de Projet de Fin d'Études (PFE) au sein d'une équipe où je pourrai contribuer à des projets d'ingénierie exigeants, approfondir mes compétences et concevoir des solutions concrètes.",
  },
};
