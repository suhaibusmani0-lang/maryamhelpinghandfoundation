"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard,
  FolderKanban,
  ImagePlus,
  IndianRupee,
  FileText,
  MessageSquare,
  LogOut,
  Plus,
  Trash2,
  Pencil,
  X,
  ExternalLink,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

type TabKey =
  | "overview"
  | "programs"
  | "media"
  | "donations"
  | "transparency"
  | "inquiries";

interface ServiceHealth {
  mongodb: boolean;
  cloudinary: boolean;
  cashfree: boolean;
  cashfreeEnv: string;
  smtp: boolean;
}

interface ProgramItem {
  _id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  description: string;
  location: string;
  beneficiariesCount: number;
  targetAmount: number;
  raisedAmount: number;
  coverImage: string;
  galleryMedia?: {
    url: string;
    type: "image" | "video";
    caption?: string;
    publicId?: string;
  }[];
  featured: boolean;
}

interface MediaRecord {
  _id: string;
  title: string;
  caption?: string;
  category: string;
  mediaType: "image" | "video";
  cloudinaryUrl: string;
  location?: string;
  publicId?: string;
}

interface DonationRecord {
  _id: string;
  orderId: string;
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  donorPan?: string;
  amount: number;
  programTitle: string;
  status: string;
  receiptNumber?: string;
  createdAt: string;
}

interface TransparencyRecord {
  _id: string;
  title: string;
  docType: string;
  financialYear: string;
  registrationNumber?: string;
  fileUrl: string;
  publishedDate: string;
}

interface InquiryRecord {
  _id: string;
  name: string;
  email: string;
  phone: string;
  type: string;
  subject: string;
  message: string;
  organization?: string;
  status: "new" | "reviewed" | "resolved";
  createdAt: string;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [authChecked, setAuthChecked] = useState(false);
  const [adminName, setAdminName] = useState("Admin");
  const [activeTab, setActiveTab] = useState<TabKey>("overview");

  const [health, setHealth] = useState<ServiceHealth | null>(null);
  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [media, setMedia] = useState<MediaRecord[]>([]);
  const [donations, setDonations] = useState<DonationRecord[]>([]);
  const [donationStats, setDonationStats] = useState({
    totalPaid: 0,
    paidCount: 0,
    pendingCount: 0,
  });
  const [docs, setDocs] = useState<TransparencyRecord[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [toast, setToast] = useState("");

  // Program Form
  const [editingProgramId, setEditingProgramId] = useState<string | null>(null);
  const [pTitle, setPTitle] = useState("");
  const [pCategory, setPCategory] = useState("Education & Literacy");
  const [pLocation, setPLocation] = useState("Old Mustafabad, East Delhi");
  const [pTarget, setPTarget] = useState("500000");
  const [pBeneficiaries, setPBeneficiaries] = useState("200");
  const [pSummary, setPSummary] = useState("");
  const [pDescription, setPDescription] = useState("");
  const [pMediaType, setPMediaType] = useState<"image" | "video">("image");
  const [pCoverImage, setPCoverImage] = useState("");
  const [pVideoUrl, setPVideoUrl] = useState("");
  const [pGalleryMedia, setPGalleryMedia] = useState<
    { url: string; type: "image" | "video"; caption?: string; publicId?: string }[]
  >([]);
  const [pFile, setPFile] = useState<File | null>(null);
  const [pUploading, setPUploading] = useState(false);
  const [pUploadError, setPUploadError] = useState("");

  // Media Form
  const [editingMediaId, setEditingMediaId] = useState<string | null>(null);
  const [mTitle, setMTitle] = useState("");
  const [mCaption, setMCaption] = useState("");
  const [mCategory, setMCategory] = useState("Education & Literacy");
  const [mLocation, setMLocation] = useState("Old Mustafabad, East Delhi");
  const [mType, setMType] = useState<"image" | "video">("image");
  const [mUrl, setMUrl] = useState("");
  const [mPublicId, setMPublicId] = useState("");
  const [mBatchItems, setMBatchItems] = useState<
    { url: string; publicId: string; type: "image" | "video" }[]
  >([]);
  const [mFile, setMFile] = useState<File | null>(null);
  const [mUploading, setMUploading] = useState(false);
  const [mUploadError, setMUploadError] = useState("");

  // Transparency Form
  const [dTitle, setDTitle] = useState("");
  const [dType, setDType] = useState("Annual Audit Report");
  const [dFY, setDFY] = useState("FY 2025-26");
  const [dRegNo, setDRegNo] = useState("");
  const [dDesc, setDDesc] = useState("");
  const [dFileUrl, setDFileUrl] = useState("");
  const [dUploading, setDUploading] = useState(false);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 4000);
  }

  const loadAllData = useCallback(async () => {
    const [hRes, pRes, mRes, donRes, docRes, inqRes] = await Promise.all([
      fetch("/api/health").then((r) => r.json()).catch(() => null),
      fetch("/api/programs").then((r) => r.json()).catch(() => ({ programs: [] })),
      fetch("/api/media").then((r) => r.json()).catch(() => ({ media: [] })),
      fetch("/api/donations").then((r) => r.json()).catch(() => ({ donations: [] })),
      fetch("/api/transparency").then((r) => r.json()).catch(() => ({ docs: [] })),
      fetch("/api/inquiries").then((r) => r.json()).catch(() => ({ inquiries: [] })),
    ]);

    if (hRes?.services) setHealth(hRes.services);
    setPrograms(pRes?.programs || []);
    setMedia(mRes?.media || []);
    setDonations(donRes?.donations || []);
    if (donRes?.stats) setDonationStats(donRes.stats);
    setDocs(docRes?.docs || []);
    setInquiries(inqRes?.inquiries || []);
  }, []);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => {
        if (!r.ok) throw new Error("Not authenticated");
        return r.json();
      })
      .then((data) => {
        setAdminName(data.user?.name || "Admin");
        setAuthChecked(true);
        loadAllData();
      })
      .catch(() => {
        router.replace("/admin/login");
      });
  }, [router, loadAllData]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  }

  async function uploadToCloudinary(
    file: File,
    folder: string,
    resourceType: "image" | "video" | "raw" | "auto"
  ) {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);
    fd.append("resourceType", resourceType);

    const res = await fetch("/api/cloudinary/upload", {
      method: "POST",
      body: fd,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Cloudinary upload failed");
    return data as { url: string; publicId: string; resourceType: string };
  }

  function resetProgramForm() {
    setEditingProgramId(null);
    setPTitle("");
    setPCategory("Education & Literacy");
    setPLocation("Old Mustafabad, East Delhi");
    setPTarget("500000");
    setPBeneficiaries("200");
    setPSummary("");
    setPDescription("");
    setPMediaType("image");
    setPCoverImage("");
    setPVideoUrl("");
    setPGalleryMedia([]);
    setPFile(null);
    setPUploadError("");
  }

  function startEditProgram(p: ProgramItem) {
    setEditingProgramId(p._id);
    setPTitle(p.title);
    setPCategory(p.category);
    setPLocation(p.location);
    setPTarget(String(p.targetAmount || 500000));
    setPBeneficiaries(String(p.beneficiariesCount || 0));
    setPSummary(p.summary);
    setPDescription(p.description || p.summary);
    const firstVideo = p.galleryMedia?.find((g) => g.type === "video");
    setPMediaType(firstVideo ? "video" : "image");
    setPCoverImage(p.coverImage || "");
    setPVideoUrl(firstVideo?.url || "");
    setPGalleryMedia(p.galleryMedia || []);
    setPFile(null);
    setPUploadError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSaveProgram(e: React.FormEvent) {
    e.preventDefault();
    let finalCoverImage = pCoverImage;
    let finalVideoUrl = pVideoUrl;

    if (pFile && ((pMediaType === "image" && !finalCoverImage) || (pMediaType === "video" && !finalVideoUrl))) {
      setPUploading(true);
      setPUploadError("");
      try {
        const up = await uploadToCloudinary(pFile, "mhhf/programs", pMediaType);
        if (pMediaType === "video") {
          finalVideoUrl = up.url;
          setPVideoUrl(up.url);
          if (!finalCoverImage) {
            finalCoverImage = up.url.replace(/\.(mp4|mov|webm|mkv|avi)(\?.*)?$/i, ".jpg");
            setPCoverImage(finalCoverImage);
          }
        } else {
          finalCoverImage = up.url;
          setPCoverImage(up.url);
        }
      } catch (err) {
        const msg = (err as Error).message || "Cloudinary upload failed";
        setPUploadError(msg);
        showToast(`Upload error: ${msg}`);
        setPUploading(false);
        return;
      } finally {
        setPUploading(false);
      }
    }

    const mergedGallery = [...pGalleryMedia];
    if (finalVideoUrl && !mergedGallery.some((g) => g.url === finalVideoUrl)) {
      mergedGallery.push({ url: finalVideoUrl, type: "video", caption: pTitle });
    }

    const payload = {
      title: pTitle,
      category: pCategory,
      location: pLocation,
      targetAmount: Number(pTarget),
      beneficiariesCount: Number(pBeneficiaries),
      summary: pSummary,
      description: pDescription || pSummary,
      coverImage:
        finalCoverImage ||
        mergedGallery.find((g) => g.type === "image")?.url ||
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
      galleryMedia: mergedGallery,
      featured: true,
    };

    try {
      const url = editingProgramId
        ? `/api/programs/${editingProgramId}`
        : "/api/programs";
      const method = editingProgramId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      const wasEditing = Boolean(editingProgramId);
      resetProgramForm();
      showToast(wasEditing ? "Program updated!" : "Program published to MongoDB!");
      loadAllData();
    } catch (err) {
      showToast(`Error: ${(err as Error).message}`);
    }
  }

  async function handleDeleteProgram(id: string) {
    if (!confirm("Delete this program?")) return;
    await fetch(`/api/programs/${id}`, { method: "DELETE" });
    if (editingProgramId === id) resetProgramForm();
    showToast("Program deleted.");
    loadAllData();
  }

  function resetMediaForm() {
    setEditingMediaId(null);
    setMTitle("");
    setMCaption("");
    setMCategory("Education & Literacy");
    setMLocation("Old Mustafabad, East Delhi");
    setMType("image");
    setMUrl("");
    setMPublicId("");
    setMBatchItems([]);
    setMFile(null);
    setMUploadError("");
  }

  function startEditMedia(m: MediaRecord) {
    setEditingMediaId(m._id);
    setMTitle(m.title);
    setMCaption(m.caption || "");
    setMCategory(m.category);
    setMLocation(m.location || "Old Mustafabad, East Delhi");
    setMType(m.mediaType);
    setMUrl(m.cloudinaryUrl);
    setMPublicId(m.publicId || "");
    setMBatchItems([]);
    setMFile(null);
    setMUploadError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSaveMedia(e: React.FormEvent) {
    e.preventDefault();

    if (!editingMediaId && mBatchItems.length > 0) {
      try {
        for (let i = 0; i < mBatchItems.length; i++) {
          const item = mBatchItems[i];
          const res = await fetch("/api/media", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              title: mBatchItems.length > 1 ? `${mTitle} (${i + 1})` : mTitle,
              caption: mCaption,
              category: mCategory,
              location: mLocation,
              mediaType: item.type,
              cloudinaryUrl: item.url,
              publicId: item.publicId || `manual/${Date.now()}-${i}`,
            }),
          });
          if (!res.ok) throw new Error("Failed to save media");
        }
        const count = mBatchItems.length;
        resetMediaForm();
        showToast(`Published ${count} item${count > 1 ? "s" : ""} to Gallery!`);
        loadAllData();
      } catch (err) {
        showToast(`Error: ${(err as Error).message}`);
      }
      return;
    }

    let finalUrl = mUrl;
    let finalPublicId = mPublicId;

    if (!finalUrl && mFile) {
      setMUploading(true);
      setMUploadError("");
      try {
        const up = await uploadToCloudinary(mFile, "mhhf/gallery", mType);
        finalUrl = up.url;
        finalPublicId = up.publicId;
        setMUrl(up.url);
        setMPublicId(up.publicId);
      } catch (err) {
        const msg = (err as Error).message || "Cloudinary upload failed";
        setMUploadError(msg);
        showToast(`Upload error: ${msg}`);
        setMUploading(false);
        return;
      } finally {
        setMUploading(false);
      }
    }

    if (!finalUrl) {
      showToast("Please select a file to upload or paste a Cloudinary URL.");
      return;
    }
    try {
      const url = editingMediaId ? `/api/media/${editingMediaId}` : "/api/media";
      const method = editingMediaId ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: mTitle,
          caption: mCaption,
          category: mCategory,
          location: mLocation,
          mediaType: mType,
          cloudinaryUrl: finalUrl,
          publicId: finalPublicId || `manual/${Date.now()}`,
        }),
      });
      if (!res.ok) throw new Error("Failed to save media");
      const wasEditing = Boolean(editingMediaId);
      resetMediaForm();
      showToast(wasEditing ? "Media item updated!" : "Media item published to Gallery!");
      loadAllData();
    } catch (err) {
      showToast(`Error: ${(err as Error).message}`);
    }
  }

  async function handleDeleteMedia(id: string) {
    if (!confirm("Remove this media item?")) return;
    await fetch(`/api/media/${id}`, { method: "DELETE" });
    showToast("Media removed.");
    loadAllData();
  }

  async function handleCreateDoc(e: React.FormEvent) {
    e.preventDefault();
    try {
      const res = await fetch("/api/transparency", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: dTitle,
          docType: dType,
          financialYear: dFY,
          registrationNumber: dRegNo,
          description: dDesc,
          fileUrl: dFileUrl || "#verified",
          publishedDate: new Intl.DateTimeFormat("en-IN", {
            dateStyle: "medium",
          }).format(new Date()),
        }),
      });
      if (!res.ok) throw new Error("Failed to publish document");
      setDTitle("");
      setDRegNo("");
      setDDesc("");
      setDFileUrl("");
      showToast("Audit/Compliance document published!");
      loadAllData();
    } catch (err) {
      showToast(`Error: ${(err as Error).message}`);
    }
  }

  async function handleDeleteDoc(id: string) {
    if (!confirm("Delete this document?")) return;
    await fetch(`/api/transparency/${id}`, { method: "DELETE" });
    showToast("Document deleted.");
    loadAllData();
  }

  async function handleUpdateInquiryStatus(
    id: string,
    status: "new" | "reviewed" | "resolved"
  ) {
    await fetch(`/api/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    showToast(`Inquiry marked as ${status}.`);
    loadAllData();
  }

  if (!authChecked) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] flex items-center justify-center text-sm text-[#4A5960]">
        Verifying admin session...
      </div>
    );
  }

  const tabs: { id: TabKey; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "programs", label: "Programs", icon: <FolderKanban className="w-4 h-4" /> },
    { id: "media", label: "Cloudinary Media", icon: <ImagePlus className="w-4 h-4" /> },
    { id: "donations", label: "Donations & 80G", icon: <IndianRupee className="w-4 h-4" /> },
    { id: "transparency", label: "Audit & Docs", icon: <FileText className="w-4 h-4" /> },
    { id: "inquiries", label: "Inquiries", icon: <MessageSquare className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F5] flex flex-col">
      {/* Top Admin Header */}
      <header className="bg-[#0F1E25] text-white border-b border-[#1D323C] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              aria-label="Go to homepage"
              className="bg-white px-2.5 py-1 rounded inline-flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <Image
                src="/images/logo-green-yellow.png"
                alt="MHHF"
                width={104}
                height={36}
                className="object-contain h-8 w-auto"
              />
            </Link>
            <span className="text-xs font-mono text-[#E5A913] uppercase tracking-wider hidden sm:inline">
              Admin Control Panel
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="text-[#CBD5D9] hidden md:inline">
              Signed in as <strong className="text-white">{adminName}</strong>
            </span>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-[#E5A913] hover:underline"
            >
              View Site <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded text-white"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0F1E25] text-white text-xs font-medium px-4 py-3 rounded-lg shadow-xl border border-[#E5A913]/40">
          {toast}
        </div>
      )}

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 space-y-8">
        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 border-b border-[#E5E0D5] pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-md text-xs font-semibold transition-colors ${
                activeTab === tab.id
                  ? "bg-[#155E56] text-white"
                  : "bg-white text-[#0F1E25] border border-[#E5E0D5] hover:bg-[#F2EFE6]"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white rounded-xl border border-[#E5E0D5] p-5">
                <p className="text-xs text-[#4A5960]">Total Verified Donations</p>
                <p className="font-editorial text-3xl font-bold text-[#155E56] mt-1">
                  ₹{donationStats.totalPaid.toLocaleString("en-IN")}
                </p>
                <p className="text-xs text-[#4A5960] mt-1">
                  {donationStats.paidCount} 80G receipts issued
                </p>
              </div>
              <div className="bg-white rounded-xl border border-[#E5E0D5] p-5">
                <p className="text-xs text-[#4A5960]">Active Programs</p>
                <p className="font-editorial text-3xl font-bold text-[#0F1E25] mt-1">
                  {programs.length}
                </p>
                <p className="text-xs text-[#4A5960] mt-1">Delhi, UP & Rajasthan</p>
              </div>
              <div className="bg-white rounded-xl border border-[#E5E0D5] p-5">
                <p className="text-xs text-[#4A5960]">Cloudinary Media</p>
                <p className="font-editorial text-3xl font-bold text-[#0F1E25] mt-1">
                  {media.length}
                </p>
                <p className="text-xs text-[#4A5960] mt-1">Field photos & videos</p>
              </div>
              <div className="bg-white rounded-xl border border-[#E5E0D5] p-5">
                <p className="text-xs text-[#4A5960]">Open Inquiries</p>
                <p className="font-editorial text-3xl font-bold text-[#0F1E25] mt-1">
                  {inquiries.filter((i) => i.status === "new").length}
                </p>
                <p className="text-xs text-[#4A5960] mt-1">
                  {inquiries.length} total messages
                </p>
              </div>
            </div>

            {/* Integration Health */}
            <div className="bg-white rounded-xl border border-[#E5E0D5] p-6 space-y-4">
              <h2 className="font-editorial text-xl font-semibold text-[#0F1E25]">
                Connected Services Status (.env.local)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                {[
                  {
                    name: "MongoDB Database",
                    ok: health?.mongodb,
                    hint: "Set MONGODB_URI",
                  },
                  {
                    name: "Cloudinary Media",
                    ok: health?.cloudinary,
                    hint: "Set CLOUDINARY_* keys",
                  },
                  {
                    name: `Cashfree (${health?.cashfreeEnv || "SANDBOX"})`,
                    ok: health?.cashfree,
                    hint: "Set CASHFREE_APP_ID & SECRET",
                  },
                  {
                    name: "80G Email (SMTP)",
                    ok: health?.smtp,
                    hint: "Set SMTP_HOST/USER/PASS",
                  },
                ].map((svc) => (
                  <div
                    key={svc.name}
                    className="p-4 rounded-lg border border-[#E5E0D5] bg-[#FAF9F5] flex items-start gap-2.5"
                  >
                    {svc.ok ? (
                      <CheckCircle2 className="w-4 h-4 text-[#155E56] shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-[#E5A913] shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="font-semibold text-[#0F1E25]">{svc.name}</p>
                      <p className="text-[#4A5960] mt-0.5">
                        {svc.ok ? "Connected & Active" : svc.hint}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PROGRAMS TAB */}
        {activeTab === "programs" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSaveProgram}
              className="lg:col-span-5 bg-white rounded-xl border border-[#E5E0D5] p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-editorial text-xl font-semibold text-[#0F1E25] flex items-center gap-2">
                  {editingProgramId ? (
                    <Pencil className="w-5 h-5 text-[#155E56]" />
                  ) : (
                    <Plus className="w-5 h-5 text-[#155E56]" />
                  )}
                  {editingProgramId ? "Edit Program" : "Add New Program"}
                </h2>
                {editingProgramId && (
                  <button
                    type="button"
                    onClick={resetProgramForm}
                    className="inline-flex items-center gap-1 text-xs text-[#4A5960] hover:text-[#0F1E25] px-2 py-1 rounded border border-[#D8D2C5]"
                  >
                    <X className="w-3.5 h-3.5" />
                    Cancel
                  </button>
                )}
              </div>
              <input
                type="text"
                required
                placeholder="Program Title"
                value={pTitle}
                onChange={(e) => setPTitle(e.target.value)}
                className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={pCategory}
                  onChange={(e) => setPCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-sm"
                >
                  <option>Education & Literacy</option>
                  <option>Vocational Training</option>
                  <option>Ration & Relief</option>
                  <option>Medical Aid</option>
                  <option>Women Empowerment</option>
                  <option>Youth & Sports</option>
                </select>
                <input
                  type="text"
                  required
                  placeholder="Location"
                  value={pLocation}
                  onChange={(e) => setPLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  required
                  placeholder="Target Amount (₹)"
                  value={pTarget}
                  onChange={(e) => setPTarget(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-sm"
                />
                <input
                  type="number"
                  required
                  placeholder="Beneficiaries"
                  value={pBeneficiaries}
                  onChange={(e) => setPBeneficiaries(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-sm"
                />
              </div>
              <textarea
                rows={2}
                required
                placeholder="Short Summary"
                value={pSummary}
                onChange={(e) => setPSummary(e.target.value)}
                className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-sm"
              />
              <textarea
                rows={3}
                placeholder="Full Description"
                value={pDescription}
                onChange={(e) => setPDescription(e.target.value)}
                className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-sm"
              />
              <div className="space-y-2.5">
                <label className="block text-xs font-medium text-[#4A5960]">
                  Program Media — Upload Image or Video
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(["image", "video"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setPMediaType(t)}
                      className={`py-2 rounded text-xs font-semibold capitalize border ${
                        pMediaType === t
                          ? "bg-[#155E56] text-white border-[#155E56]"
                          : "bg-[#FAF9F5] border-[#D8D2C5]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <input
                  type="file"
                  multiple
                  accept={pMediaType === "video" ? "video/*" : "image/*"}
                  onChange={async (e) => {
                    const files = Array.from(e.target.files || []);
                    if (files.length === 0) return;
                    setPFile(files[0]);
                    setPUploadError("");
                    setPUploading(true);
                    try {
                      const uploaded: {
                        url: string;
                        type: "image" | "video";
                        caption?: string;
                        publicId?: string;
                      }[] = [];
                      for (const file of files) {
                        const up = await uploadToCloudinary(file, "mhhf/programs", pMediaType);
                        uploaded.push({
                          url: up.url,
                          type: pMediaType,
                          publicId: up.publicId,
                        });
                      }
                      setPGalleryMedia((prev) => [...prev, ...uploaded]);
                      const first = uploaded[0];
                      if (first) {
                        if (pMediaType === "video") {
                          setPVideoUrl(first.url);
                          if (!pCoverImage) {
                            setPCoverImage(
                              first.url.replace(/\.(mp4|mov|webm|mkv|avi)(\?.*)?$/i, ".jpg")
                            );
                          }
                        } else if (!pCoverImage) {
                          setPCoverImage(first.url);
                        }
                      }
                      showToast(
                        `${uploaded.length} ${pMediaType}${uploaded.length > 1 ? "s" : ""} uploaded to Cloudinary!`
                      );
                    } catch (err) {
                      const msg = (err as Error).message;
                      setPUploadError(msg);
                      showToast(msg);
                    } finally {
                      setPUploading(false);
                    }
                  }}
                  className="w-full text-xs border border-dashed border-[#D8D2C5] p-3 rounded-md bg-[#FAF9F5]"
                />
                {pGalleryMedia.length > 0 && (
                  <div className="grid grid-cols-3 gap-2">
                    {pGalleryMedia.map((item, idx) => (
                      <div
                        key={`${item.url}-${idx}`}
                        className="relative rounded-lg overflow-hidden border border-[#E5E0D5] bg-black/5 h-20"
                      >
                        {item.type === "video" ? (
                          <video src={item.url} className="w-full h-full object-cover bg-black" />
                        ) : (
                          <img src={item.url} alt="" className="w-full h-full object-cover" />
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setPGalleryMedia((prev) => prev.filter((_, i) => i !== idx))
                          }
                          className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-0.5 hover:bg-red-600"
                          title="Remove"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                {pUploadError && (
                  <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded px-2.5 py-1.5">
                    {pUploadError}
                  </p>
                )}
                {(pMediaType === "video" ? pVideoUrl : pCoverImage) && (
                  <div className="rounded-lg overflow-hidden border border-[#E5E0D5] bg-black/5">
                    {pMediaType === "video" && pVideoUrl ? (
                      <video src={pVideoUrl} controls className="w-full h-36 object-cover bg-black" />
                    ) : (
                      <img src={pCoverImage} alt="Preview" className="w-full h-36 object-cover" />
                    )}
                  </div>
                )}
                <input
                  type="url"
                  placeholder={
                    pMediaType === "video"
                      ? "Video URL (auto-filled after upload)"
                      : "Cover Image URL (auto-filled after upload)"
                  }
                  value={pMediaType === "video" ? pVideoUrl : pCoverImage}
                  onChange={(e) =>
                    pMediaType === "video"
                      ? setPVideoUrl(e.target.value)
                      : setPCoverImage(e.target.value)
                  }
                  className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-xs"
                />
              </div>
              <button
                type="submit"
                disabled={pUploading}
                className="w-full bg-[#155E56] hover:bg-[#0F4741] text-white font-semibold py-2.5 rounded-md text-sm"
              >
                {pUploading
                  ? "Uploading..."
                  : editingProgramId
                    ? "Update Program"
                    : "Publish Program"}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {programs.map((p) => (
                <div
                  key={p._id}
                  className="bg-white rounded-xl border border-[#E5E0D5] p-4 flex items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono text-[#155E56]">
                      {p.category} · {p.location}
                    </span>
                    <h3 className="font-semibold text-base text-[#0F1E25]">
                      {p.title}
                    </h3>
                    <p className="text-xs text-[#4A5960]">
                      Raised ₹{(p.raisedAmount || 0).toLocaleString("en-IN")} / ₹
                      {(p.targetAmount || 0).toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditProgram(p)}
                      className="p-2 text-[#155E56] hover:bg-[#155E56]/10 rounded"
                      title="Edit Program"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProgram(p._id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                      title="Delete Program"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CLOUDINARY MEDIA STUDIO TAB */}
        {activeTab === "media" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSaveMedia}
              className="lg:col-span-5 bg-white rounded-xl border border-[#E5E0D5] p-6 space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-editorial text-xl font-semibold text-[#0F1E25] flex items-center gap-2">
                  <UploadCloud className="w-5 h-5 text-[#155E56]" />
                  {editingMediaId ? "Edit Gallery Media" : "Upload Photo or Video (Cloudinary)"}
                </h2>
                {editingMediaId && (
                  <button
                    type="button"
                    onClick={resetMediaForm}
                    className="inline-flex items-center gap-1 text-xs text-[#4A5960] hover:text-[#0F1E25] px-2 py-1 rounded border border-[#D8D2C5]"
                  >
                    <X className="w-3.5 h-3.5" />
                    Cancel
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {(["image", "video"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setMType(t)}
                    className={`py-2 rounded text-xs font-semibold capitalize border ${
                      mType === t
                        ? "bg-[#155E56] text-white border-[#155E56]"
                        : "bg-[#FAF9F5] border-[#D8D2C5]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <input
                type="file"
                multiple={!editingMediaId}
                accept={mType === "video" ? "video/*" : "image/*"}
                onChange={async (e) => {
                  const files = Array.from(e.target.files || []);
                  if (files.length === 0) return;
                  setMFile(files[0]);
                  setMUploadError("");
                  setMUploading(true);
                  try {
                    const uploaded: {
                      url: string;
                      publicId: string;
                      type: "image" | "video";
                    }[] = [];
                    for (const file of files) {
                      const up = await uploadToCloudinary(file, "mhhf/gallery", mType);
                      uploaded.push({
                        url: up.url,
                        publicId: up.publicId,
                        type: mType,
                      });
                    }
                    if (!editingMediaId) {
                      setMBatchItems((prev) => [...prev, ...uploaded]);
                    }
                    if (uploaded[0]) {
                      setMUrl(uploaded[0].url);
                      setMPublicId(uploaded[0].publicId);
                    }
                    showToast(
                      `${uploaded.length} ${mType}${uploaded.length > 1 ? "s" : ""} uploaded to Cloudinary!`
                    );
                  } catch (err) {
                    const msg = (err as Error).message;
                    setMUploadError(msg);
                    showToast(msg);
                  } finally {
                    setMUploading(false);
                  }
                }}
                className="w-full text-xs border border-dashed border-[#D8D2C5] p-3 rounded-md bg-[#FAF9F5]"
              />
              {mBatchItems.length > 0 && !editingMediaId && (
                <div className="grid grid-cols-3 gap-2">
                  {mBatchItems.map((item, idx) => (
                    <div
                      key={`${item.url}-${idx}`}
                      className="relative rounded-lg overflow-hidden border border-[#E5E0D5] bg-black/5 h-20"
                    >
                      {item.type === "video" ? (
                        <video src={item.url} className="w-full h-full object-cover bg-black" />
                      ) : (
                        <img src={item.url} alt="" className="w-full h-full object-cover" />
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          setMBatchItems((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-0.5 hover:bg-red-600"
                        title="Remove"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {mUploadError && (
                <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded px-2.5 py-1.5">
                  {mUploadError}
                </p>
              )}

              <input
                type="url"
                placeholder="Cloudinary Secure URL"
                value={mUrl}
                onChange={(e) => setMUrl(e.target.value)}
                className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-xs"
              />
              <input
                type="text"
                required
                placeholder="Title (e.g., Ration Drive Mustafabad)"
                value={mTitle}
                onChange={(e) => setMTitle(e.target.value)}
                className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-sm"
              />
              <select
                value={mCategory}
                onChange={(e) => setMCategory(e.target.value)}
                className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-sm"
              >
                <option>Education & Literacy</option>
                <option>Vocational Training</option>
                <option>Ration & Relief</option>
                <option>Medical Aid</option>
                <option>Women Empowerment</option>
                <option>Community Events</option>
              </select>
              <input
                type="text"
                placeholder="Location"
                value={mLocation}
                onChange={(e) => setMLocation(e.target.value)}
                className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-sm"
              />
              <textarea
                rows={2}
                placeholder="Caption"
                value={mCaption}
                onChange={(e) => setMCaption(e.target.value)}
                className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-sm"
              />
              <button
                type="submit"
                disabled={mUploading}
                className="w-full bg-[#155E56] hover:bg-[#0F4741] text-white font-semibold py-2.5 rounded-md text-sm"
              >
                {mUploading
                  ? "Uploading to Cloudinary..."
                  : editingMediaId
                    ? "Update Media Item"
                    : "Publish to Field Gallery"}
              </button>
            </form>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {media.map((m) => (
                <div
                  key={m._id}
                  className="bg-white rounded-xl border border-[#E5E0D5] overflow-hidden flex flex-col justify-between"
                >
                  <div className="relative h-40 bg-black">
                    {m.mediaType === "video" ? (
                      <video
                        src={m.cloudinaryUrl}
                        controls
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src={m.cloudinaryUrl}
                        alt={m.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <div className="p-3.5 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-sm text-[#0F1E25] line-clamp-1">
                        {m.title}
                      </p>
                      <p className="text-[11px] text-[#4A5960]">{m.category}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEditMedia(m)}
                        className="p-1.5 text-[#155E56] hover:bg-[#155E56]/10 rounded"
                        title="Edit Media"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteMedia(m._id)}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                        title="Delete Media"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DONATIONS & 80G TAB */}
        {activeTab === "donations" && (
          <div className="bg-white rounded-xl border border-[#E5E0D5] overflow-hidden">
            <div className="p-5 border-b border-[#E5E0D5] flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-editorial text-xl font-semibold text-[#0F1E25]">
                  Cashfree Donations & 80G Ledger
                </h2>
                <p className="text-xs text-[#4A5960]">
                  Verified transactions automatically receive sequential 80G
                  receipt numbers.
                </p>
              </div>
              <span className="font-mono text-sm font-bold text-[#155E56]">
                Total Paid: ₹{donationStats.totalPaid.toLocaleString("en-IN")}
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F2EFE6] font-mono uppercase text-[#0F1E25]">
                  <tr>
                    <th className="px-4 py-3">Donor</th>
                    <th className="px-4 py-3">PAN</th>
                    <th className="px-4 py-3">Program</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">80G Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E0D5]">
                  {donations.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-[#4A5960]">
                        No donations recorded in MongoDB yet.
                      </td>
                    </tr>
                  ) : (
                    donations.map((d) => (
                      <tr key={d._id}>
                        <td className="px-4 py-3">
                          <p className="font-semibold text-[#0F1E25]">{d.donorName}</p>
                          <p className="text-[#4A5960]">{d.donorEmail}</p>
                        </td>
                        <td className="px-4 py-3 font-mono">{d.donorPan || "—"}</td>
                        <td className="px-4 py-3">{d.programTitle}</td>
                        <td className="px-4 py-3 font-semibold">
                          ₹{d.amount.toLocaleString("en-IN")}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-2 py-0.5 rounded font-mono ${
                              d.status === "PAID"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-amber-100 text-amber-800"
                            }`}
                          >
                            {d.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono">
                          {d.status === "PAID" ? (
                            <Link
                              href={`/donate/receipt/${d.orderId}`}
                              target="_blank"
                              className="text-[#155E56] hover:underline font-semibold"
                            >
                              {d.receiptNumber || "View 80G"}
                            </Link>
                          ) : (
                            "—"
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TRANSPARENCY & AUDIT DOCS TAB */}
        {activeTab === "transparency" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleCreateDoc}
              className="lg:col-span-5 bg-white rounded-xl border border-[#E5E0D5] p-6 space-y-4"
            >
              <h2 className="font-editorial text-xl font-semibold text-[#0F1E25]">
                Publish Audit / Statutory PDF
              </h2>
              <input
                type="text"
                required
                placeholder="Document Title (e.g., Audited Balance Sheet FY 2025-26)"
                value={dTitle}
                onChange={(e) => setDTitle(e.target.value)}
                className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={dType}
                  onChange={(e) => setDType(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-sm"
                >
                  <option>Annual Audit Report</option>
                  <option>Annual Impact Report</option>
                  <option>12A Registration</option>
                  <option>80G Approval</option>
                  <option>CSR-1 Certificate</option>
                  <option>Certificate of Incorporation</option>
                </select>
                <input
                  type="text"
                  required
                  placeholder="Financial Year"
                  value={dFY}
                  onChange={(e) => setDFY(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-sm"
                />
              </div>
              <input
                type="text"
                placeholder="Registration / Ref Number"
                value={dRegNo}
                onChange={(e) => setDRegNo(e.target.value)}
                className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-sm"
              />
              <textarea
                rows={2}
                required
                placeholder="Short Description"
                value={dDesc}
                onChange={(e) => setDDesc(e.target.value)}
                className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-sm"
              />
              <div className="space-y-1.5">
                <label className="block text-xs text-[#4A5960]">
                  Upload PDF to Cloudinary
                </label>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    setDUploading(true);
                    try {
                      const up = await uploadToCloudinary(file, "mhhf/docs", "raw");
                      setDFileUrl(up.url);
                      showToast("PDF uploaded to Cloudinary!");
                    } catch (err) {
                      showToast((err as Error).message);
                    } finally {
                      setDUploading(false);
                    }
                  }}
                  className="text-xs"
                />
                <input
                  type="text"
                  placeholder="PDF URL"
                  value={dFileUrl}
                  onChange={(e) => setDFileUrl(e.target.value)}
                  className="w-full px-3 py-2 rounded border border-[#D8D2C5] text-xs"
                />
              </div>
              <button
                type="submit"
                disabled={dUploading}
                className="w-full bg-[#155E56] hover:bg-[#0F4741] text-white font-semibold py-2.5 rounded-md text-sm"
              >
                {dUploading ? "Uploading PDF..." : "Publish Document"}
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {docs.map((doc) => (
                <div
                  key={doc._id}
                  className="bg-white rounded-xl border border-[#E5E0D5] p-4 flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="text-[11px] font-mono text-[#155E56]">
                      {doc.docType} · {doc.financialYear}
                    </span>
                    <h3 className="font-semibold text-sm text-[#0F1E25]">
                      {doc.title}
                    </h3>
                    <p className="text-xs text-[#4A5960]">{doc.registrationNumber}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteDoc(doc._id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* INQUIRIES TAB */}
        {activeTab === "inquiries" && (
          <div className="space-y-4">
            {inquiries.length === 0 ? (
              <div className="bg-white rounded-xl border border-[#E5E0D5] p-10 text-center text-sm text-[#4A5960]">
                No inquiries received yet.
              </div>
            ) : (
              inquiries.map((inq) => (
                <div
                  key={inq._id}
                  className="bg-white rounded-xl border border-[#E5E0D5] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono uppercase bg-[#F2EFE6] px-2 py-0.5 rounded">
                        {inq.type}
                      </span>
                      <span className="font-semibold text-sm text-[#0F1E25]">
                        {inq.subject}
                      </span>
                    </div>
                    <p className="text-xs text-[#4A5960]">
                      From: <strong>{inq.name}</strong> ({inq.email} · {inq.phone})
                      {inq.organization ? ` — ${inq.organization}` : ""}
                    </p>
                    <p className="text-sm text-[#0F1E25] pt-1">{inq.message}</p>
                  </div>

                  <select
                    value={inq.status}
                    onChange={(e) =>
                      handleUpdateInquiryStatus(
                        inq._id,
                        e.target.value as "new" | "reviewed" | "resolved"
                      )
                    }
                    className="px-3 py-1.5 rounded border border-[#D8D2C5] text-xs font-semibold bg-[#FAF9F5] shrink-0"
                  >
                    <option value="new">New</option>
                    <option value="reviewed">Reviewed</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
