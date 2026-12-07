import inspLiving01 from "@/assets/inspiration-living-01.webp";
import inspLiving02 from "@/assets/inspiration-living-02.webp";
import inspKitchen01 from "@/assets/inspiration-kitchen-01.webp";
import inspKitchen02 from "@/assets/inspiration-kitchen-02.webp";
import inspBedroom01 from "@/assets/inspiration-bedroom-01.webp";
import inspBedroom02 from "@/assets/inspiration-bedroom-02.webp";
import inspDining01 from "@/assets/inspiration-dining-01.webp";
import inspBathroom01 from "@/assets/inspiration-bathroom-01.webp";
import inspWardrobe01 from "@/assets/inspiration-wardrobe-01.webp";
import inspMediaWall01 from "@/assets/inspiration-media-wall-01.webp";
import inspCeiling01 from "@/assets/inspiration-ceiling-01.webp";
import inspPanelling01 from "@/assets/inspiration-panelling-01.webp";
import inspFlooring01 from "@/assets/inspiration-flooring-01.webp";
import inspCarpentry01 from "@/assets/inspiration-carpentry-01.webp";
import inspRenovation01 from "@/assets/inspiration-renovation-01.webp";
import inspCommercial01 from "@/assets/inspiration-commercial-01.webp";
import inspPremium01 from "@/assets/inspiration-premium-residential-01.webp";
import inspDetail01 from "@/assets/inspiration-detail-01.webp";
import baLiving01Before from "@/assets/beforeafter-living-01-before.webp";
import baLiving01After from "@/assets/beforeafter-living-01-after.webp";

export const company = {
  name: "COCHIN INTERIOR",
  address: ["5th Floor, Kandamkulathy Towers,", "M.G. Road, KPCC Junction,", "Ernakulam, Kerala 682011"],
  phones: [
    { display: "+91 98951 82659", href: "tel:+919895182659" },
    { display: "+91 62825 91940", href: "tel:+916282591940" },
  ],
  email: "contact@cochininterior.in",
  website: "cochininterior.in",
  whatsapp: "https://wa.me/919895182659",
} as const;

export const capabilities = [
  { number: "01", title: "Interiors", description: "Considered interior solutions shaped around how a space needs to feel and function." },
  { number: "02", title: "Contracting", description: "Coordinated contracting works for well-resolved residential and commercial environments." },
  { number: "03", title: "Renovation", description: "Thoughtful renewal for spaces ready to work better, look better and last longer." },
  { number: "04", title: "Turnkey", description: "A single, coordinated approach from planning through to execution." },
] as const;

export const serviceGroups = [
  { title: "Interior", items: ["Interior Contracting", "Home Interiors", "Turnkey Interiors", "Modular Kitchens", "Carpentry", "Custom Furniture"] },
  { title: "Finishes", items: ["Ceiling Works", "Wooden Flooring", "Wooden Panelling", "Partition Works", "Painting"] },
  { title: "Renovation & Maintenance", items: ["Home Renovation", "Furniture Repair/Maintenance", "Civil Maintenance", "General Repair Works", "Waterproofing"] },
  { title: "Contracting", items: ["Fabrication", "Related Construction/Contract Works", "Other Works"] },
] as const;

export const processSteps = [
  { number: "01", title: "Discover", copy: "We begin with the space, your priorities and the way the finished environment needs to work." },
  { number: "02", title: "Assess", copy: "The existing conditions, practical requirements and scope are considered before decisions are made." },
  { number: "03", title: "Plan", copy: "The work is organised into a clear sequence so materials, trades and site activity can be coordinated." },
  { number: "04", title: "Propose", copy: "The proposed direction and scope are brought together for a focused, informed conversation." },
  { number: "05", title: "Execute", copy: "Interior and related works move forward through coordinated on-site execution and attention to finish." },
  { number: "06", title: "Handover", copy: "The completed scope is reviewed together before the space is handed over for use." },
] as const;

/* ==================================================================
   THREE SEPARATE VISUAL TRUTHS — never mix these collections.
   A. INSPIRATION   = what COULD be created (reference imagery only)
   B. BEFORE/AFTER  = how a space can be transformed (reference until genuine pairs exist)
   C. PROJECTS      = what COCHIN INTERIOR HAS ACTUALLY DONE (genuine photography only)
   ================================================================== */

// A. INSPIRATION ----------------------------------------------------
export const inspirationCategories = ["All", "Living", "Kitchen", "Bedroom", "Dining", "Bathroom", "Storage", "Ceiling", "Panelling", "Flooring", "Carpentry", "Renovation", "Commercial"] as const;
export type InspirationCategory = Exclude<(typeof inspirationCategories)[number], "All">;

export type InspirationItem = { number: string; title: string; category: InspirationCategory; image: string; alt: string };

export const inspirationItems: readonly InspirationItem[] = [
  { number: "01", title: "Living Room", category: "Living", image: inspLiving01, alt: "Warm contemporary living room with timber and cane details" },
  { number: "02", title: "Living Room", category: "Living", image: inspLiving02, alt: "Kerala apartment living room with teak wall panelling and a palm-view window" },
  { number: "03", title: "Modular Kitchen", category: "Kitchen", image: inspKitchen01, alt: "Contemporary green and walnut modular kitchen" },
  { number: "04", title: "Kitchen", category: "Kitchen", image: inspKitchen02, alt: "Practical L-shaped kitchen in ivory and light oak with a tall pantry unit" },
  { number: "05", title: "Bedroom", category: "Bedroom", image: inspBedroom01, alt: "Calm residential bedroom with integrated timber wardrobe" },
  { number: "06", title: "Master Bedroom", category: "Bedroom", image: inspBedroom02, alt: "Master bedroom with fluted walnut headboard wall and cove lighting" },
  { number: "07", title: "Dining Area", category: "Dining", image: inspDining01, alt: "Teak dining table with cane-back chairs and a wooden crockery unit" },
  { number: "08", title: "Bathroom", category: "Bathroom", image: inspBathroom01, alt: "Stone and timber bathroom with soft natural light" },
  { number: "09", title: "Wardrobe / Storage", category: "Storage", image: inspWardrobe01, alt: "Floor-to-ceiling sliding wardrobe with loft storage and walnut trim" },
  { number: "10", title: "TV / Media Wall", category: "Storage", image: inspMediaWall01, alt: "Media wall with stone-look panel, lit oak shelving and floating console" },
  { number: "11", title: "Ceiling Design", category: "Ceiling", image: inspCeiling01, alt: "Gypsum false ceiling with cove lighting and a wooden slat feature panel" },
  { number: "12", title: "Wooden Panelling", category: "Panelling", image: inspPanelling01, alt: "Teak veneer wall panelling with a concealed door in an entrance foyer" },
  { number: "13", title: "Wooden Flooring", category: "Flooring", image: inspFlooring01, alt: "Wide-plank oak wooden flooring in a bright bedroom" },
  { number: "14", title: "Carpentry / Custom Furniture", category: "Carpentry", image: inspCarpentry01, alt: "Close view of custom timber and cane cabinetry" },
  { number: "15", title: "Renovation", category: "Renovation", image: inspRenovation01, alt: "Residential interior with ceiling and joinery work underway" },
  { number: "16", title: "Commercial / Office", category: "Commercial", image: inspCommercial01, alt: "Contemporary commercial office with timber and stone finishes" },
  { number: "17", title: "Premium Residential", category: "Living", image: inspPremium01, alt: "Double-height Kerala villa living space with sloped wooden ceiling and courtyard" },
  { number: "18", title: "Material Finish Detail", category: "Panelling", image: inspDetail01, alt: "Refined timber-lined interior with pale stone flooring" },
];

// B. BEFORE / AFTER -------------------------------------------------
export type BeforeAfterItem = {
  id: string;
  title: string;
  description: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
  /** true = illustrative reference pair, NOT a COCHIN INTERIOR project. Set false only for genuine company photographs. */
  isReference: boolean;
};

export const beforeAfterItems: readonly BeforeAfterItem[] = [
  {
    id: "living-01",
    title: "Living room renovation",
    description: "An illustrative example of wall repair, concealed wiring, false ceiling, wooden flooring and joinery transforming a dated room.",
    category: "Renovation",
    beforeImage: baLiving01Before,
    afterImage: baLiving01After,
    beforeAlt: "Dated empty living room with damp-stained walls, exposed wiring and old mosaic flooring",
    afterAlt: "Same room renovated with ivory walls, cove-lit false ceiling, oak flooring and a teak TV unit",
    isReference: true,
  },
];

// C. PROJECTS (GENUINE WORK ONLY) -----------------------------------
// Add genuine COCHIN INTERIOR photographs here (e.g. src/assets/project-<name>-01.webp).
// While this list is empty, the site shows the truthful "work being prepared" state.
export type ProjectImage = { src: string; alt: string };
export type Project = {
  slug: string;
  title: string;
  location?: string;
  projectType?: string;
  workCategory?: string;
  scope?: string[];
  description?: string;
  completionPeriod?: string;
  images: ProjectImage[];
  beforeImages?: ProjectImage[];
  afterImages?: ProjectImage[];
  tags?: string[];
};

export const projects: readonly Project[] = [];
