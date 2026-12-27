export type Capability = {
  id: string;
  href: string;
};

export const capabilities: Capability[] = [
  {
    id: "cncMilling",
    href: "/capabilities#cnc-milling",
  },
  {
    id: "cncTurning",
    href: "/capabilities#cnc-turning",
  },
  {
    id: "fiveAxisMachining",
    href: "/capabilities#5-axis-machining",
  },
  {
    id: "precisionGrinding",
    href: "/capabilities#precision-grinding",
  },
  {
    id: "surfaceTreatment",
    href: "/capabilities#surface-treatment",
  },
  {
    id: "assemblyServices",
    href: "/capabilities#assembly-services",
  },
];
