import { Language } from '../types/portfolio';

interface SkillsSectionProps {
  lang: Language;
}

interface TechnicalStackGroup {
  id: string;
  label: { en: string; fr: string };
  items: string[];
}

const TECHNICAL_STACK: TechnicalStackGroup[] = [
  {
    id: 'ai-vision',
    label: {
      en: 'AI & Computer Vision',
      fr: 'IA & Vision par ordinateur',
    },
    items: [
      'PyTorch',
      'OpenCV',
      'YOLO (v8, v11, v26)',
      'RF-DETR',
      'CNN (ResNet, U-Net)',
      'Qwen3-VL-2B (LoRA · 4-bit)',
      'MLflow',
    ],
  },
  {
    id: 'autonomous-robotics',
    label: {
      en: 'Autonomous Driving & Robotics',
      fr: 'Véhicule autonome & Robotique',
    },
    items: [
      'CARLA 0.9.16',
      'PID · Pure Pursuit',
      'Kalman · RSS · PAC',
      'ROS 2 Jazzy',
      'Gazebo Harmonic',
      'Nav2 · LiDAR',
      'UR5e (IK)',
      'Rerun · RViz2',
    ],
  },
  {
    id: 'embedded-iot',
    label: {
      en: 'Embedded Systems & IoT',
      fr: 'Systèmes embarqués & IoT',
    },
    items: [
      'STM32',
      'ESP32',
      'Arduino',
      'FreeRTOS',
      'I2C · SPI · UART · CAN',
      'MQTT · Wi-Fi',
    ],
  },
  {
    id: 'programming-tools',
    label: {
      en: 'Programming & Engineering Tools',
      fr: 'Programmation & Outils',
    },
    items: [
      'Python',
      'C / C++',
      'MATLAB / Simulink',
      'Java',
      'Linux (Ubuntu)',
      'Git',
      'Jupyter',
      'Proteus',
    ],
  },
];

export function SkillsSection({ lang }: SkillsSectionProps) {
  return (
    <section id="skills" className="border-b border-[#E2E8F0] bg-[#FFFFFF] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#142136]">
            {lang === 'en' ? 'Technical Stack' : 'Compétences techniques'}
          </h2>
        </div>

        <div className="mt-8 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
          {TECHNICAL_STACK.map((group) => (
            <div
              key={group.id}
              className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <h3 className="text-sm font-semibold text-[#142136] sm:col-span-4">
                {group.label[lang]}
              </h3>
              <p className="font-mono text-xs leading-relaxed text-[#42526B] sm:col-span-8">
                {group.items.join('  ·  ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
