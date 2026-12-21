import React, { useState } from 'react';
import {
  Cpu, Download as DownloadIcon, ArrowRight, ArrowUpRight, Github, Menu, X, Check,
  Monitor, Command, AppWindow, CircleDot, TerminalSquare,
  ShieldCheck, Lock, Smartphone, Layers3, Copy, Terminal, ChevronDown,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

const ATLAS_URL = 'https://claspatlas.vercel.app/';
const RELEASES_PAGE = 'https://github.com/GlimmaryKarlR/ClaspOs-Releases/releases/tag/v0.9.1';

const NAV = [
  { label: 'Platform', href: '#platform' },
  { label: 'Confidential Data', href: '#confidential-data' },
  { label: 'Clasp Native', href: '#kernel' },
  { label: 'Releases', href: RELEASES_PAGE },
  { label: 'Download', href: '#download' },
];

const STATS: {
  value: string;
  label: string;
  note: string;
  link?: { label: string; href: string };
}[] = [
  {
    value: '78',
    label: 'Industries mapped',
    note: 'Domain rules, standards, and workflows preloaded.',
    link: { label: 'Browse all 78 industries in the Clasp Atlas', href: ATLAS_URL },
  },
  { value: '1,560+', label: 'Clasped devices & apps', note: 'Software hooks and local hardware protocols.' },
  { value: '42', label: 'Baseline hubs', note: 'Ready-to-run industry starter stacks.' },
  { value: '10+', label: 'Model providers', note: 'Local open models or Bring Your Own Cloud.' },
];

function Logo({ size = 28 }: { size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-[10px] border border-white/15 bg-neutral-900"
      style={{ width: size, height: size }}
    >
      <Cpu className="text-neutral-100" style={{ width: size * 0.5, height: size * 0.5 }} strokeWidth={1.6} />
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Hero graphic — Clasp Atlas circular chord diagram (42 hubs, 78 ind)*/
/* ------------------------------------------------------------------ */

interface AtlasSector {
  id: number;
  name: string;
  color: string;
  industries: number;
  summary: string;
}

const ATLAS_SECTORS: AtlasSector[] = [
  { id: 0, name: 'Legal & Gov', color: '#A78BFA', industries: 11, summary: 'Bates intake, FOIA, eDiscovery, smart-card signing' },
  { id: 1, name: 'Design & Media', color: '#FBBF24', industries: 11, summary: 'Color pipelines, RAW ingest, spatial mocap, DAW sync' },
  { id: 2, name: 'Engineering', color: '#F87171', industries: 12, summary: 'BIM clash runs, LiDAR scans, CNC toolpaths, simulation' },
  { id: 3, name: 'Data & DevOps', color: '#60A5FA', industries: 11, summary: 'Local GPU inference, GitOps builds, SIEM telemetry' },
  { id: 4, name: 'Health & Biotech', color: '#2DD4BF', industries: 11, summary: 'DICOM imaging, SiLA 2 lab robotics, FHIR charting' },
  { id: 5, name: 'Finance & Ops', color: '#34D399', industries: 11, summary: 'MICR check capture, POS vaults, ERP reconciliation' },
  { id: 6, name: 'Energy & Robotics', color: '#CBD5E1', industries: 11, summary: 'OPC UA / SCADA control, RTK drones, grid telemetry' },
];

interface AtlasHub {
  id: string;
  label: string;
  short: string;
  kind: 'hw' | 'sw';
  protocols: string;
  clasps: number;
  sectors: [number, number][];
  anchor?: boolean;
}

// 21 Software hubs (right semicircle, indices 0..20) + 21 Hardware hubs (left semicircle, indices 21..41)
const ATLAS_HUBS: AtlasHub[] = [
  // Software (0..20)
  { id: 'sw-acrobat', label: 'Adobe Acrobat & DocuSign', short: 'Acrobat / Sign', kind: 'sw', protocols: 'REST · CLI', clasps: 86, sectors: [[0, 5], [5, 3], [2, 2]], anchor: true },
  { id: 'sw-legal', label: 'Relativity, Clio & Gov Portals', short: 'Legal / Claims', kind: 'sw', protocols: 'REST · GraphQL', clasps: 74, sectors: [[0, 7], [5, 2]] },
  { id: 'sw-office', label: 'Microsoft Office & Excel', short: 'Excel / Office', kind: 'sw', protocols: 'OpenXML · COM', clasps: 112, sectors: [[5, 5], [0, 3], [2, 2]] },
  { id: 'sw-erp', label: 'SAP, NetSuite & Oracle ERP', short: 'SAP / ERP', kind: 'sw', protocols: 'OData · ISO 20022', clasps: 94, sectors: [[5, 6], [6, 2], [3, 2]], anchor: true },
  { id: 'sw-commerce', label: 'Shopify, Logistics & POS Ops', short: 'Shopify / WMS', kind: 'sw', protocols: 'GraphQL · SP-API', clasps: 68, sectors: [[5, 6], [1, 2]] },
  { id: 'sw-crm', label: 'Salesforce, HubSpot & CRMs', short: 'Salesforce / CRM', kind: 'sw', protocols: 'Bulk API · Hooks', clasps: 62, sectors: [[5, 5], [1, 3], [0, 2]] },
  { id: 'sw-ads', label: 'Google/Meta Ads & Publishing', short: 'Ads / CMS', kind: 'sw', protocols: 'Graph REST · WP-CLI', clasps: 54, sectors: [[1, 6], [5, 3]] },
  { id: 'sw-figma', label: 'Figma, Canva & Brand DAM', short: 'Figma / DAM', kind: 'sw', protocols: 'Plugin API · REST', clasps: 78, sectors: [[1, 7], [3, 2]], anchor: true },
  { id: 'sw-creative', label: 'Adobe Creative Cloud', short: 'Adobe CC', kind: 'sw', protocols: 'UXP · CEP Socket', clasps: 108, sectors: [[1, 7], [2, 2]] },
  { id: 'sw-audio', label: 'DaVinci, Pro Tools & Audio/VFX', short: 'Resolve / DAW', kind: 'sw', protocols: 'Resolve Py · OSC', clasps: 88, sectors: [[1, 8], [3, 1]] },
  { id: 'sw-3d', label: 'Blender, Unreal & Renderers', short: 'Blender / 3D', kind: 'sw', protocols: 'bpy · USD / FBX', clasps: 82, sectors: [[1, 5], [2, 4]], anchor: true },
  { id: 'sw-cad', label: 'SolidWorks, Rhino & 3D Sim', short: 'SolidWorks / Sim', kind: 'sw', protocols: 'RhinoCompute · gRPC', clasps: 96, sectors: [[2, 7], [6, 3]] },
  { id: 'sw-bim', label: 'Autodesk BIM & CAD', short: 'Revit / AutoCAD', kind: 'sw', protocols: 'Revit API · IFC', clasps: 102, sectors: [[2, 8], [6, 2]], anchor: true },
  { id: 'sw-procore', label: 'Procore, PLM & Property Tech', short: 'Procore / PLM', kind: 'sw', protocols: 'REST · OData', clasps: 66, sectors: [[2, 6], [5, 3]] },
  { id: 'sw-gis', label: 'Esri ArcGIS & Spatial GIS', short: 'ArcGIS / QGIS', kind: 'sw', protocols: 'ArcPy · GeoJSON', clasps: 79, sectors: [[2, 4], [6, 4], [0, 2]] },
  { id: 'sw-scada', label: 'Ignition SCADA, MRO & Mining', short: 'SCADA / MRO', kind: 'sw', protocols: 'OPC UA · MQTT', clasps: 92, sectors: [[6, 7], [2, 3]], anchor: true },
  { id: 'sw-health', label: 'Epic EHR, Benchling & Sci/Ed', short: 'EHR / Science', kind: 'sw', protocols: 'FHIR R4 · DICOMweb', clasps: 98, sectors: [[4, 8], [3, 2]] },
  { id: 'sw-python', label: 'Python ML, Jupyter & LLMs', short: 'Python / ML', kind: 'sw', protocols: 'Jupyter · gRPC', clasps: 124, sectors: [[3, 5], [4, 3], [2, 2]], anchor: true },
  { id: 'sw-sql', label: 'Snowflake, SQL & BI Analytics', short: 'SQL / BI', kind: 'sw', protocols: 'SQL · ODBC', clasps: 84, sectors: [[3, 5], [5, 4]] },
  { id: 'sw-devops', label: 'Git, Docker, K8s & DevSecOps', short: 'Git / K8s', kind: 'sw', protocols: 'Git · K8s REST', clasps: 104, sectors: [[3, 8], [2, 2]] },
  { id: 'sw-cyber', label: 'Splunk SIEM & Zero Trust IAM', short: 'SIEM / IAM', kind: 'sw', protocols: 'SCIM · OIDC · Syslog', clasps: 90, sectors: [[3, 5], [0, 4], [5, 2]], anchor: true },

  // Hardware (21..41)
  { id: 'hw-yubikey', label: 'YubiKey & Hardware HSMs', short: 'YubiKey / HSM', kind: 'hw', protocols: 'FIDO2 · PKCS#11', clasps: 88, sectors: [[0, 4], [3, 4], [5, 3]], anchor: true },
  { id: 'hw-net', label: 'Firewalls, Switches & PDUs', short: 'Net / Firewall', kind: 'hw', protocols: 'NETCONF · SNMPv3', clasps: 82, sectors: [[3, 6], [6, 3], [0, 2]] },
  { id: 'hw-gpu', label: 'GPU & HPC Compute Nodes', short: 'GPU / Compute', kind: 'hw', protocols: 'CUDA · Redfish REST', clasps: 118, sectors: [[3, 6], [4, 2], [2, 2]], anchor: true },
  { id: 'hw-nas', label: 'Synology & Flash NAS Vaults', short: 'NAS Vaults', kind: 'hw', protocols: 'SMB3 · S3 Object Lock', clasps: 96, sectors: [[3, 4], [1, 3], [0, 3]] },
  { id: 'hw-lab', label: 'Lab, Medical & Forensic Gear', short: 'Lab / Med', kind: 'hw', protocols: 'HL7 · DICOM · SiLA 2', clasps: 94, sectors: [[4, 8], [0, 2]] },
  { id: 'hw-plc', label: 'Industrial PLCs, Robots & Grid', short: 'PLCs / Robots', kind: 'hw', protocols: 'OPC UA · Modbus TCP', clasps: 102, sectors: [[6, 7], [2, 3]], anchor: true },
  { id: 'hw-drones', label: 'Drones & Multispectral UAVs', short: 'Drones / UAV', kind: 'hw', protocols: 'MAVLink · ROS', clasps: 78, sectors: [[6, 5], [2, 4], [4, 1]] },
  { id: 'hw-survey', label: 'GNSS Survey & Field Sensors', short: 'GNSS / Sensors', kind: 'hw', protocols: 'NTRIP · LoRaWAN', clasps: 74, sectors: [[2, 5], [6, 5]] },
  { id: 'hw-lidar', label: '3D Laser & LiDAR Scanners', short: 'LiDAR / 3D', kind: 'hw', protocols: 'Wi-Fi REST · TCP/IP', clasps: 84, sectors: [[2, 7], [1, 2], [6, 1]], anchor: true },
  { id: 'hw-3dprint', label: '3D Printers & CNC Cutters', short: '3D Print / CNC', kind: 'hw', protocols: 'LAN MQTT · G-code', clasps: 90, sectors: [[2, 7], [1, 2], [4, 1]] },
  { id: 'hw-vr', label: 'VR/AR Headsets & Mocap', short: 'VR / Mocap', kind: 'hw', protocols: 'OpenXR · NatNet UDP', clasps: 68, sectors: [[1, 6], [2, 3], [4, 1]] },
  { id: 'hw-audio', label: 'Audio Consoles & Mics', short: 'Audio / Mics', kind: 'hw', protocols: 'Dante · OSC UDP', clasps: 76, sectors: [[1, 8], [3, 1]] },
  { id: 'hw-cameras', label: 'Cinema & Studio Cameras', short: 'Cameras', kind: 'hw', protocols: 'Sony HTTP · RTSP', clasps: 96, sectors: [[1, 7], [2, 2], [4, 1]], anchor: true },
  { id: 'hw-color', label: 'Colorimeters & Studio Lights', short: 'Color / Lights', kind: 'hw', protocols: 'DDC/CI · mDNS JSON', clasps: 64, sectors: [[1, 8], [2, 1]] },
  { id: 'hw-consoles', label: 'Stream Deck & 3D Consoles', short: 'Macro Consoles', kind: 'hw', protocols: 'USB HID · 3DxWare', clasps: 72, sectors: [[1, 5], [2, 3], [3, 2]] },
  { id: 'hw-tablets', label: 'Wacom, Ink & Field Tablets', short: 'Wacom / Tablets', kind: 'hw', protocols: 'Wacom IPC · USB HID', clasps: 74, sectors: [[1, 5], [4, 3], [2, 2]], anchor: true },
  { id: 'hw-pos', label: 'POS, Kiosks & Smart Locks', short: 'POS / Access', kind: 'hw', protocols: 'Terminal SDK · OSDP', clasps: 66, sectors: [[5, 6], [0, 2], [6, 2]] },
  { id: 'hw-zebra', label: 'Zebra & Thermal Printers', short: 'Zebra / Labels', kind: 'hw', protocols: 'ZPL 9100 · RFID', clasps: 78, sectors: [[5, 5], [4, 3], [6, 2]] },
  { id: 'hw-mfps', label: 'Enterprise MFPs & Plotters', short: 'MFPs / Plotters', kind: 'hw', protocols: 'IPP · HPGL2', clasps: 70, sectors: [[2, 4], [0, 4], [5, 2]] },
  { id: 'hw-conf', label: 'Conference & IP Phones', short: 'Conf / SIP', kind: 'hw', protocols: 'SIP · WebSocket', clasps: 58, sectors: [[0, 4], [5, 4], [4, 2]] },
  { id: 'hw-scanners', label: 'Document & Check Scanners', short: 'Scanners', kind: 'hw', protocols: 'TWAIN · ISIS · eSCL', clasps: 84, sectors: [[0, 5], [5, 4], [4, 2]], anchor: true },
];

const HUB_INDEX = new Map(ATLAS_HUBS.map((h, idx) => [h.id, idx]));

// Curated Hardware <-> Software clasp links (weight 1..5, primary sector)
const RAW_CLASPS: [string, string, number, number][] = [
  ['hw-scanners', 'sw-acrobat', 5, 0],
  ['hw-scanners', 'sw-legal', 4, 0],
  ['hw-scanners', 'sw-erp', 4, 5],
  ['hw-scanners', 'sw-health', 3, 4],
  ['hw-yubikey', 'sw-cyber', 5, 3],
  ['hw-yubikey', 'sw-acrobat', 4, 0],
  ['hw-yubikey', 'sw-devops', 4, 3],
  ['hw-yubikey', 'sw-erp', 3, 5],
  ['hw-net', 'sw-cyber', 5, 3],
  ['hw-net', 'sw-devops', 4, 3],
  ['hw-net', 'sw-scada', 3, 6],
  ['hw-gpu', 'sw-python', 5, 3],
  ['hw-gpu', 'sw-3d', 4, 1],
  ['hw-gpu', 'sw-cad', 4, 2],
  ['hw-gpu', 'sw-devops', 4, 3],
  ['hw-gpu', 'sw-sql', 3, 3],
  ['hw-gpu', 'sw-health', 3, 4],
  ['hw-nas', 'sw-creative', 4, 1],
  ['hw-nas', 'sw-audio', 4, 1],
  ['hw-nas', 'sw-bim', 3, 2],
  ['hw-nas', 'sw-legal', 3, 0],
  ['hw-nas', 'sw-python', 3, 3],
  ['hw-lab', 'sw-health', 5, 4],
  ['hw-lab', 'sw-python', 4, 4],
  ['hw-lab', 'sw-sql', 3, 4],
  ['hw-lab', 'sw-legal', 2, 0],
  ['hw-plc', 'sw-scada', 5, 6],
  ['hw-plc', 'sw-erp', 3, 5],
  ['hw-plc', 'sw-cad', 3, 2],
  ['hw-plc', 'sw-python', 2, 3],
  ['hw-drones', 'sw-gis', 5, 6],
  ['hw-drones', 'sw-bim', 4, 2],
  ['hw-drones', 'sw-procore', 3, 2],
  ['hw-drones', 'sw-scada', 3, 6],
  ['hw-survey', 'sw-gis', 5, 2],
  ['hw-survey', 'sw-bim', 4, 2],
  ['hw-survey', 'sw-scada', 3, 6],
  ['hw-lidar', 'sw-bim', 5, 2],
  ['hw-lidar', 'sw-cad', 4, 2],
  ['hw-lidar', 'sw-gis', 4, 2],
  ['hw-lidar', 'sw-3d', 3, 1],
  ['hw-3dprint', 'sw-cad', 5, 2],
  ['hw-3dprint', 'sw-3d', 4, 1],
  ['hw-3dprint', 'sw-bim', 3, 2],
  ['hw-3dprint', 'sw-health', 2, 4],
  ['hw-vr', 'sw-3d', 5, 1],
  ['hw-vr', 'sw-bim', 3, 2],
  ['hw-vr', 'sw-cad', 3, 2],
  ['hw-audio', 'sw-audio', 5, 1],
  ['hw-audio', 'sw-creative', 3, 1],
  ['hw-audio', 'sw-ads', 2, 1],
  ['hw-cameras', 'sw-creative', 5, 1],
  ['hw-cameras', 'sw-audio', 5, 1],
  ['hw-cameras', 'sw-3d', 3, 1],
  ['hw-cameras', 'sw-ads', 3, 1],
  ['hw-color', 'sw-creative', 5, 1],
  ['hw-color', 'sw-figma', 4, 1],
  ['hw-color', 'sw-audio', 3, 1],
  ['hw-consoles', 'sw-creative', 4, 1],
  ['hw-consoles', 'sw-cad', 4, 2],
  ['hw-consoles', 'sw-audio', 3, 1],
  ['hw-consoles', 'sw-devops', 2, 3],
  ['hw-tablets', 'sw-figma', 4, 1],
  ['hw-tablets', 'sw-creative', 4, 1],
  ['hw-tablets', 'sw-procore', 3, 2],
  ['hw-tablets', 'sw-health', 3, 4],
  ['hw-pos', 'sw-commerce', 5, 5],
  ['hw-pos', 'sw-erp', 4, 5],
  ['hw-pos', 'sw-crm', 3, 5],
  ['hw-zebra', 'sw-commerce', 5, 5],
  ['hw-zebra', 'sw-erp', 4, 5],
  ['hw-zebra', 'sw-health', 3, 4],
  ['hw-mfps', 'sw-bim', 4, 2],
  ['hw-mfps', 'sw-acrobat', 4, 0],
  ['hw-mfps', 'sw-office', 3, 5],
  ['hw-conf', 'sw-crm', 3, 5],
  ['hw-conf', 'sw-legal', 3, 0],
  ['hw-conf', 'sw-office', 3, 5],
];

const CCX = 290;
const CCY = 290;
const R_ATTACH = 118;
const R_IN = 120;
const R_OUT = 132;
const R_BAR_IN = 136;
const R_BAR_MAX = 152;
const R_BRACKET = 158;
const R_LABEL = 166;
const HALF_GAP = 0.065; // separation between Hardware (left) and Software (right)

function polar(r: number, a: number) {
  return { x: CCX + r * Math.sin(a), y: CCY - r * Math.cos(a) };
}

function arcSegment(rIn: number, rOut: number, a0: number, a1: number) {
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const p0 = polar(rOut, a0), p1 = polar(rOut, a1);
  const p2 = polar(rIn, a1), p3 = polar(rIn, a0);
  return `M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} A ${rOut} ${rOut} 0 ${large} 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)} L ${p2.x.toFixed(2)} ${p2.y.toFixed(2)} A ${rIn} ${rIn} 0 ${large} 0 ${p3.x.toFixed(2)} ${p3.y.toFixed(2)} Z`;
}

function strokeArc(r: number, a0: number, a1: number) {
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const p0 = polar(r, a0), p1 = polar(r, a1);
  return `M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
}

const HUB_SLOTS = (() => {
  const span = Math.PI - HALF_GAP * 2;
  const step = span / 21;
  const pad = step * 0.14;
  return ATLAS_HUBS.map((hub, idx) => {
    const isHw = hub.kind === 'hw';
    const local = isHw ? idx - 21 : idx;
    const base = isHw ? Math.PI + HALF_GAP : HALF_GAP;
    const a0 = base + local * step + pad / 2;
    const a1 = base + (local + 1) * step - pad / 2;
    const ac = (a0 + a1) / 2;
    const totalW = hub.sectors.reduce((acc, [, w]) => acc + w, 0);
    let cursor = a0;
    const slices = hub.sectors.map(([sectorId, weight]) => {
      const sa0 = cursor;
      const sa1 = cursor + ((a1 - a0) * weight) / totalW;
      cursor = sa1;
      return {
        sectorId,
        color: ATLAS_SECTORS[sectorId].color,
        d: arcSegment(R_IN, R_OUT, sa0, sa1),
      };
    });
    const barScale = Math.min(1, Math.max(0.32, (hub.clasps - 48) / 76));
    const barLen = (R_BAR_MAX - R_BAR_IN) * barScale;
    let barCursor = R_BAR_IN;
    const bars = hub.sectors.slice(0, 3).map(([sectorId, weight], bIdx, arr) => {
      const sumTop = arr.reduce((acc, [, w]) => acc + w, 0);
      const segLen = (barLen * weight) / sumTop;
      const r0 = barCursor;
      const r1 = barCursor + Math.max(1.8, segLen - 0.8);
      barCursor += segLen;
      return {
        sectorId,
        color: ATLAS_SECTORS[sectorId].color,
        d: arcSegment(r0, r1, a0 + pad * 0.35, a1 - pad * 0.35),
      };
    });
    const lp = polar(R_LABEL, ac);
    return {
      hub,
      idx,
      a0,
      a1,
      ac,
      slices,
      bars,
      barTrack: arcSegment(R_BAR_IN, R_BAR_MAX, a0 + pad * 0.35, a1 - pad * 0.35),
      highlightArc: strokeArc(R_OUT + 2.5, a0, a1),
      labelX: lp.x,
      labelY: lp.y,
      rotation: (ac * 180) / Math.PI - 90,
    };
  });
})();

const ATLAS_CHORDS = RAW_CLASPS.map(([fromId, toId, weight, sectorId]) => {
  const i = HUB_INDEX.get(fromId) ?? 0;
  const j = HUB_INDEX.get(toId) ?? 0;
  const a = HUB_SLOTS[i].ac;
  const b = HUB_SLOTS[j].ac;
  const p1 = polar(R_ATTACH, a);
  const p2 = polar(R_ATTACH, b);
  const q1 = polar(R_ATTACH * 0.24, a);
  const q2 = polar(R_ATTACH * 0.24, b);
  return {
    i,
    j,
    weight,
    sectorId,
    color: ATLAS_SECTORS[sectorId].color,
    d: `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} C ${q1.x.toFixed(1)} ${q1.y.toFixed(1)}, ${q2.x.toFixed(1)} ${q2.y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`,
    baseOpacity: 0.07 + (weight / 5) * 0.23,
    baseWidth: 0.55 + (weight / 5) * 1.1,
  };
});

function ChordAtlas() {
  const [hoveredHub, setHoveredHub] = useState<number | null>(null);
  const [hoveredSector, setHoveredSector] = useState<number | null>(null);

  const activeHubData = hoveredHub !== null ? ATLAS_HUBS[hoveredHub] : null;
  const activeSectorData = hoveredSector !== null ? ATLAS_SECTORS[hoveredSector] : null;

  const connectedHubs = new Set<number>();
  if (hoveredHub !== null) {
    connectedHubs.add(hoveredHub);
    ATLAS_CHORDS.forEach((c) => {
      if (c.i === hoveredHub) connectedHubs.add(c.j);
      else if (c.j === hoveredHub) connectedHubs.add(c.i);
    });
  }

  const partnerShorts = hoveredHub !== null
    ? ATLAS_CHORDS
        .filter((c) => c.i === hoveredHub || c.j === hoveredHub)
        .sort((a, b) => b.weight - a.weight)
        .slice(0, 3)
        .map((c) => ATLAS_HUBS[c.i === hoveredHub ? c.j : c.i].short)
    : [];

  const swBracket = strokeArc(R_BRACKET, HALF_GAP, Math.PI - HALF_GAP);
  const hwBracket = strokeArc(R_BRACKET, Math.PI + HALF_GAP, Math.PI * 2 - HALF_GAP);
  const swTagPos = polar(R_IN - 9, Math.PI * 0.5);
  const hwTagPos = polar(R_IN - 9, Math.PI * 1.5);

  return (
    <div className="w-full select-none">
      <svg
        viewBox="0 0 580 580"
        className="mx-auto w-full max-w-[520px] sm:max-w-[660px]"
        fill="none"
        aria-label="Circular Clasp Atlas diagram mapping 21 hardware hubs and 21 software hubs across 78 industries"
      >
        <g className="atlas-rotor">
          {/* subtle guide rings & Hardware / Software axis */}
          <circle cx={CCX} cy={CCY} r={R_BAR_MAX + 5} stroke="white" strokeOpacity="0.04" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <circle cx={CCX} cy={CCY} r={R_IN - 10} stroke="white" strokeOpacity="0.035" strokeWidth="1" strokeDasharray="2 6" vectorEffect="non-scaling-stroke" />
          <line
            x1={CCX}
            y1={CCY - R_OUT - 14}
            x2={CCX}
            y2={CCY - R_IN + 12}
            stroke="white"
            strokeOpacity="0.24"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1={CCX}
            y1={CCY + R_IN - 12}
            x2={CCX}
            y2={CCY + R_OUT + 14}
            stroke="white"
            strokeOpacity="0.24"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />

          {/* outer Hardware vs Software bracket rails */}
          <path d={hwBracket} stroke="white" strokeOpacity="0.14" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path d={swBracket} stroke="white" strokeOpacity="0.14" strokeWidth="1" vectorEffect="non-scaling-stroke" />

          {/* inner hemisphere tags */}
          <text
            x={hwTagPos.x}
            y={hwTagPos.y}
            textAnchor="middle"
            dominantBaseline="central"
            transform={`rotate(-90 ${hwTagPos.x} ${hwTagPos.y})`}
            fontFamily="var(--font-mono)"
            fontSize="7.5"
            letterSpacing="2.2"
            fill="white"
            fillOpacity="0.34"
          >
            HARDWARE · 21
          </text>
          <text
            x={swTagPos.x}
            y={swTagPos.y}
            textAnchor="middle"
            dominantBaseline="central"
            transform={`rotate(90 ${swTagPos.x} ${swTagPos.y})`}
            fontFamily="var(--font-mono)"
            fontSize="7.5"
            letterSpacing="2.2"
            fill="white"
            fillOpacity="0.34"
          >
            SOFTWARE · 21
          </text>

          {/* Hardware <-> Software chords */}
          <g>
            {ATLAS_CHORDS.map((c, idx) => {
              const isHubMatch = hoveredHub !== null && (c.i === hoveredHub || c.j === hoveredHub);
              const isSectorMatch = hoveredSector !== null && c.sectorId === hoveredSector;
              const isFiltering = hoveredHub !== null || hoveredSector !== null;
              const highlighted = isHubMatch || isSectorMatch;
              return (
                <path
                  key={idx}
                  d={c.d}
                  stroke={highlighted ? c.color : '#FFFFFF'}
                  strokeOpacity={isFiltering ? (highlighted ? 0.85 : 0.03) : c.baseOpacity}
                  strokeWidth={highlighted ? Math.max(1.45, c.baseWidth * 1.2) : c.baseWidth}
                  vectorEffect="non-scaling-stroke"
                  className="transition-opacity duration-150"
                />
              );
            })}
          </g>

          {/* 42 segmented hub arcs + outward radial clasp-density bars */}
          <g>
            {HUB_SLOTS.map((slot) => {
              const hubMatchesSector =
                hoveredSector !== null && slot.hub.sectors.some(([sId]) => sId === hoveredSector);
              const isHubConnected = hoveredHub !== null && connectedHubs.has(slot.idx);
              const dimHub =
                (hoveredHub !== null && !isHubConnected) ||
                (hoveredSector !== null && !hubMatchesSector);

              return (
                <g
                  key={slot.hub.id}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredHub(slot.idx)}
                  onMouseLeave={() => setHoveredHub(null)}
                >
                  <path
                    d={arcSegment(R_IN - 6, R_BAR_MAX + 4, slot.a0 - 0.01, slot.a1 + 0.01)}
                    fill="transparent"
                  />
                  {/* density bar backing track */}
                  <path
                    d={slot.barTrack}
                    fill="#18181b"
                    fillOpacity={dimHub ? 0.25 : 0.85}
                    className="transition-opacity duration-150"
                  />
                  {/* outward clasp-density bar segments */}
                  {slot.bars.map((bar, bIdx) => {
                    const segActive = hoveredSector === null || bar.sectorId === hoveredSector;
                    return (
                      <path
                        key={bIdx}
                        d={bar.d}
                        fill={bar.color}
                        fillOpacity={dimHub ? 0.14 : segActive ? 0.86 : 0.24}
                        className="transition-opacity duration-150"
                      />
                    );
                  })}
                  {/* multi-color industry slices on the hub ring */}
                  {slot.slices.map((slice, sIdx) => {
                    const segActive = hoveredSector === null || slice.sectorId === hoveredSector;
                    return (
                      <path
                        key={sIdx}
                        d={slice.d}
                        fill={slice.color}
                        fillOpacity={dimHub ? 0.18 : segActive ? 0.94 : 0.22}
                        className="transition-opacity duration-150"
                      />
                    );
                  })}
                  {/* Clasp Atlas style white outer ring on hovered/connected hub */}
                  {isHubConnected && (
                    <path
                      d={slot.highlightArc}
                      stroke="#FFFFFF"
                      strokeOpacity={hoveredHub === slot.idx ? 0.95 : 0.5}
                      strokeWidth={hoveredHub === slot.idx ? 1.5 : 1}
                      vectorEffect="non-scaling-stroke"
                    />
                  )}
                </g>
              );
            })}
          </g>

          {/* 14 anchor hub spoke labels (plus hovered hub & connected partners) */}
          <g fontFamily="var(--font-mono)" fontSize="8.8" letterSpacing="0.2">
            {HUB_SLOTS.filter(
              (slot) => slot.hub.anchor || connectedHubs.has(slot.idx)
            ).map((slot) => {
              const isSelected = hoveredHub === slot.idx;
              const isConnected = hoveredHub !== null && connectedHubs.has(slot.idx);
              const matchesSector =
                hoveredSector !== null && slot.hub.sectors.some(([sId]) => sId === hoveredSector);
              const active =
                (hoveredHub === null && hoveredSector === null) ||
                isConnected ||
                matchesSector;
              const leadColor =
                hoveredSector !== null && matchesSector
                  ? ATLAS_SECTORS[hoveredSector].color
                  : isSelected
                    ? '#FFFFFF'
                    : ATLAS_SECTORS[slot.hub.sectors[0][0]].color;
              return (
                <text
                  key={slot.hub.id}
                  x={slot.labelX}
                  y={slot.labelY}
                  textAnchor="start"
                  dominantBaseline="central"
                  transform={`rotate(${slot.rotation} ${slot.labelX} ${slot.labelY})`}
                  fill={leadColor}
                  fillOpacity={active ? (isSelected ? 1 : 0.85) : 0.22}
                  className="cursor-pointer transition-opacity duration-150"
                  onMouseEnter={() => setHoveredHub(slot.idx)}
                  onMouseLeave={() => setHoveredHub(null)}
                >
                  {slot.hub.short}
                </text>
              );
            })}
          </g>
        </g>
      </svg>

      {/* fixed-height live inspection readout + full-bleed 7-sector key */}
      <div className="mt-1 flex w-full flex-col items-center justify-start gap-2">
        <div className="flex min-h-[22px] w-full items-center justify-center text-center font-mono text-[11px] text-zinc-400">
          {activeHubData ? (
            <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-zinc-300">
              <span className="text-white font-medium">{activeHubData.label}</span>
              <span className="text-zinc-600">·</span>
              <span>{activeHubData.clasps} clasps</span>
              {partnerShorts.length > 0 && (
                <>
                  <span className="text-zinc-600">↔</span>
                  <span className="text-zinc-400">{partnerShorts.join(', ')}</span>
                </>
              )}
              <span className="text-zinc-600">·</span>
              <span className="text-zinc-500">{activeHubData.protocols}</span>
            </span>
          ) : activeSectorData ? (
            <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-zinc-300">
              <span className="h-2 w-2 rounded-[2px]" style={{ background: activeSectorData.color }} />
              <span className="text-white font-medium">{activeSectorData.name}</span>
              <span className="text-zinc-600">·</span>
              <span>{activeSectorData.industries} industries</span>
              <span className="text-zinc-600">·</span>
              <span className="text-zinc-400">{activeSectorData.summary}</span>
            </span>
          ) : null}
        </div>

        <div className="flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-1.5 md:flex-nowrap">
          {ATLAS_SECTORS.map((sector) => {
            const dimmed = hoveredSector !== null && hoveredSector !== sector.id;
            return (
              <button
                key={sector.id}
                type="button"
                onMouseEnter={() => setHoveredSector(sector.id)}
                onMouseLeave={() => setHoveredSector(null)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap font-mono text-[10px] transition-opacity duration-150 ${
                  dimmed ? 'opacity-35' : 'opacity-90 hover:opacity-100'
                }`}
              >
                <span className="h-2 w-2 rounded-[2px]" style={{ background: sector.color }} />
                <span className="text-zinc-300">{sector.name}</span>
                <span className="text-zinc-600">{sector.industries}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#050506]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <Logo size={30} />
          <span className="font-display text-base font-semibold tracking-tight">ClaspOS</span>
          <span className="hidden font-mono text-[10px] text-zinc-500 sm:inline">v0.9.1</span>
        </a>
        <nav className="hidden items-center gap-6 lg:flex">
          {NAV.filter((n) => n.label !== 'Download').map((n) => (
            <a key={n.label} href={n.href} target={n.href.startsWith('http') ? '_blank' : undefined} rel={n.href.startsWith('http') ? 'noreferrer' : undefined}
               className="text-xs text-zinc-400 transition-colors hover:text-white">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={RELEASES_PAGE} target="_blank" rel="noreferrer"
             className="hidden items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-300 transition-colors hover:border-white/25 hover:text-white sm:inline-flex">
            <Github className="h-3.5 w-3.5" /> Releases
          </a>
          <a href="#download" className="group inline-flex rounded-[10px] bg-gradient-to-r from-blue-500 via-teal-400 to-emerald-400 p-[2px] shadow-md transition-all duration-200 hover:shadow-lg hover:brightness-110">
            <span className="inline-flex items-center gap-1.5 rounded-[8px] bg-neutral-950 px-3 py-[7px] text-xs font-semibold text-white transition-colors group-hover:bg-neutral-800">
              Download <DownloadIcon className="h-3.5 w-3.5" />
            </span>
          </a>
          <button type="button" className="text-zinc-400 lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-white/[0.06] bg-[#050506] px-5 py-4 lg:hidden">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} onClick={() => setOpen(false)} className="block py-2 text-sm text-zinc-300">{n.label}</a>
          ))}
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 grid-overlay" />
      <div className="relative flex w-full flex-col items-center px-5 text-center sm:px-8">
        <div className="flex w-full flex-col items-center">
          <h1 className="w-full font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[64px]">
            The operating system for agentic clusters.
          </h1>
          <p className="mt-6 w-full text-base leading-relaxed text-zinc-400 sm:text-lg">
            Schedule, route, and isolate agent clusters for confidential data on your existing stack — natively or inside a virtual machine.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#download" className="group inline-flex rounded-xl bg-gradient-to-r from-blue-500 via-teal-400 to-emerald-400 p-[2.5px] shadow-md transition-all duration-200 hover:shadow-lg hover:brightness-110">
              <span className="inline-flex items-center gap-2 rounded-[10px] bg-neutral-950 px-5 py-3 text-sm font-semibold text-white transition-colors group-hover:bg-neutral-800">
                Download ClaspOS <ArrowRight className="h-4 w-4" />
              </span>
            </a>
          </div>
          <p className="mt-6 font-mono text-[10px] text-zinc-600">macOS · Windows · Linux · Virtual Machine</p>
        </div>
        <div className="relative mt-10 flex w-full justify-center"><ChordAtlas /></div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="relative border-y border-white/[0.06] bg-white/[0.015]">
      <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div key={s.label} className={`px-5 py-8 sm:px-7 sm:py-10 ${i > 0 ? 'border-l border-white/[0.06]' : ''} ${i === 2 ? 'max-lg:border-l-0' : ''}`}>
            <div className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{s.value}</div>
            <div className="mt-1.5 text-[11px] font-medium uppercase tracking-wider text-zinc-400">{s.label}</div>
            <p className="mt-2 max-w-[240px] text-[11px] leading-relaxed text-zinc-600">{s.note}</p>
            {s.link && (
              <a
                href={s.link.href}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-[11px] text-zinc-300 underline decoration-zinc-700 underline-offset-4 transition-colors hover:text-white hover:decoration-zinc-400"
              >
                {s.link.label} <ArrowUpRight className="h-3 w-3 shrink-0" />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

const CONCEPTS = [
  {
    icon: CircleDot, tag: '01 / CLASP', title: 'Prompt @devices and apps directly in chat',
    body: 'Real-time subnet discovery finds hardware on your local network and software already on your machine. Tag @device or @app right inside the conversation—ClaspOS speaks each manufacturer’s native protocol and executes the work.',
    art: 'device',
  },
  {
    icon: Layers3, tag: '02 / CLUSTER', title: 'Put AI, hardware, and humans in the same prompt',
    body: 'Initiate Clasp in one click. ClaspOS collects your tools, industry rules, and neighboring domain specialists into a single team—automating the busy work behind human approval gates while writing verified files straight to disk.',
    art: 'cluster',
  },
  {
    icon: Smartphone, tag: '03 / MOBILE', title: 'Control the entire stack from your phone',
    body: 'Pair Clasp Mobile to your desktop workstation in seconds with zero cloud storage. Trigger runs remotely, check on your shop floor or cluster from anywhere, and communicate over post-quantum encrypted links.',
    art: 'mobile',
  },
];

function ConceptArt({ kind }: { kind: string }) {
  const crisp = { stroke: 'white', strokeOpacity: 0.18, strokeWidth: 1, vectorEffect: 'non-scaling-stroke' as const };
  if (kind === 'device') return (
    <svg viewBox="0 0 260 90" className="h-20 w-full" fill="none">
      <rect x="10" y="20" width="74" height="50" rx="6" {...crisp} />
      <circle cx="30" cy="45" r="2.5" fill="#93c5fd" fillOpacity="0.9" />
      <path d="M84 45 H176" stroke="white" strokeOpacity="0.25" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <rect x="176" y="20" width="74" height="50" rx="6" {...crisp} />
      <circle cx="196" cy="45" r="2.5" fill="#6ee7b7" fillOpacity="0.9" />
      <path d="M196 58 H236 M196 66 H220" stroke="white" strokeOpacity="0.14" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
  if (kind === 'cluster') return (
    <svg viewBox="0 0 260 90" className="h-20 w-full" fill="none">
      {[[130, 45], [70, 24], [70, 66], [190, 24], [190, 66], [130, 8], [130, 82]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M130 45 L${x} ${y}`} stroke="white" strokeOpacity="0.14" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <circle cx={x} cy={y} r={i === 0 ? 9 : 4.5} fill={i === 0 ? '#e4e4e7' : '#52525b'} fillOpacity={i === 0 ? 0.95 : 0.8} />
        </g>
      ))}
    </svg>
  );
  if (kind === 'mobile') return (
    <svg viewBox="0 0 260 90" className="h-20 w-full" fill="none">
      <rect x="104" y="6" width="52" height="78" rx="9" {...crisp} />
      <path d="M118 14 H142" stroke="white" strokeOpacity="0.25" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <circle cx="130" cy="70" r="2.5" fill="#6ee7b7" fillOpacity="0.9" />
      <path d="M104 40 H52 M52 40 V22 M156 56 H208 V38" stroke="white" strokeOpacity="0.2" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      <rect x="20" y="8" width="32" height="28" rx="4" {...crisp} />
      <rect x="208" y="10" width="32" height="28" rx="4" {...crisp} />
      <path d="M24 18 H44 M24 25 H38" stroke="white" strokeOpacity="0.16" strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
  return (
    <svg viewBox="0 0 260 90" className="h-20 w-full" fill="none">
      {[20, 80, 140, 200].map((x, i) => (
        <g key={x}>
          <rect x={x} y="28" width="40" height="34" rx="5" {...crisp} />
          <path d={`M${x + 8} 40 H${x + 32} M${x + 8} 48 H${x + 24}`} stroke="white" strokeOpacity="0.18" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          {i < 3 && <path d={`M${x + 40} 45 H${x + 60}`} stroke="white" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />}
        </g>
      ))}
    </svg>
  );
}

function Platform() {
  return (
    <section id="platform" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="max-w-3xl">
        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">The platform</div>
        <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          AI in your workflow.<br />Not you in AI’s wake.
        </h2>
        <p className="mt-5 text-base leading-relaxed text-zinc-400">
          ClaspOS gathers your existing software, local Wi-Fi hardware, and AI models into one
          place so you never waste time copy-pasting or letting AI dictate how you work.
        </p>
      </div>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {CONCEPTS.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.title} className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 transition-colors hover:border-white/20">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-zinc-500"><Icon className="h-3.5 w-3.5 text-zinc-400" strokeWidth={1.6} /> {c.tag}</div>
              <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">{c.body}</p>
              <div className="mt-6"><ConceptArt kind={c.art} /></div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const WORKFLOW_TIERS = [
  {
    icon: Lock,
    seat: 'Free Seat',
    title: 'General Workflows',
    summary: 'For everyday engineering, software, design, and general automation with non-sensitive data.',
    items: [
      { label: '38 general domains', detail: 'CAD/CAM, software, data science, media, retail, and agriculture.' },
      { label: 'Encrypted agent mesh', detail: 'Schedule multi-agent clusters across local hardware, desktop apps, and open models out of the box.' },
      { label: 'Hard session boundary', detail: 'Confidential industries, redaction, and Vector Cache stay locked so sensitive work never mixes into general sessions.' },
    ],
  },
  {
    icon: ShieldCheck,
    seat: 'Pro Seat',
    title: 'Confidential Workflows',
    summary: 'For PHI, financial records, legal privilege, government, defense, and safety-critical ops.',
    items: [
      { label: 'All 78 domains unlocked', detail: 'Adds healthcare, biotech, banking, legal, cyber, aerospace, and compliance.' },
      { label: 'ZK Data Control', detail: 'Scans outbound prompts and files, quarantines sensitive values into local zero-knowledge nonces, and rehydrates them only on your machine.' },
      { label: 'Local memory & Vector Cache', detail: 'Captures workflow context and semantic memory locally with zero frontier return.' },
      { label: 'Safety interlocks & SSO', detail: 'Compliance gates, human sign-off on high-liability edge cases, and native Okta, Azure AD, and Keycloak enforcement.' },
    ],
  },
];

function ConfidentialData() {
  return (
    <section id="confidential-data" className="relative border-y border-white/[0.06] bg-white/[0.015] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">Confidential Data</div>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            AI that never phones home.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-zinc-400">
            External models siphon valuable context back to providers. ClaspOS separates everyday
            automation from compliance-bound work—so strict data controls apply only when liability
            requires it.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {WORKFLOW_TIERS.map((tier) => {
            const Icon = tier.icon;
            return (
              <div
                key={tier.seat}
                className="flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-neutral-950">
                      <Icon className="h-4 w-4 text-zinc-300" strokeWidth={1.6} />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">{tier.seat}</div>
                      <h3 className="font-display text-xl font-semibold text-zinc-100">{tier.title}</h3>
                    </div>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-zinc-400">{tier.summary}</p>

                <ul className="mt-6 space-y-4 border-t border-white/[0.06] pt-6">
                  {tier.items.map((item) => (
                    <li key={item.label} className="flex items-start gap-3">
                      <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-zinc-500" strokeWidth={1.8} />
                      <div className="text-sm leading-relaxed text-zinc-400">
                        <span className="font-medium text-zinc-200">{item.label}</span>
                        <span className="text-zinc-600"> — </span>
                        <span>{item.detail}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-col justify-between gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.015] px-6 py-4 sm:flex-row sm:items-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-300">No Frontier Return</span>
          <span className="text-xs leading-relaxed text-zinc-400 sm:text-sm">
            Company-wide workflows, staff risk guardrails, and verified deliverables stay strictly on premises.
          </span>
        </div>
      </div>
    </section>
  );
}

const NATIVE_FEATURES = [
  {
    icon: Cpu,
    tag: 'The kernel',
    title: 'Two policies, one core.',
    body: 'REGULATED is private, non-egress, and audited. UNREGULATED is shareable over an encrypted agent mesh. Each layer carries 39 industries — 78 in total — and an industry cannot cross layers.',
  },
  {
    icon: Terminal,
    tag: 'ClaspLLM',
    title: 'A tiny model with a hard limit.',
    body: 'A transformer written from scratch in pure Rust. No downloaded weights, a fixed 127-token vocabulary, and bounded control-token output. It knows which policy layer is active and routes CLASP intents inside that layer.',
  },
  {
    icon: ShieldCheck,
    tag: 'Root of trust',
    title: 'Identity you can verify.',
    body: 'Boot hash, capability seals, and workload identity use a canonical pure-Rust quantum hash with a byte-identical Python reference. REGULATED processes carry HMAC attestations keyed from the local Keychain — never your browser — plus a hash-chained audit trail.',
  },
  {
    icon: Lock,
    tag: 'Airlock',
    title: 'A one-way diode.',
    body: 'A regulated agent can pass typed, allowlisted aggregate summaries to the unregulated mesh — never raw records, free text, or capabilities. Quota-limited, audited on both sides, and off by default.',
  },
];

const KERNEL_COMMAND_GROUPS = [
  {
    title: 'Session & policy',
    commands: [
      { cmd: 'HELP (or ?)', desc: 'Show the command list' },
      { cmd: 'MODE R|U', desc: 'Switch regulated / unregulated layer (also MODE REGULATED / MODE UNREGULATED)' },
      { cmd: 'INDUSTRY [id]', desc: 'With no argument: show the active industry and list choices in this layer. With an id: select that industry' },
      { cmd: 'CLEAR', desc: 'Print a blank line' },
      { cmd: 'EXIT (or QUIT)', desc: 'Halt the kernel' },
    ],
  },
  {
    title: 'Agents & processes',
    commands: [
      { cmd: 'CLASP [name]', desc: 'Initiate a clasp — spawn an agent process (default name agent)' },
      { cmd: 'PS', desc: 'List processes visible in the active policy layer, with PID, state, identity, frames, attestation' },
      { cmd: 'RUN <pid>', desc: 'Run a process' },
      { cmd: 'DONE <pid>', desc: 'Finish a process' },
      { cmd: 'CAPS', desc: 'List capabilities of processes in this layer' },
    ],
  },
  {
    title: 'Manual clasp (robot-to-robot)',
    commands: [
      { cmd: 'IDENTITY (aliases PHOTONIC, NUMBER)', desc: 'Print your quantum-hash photonic number, e.g. PHX-3EZN-SPQA-WM7A-MNV8' },
      { cmd: 'LINK <PHX-number>', desc: 'Establish a manual clasp to a peer. UNREGULATED only — REGULATED has no sharing/egress' },
      { cmd: 'LINKS', desc: 'List established manual clasps with peer + shared-key fingerprint' },
      { cmd: 'UNLINK <PHX-number>', desc: 'Release a clasp' },
      { cmd: 'SEND <PHX-number> <message>', desc: 'Seal a message for a clasped peer (SHA-256 keystream + encrypt-then-MAC tag)' },
      { cmd: 'OPEN <PHX-number> <sealed>', desc: 'Verify the tag and open a sealed message' },
    ],
  },
  {
    title: 'Kernel internals',
    commands: [
      { cmd: 'TICK', desc: 'Advance one scheduler timer quantum' },
      { cmd: 'IRQ <type>', desc: 'Inject + service timer, spawn, airlock, or shutdown' },
      { cmd: 'MEM', desc: 'Frame usage and isolation summary' },
      { cmd: 'AUDIT', desc: 'List audit entries (hash chain)' },
      { cmd: 'VERIFY', desc: 'Verify the audit MAC chain (requires a loaded attestation key)' },
    ],
  },
  {
    title: 'Intelligence & transfer',
    commands: [
      { cmd: 'LLM <prompt>', desc: 'Ask the tiny bounded, policy-aware ClaspLLM. With no prompt: show model info' },
      { cmd: 'AIRLOCK <from-pid> <to-pid> <kind:value> [approved]', desc: 'One-way REGULATED → UNREGULATED typed summary transfer. kind:value = count:0-10|10-100|100+, risk:low|medium|high, trend:up|down|flat. Add approved for sensitive industries (hosted: needs CLASP_AIRLOCK=1)' },
    ],
  },
  {
    title: 'UEFI-only',
    commands: [
      { cmd: 'FIRMWARE', desc: 'Show UEFI firmware vendor, revision, and the canonical firmware identity digest used by Photon V2 pairing' },
    ],
  },
];

function NativeKernel() {
  const [commandsOpen, setCommandsOpen] = useState(false);

  return (
    <section id="kernel" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">Clasp Native</div>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            The kernel is in your chat bar.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-zinc-400">
            Type <span className="font-mono text-emerald-300">@ClaspKernel</span> in the main ClaspOS input and it becomes a command line. Replies land inline in the conversation, tagged <span className="font-mono text-emerald-300">&lt;shell&gt;</span> — no separate window, no context switch.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {NATIVE_FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.tag} className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 transition-colors hover:border-white/20">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  <Icon className="h-3.5 w-3.5 text-zinc-400" strokeWidth={1.6} /> {f.tag}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{f.body}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02]">
          <button
            type="button"
            onClick={() => setCommandsOpen((v) => !v)}
            aria-expanded={commandsOpen}
            className={`flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left font-mono text-sm uppercase tracking-[0.12em] text-zinc-300 transition-colors hover:bg-white/[0.03] hover:text-white sm:text-base ${
              commandsOpen ? 'border-b border-white/[0.06]' : ''
            }`}
          >
            <span className="flex items-center gap-3 font-medium">
              <Terminal className="h-4 w-4 text-zinc-400 sm:h-5 sm:w-5" />
              Commands Available
            </span>
            <span className="flex items-center gap-2.5 text-zinc-500">
              <span className="hidden text-xs tracking-[0.12em] sm:inline">23 commands + UEFI</span>
              <ChevronDown
                className={`h-5 w-5 transition-transform duration-200 ${commandsOpen ? 'rotate-180' : ''}`}
              />
            </span>
          </button>

          {commandsOpen && (
            <div>
              <pre className="kernel-scroll overflow-x-auto border-b border-white/[0.06] bg-black/40 px-5 py-5 font-mono text-[11px] leading-6 text-emerald-300">{`@ClaspKernel
UNREGULATED:graphic_design> MODE R
REGULATED:healthcare> INDUSTRY lending
REGULATED:lending> CLASP patient
REGULATED:lending> AUDIT
REGULATED:lending> VERIFY
REGULATED:lending> exit`}</pre>

              <div className="space-y-6 px-5 py-6 sm:px-6">
                <p className="text-sm leading-relaxed text-zinc-400">
                  All commands are now identical in both shells (hosted and UEFI/VM), since they share one dispatcher. Here is the complete list — 23 commands, plus aliases and one UEFI-only command.
                </p>

                <div className="space-y-6">
                  {KERNEL_COMMAND_GROUPS.map((group) => (
                    <div key={group.title}>
                      <h3 className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                        {group.title}
                      </h3>
                      <div className="overflow-x-auto rounded-xl border border-white/[0.06] bg-black/30">
                        <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-white/[0.06] font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                              <th className="w-[38%] px-4 py-2.5 font-medium">Command</th>
                              <th className="px-4 py-2.5 font-medium">Description</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/[0.04]">
                            {group.commands.map((item) => (
                              <tr key={item.cmd} className="align-top">
                                <td className="px-4 py-2.5 font-mono text-[11px] text-emerald-300">
                                  {item.cmd}
                                </td>
                                <td className="px-4 py-2.5 leading-relaxed text-zinc-400">
                                  {item.desc}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="border-t border-white/[0.06] pt-4 text-xs leading-relaxed text-zinc-500">
                  <span className="font-medium text-zinc-400">Notes:</span> verbs are case-insensitive; arguments are case-preserving (important for photonic numbers). <span className="font-mono text-zinc-400">HELP</span> in the UEFI shell also appends the <span className="font-mono text-zinc-400">FIRMWARE</span> line. The canonical verb set is maintained in <span className="font-mono text-zinc-400">src/commands.rs</span> (<span className="font-mono text-zinc-400">COMMAND_VERBS</span>), with a test asserting <span className="font-mono text-zinc-400">HELP</span> lists every one.
                </p>
              </div>
            </div>
          )}
        </div>

        <p className="mt-6 text-sm leading-relaxed text-zinc-500">
          Built for macOS, Windows, Linux, Android, WASI edge runtimes, and a bare-metal UEFI application. The VM serial console is the next transport behind the same chat interface — the experience does not change when the kernel moves into a virtual machine.
        </p>
      </div>
    </section>
  );
}

const RELEASES = 'https://github.com/GlimmaryKarlR/ClaspOs-Releases/releases/download/v0.9.1';
const MOBILE_APK = 'https://github.com/GlimmaryKarlR/ClaspOsMobile-Releases/releases/download/v0.1.7/ClaspMobile-0.1.7-android.apk';
const DOWNLOADS = [
  { label: 'macOS · Apple Silicon', file: `${RELEASES}/ClaspOs-0.9.1-mac-applesilicon.dmg`, icon: Command, note: 'M1 / M2 / M3 / M4' },
  { label: 'macOS · Intel', file: `${RELEASES}/ClaspOs-0.9.1-mac-intel.dmg`, icon: Monitor, note: 'x86_64' },
  { label: 'Windows', file: `${RELEASES}/ClaspOs-0.9.1-windows.exe`, icon: AppWindow, note: '64-bit installer' },
  { label: 'Linux', file: `${RELEASES}/ClaspOs-0.9.1-linux.AppImage`, icon: TerminalSquare, note: 'Universal AppImage' },
];

const INSTALL_SCRIPTS_BASE = 'https://raw.githubusercontent.com/GlimmaryKarlR/ClaspOs-Releases/main';
const TERMINAL_COMMANDS = [
  {
    id: 'mac',
    label: 'macOS / Linux',
    hint: 'Paste into Terminal',
    command: `curl -fsSL ${INSTALL_SCRIPTS_BASE}/install.sh | bash`,
  },
  {
    id: 'win',
    label: 'Windows',
    hint: 'Paste into PowerShell',
    command: `irm ${INSTALL_SCRIPTS_BASE}/install.ps1 | iex`,
  },
] as const;

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-neutral-950 px-2.5 py-1.5 font-mono text-[10px] text-zinc-400 transition-colors hover:border-white/25 hover:text-white"
      aria-label="Copy install command"
    >
      {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

function Download() {
  return (
    <section id="download" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500">Get started</div>
        <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Keep your IP internal.<br />Start in minutes.</h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400">Free to download and run locally. Your keys, models, and files stay on your hardware.</p>

        {/* 1. Terminal install */}
        <div className="mt-14 text-left">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="inline-flex items-center gap-2 font-display text-lg font-semibold text-zinc-100">
              <Terminal className="h-4 w-4 text-zinc-400" strokeWidth={1.6} />
              Terminal install
            </h3>
            <p className="text-xs text-zinc-500">Paste into Terminal and Hit Enter.</p>
          </div>
          <div className="space-y-3">
            {TERMINAL_COMMANDS.map((c) => (
              <div key={c.id} className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-display text-sm font-semibold text-zinc-200">{c.label}</span>
                  <span className="font-mono text-[10px] text-zinc-500">{c.hint}</span>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-black/40 px-4 py-3">
                  <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[11px] text-emerald-300 sm:text-xs">{c.command}</code>
                  <CopyButton text={c.command} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Download installer */}
        <div className="mt-14 border-t border-white/[0.06] pt-12 text-left">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="inline-flex items-center gap-2 font-display text-lg font-semibold text-zinc-100">
              <DownloadIcon className="h-4 w-4 text-zinc-400" strokeWidth={1.6} />
              Download installer
            </h3>
            <p className="text-xs text-zinc-500">Direct native packages for desktop and mobile.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {DOWNLOADS.map((d) => {
              const Icon = d.icon;
              return (
                <a key={d.file} href={d.file} download
                   className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 text-left transition-all hover:border-white/25 hover:bg-white/[0.05]">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-neutral-950"><Icon className="h-4 w-4 text-zinc-300" strokeWidth={1.6} /></span>
                    <span>
                      <span className="block font-display text-sm font-semibold">{d.label}</span>
                      <span className="mt-0.5 block font-mono text-[10px] text-zinc-500">{d.note}</span>
                    </span>
                  </div>
                  <DownloadIcon className="h-4 w-4 shrink-0 text-zinc-500 transition-colors group-hover:text-zinc-200" />
                </a>
              );
            })}
          </div>
          <a href={MOBILE_APK} download className="group mt-3 flex items-center justify-center gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.015] px-5 py-4 text-sm text-zinc-300 transition-all hover:border-white/25 hover:bg-white/[0.04]">
            <Smartphone className="h-4 w-4 text-zinc-400" strokeWidth={1.6} />
            <span className="font-display font-medium">Clasp Mobile</span>
            <span className="text-zinc-600">— iOS &amp; Android companion</span>
            <DownloadIcon className="h-3.5 w-3.5 text-zinc-600 transition-colors group-hover:text-zinc-200" />
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[10px] text-zinc-600">
          <span className="inline-flex items-center gap-1.5"><Check className="h-3 w-3 text-zinc-500" /> Free to start</span>
          <span className="inline-flex items-center gap-1.5"><Check className="h-3 w-3 text-zinc-500" /> No cloud lock-in</span>
          <span className="inline-flex items-center gap-1.5"><Check className="h-3 w-3 text-zinc-500" /> Keys stay on your machine</span>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#030304]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <div className="flex items-center gap-3"><Logo size={24} /><span className="font-display text-sm font-semibold">ClaspOS</span><span className="font-mono text-[10px] text-zinc-600">© 2026</span></div>
        <div className="flex items-center gap-6 font-mono text-[10px] text-zinc-600">
          <a href="#platform" className="hover:text-zinc-300">Platform</a>
          <a href="#confidential-data" className="hover:text-zinc-300">Confidential Data</a>
          <a href="#download" className="hover:text-zinc-300">Download</a>
          <a href={RELEASES_PAGE} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-zinc-300">Releases <ArrowUpRight className="h-3 w-3" /></a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#050506] text-zinc-100">
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Platform />
        <ConfidentialData />
        <NativeKernel />
        <Download />
      </main>
      <Footer />
    </div>
  );
}
