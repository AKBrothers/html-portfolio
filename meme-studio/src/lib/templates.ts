export type MemeTemplate = {
  id: string;
  name: string;
  imagePath: string; // path under /public or absolute URL
  width: number;
  height: number;
  defaultTopText?: string;
  defaultBottomText?: string;
};

export const memeTemplates: MemeTemplate[] = [
  {
    id: "classic-wide",
    name: "Classic Wide",
    imagePath: "/templates/classic.svg",
    width: 1200,
    height: 675,
    defaultTopText: "TOP TEXT",
    defaultBottomText: "BOTTOM TEXT",
  },
  {
    id: "square",
    name: "Square",
    imagePath: "/templates/square.svg",
    width: 1024,
    height: 1024,
    defaultTopText: "TOP TEXT",
    defaultBottomText: "BOTTOM TEXT",
  },
  {
    id: "vertical",
    name: "Vertical",
    imagePath: "/templates/vertical.svg",
    width: 900,
    height: 1200,
    defaultTopText: "TOP TEXT",
    defaultBottomText: "BOTTOM TEXT",
  },
];

export function getTemplateById(id: string | undefined | null): MemeTemplate | undefined {
  return memeTemplates.find((t) => t.id === id);
}

