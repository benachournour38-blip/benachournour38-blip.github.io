import { Language } from '../types/portfolio';

interface ArchitectureDiagramProps {
  type:
    | 'unet_mri'
    | 'ros2_nav'
    | 'flexdrive_3tier'
    | 'drone_agri_fire'
    | 'solar_tracker'
    | 'ppg_oximeter'
    | 'custom';
  lang: Language;
}

export function ArchitectureDiagram({ type, lang }: ArchitectureDiagramProps) {
  if (type === 'unet_mri') {
    return (
      <figure className="overflow-hidden rounded-xl border border-[#DCE3EC] bg-[#F8FAFC] p-5">
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 840 240"
            className="h-auto min-w-[660px] w-full"
            role="img"
            aria-label={
              lang === 'en'
                ? 'U-Net MRI reconstruction pipeline diagram from anonymized DICOM input through forward degradation, encoder-decoder network, to PSNR and SSIM evaluation'
                : 'Schéma du pipeline U-Net de reconstruction IRM depuis le DICOM anonymisé jusqu’à l’évaluation PSNR et SSIM'
            }
          >
            <defs>
              <marker
                id="arrow-blue"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#2557A7" />
              </marker>
            </defs>

            <rect x="16" y="64" width="136" height="96" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="84" y="94" textAnchor="middle" fill="#142136" fontSize="12" fontWeight="600">
              {lang === 'en' ? 'Lumbar DICOM' : 'DICOM Lombaire'}
            </text>
            <text x="84" y="114" textAnchor="middle" fill="#52627A" fontSize="10.5">
              {lang === 'en' ? 'T2 Sagittal · 384×384' : 'T2 Sagittal · 384×384'}
            </text>
            <text x="84" y="134" textAnchor="middle" fill="#2557A7" fontSize="10">
              Pair-consistent Norm.
            </text>

            <line x1="152" y1="112" x2="188" y2="112" stroke="#2557A7" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

            <rect x="194" y="64" width="144" height="96" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="266" y="94" textAnchor="middle" fill="#142136" fontSize="12" fontWeight="600">
              {lang === 'en' ? 'Noise & k-Space' : 'Bruit & Espace k'}
            </text>
            <text x="266" y="114" textAnchor="middle" fill="#52627A" fontSize="10.5">
              {lang === 'en' ? 'Rician Noise Study' : 'Bruit de Rice IRM'}
            </text>
            <text x="266" y="132" textAnchor="middle" fill="#52627A" fontSize="10.5">
              {lang === 'en' ? '50% Mask · Up to 4×' : 'Masque 50 % · Jusqu’à 4×'}
            </text>

            <line x1="338" y1="112" x2="374" y2="112" stroke="#2557A7" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

            <rect x="380" y="32" width="246" height="164" rx="10" fill="#F0F5FC" stroke="#93B4E0" strokeWidth="1.3" />
            <text x="503" y="54" textAnchor="middle" fill="#2557A7" fontSize="11.5" fontWeight="600">
              {lang === 'en' ? 'PyTorch ResNet 2D / U-Net' : 'ResNet 2D / U-Net (PyTorch)'}
            </text>

            <rect x="404" y="70" width="22" height="72" rx="3" fill="#2557A7" fillOpacity="0.82" />
            <rect x="438" y="88" width="22" height="54" rx="3" fill="#2557A7" fillOpacity="0.62" />
            <rect x="472" y="108" width="22" height="34" rx="3" fill="#3B82F6" fillOpacity="0.48" />
            <rect x="492" y="150" width="24" height="22" rx="3" fill="#0F766E" fillOpacity="0.78" />
            <rect x="514" y="108" width="22" height="34" rx="3" fill="#3B82F6" fillOpacity="0.48" />
            <rect x="548" y="88" width="22" height="54" rx="3" fill="#2557A7" fillOpacity="0.62" />
            <rect x="582" y="70" width="22" height="72" rx="3" fill="#2557A7" fillOpacity="0.82" />

            <line x1="426" y1="78" x2="582" y2="78" stroke="#2557A7" strokeOpacity="0.55" strokeDasharray="4 3" strokeWidth="1.2" />
            <line x1="460" y1="98" x2="548" y2="98" stroke="#2557A7" strokeOpacity="0.55" strokeDasharray="4 3" strokeWidth="1.2" />
            <text x="504" y="73" textAnchor="middle" fill="#42526B" fontSize="9.5">
              {lang === 'en' ? '8 ResBlocks (64 feat) · Skip Links' : '8 ResBlocks (64 feat) · Skip Links'}
            </text>
            <text x="504" y="185" textAnchor="middle" fill="#52627A" fontSize="9.5">
              {lang === 'en' ? 'CUDA Float32 · MLflow Fold Tracking' : 'CUDA Float32 · Suivi MLflow'}
            </text>

            <line x1="626" y1="112" x2="662" y2="112" stroke="#2557A7" strokeWidth="1.5" markerEnd="url(#arrow-blue)" />

            <rect x="668" y="64" width="156" height="96" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="746" y="94" textAnchor="middle" fill="#142136" fontSize="12" fontWeight="600">
              {lang === 'en' ? 'DICOM Viewer & QA' : 'Viewer DICOM & QA'}
            </text>
            <text x="746" y="114" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="600">
              PSNR · SSIM · Export
            </text>
            <text x="746" y="134" textAnchor="middle" fill="#52627A" fontSize="10">
              {lang === 'en' ? 'CRISP-DM · Patient CV' : 'CRISP-DM · Valid. patient'}
            </text>
          </svg>
        </div>
        <figcaption className="mt-3 border-t border-[#E2E8F0] pt-3 text-xs text-[#52627A]">
          {lang === 'en'
            ? 'Figure 1 — Lumbar spine MRI denoising and reconstruction workflow linking anonymized sagittal DICOM sequences, k-space undersampling simulation, PyTorch ResNet 2D / U-Net on CUDA, MLflow tracking, and interactive DICOM viewer inspection.'
            : 'Figure 1 — Pipeline de débruitage et reconstruction IRM lombaire reliant les coupes DICOM sagittales anonymisées, la simulation dans l’espace k, PyTorch ResNet 2D / U-Net sur CUDA, MLflow et la visualisation DICOM comparative.'}
        </figcaption>
      </figure>
    );
  }

  if (type === 'ros2_nav') {
    return (
      <figure className="overflow-hidden rounded-xl border border-[#DCE3EC] bg-[#F8FAFC] p-5">
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 840 272"
            className="h-auto min-w-[660px] w-full"
            role="img"
            aria-label={
              lang === 'en'
                ? 'ROS 2 Jazzy autonomous collection robot architecture linking Nav2 and LiDAR navigation, YOLO11 ONNX and depth camera vision, 5-room mission coordinator, and UR5e inverse kinematics grasping in Gazebo Harmonic'
                : 'Architecture ROS 2 Jazzy du robot autonome de collecte reliant Nav2 et LiDAR, YOLO11 ONNX et caméra de profondeur, coordinateur 5 pièces et saisie UR5e par cinématique inverse sous Gazebo Harmonic'
            }
          >
            <defs>
              <marker
                id="arrow-ros"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#2557A7" />
              </marker>
            </defs>

            <rect x="20" y="20" width="214" height="64" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="127" y="45" textAnchor="middle" fill="#142136" fontSize="11.5" fontWeight="600">
              {lang === 'en' ? 'Navigation · Nav2 + LiDAR' : 'Navigation · Nav2 + LiDAR'}
            </text>
            <text x="127" y="64" textAnchor="middle" fill="#52627A" fontSize="10">
              {lang === 'en' ? 'Localization & path planning (RViz2)' : 'Localisation & trajectoire (RViz2)'}
            </text>

            <rect x="20" y="96" width="214" height="64" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="127" y="121" textAnchor="middle" fill="#142136" fontSize="11.5" fontWeight="600">
              {lang === 'en' ? 'Vision · YOLO11 (ONNX)' : 'Vision · YOLO11 (ONNX)'}
            </text>
            <text x="127" y="140" textAnchor="middle" fill="#52627A" fontSize="10">
              {lang === 'en' ? 'Depth camera + OpenCV re-measure' : 'Caméra profondeur + nouvelle mesure'}
            </text>

            <rect x="20" y="172" width="214" height="64" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="127" y="197" textAnchor="middle" fill="#142136" fontSize="11.5" fontWeight="600">
              {lang === 'en' ? '5-Room Map & Counts' : 'Plan 5 Pièces & Compteurs'}
            </text>
            <text x="127" y="216" textAnchor="middle" fill="#52627A" fontSize="10">
              {lang === 'en' ? 'Corridor layout · coords unknown' : 'Couloir connu · positions inconnues'}
            </text>

            <rect x="282" y="20" width="248" height="216" rx="10" fill="#F0F5FC" stroke="#93B4E0" strokeWidth="1.3" />
            <text x="406" y="47" textAnchor="middle" fill="#2557A7" fontSize="12" fontWeight="600">
              {lang === 'en' ? 'ROS 2 Jazzy Mission Loop (Python)' : 'Boucle de Mission ROS 2 Jazzy (Python)'}
            </text>
            <text x="406" y="74" textAnchor="middle" fill="#142136" fontSize="10.5">
              {lang === 'en' ? '1. Explore target rooms via Nav2' : '1. Explorer les pièces via Nav2'}
            </text>
            <text x="406" y="98" textAnchor="middle" fill="#142136" fontSize="10.5">
              {lang === 'en' ? '2. Detect & re-measure object (3D)' : '2. Repérer & remesurer l’objet (3D)'}
            </text>
            <text x="406" y="122" textAnchor="middle" fill="#142136" fontSize="10.5">
              {lang === 'en' ? '3. Grasp with UR5e arm (IK)' : '3. Saisir avec le bras UR5e (IK)'}
            </text>
            <text x="406" y="146" textAnchor="middle" fill="#142136" fontSize="10.5">
              {lang === 'en' ? '4. Carry 2 at a time → Depot' : '4. Rapporter 2 par 2 au dépôt'}
            </text>

            <rect x="304" y="166" width="204" height="52" rx="7" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1.1" />
            <text x="406" y="187" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="600">
              {lang === 'en' ? '11 / 11 objects delivered' : '11 / 11 objets livrés'}
            </text>
            <text x="406" y="205" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="600">
              {lang === 'en' ? '33 / 33 re-measured grasps' : '33 / 33 saisies après mesure'}
            </text>

            <rect x="578" y="28" width="242" height="92" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="699" y="56" textAnchor="middle" fill="#142136" fontSize="11.5" fontWeight="600">
              {lang === 'en' ? 'UR5e Arm · Inverse Kinematics' : 'Bras UR5e · Cinématique Inverse'}
            </text>
            <text x="699" y="76" textAnchor="middle" fill="#52627A" fontSize="10">
              {lang === 'en' ? 'Pick cube → 2-slot yellow tray' : 'Saisie → bac embarqué 2 places'}
            </text>
            <text x="699" y="95" textAnchor="middle" fill="#2557A7" fontSize="10" fontWeight="600">
              {lang === 'en' ? 'Unload at green depot bin' : 'Déchargement au dépôt vert'}
            </text>

            <rect x="578" y="138" width="242" height="92" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="699" y="166" textAnchor="middle" fill="#142136" fontSize="11.5" fontWeight="600">
              Gazebo Harmonic &amp; RViz2
            </text>
            <text x="699" y="186" textAnchor="middle" fill="#52627A" fontSize="10">
              {lang === 'en' ? '5-room world + corridor + obstacles' : 'Monde 5 pièces + couloir + obstacles'}
            </text>
            <text x="699" y="205" textAnchor="middle" fill="#52627A" fontSize="10">
              {lang === 'en' ? 'LiDAR, RGB-D & joint state feedback' : 'Retour LiDAR, RGB-D & articulations'}
            </text>

            <line x1="234" y1="52" x2="276" y2="52" stroke="#2557A7" strokeWidth="1.4" markerEnd="url(#arrow-ros)" />
            <line x1="234" y1="128" x2="276" y2="128" stroke="#2557A7" strokeWidth="1.4" markerEnd="url(#arrow-ros)" />
            <line x1="234" y1="204" x2="276" y2="204" stroke="#2557A7" strokeWidth="1.4" markerEnd="url(#arrow-ros)" />
            <line x1="530" y1="74" x2="572" y2="74" stroke="#2557A7" strokeWidth="1.4" markerEnd="url(#arrow-ros)" />
            <line x1="530" y1="184" x2="572" y2="184" stroke="#2557A7" strokeWidth="1.4" markerEnd="url(#arrow-ros)" />
            <line x1="699" y1="120" x2="699" y2="132" stroke="#2557A7" strokeWidth="1.4" markerEnd="url(#arrow-ros)" />

            <path d="M 699 230 L 699 252 L 127 252 L 127 236" fill="none" stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="1.2" />
            <text x="413" y="266" textAnchor="middle" fill="#64748B" fontSize="9.5">
              {lang === 'en'
                ? 'Closed-loop LiDAR, Depth Camera & Odometry Feedback (ROS 2 Jazzy)'
                : 'Boucle fermée LiDAR, caméra de profondeur et odométrie (ROS 2 Jazzy)'}
            </text>
          </svg>
        </div>
        <figcaption className="mt-3 border-t border-[#E2E8F0] pt-3 text-xs text-[#52627A]">
          {lang === 'en'
            ? 'Figure 1 — ROS 2 Jazzy & Gazebo Harmonic simulation architecture uniting Nav2 + LiDAR navigation, YOLO11 (ONNX) + depth camera vision, and UR5e inverse kinematics grasping across 5 rooms.'
            : 'Figure 1 — Architecture simulée sous ROS 2 Jazzy et Gazebo Harmonic combinant Nav2 + LiDAR, détection YOLO11 (ONNX) + caméra de profondeur et saisie par bras UR5e en cinématique inverse sur 5 pièces.'}
        </figcaption>
      </figure>
    );
  }

  if (type === 'flexdrive_3tier') {
    return (
      <figure className="overflow-hidden rounded-xl border border-[#DCE3EC] bg-[#F8FAFC] p-5">
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 840 318"
            className="h-auto min-w-[660px] w-full"
            role="img"
            aria-label={
              lang === 'en'
                ? 'Validated FlexDrive architecture: Camera 20 Hz, YOLO26n + Kalman, Scene State feeding ECO, PAC Trigger (tau = 0.474), and independent RSS Veto; on alert SMART (<2 ms) and Qwen3-VL-2B LoRA (+16 steps) propose minimum speed ceilings to PID + Pure Pursuit (33 deg clamp)'
                : 'Architecture FlexDrive validée : caméra 20 Hz, YOLO26n + Kalman, état de scène alimentant ECO, déclencheur PAC (tau = 0,474) et veto RSS indépendant ; sur alerte SMART (<2 ms) et Qwen3-VL-2B LoRA (+16 pas) proposent la consigne minimale au PID + Pure Pursuit bridé à 33°'
            }
          >
            <defs>
              <marker
                id="arrow-flex"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#2557A7" />
              </marker>
              <marker
                id="arrow-veto"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#B91C1C" />
              </marker>
            </defs>

            <rect x="20" y="14" width="190" height="52" rx="7" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="115" y="36" textAnchor="middle" fill="#142136" fontSize="11.5" fontWeight="600">
              {lang === 'en' ? 'Front Camera (20 Hz)' : 'Caméra frontale (20 Hz)'}
            </text>
            <text x="115" y="54" textAnchor="middle" fill="#52627A" fontSize="9.5">
              CARLA 0.9.16 · Town10HD
            </text>

            <line x1="210" y1="40" x2="244" y2="40" stroke="#2557A7" strokeWidth="1.3" markerEnd="url(#arrow-flex)" />

            <rect x="250" y="14" width="230" height="52" rx="7" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="365" y="36" textAnchor="middle" fill="#142136" fontSize="11.5" fontWeight="600">
              YOLO26n + Kalman [g, ġ]
            </text>
            <text x="365" y="54" textAnchor="middle" fill="#52627A" fontSize="9.5">
              {lang === 'en' ? 'Ground contact · σ_g uncertainty' : 'Contact au sol · incertitude σ_g'}
            </text>

            <line x1="480" y1="40" x2="514" y2="40" stroke="#2557A7" strokeWidth="1.3" markerEnd="url(#arrow-flex)" />

            <rect x="520" y="14" width="300" height="52" rx="7" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="670" y="36" textAnchor="middle" fill="#142136" fontSize="11.5" fontWeight="600">
              {lang === 'en' ? 'Unified Scene State (28 features)' : 'État de scène unique (28 var.)'}
            </text>
            <text x="670" y="54" textAnchor="middle" fill="#52627A" fontSize="9.5">
              {lang === 'en' ? 'TTC · DRAC · RSS margin · Entry time' : 'TTC · DRAC · marge RSS · temps d’entrée'}
            </text>

            <path d="M 670 66 L 670 82 L 115 82 L 115 94" fill="none" stroke="#94A3B8" strokeWidth="1.2" markerEnd="url(#arrow-flex)" />
            <line x1="400" y1="82" x2="400" y2="94" stroke="#94A3B8" strokeWidth="1.2" markerEnd="url(#arrow-flex)" />
            <line x1="700" y1="82" x2="700" y2="94" stroke="#B91C1C" strokeOpacity="0.65" strokeWidth="1.2" markerEnd="url(#arrow-veto)" />

            <rect x="20" y="98" width="190" height="56" rx="8" fill="#FFFFFF" stroke="#0F766E" strokeOpacity="0.5" strokeWidth="1.2" />
            <text x="115" y="120" textAnchor="middle" fill="#0F766E" fontSize="11.5" fontWeight="600">
              {lang === 'en' ? 'ECO Tier (Every Step)' : 'Couche ECO (Chaque pas)'}
            </text>
            <text x="115" y="139" textAnchor="middle" fill="#52627A" fontSize="9.5">
              {lang === 'en' ? 'Cruise speed & lane following' : 'Vitesse de croisière & suivi voie'}
            </text>

            <rect x="250" y="98" width="300" height="56" rx="8" fill="#FFFFFF" stroke="#93B4E0" strokeWidth="1.3" />
            <text x="400" y="120" textAnchor="middle" fill="#2557A7" fontSize="11.5" fontWeight="600">
              {lang === 'en' ? 'PAC Risk Trigger (~3 ms)' : 'Déclencheur PAC (~3 ms)'}
            </text>
            <text x="400" y="139" textAnchor="middle" fill="#52627A" fontSize="9.5">
              {lang === 'en' ? 'Monotonic GBDT · Alert if score ≥ 0.474' : 'GBDT monotone · Alerte si score ≥ 0,474'}
            </text>

            <rect x="580" y="98" width="240" height="56" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeOpacity="0.55" strokeWidth="1.3" />
            <text x="700" y="120" textAnchor="middle" fill="#991B1B" fontSize="11.5" fontWeight="600">
              {lang === 'en' ? 'Independent RSS Veto' : 'Veto RSS Indépendant'}
            </text>
            <text x="700" y="139" textAnchor="middle" fill="#7F1D1D" fontSize="9.5">
              {lang === 'en' ? 'g − 1.5 σ_g < d_min → Full Brake' : 'g − 1,5 σ_g < d_min → Freinage total'}
            </text>

            <line x1="400" y1="154" x2="400" y2="174" stroke="#2557A7" strokeWidth="1.3" markerEnd="url(#arrow-flex)" />
            <rect x="242" y="178" width="416" height="66" rx="9" fill="#F0F5FC" stroke="#93B4E0" strokeDasharray="5 3" strokeWidth="1.3" />
            <text x="256" y="194" fill="#2557A7" fontSize="9.5" fontWeight="600">
              {lang === 'en' ? 'ON ALERT ONLY (6–9% of calm steps)' : 'SUR ALERTE SEULEMENT (6–9 % des pas calmes)'}
            </text>

            <rect x="254" y="201" width="176" height="36" rx="6" fill="#FFFFFF" stroke="#2557A7" strokeOpacity="0.5" strokeWidth="1.1" />
            <text x="342" y="217" textAnchor="middle" fill="#142136" fontSize="10.5" fontWeight="600">
              SMART (&lt; 2 ms)
            </text>
            <text x="342" y="231" textAnchor="middle" fill="#52627A" fontSize="9">
              {lang === 'en' ? 'Prudent speed (a = 2.4 m/s²)' : 'Vitesse prudente (a = 2,4 m/s²)'}
            </text>

            <rect x="444" y="201" width="202" height="36" rx="6" fill="#FFFFFF" stroke="#2557A7" strokeOpacity="0.5" strokeWidth="1.1" />
            <text x="545" y="217" textAnchor="middle" fill="#142136" fontSize="10.5" fontWeight="600">
              COMPLEX (Qwen3-VL-2B)
            </text>
            <text x="545" y="231" textAnchor="middle" fill="#52627A" fontSize="9">
              {lang === 'en' ? '4-bit LoRA · GO / SLOW / STOP (+16 steps)' : 'LoRA 4-bit · GO / SLOW / STOP (+16 pas)'}
            </text>

            <path d="M 115 154 L 115 262" fill="none" stroke="#0F766E" strokeWidth="1.2" markerEnd="url(#arrow-flex)" />
            <path d="M 342 244 L 342 254 L 160 254 L 160 262" fill="none" stroke="#2557A7" strokeWidth="1.2" markerEnd="url(#arrow-flex)" />
            <path d="M 545 244 L 545 254 L 160 254" fill="none" stroke="#2557A7" strokeWidth="1.2" />

            <rect x="20" y="266" width="220" height="42" rx="7" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="130" y="284" textAnchor="middle" fill="#142136" fontSize="10.5" fontWeight="600">
              {lang === 'en' ? 'Min Speed Arbitration' : 'Minimum des consignes'}
            </text>
            <text x="130" y="299" textAnchor="middle" fill="#52627A" fontSize="9">
              {lang === 'en' ? 'Higher tiers only slow down' : 'Un niveau ne fait que ralentir'}
            </text>

            <line x1="240" y1="287" x2="278" y2="287" stroke="#2557A7" strokeWidth="1.3" markerEnd="url(#arrow-flex)" />

            <rect x="284" y="266" width="276" height="42" rx="7" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="422" y="284" textAnchor="middle" fill="#142136" fontSize="10.5" fontWeight="600">
              PID + Adaptive Pure Pursuit
            </text>
            <text x="422" y="299" textAnchor="middle" fill="#52627A" fontSize="9">
              {lang === 'en' ? 'Throttle · Brake · Steering clamped 33°' : 'Gaz · Frein · Volant bridé à 33°'}
            </text>

            <line x1="560" y1="287" x2="600" y2="287" stroke="#2557A7" strokeWidth="1.3" markerEnd="url(#arrow-flex)" />

            <rect x="606" y="266" width="214" height="42" rx="7" fill="#EAF2FB" stroke="#2557A7" strokeOpacity="0.45" strokeWidth="1.2" />
            <text x="713" y="284" textAnchor="middle" fill="#142136" fontSize="10.5" fontWeight="600">
              Tesla Model 3 (CARLA)
            </text>
            <text x="713" y="299" textAnchor="middle" fill="#42526B" fontSize="9">
              {lang === 'en' ? '20 Hz Sync · Rerun Telemetry' : 'Synchrone 20 Hz · Rerun'}
            </text>

            <path
              d="M 700 154 L 700 254 L 422 254 L 422 262"
              fill="none"
              stroke="#DC2626"
              strokeWidth="1.5"
              markerEnd="url(#arrow-veto)"
            />
            <text x="708" y="210" fill="#991B1B" fontSize="9" fontWeight="600">
              {lang === 'en' ? 'Priority:' : 'Prioritaire :'}
            </text>
            <text x="708" y="223" fill="#991B1B" fontSize="9">
              {lang === 'en' ? 'Overrides all' : 'Écrase tout'}
            </text>
          </svg>
        </div>
        <figcaption className="mt-3 border-t border-[#E2E8F0] pt-3 text-xs text-[#52627A]">
          {lang === 'en'
            ? 'Figure 1 — Validated FlexDrive architecture: fast deterministic blocks run at 20 Hz, PAC-calibrated risk scoring (τ = 0.474) wakes SMART and Qwen3-VL-2B only on alert, and the physical RSS veto overrides every tier.'
            : 'Figure 1 — Architecture FlexDrive validée : les blocs rapides tournent à 20 Hz, le déclencheur PAC (τ = 0,474) réveille SMART et Qwen3-VL-2B sur alerte uniquement, et le veto physique RSS écrase toute consigne.'}
        </figcaption>
      </figure>
    );
  }

  if (type === 'drone_agri_fire') {
    return (
      <figure className="overflow-hidden rounded-xl border border-[#DCE3EC] bg-[#F8FAFC] p-5">
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 840 264"
            className="h-auto min-w-[660px] w-full"
            role="img"
            aria-label={
              lang === 'en'
                ? 'Dual-mission AI drone architecture connecting 3-level tomato crop diagnosis (AgriScan NDVI, AgroDrone Flask/YOLOv8s-CLS, TomatoScan Flutter/TFLite) and RF-DETR wildfire detection with the conceptual embedded hardware stack'
                : "Architecture IA double mission reliant le diagnostic tomate à 3 niveaux (AgriScan NDVI, AgroDrone Flask/YOLOv8s-CLS, TomatoScan Flutter/TFLite) et la détection d'incendie RF-DETR à l'étude matérielle embarquée"
            }
          >
            <defs>
              <marker
                id="arrow-drone"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#2557A7" />
              </marker>
            </defs>

            <rect x="18" y="18" width="468" height="148" rx="10" fill="#F0F5FC" stroke="#93B4E0" strokeWidth="1.2" />
            <text x="34" y="40" fill="#2557A7" fontSize="11.5" fontWeight="600">
              {lang === 'en'
                ? 'Mission A · 3-Level Tomato Crop Diagnosis'
                : 'Mission A · Diagnostic Tomate Multi-Échelle (3 Niveaux)'}
            </text>

            <rect x="30" y="52" width="136" height="98" rx="7" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.1" />
            <text x="98" y="72" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="600">
              L1 · AgriScan
            </text>
            <text x="98" y="90" textAnchor="middle" fill="#142136" fontSize="10">
              NDVI Multispectral
            </text>
            <text x="98" y="108" textAnchor="middle" fill="#52627A" fontSize="9.5">
              25 TIFF · rasterio
            </text>
            <text x="98" y="128" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="600">
              95.2% Health Score
            </text>

            <rect x="184" y="52" width="138" height="98" rx="7" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.1" />
            <text x="253" y="72" textAnchor="middle" fill="#2557A7" fontSize="10.5" fontWeight="600">
              L2 · AgroDrone
            </text>
            <text x="253" y="90" textAnchor="middle" fill="#142136" fontSize="10">
              Web Sim + Flask API
            </text>
            <text x="253" y="108" textAnchor="middle" fill="#52627A" fontSize="9.5">
              YOLOv8s-CLS (Fields)
            </text>
            <text x="253" y="128" textAnchor="middle" fill="#2557A7" fontSize="9.5" fontWeight="600">
              96% Top-1 Acc.
            </text>

            <rect x="340" y="52" width="134" height="98" rx="7" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.1" />
            <text x="407" y="72" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="600">
              L3 · TomatoScan
            </text>
            <text x="407" y="90" textAnchor="middle" fill="#142136" fontSize="10">
              Flutter + TFLite
            </text>
            <text x="407" y="108" textAnchor="middle" fill="#52627A" fontSize="9.5">
              {lang === 'en' ? '11 Leaf · 8 Fruit cls' : '11 Feuilles · 8 Fruits'}
            </text>
            <text x="407" y="128" textAnchor="middle" fill="#0F766E" fontSize="9.5" fontWeight="600">
              99% / 98% Top-1
            </text>

            <line x1="166" y1="101" x2="180" y2="101" stroke="#2557A7" strokeWidth="1.3" markerEnd="url(#arrow-drone)" />
            <line x1="322" y1="101" x2="336" y2="101" stroke="#2557A7" strokeWidth="1.3" markerEnd="url(#arrow-drone)" />

            <rect x="514" y="18" width="308" height="148" rx="10" fill="#FFFFFF" stroke="#93B4E0" strokeWidth="1.3" />
            <text x="668" y="42" textAnchor="middle" fill="#2557A7" fontSize="11.5" fontWeight="600">
              {lang === 'en'
                ? 'Mission B · Early Wildfire & Smoke Detection'
                : "Mission B · Détection Précoce Incendie & Fumée"}
            </text>
            <text x="668" y="68" textAnchor="middle" fill="#142136" fontSize="11" fontWeight="600">
              RF-DETR Medium (Transformer)
            </text>
            <text x="668" y="90" textAnchor="middle" fill="#52627A" fontSize="10">
              {lang === 'en'
                ? 'mAP@50 89.7% · Precision 89.9% · Recall 87.4% · F1 88.6%'
                : 'mAP@50 89,7 % · Précision 89,9 % · Rappel 87,4 % · F1 88,6 %'}
            </text>
            <text x="668" y="112" textAnchor="middle" fill="#52627A" fontSize="10">
              {lang === 'en'
                ? 'Multi-thread Python Monitor (main_fusion.py) · OpenCV HUD'
                : 'Supervision Python multi-thread (main_fusion.py) · HUD OpenCV'}
            </text>
            <text x="668" y="136" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="600">
              {lang === 'en'
                ? '5-Frame Temporal Stabilization · Dual Mode Switching'
                : 'Stabilisation 5 trames · Bascule Agriculture / Incendie'}
            </text>

            <line x1="253" y1="166" x2="253" y2="192" stroke="#2557A7" strokeWidth="1.3" markerEnd="url(#arrow-drone)" />
            <line x1="668" y1="166" x2="668" y2="192" stroke="#2557A7" strokeWidth="1.3" markerEnd="url(#arrow-drone)" />

            <rect x="18" y="196" width="804" height="52" rx="8" fill="#EAF2FB" stroke="#2557A7" strokeOpacity="0.4" strokeWidth="1.3" />
            <text x="420" y="218" textAnchor="middle" fill="#142136" fontSize="11.5" fontWeight="600">
              {lang === 'en'
                ? 'Conceptual Embedded Hardware Study (~2,945 TND BOM · Feasibility Study)'
                : 'Étude Matérielle Embarquée Conceptuelle (~2 945 TND · Étude de Faisabilité)'}
            </text>
            <text x="420" y="236" textAnchor="middle" fill="#42526B" fontSize="10">
              Raspberry Pi 5 (8 GB) · Coral USB Edge TPU · RGB + NoIR 850 nm · Pixhawk 2.4.8 (MAVLink) · TFmini-S LiDAR · MLX90614 (&gt;70 °C RTL) · 4G/SMS
            </text>
          </svg>
        </div>
        <figcaption className="mt-3 border-t border-[#E2E8F0] pt-3 text-xs text-[#52627A]">
          {lang === 'en'
            ? 'Figure 1 — Unified dual-mission software architecture (completed & quantitatively evaluated) paired with the conceptual embedded drone feasibility stack (ENIM TPE 2025/2026).'
            : 'Figure 1 — Architecture logicielle double mission unifiée (implémentée et évaluée) associée à l’étude de faisabilité matérielle embarquée (TPE ENIM 2025/2026).'}
        </figcaption>
      </figure>
    );
  }

  if (type === 'solar_tracker') {
    return (
      <figure className="overflow-hidden rounded-xl border border-[#DCE3EC] bg-[#F8FAFC] p-5">
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 840 228"
            className="h-auto min-w-[660px] w-full"
            role="img"
            aria-label={
              lang === 'en'
                ? 'Closed-loop single-axis solar tracker architecture connecting dual LDR voltage dividers on A0 and A1 through Arduino Uno deadband control to SG90 PWM servo on pin D9 and PV panel'
                : 'Architecture en boucle fermée du suiveur solaire uniaxial reliant les deux ponts diviseurs LDR sur A0 et A1 via Arduino Uno et la sortie PWM D9 au servomoteur SG90 et au panneau photovoltaïque'
            }
          >
            <defs>
              <marker
                id="arrow-solar"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#2557A7" />
              </marker>
            </defs>

            <rect x="20" y="36" width="174" height="104" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="107" y="66" textAnchor="middle" fill="#142136" fontSize="12" fontWeight="600">
              {lang === 'en' ? '2× LDR Sensors' : 'Double Capteur LDR'}
            </text>
            <text x="107" y="88" textAnchor="middle" fill="#52627A" fontSize="10.5">
              {lang === 'en' ? 'Resistive Voltage Dividers' : 'Ponts diviseurs résistifs'}
            </text>
            <text x="107" y="112" textAnchor="middle" fill="#2557A7" fontSize="10.5" fontWeight="600">
              Analog A0 · A1
            </text>

            <line x1="194" y1="88" x2="230" y2="88" stroke="#2557A7" strokeWidth="1.5" markerEnd="url(#arrow-solar)" />

            <rect x="236" y="24" width="212" height="128" rx="10" fill="#F0F5FC" stroke="#93B4E0" strokeWidth="1.3" />
            <text x="342" y="52" textAnchor="middle" fill="#2557A7" fontSize="12" fontWeight="600">
              Arduino Uno (ATmega328P)
            </text>
            <text x="342" y="76" textAnchor="middle" fill="#142136" fontSize="10.5">
              {lang === 'en' ? '10-bit ADC Sampling (A0, A1)' : 'Conversion CAN 10 bits (A0, A1)'}
            </text>
            <text x="342" y="98" textAnchor="middle" fill="#42526B" fontSize="10">
              {lang === 'en' ? 'Error = LDR_L − LDR_R' : 'Écart = LDR_G − LDR_D'}
            </text>
            <text x="342" y="120" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="600">
              {lang === 'en' ? 'Deadband Filter · Angle Clamping' : 'Zone morte · Butées angulaires'}
            </text>

            <line x1="448" y1="88" x2="484" y2="88" stroke="#2557A7" strokeWidth="1.5" markerEnd="url(#arrow-solar)" />

            <rect x="490" y="36" width="150" height="104" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="565" y="66" textAnchor="middle" fill="#142136" fontSize="12" fontWeight="600">
              SG90 Micro-Servo
            </text>
            <text x="565" y="88" textAnchor="middle" fill="#2557A7" fontSize="10.5" fontWeight="600">
              PWM Pin D9 (~9)
            </text>
            <text x="565" y="112" textAnchor="middle" fill="#52627A" fontSize="10">
              {lang === 'en' ? '5 V / GND Breadboard' : '5 V / GND Breadboard'}
            </text>

            <line x1="640" y1="88" x2="674" y2="88" stroke="#2557A7" strokeWidth="1.5" markerEnd="url(#arrow-solar)" />

            <rect x="680" y="36" width="140" height="104" rx="8" fill="#FFFFFF" stroke="#0F766E" strokeOpacity="0.45" strokeWidth="1.3" />
            <text x="750" y="66" textAnchor="middle" fill="#142136" fontSize="12" fontWeight="600">
              {lang === 'en' ? 'Solar Panel' : 'Panneau Solaire'}
            </text>
            <text x="750" y="88" textAnchor="middle" fill="#0F766E" fontSize="10.5" fontWeight="600">
              {lang === 'en' ? 'Single-Axis Pivot' : 'Pivot Uniaxial'}
            </text>
            <text x="750" y="112" textAnchor="middle" fill="#52627A" fontSize="10">
              {lang === 'en' ? 'Normal Light Alignment' : 'Alignement lumineux'}
            </text>

            <path
              d="M 750 140 L 750 192 L 107 192 L 107 146"
              fill="none"
              stroke="#64748B"
              strokeDasharray="4 3"
              strokeWidth="1.3"
              markerEnd="url(#arrow-solar)"
            />
            <text x="428" y="210" textAnchor="middle" fill="#52627A" fontSize="10">
              {lang === 'en'
                ? 'Closed-Loop Optical Feedback — Panel rotation equalizes illumination on both LDRs'
                : "Boucle de retour optique — La rotation du panneau égalise l'éclairement sur les deux LDR"}
            </text>
          </svg>
        </div>
        <figcaption className="mt-3 border-t border-[#E2E8F0] pt-3 text-xs text-[#52627A]">
          {lang === 'en'
            ? 'Figure 1 — Closed-loop single-axis solar tracking control architecture matching the Tinkercad schematic and physical Arduino Uno + SG90 prototype.'
            : 'Figure 1 — Architecture de régulation en boucle fermée du suiveur solaire uniaxial conforme au schéma Tinkercad et à la maquette réelle Arduino Uno + SG90.'}
        </figcaption>
      </figure>
    );
  }

  if (type === 'ppg_oximeter') {
    return (
      <figure className="overflow-hidden rounded-xl border border-[#DCE3EC] bg-[#F8FAFC] p-5">
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 840 220"
            className="h-auto min-w-[660px] w-full"
            role="img"
            aria-label={
              lang === 'en'
                ? 'Embedded PPG pulse oximeter pipeline: MAX30102 optical sensor over 400 kHz I2C to ESP32 real-time DSP (baseline removal, beat median filter, 4x decimated SpO2) driving SSD1306 OLED at 20 FPS and UART serial monitor'
                : 'Chaîne embarquée du moniteur PPG : capteur optique MAX30102 via I2C 400 kHz vers le traitement temps réel ESP32 (ligne de base, médiane FC, SpO2 décimée 4x) pilotant un écran OLED SSD1306 à 20 FPS et la liaison série'
            }
          >
            <defs>
              <marker
                id="arrow-ppg"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#2557A7" />
              </marker>
            </defs>

            <rect x="20" y="34" width="184" height="122" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="112" y="62" textAnchor="middle" fill="#142136" fontSize="12" fontWeight="600">
              MAX30102 (0x57)
            </text>
            <text x="112" y="84" textAnchor="middle" fill="#52627A" fontSize="10">
              {lang === 'en' ? 'Red + IR Photodetector' : 'LED Rouge + IR Optique'}
            </text>
            <text x="112" y="104" textAnchor="middle" fill="#2557A7" fontSize="10" fontWeight="600">
              100 samples/s · 16-bit
            </text>
            <text x="112" y="126" textAnchor="middle" fill="#64748B" fontSize="9.5">
              {lang === 'en' ? 'Part ID 0x15 + Temp Test' : 'Auto-test ID 0x15 + Temp.'}
            </text>

            <line x1="204" y1="95" x2="242" y2="95" stroke="#2557A7" strokeWidth="1.5" markerEnd="url(#arrow-ppg)" />
            <text x="223" y="85" textAnchor="middle" fill="#52627A" fontSize="9">
              I2C
            </text>

            <rect x="248" y="20" width="318" height="150" rx="10" fill="#F0F5FC" stroke="#93B4E0" strokeWidth="1.3" />
            <text x="407" y="45" textAnchor="middle" fill="#2557A7" fontSize="12" fontWeight="600">
              ESP32 Real-Time DSP (SDA 21 / SCL 22 · 400 kHz)
            </text>
            <text x="407" y="70" textAnchor="middle" fill="#142136" fontSize="10">
              {lang === 'en'
                ? '1. Finger Detection (IR ≥ 10,000) & Adaptive Baseline Removal'
                : '1. Détection doigt (IR ≥ 10 000) & suivi ligne de base adaptatif'}
            </text>
            <text x="407" y="92" textAnchor="middle" fill="#142136" fontSize="10">
              {lang === 'en'
                ? '2. Beat Detection (40–180 BPM) + 7-Sample Median Filter'
                : '2. Détection battements (40–180 BPM) + filtre médian (7 pts)'}
            </text>
            <text x="407" y="114" textAnchor="middle" fill="#142136" fontSize="10">
              {lang === 'en'
                ? '3. 4× Decimation → 100-Sample Maxim SpO2 + EMA Smoothing'
                : '3. Décimation 4× → SpO2 Maxim (100 éch.) + lissage exponentiel'}
            </text>
            <text x="407" y="142" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="600">
              {lang === 'en'
                ? 'Watchdog Recovery (>1 s timeout) & Fault Auto-Reinit'
                : 'Reprise sur panne (>1 s sans trame) & réinitialisation auto'}
            </text>

            <line x1="566" y1="68" x2="606" y2="68" stroke="#2557A7" strokeWidth="1.5" markerEnd="url(#arrow-ppg)" />
            <line x1="566" y1="130" x2="606" y2="130" stroke="#2557A7" strokeWidth="1.5" markerEnd="url(#arrow-ppg)" />

            <rect x="612" y="24" width="208" height="78" rx="8" fill="#FFFFFF" stroke="#0F766E" strokeOpacity="0.5" strokeWidth="1.2" />
            <text x="716" y="48" textAnchor="middle" fill="#142136" fontSize="11.5" fontWeight="600">
              SSD1306 OLED (0x3C)
            </text>
            <text x="716" y="68" textAnchor="middle" fill="#0F766E" fontSize="10" fontWeight="600">
              {lang === 'en' ? '128×64 · 20 FPS Live PPG' : '128×64 · Courbe PPG 20 FPS'}
            </text>
            <text x="716" y="86" textAnchor="middle" fill="#52627A" fontSize="9.5">
              {lang === 'en' ? 'Waveform · FC (BPM) · SpO2 %' : 'Tracé · FC (BPM) · SpO2 %'}
            </text>

            <rect x="612" y="114" width="208" height="54" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
            <text x="716" y="137" textAnchor="middle" fill="#142136" fontSize="11" fontWeight="600">
              {lang === 'en' ? 'Serial Telemetry (1 Hz)' : 'Sortie Série (1 Hz)'}
            </text>
            <text x="716" y="155" textAnchor="middle" fill="#52627A" fontSize="9.5">
              115200 baud · Diagnostics &amp; Logs
            </text>
          </svg>
        </div>
        <figcaption className="mt-3 border-t border-[#E2E8F0] pt-3 text-xs text-[#52627A]">
          {lang === 'en'
            ? 'Figure 1 — Embedded optical sensing and real-time DSP pipeline running on ESP32 with shared 400 kHz I2C bus for MAX30102 acquisition and SSD1306 OLED visualization.'
            : 'Figure 1 — Chaîne embarquée d’acquisition optique et de traitement temps réel sur ESP32 partageant le bus I2C à 400 kHz entre le capteur MAX30102 et l’écran OLED SSD1306.'}
        </figcaption>
      </figure>
    );
  }

  return null;
}
