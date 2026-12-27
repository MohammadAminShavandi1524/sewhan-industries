export const industrySections = [
  {
    key: "automotive",
    id: "automotive",
  },
  {
    key: "industrialMachinery",
    id: "industrial-machinery",
  },
  {
    key: "semiconductorEquipment",
    id: "semiconductor-equipment",
  },
  {
    key: "energy",
    id: "energy",
  },
  {
    key: "roboticsAutomation",
    id: "robotics-automation",
  },
] as const;

export type IndustrySectionData = (typeof industrySections)[number];
