export const capabilitySections = [
  {
    key: "cncMilling",
    id: "cnc-milling",
    hasApplications: true,
    listTitle: "availableProcesses",
  },
  {
    key: "cncTurning",
    id: "cnc-turning",
    hasApplications: true,
    listTitle: "availableProcesses",
  },
  {
    key: "fiveAxisMachining",
    id: "5-axis-machining",
    hasApplications: true,
    listTitle: null,
  },
  {
    key: "precisionGrinding",
    id: "precision-grinding",
    hasApplications: false,
    listTitle: "services",
  },
  {
    key: "surfaceTreatment",
    id: "surface-treatment",
    hasApplications: false,
    listTitle: "availableTreatments",
  },
  {
    key: "assemblyServices",
    id: "assembly-services",
    hasApplications: false,
    listTitle: "services",
  },
] as const;

export type CapabilitySectionData = (typeof capabilitySections)[number];

export const machiningMaterials = [
  {
    key: "carbonSteel",
    grades: "S45C, SS400, S20C",
  },
  {
    key: "stainlessSteel",
    grades: "SUS303, SUS304, SUS316, SUS420",
  },
  {
    key: "aluminum",
    grades: "A5052, A6061, A7075",
  },
  {
    key: "alloySteel",
    grades: "SCM415, SCM440",
  },
  {
    key: "copperBrass",
    grades: "C1100, C3604",
  },
  {
    key: "engineeringPlastics",
    grades: "POM, MC Nylon, PTFE, PEEK",
  },
] as const;
