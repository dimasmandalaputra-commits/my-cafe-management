"use client";

import { useEffect, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Download, LogOut, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassInput } from "@/components/ui/GlassInput";
import { GlassModal } from "@/components/ui/GlassModal";
import { UploadImage } from "@/components/ui/UploadImage";
import { dummyCafeProfile } from "@/data/dummyCafe";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { storageKeys } from "@/lib/storageKeys";
import { SettingsFormValues, settingsSchema } from "@/lib/validations";

const documentSchema = z.object({
  name: z.string().min(2),
  type: z.enum(["NIB", "NPWP", "Izin Usaha"]),
  fileUrl: z.string().min(1, "Dokumen wajib diunggah")
});

type DocumentFormValues = z.infer<typeof documentSchema>;

export default function SettingsPage() {
  const router = useRouter();
  const settingsState = useLocalStorage(storageKeys.settings, dummyCafeProfile);
  const [openDocModal, setOpenDocModal] = useState(false);

  const profileForm = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      name: "",
      address: "",
      phone: "",
      email: "",
      operationalHours: "",
      logo: ""
    }
  });

  const documentForm = useForm<DocumentFormValues>({
    resolver: zodResolver(documentSchema),
    defaultValues: {
      name: "",
      type: "NIB",
      fileUrl: ""
    }
  });

  useEffect(() => {
    if (!settingsState.isLoaded) {
      return;
    }
    profileForm.reset({
      name: settingsState.value.name,
      address: settingsState.value.address,
      phone: settingsState.value.phone,
      email: settingsState.value.email,
      operationalHours: settingsState.value.operationalHours,
      logo: settingsState.value.logo
    });
  }, [profileForm, settingsState.isLoaded, settingsState.value]);

  if (!settingsState.isLoaded) {
    return <GlassCard title="Memuat Settings">Menyiapkan pengaturan cafe...</GlassCard>;
  }

  const handleProfileSubmit = (values: SettingsFormValues) => {
    settingsState.setValue((current) => ({
      ...current,
      ...values
    }));
  };

  const handleDocumentSubmit = (values: DocumentFormValues) => {
    settingsState.setValue((current) => ({
      ...current,
      documents: [
        {
          id: `doc-${Date.now()}`,
          ...values
        },
        ...current.documents
      ]
    }));
    documentForm.reset({
      name: "",
      type: "NIB",
      fileUrl: ""
    });
    setOpenDocModal(false);
  };

  const handleLogout = () => {
    window.localStorage.removeItem(storageKeys.auth);
    router.push("/login");
  };

  return (
    <div className="space-y-6">
      <GlassCard
        title="Identitas Cafe"
        description="Kelola profil cafe, logo, kontak, dan jam operasional."
        action={
          <GlassButton variant="ghost" onClick={handleLogout}>
            <LogOut className="h-4 w-4" />
            Logout Demo
          </GlassButton>
        }
      >
        <form className="space-y-5" onSubmit={profileForm.handleSubmit(handleProfileSubmit)}>
          <div className="grid gap-4 md:grid-cols-2">
            <GlassInput label="Nama Cafe" error={profileForm.formState.errors.name?.message} {...profileForm.register("name")} />
            <GlassInput label="Telepon" error={profileForm.formState.errors.phone?.message} {...profileForm.register("phone")} />
            <GlassInput label="Email" type="email" error={profileForm.formState.errors.email?.message} {...profileForm.register("email")} />
            <GlassInput label="Jam Operasional" error={profileForm.formState.errors.operationalHours?.message} {...profileForm.register("operationalHours")} />
          </div>
          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-700">Alamat</span>
            <textarea className="glass-input min-h-[120px]" {...profileForm.register("address")} />
          </label>

          <Controller
            control={profileForm.control}
            name="logo"
            render={({ field }) => (
              <UploadImage value={field.value} onChange={field.onChange} label="Logo Cafe" hint="Gunakan PNG/JPG agar preview tampak jelas." />
            )}
          />

          <div className="flex justify-end">
            <GlassButton type="submit">Simpan Pengaturan</GlassButton>
          </div>
        </form>
      </GlassCard>

      <div className="grid gap-4 xl:grid-cols-[0.8fr,1.2fr]">
        <GlassCard title="Preview Profil" description="Ringkasan identitas yang sedang aktif.">
          <div className="space-y-4">
            <img src={settingsState.value.logo} alt={settingsState.value.name} className="h-52 w-full rounded-2xl object-cover" />
            <div>
              <h2 className="font-poppins text-2xl font-bold text-slate-800">{settingsState.value.name}</h2>
              <p className="mt-2 text-sm text-slate-500">{settingsState.value.address}</p>
              <p className="mt-2 text-sm text-slate-500">{settingsState.value.phone}</p>
              <p className="text-sm text-slate-500">{settingsState.value.email}</p>
              <p className="text-sm text-slate-500">{settingsState.value.operationalHours}</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard
          title="Dokumen Legal"
          description="Unggah, preview, dan download dokumen seperti NIB, NPWP, dan izin usaha."
          action={
            <GlassButton onClick={() => setOpenDocModal(true)}>
              <Plus className="h-4 w-4" />
              Tambah Dokumen
            </GlassButton>
          }
        >
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {settingsState.value.documents.map((document) => (
              <div key={document.id} className="glass-card p-4">
                <img src={document.fileUrl} alt={document.name} className="h-44 w-full rounded-2xl object-cover" />
                <h3 className="mt-4 font-semibold text-slate-700">{document.name}</h3>
                <p className="text-sm text-slate-500">{document.type}</p>
                <div className="mt-4 flex gap-2">
                  <a
                    href={document.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-button flex flex-1 items-center justify-center gap-2 bg-white/20 px-4 py-3 text-sm font-medium text-slate-700 hover:bg-white/35"
                  >
                    Preview
                  </a>
                  <a
                    href={document.fileUrl}
                    download={`${document.type}.png`}
                    className="glass-button flex flex-1 items-center justify-center gap-2 bg-pastel-green/60 px-4 py-3 text-sm font-medium text-slate-800 hover:bg-pastel-green/70"
                  >
                    <Download className="h-4 w-4" />
                    Download
                  </a>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <GlassModal
        open={openDocModal}
        onClose={() => setOpenDocModal(false)}
        title="Tambah Dokumen"
        description="Unggah salinan dokumen usaha dalam bentuk gambar untuk simulasi preview."
      >
        <form className="space-y-5" onSubmit={documentForm.handleSubmit(handleDocumentSubmit)}>
          <GlassInput label="Nama Dokumen" error={documentForm.formState.errors.name?.message} {...documentForm.register("name")} />
          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-700">Jenis Dokumen</span>
            <select className="glass-input" {...documentForm.register("type")}>
              <option value="NIB">NIB</option>
              <option value="NPWP">NPWP</option>
              <option value="Izin Usaha">Izin Usaha</option>
            </select>
          </label>
          <Controller
            control={documentForm.control}
            name="fileUrl"
            render={({ field }) => (
              <UploadImage value={field.value} onChange={field.onChange} label="File Dokumen" hint="Preview dan download akan memakai gambar yang diunggah ini." />
            )}
          />
          {documentForm.formState.errors.fileUrl?.message ? <span className="text-xs text-rose-500">{documentForm.formState.errors.fileUrl.message}</span> : null}
          <div className="flex justify-end gap-3">
            <GlassButton variant="ghost" onClick={() => setOpenDocModal(false)}>
              Batal
            </GlassButton>
            <GlassButton type="submit">Simpan Dokumen</GlassButton>
          </div>
        </form>
      </GlassModal>
    </div>
  );
}
