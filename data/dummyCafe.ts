import { CafeProfile } from "@/types/cafe";

export const dummyCafeProfile: CafeProfile = {
  name: "Aurora Cafe & Kitchen",
  address: "Jl. Melati No. 27, Yogyakarta",
  phone: "0274-778899",
  email: "hello@auroracafe.id",
  operationalHours: "08.00 - 22.00 WIB",
  logo: "https://placehold.co/600x400/F5F0E8/7BA8C7?text=Aurora+Cafe",
  documents: [
    {
      id: "doc-1",
      name: "Nomor Induk Berusaha",
      type: "NIB",
      fileUrl: "https://placehold.co/900x1200/F5F0E8/7BA8C7?text=NIB+Document"
    },
    {
      id: "doc-2",
      name: "Dokumen NPWP",
      type: "NPWP",
      fileUrl: "https://placehold.co/900x1200/F5F0E8/A8C7A8?text=NPWP+Document"
    },
    {
      id: "doc-3",
      name: "Izin Usaha",
      type: "Izin Usaha",
      fileUrl: "https://placehold.co/900x1200/F5F0E8/C9B6E5?text=Izin+Usaha"
    }
  ]
};
