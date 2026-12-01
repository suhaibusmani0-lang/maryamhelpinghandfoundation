import bcrypt from "bcryptjs";
import { connectDB } from "./mongodb";
import { Program } from "@/models/Program";
import { TransparencyDoc } from "@/models/TransparencyDoc";
import { MediaItem } from "@/models/MediaItem";
import { AdminUser } from "@/models/AdminUser";

export const DEFAULT_PROGRAMS = [
  {
    title: "Mustafabad Community Learning & Literacy Centre",
    slug: "mustafabad-community-learning-centre",
    category: "Education & Literacy" as const,
    summary:
      "Free foundational education, school readiness, books, and digital literacy support for children from underserved families in Old Mustafabad and Karawal Nagar.",
    description:
      "Established as one of Maryam Helping Hand Foundation's core commitments, our Community Learning & Literacy Centre bridges learning gaps for first-generation learners. Children receive structured after-school tutoring in Mathematics, English, Hindi, and Science, along with notebooks, uniforms, and mentorship so financial hardship never forces a child out of the classroom.",
    location: "Old Mustafabad, East Delhi",
    beneficiariesCount: 420,
    targetAmount: 600000,
    raisedAmount: 385000,
    coverImage:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
    galleryMedia: [
      {
        url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
        type: "image" as const,
        caption: "Afternoon foundational literacy batch at Old Mustafabad",
      },
      {
        url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
        type: "image" as const,
        caption: "Notebook & learning kit distribution drive",
      },
    ],
    status: "active" as const,
    featured: true,
  },
  {
    title: "Women's Vocational & Tailoring Skill Hub",
    slug: "womens-vocational-tailoring-skill-hub",
    category: "Vocational Training" as const,
    summary:
      "Certified tailoring, embroidery, and micro-enterprise training empowering women from weaker sections in Delhi and Ghaziabad to earn independent livelihoods.",
    description:
      "Financial independence transforms entire households. Our Vocational Training Centres equip women and youth with practical, market-ready skills—from garment stitching and boutique tailoring to basic financial literacy. Graduates receive toolkits and guidance to launch home-based tailoring units or join local apparel workshops.",
    location: "Karawal Nagar, East Delhi & Ghaziabad",
    beneficiariesCount: 280,
    targetAmount: 500000,
    raisedAmount: 312000,
    coverImage:
      "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1200&q=80",
    galleryMedia: [
      {
        url: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1200&q=80",
        type: "image" as const,
        caption: "Vocational skill batch mentoring session",
      },
    ],
    status: "active" as const,
    featured: true,
  },
  {
    title: "Monthly Ration & Essential Relief Kits",
    slug: "monthly-ration-essential-relief-kits",
    category: "Ration & Relief" as const,
    summary:
      "Dignified monthly dry-ration kits (wheat, rice, pulses, cooking oil, and hygiene essentials) for widows, elderly citizens, and daily-wage households.",
    description:
      "No family in our neighborhood should go to sleep hungry. Through verified door-to-door surveys in East Delhi, Ghaziabad, and Bharatpur, we identify elderly residents, single mothers, and daily-wage families facing acute food insecurity, delivering a full month's balanced ration kit directly with dignity.",
    location: "Delhi, Ghaziabad & Bharatpur",
    beneficiariesCount: 950,
    targetAmount: 800000,
    raisedAmount: 540000,
    coverImage:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80",
    galleryMedia: [
      {
        url: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1200&q=80",
        type: "image" as const,
        caption: "Volunteers packing monthly dry ration kits",
      },
    ],
    status: "active" as const,
    featured: true,
  },
  {
    title: "Primary Health Camps & Maternal Medical Aid",
    slug: "primary-health-camps-medical-aid",
    category: "Medical Aid" as const,
    summary:
      "Free neighborhood diagnostic camps, essential medicines, maternal nutrition support, and emergency hospital referral assistance.",
    description:
      "Preventable illnesses often push low-income families into debt. Maryam Helping Hand Foundation organizes regular general physician, eye-checkup, and maternal health camps in densely populated colonies, providing free blood-pressure/glucose screening, generic medicines, and financial aid for critical surgeries.",
    location: "East Delhi & Bharatpur, Rajasthan",
    beneficiariesCount: 640,
    targetAmount: 750000,
    raisedAmount: 410000,
    coverImage:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
    galleryMedia: [
      {
        url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
        type: "image" as const,
        caption: "Community primary health screening camp",
      },
    ],
    status: "active" as const,
    featured: true,
  },
];

export const DEFAULT_TRANSPARENCY_DOCS = [
  {
    title: "Form 10AC — Section 80G Tax Exemption Approval",
    docType: "80G Approval" as const,
    financialYear: "AY 2025-26 to AY 2027-28",
    registrationNumber: "AAQCM3113PF20241",
    fileUrl: "#statutory-80g",
    description:
      "Provisional approval under sub-clause (A) of clause (iv) of first proviso to sub-section (5) of section 80G of the Income Tax Act, 1961. Donations qualify for 50% tax deduction.",
    publishedDate: "28 Aug 2024",
  },
  {
    title: "Form 10AC — Section 12A Charitable Registration",
    docType: "12A Registration" as const,
    financialYear: "AY 2025-26 to AY 2027-28",
    registrationNumber: "AAQCM3113PE20241",
    fileUrl: "#statutory-12a",
    description:
      "Order for provisional registration under section 12A(1)(ac)(vi) issued by Principal Commissioner of Income Tax.",
    publishedDate: "28 Aug 2024",
  },
  {
    title: "MCA CSR-1 Registration Approval",
    docType: "CSR-1 Certificate" as const,
    financialYear: "FY 2026-27",
    registrationNumber: "CSR00121535",
    fileUrl: "#statutory-csr1",
    description:
      "Ministry of Corporate Affairs (ROC Delhi II) approval confirming eligibility of Maryam Helping Hand Foundation to undertake Corporate Social Responsibility (CSR) activities.",
    publishedDate: "27 Nov 2026",
  },
  {
    title: "Certificate of Incorporation & Section 8 Licence",
    docType: "Certificate of Incorporation" as const,
    financialYear: "FY 2022-23",
    registrationNumber: "U85310DL2022NPL406323 (Licence 139532)",
    fileUrl: "#statutory-coi",
    description:
      "Incorporated under Section 8 of the Companies Act, 2013 on 31 October 2022 as a non-profit company limited by shares.",
    publishedDate: "31 Oct 2022",
  },
  {
    title: "NITI Aayog — NGO Darpan Registration",
    docType: "NGO Darpan Profile" as const,
    financialYear: "Active",
    registrationNumber: "DL/2023/0346354",
    fileUrl: "#statutory-darpan",
    description:
      "Verified NITI Aayog NGO Darpan profile covering Delhi, Bharatpur (Rajasthan), and Ghaziabad (Uttar Pradesh).",
    publishedDate: "22 May 2023",
  },
];

export const DEFAULT_MEDIA_ITEMS = [
  {
    title: "Foundational Literacy Batch — Old Mustafabad",
    caption: "Students practicing reading and numeracy at our East Delhi learning hub.",
    category: "Education & Literacy" as const,
    mediaType: "image" as const,
    cloudinaryUrl:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80",
    publicId: "seed/education-1",
    location: "Old Mustafabad, East Delhi",
  },
  {
    title: "Women's Skill & Tailoring Workshop",
    caption: "Vocational training aimed at empowering women from weaker sections of society.",
    category: "Vocational Training" as const,
    mediaType: "image" as const,
    cloudinaryUrl:
      "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1000&q=80",
    publicId: "seed/vocational-1",
    location: "Karawal Nagar, East Delhi",
  },
  {
    title: "Community Ration Distribution Drive",
    caption: "Monthly dry-ration kits prepared by local volunteers for vulnerable households.",
    category: "Ration & Relief" as const,
    mediaType: "image" as const,
    cloudinaryUrl:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=80",
    publicId: "seed/ration-1",
    location: "Ghaziabad & East Delhi",
  },
  {
    title: "Neighborhood Health Checkup Camp",
    caption: "Free primary medical consultation and essential medicine distribution.",
    category: "Medical Aid" as const,
    mediaType: "image" as const,
    cloudinaryUrl:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80",
    publicId: "seed/medical-1",
    location: "Bharatpur & East Delhi",
  },
];

let seededInProcess = false;

export async function ensureSeeded(): Promise<boolean> {
  try {
    await connectDB();
    if (seededInProcess) return true;

    const adminCount = await AdminUser.countDocuments();
    if (adminCount === 0) {
      const email = process.env.ADMIN_EMAIL || "Admin";
      const password = process.env.ADMIN_PASSWORD || "Maryam786@@";
      const passwordHash = await bcrypt.hash(password, 10);
      await AdminUser.create({
        name: "Mohammad Shuaib",
        email,
        passwordHash,
        role: "superadmin",
      });
    }

    const programCount = await Program.countDocuments();
    if (programCount === 0) {
      await Program.insertMany(DEFAULT_PROGRAMS);
    }

    const docCount = await TransparencyDoc.countDocuments();
    if (docCount === 0) {
      await TransparencyDoc.insertMany(DEFAULT_TRANSPARENCY_DOCS);
    }

    const mediaCount = await MediaItem.countDocuments();
    if (mediaCount === 0) {
      await MediaItem.insertMany(DEFAULT_MEDIA_ITEMS);
    }

    seededInProcess = true;
    return true;
  } catch (err) {
    console.warn("[Seed] MongoDB not reachable, using fallback data:", (err as Error).message);
    return false;
  }
}
