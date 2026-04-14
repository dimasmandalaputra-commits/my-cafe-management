"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassInput } from "@/components/ui/GlassInput";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { dummyCustomerReviews, dummyManagerReviews } from "@/data/dummyReviews";
import { dummyStaff } from "@/data/dummyStaff";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { formatDate } from "@/lib/formatDate";
import { storageKeys } from "@/lib/storageKeys";
import {
  CustomerReviewFormValues,
  ManagerReviewFormValues,
  customerReviewSchema,
  managerReviewSchema
} from "@/lib/validations";

export default function ReviewsPage() {
  const staffState = useLocalStorage(storageKeys.staff, dummyStaff);
  const customerState = useLocalStorage(storageKeys.customerReviews, dummyCustomerReviews);
  const managerState = useLocalStorage(storageKeys.managerReviews, dummyManagerReviews);
  const [tab, setTab] = useState<"customer" | "manager">("customer");

  const customerForm = useForm<CustomerReviewFormValues>({
    resolver: zodResolver(customerReviewSchema),
    defaultValues: {
      customerName: "",
      staffName: "",
      rating: 5,
      comment: ""
    }
  });

  const managerForm = useForm<ManagerReviewFormValues>({
    resolver: zodResolver(managerReviewSchema),
    defaultValues: {
      staffId: "",
      staffName: "",
      performance: 8,
      discipline: 8,
      note: ""
    }
  });

  if (!staffState.isLoaded || !customerState.isLoaded || !managerState.isLoaded) {
    return <GlassCard title="Memuat Penilaian">Menyiapkan data penilaian...</GlassCard>;
  }

  const staff = staffState.value;

  const submitCustomerReview = (values: CustomerReviewFormValues) => {
    customerState.setValue((current) => [
      {
        id: `cr-${Date.now()}`,
        date: new Date().toISOString(),
        ...values
      },
      ...current
    ]);
    customerForm.reset({
      customerName: "",
      staffName: "",
      rating: 5,
      comment: ""
    });
  };

  const submitManagerReview = (values: ManagerReviewFormValues) => {
    managerState.setValue((current) => [
      {
        id: `mr-${Date.now()}`,
        date: new Date().toISOString(),
        ...values
      },
      ...current
    ]);
    managerForm.reset({
      staffId: "",
      staffName: "",
      performance: 8,
      discipline: 8,
      note: ""
    });
  };

  return (
    <div className="space-y-6">
      <GlassCard title="Penilaian Staff" description="Gabungkan suara pelanggan dan evaluasi manager untuk memonitor kualitas tim.">
        <div className="flex flex-wrap gap-3">
          <GlassButton variant={tab === "customer" ? "primary" : "ghost"} onClick={() => setTab("customer")}>
            Rating Pelanggan
          </GlassButton>
          <GlassButton variant={tab === "manager" ? "primary" : "ghost"} onClick={() => setTab("manager")}>
            Penilaian Manager
          </GlassButton>
        </div>
      </GlassCard>

      {tab === "customer" ? (
        <div className="grid gap-4 xl:grid-cols-[0.9fr,1.1fr]">
          <GlassCard title="Input Rating Pelanggan" description="Simpan feedback pelanggan untuk staff frontliner.">
            <form className="space-y-4" onSubmit={customerForm.handleSubmit(submitCustomerReview)}>
              <GlassInput label="Nama Pelanggan" error={customerForm.formState.errors.customerName?.message} {...customerForm.register("customerName")} />
              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-700">Nama Staff</span>
                <select className="glass-input" {...customerForm.register("staffName")}>
                  <option value="">Pilih staff</option>
                  {staff.map((member) => (
                    <option key={member.id} value={member.name}>
                      {member.name}
                    </option>
                  ))}
                </select>
              </label>
              <Controller
                control={customerForm.control}
                name="rating"
                render={({ field }) => (
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-slate-700">Rating</p>
                    <div className="flex flex-wrap gap-2">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <GlassButton key={value} variant={field.value === value ? "primary" : "ghost"} onClick={() => field.onChange(value)}>
                          {value} Bintang
                        </GlassButton>
                      ))}
                    </div>
                  </div>
                )}
              />
              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-700">Komentar</span>
                <textarea className="glass-input min-h-[140px]" {...customerForm.register("comment")} />
              </label>
              <GlassButton type="submit">Simpan Rating</GlassButton>
            </form>
          </GlassCard>

          <GlassCard title="Daftar Rating Pelanggan">
            <div className="space-y-3">
              {customerState.value.map((review) => (
                <div key={review.id} className="glass-card p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-700">
                        {review.customerName} menilai {review.staffName}
                      </p>
                      <p className="text-sm text-slate-500">{formatDate(review.date)}</p>
                    </div>
                    <StatusBadge status={review.rating >= 4 ? "active" : "waiting"} />
                  </div>
                  <p className="mt-3 text-sm text-slate-500">{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</p>
                  <p className="mt-2 text-sm text-slate-600">{review.comment}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      ) : null}

      {tab === "manager" ? (
        <div className="grid gap-4 xl:grid-cols-[0.9fr,1.1fr]">
          <GlassCard title="Input Penilaian Manager" description="Nilai kinerja dan kedisiplinan staff pada skala 1-10.">
            <form className="space-y-4" onSubmit={managerForm.handleSubmit(submitManagerReview)}>
              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-700">Staff</span>
                <select
                  className="glass-input"
                  {...managerForm.register("staffId")}
                  onChange={(event) => {
                    const member = staff.find((item) => item.id === event.target.value);
                    managerForm.setValue("staffId", event.target.value);
                    managerForm.setValue("staffName", member?.name ?? "");
                  }}
                >
                  <option value="">Pilih staff</option>
                  {staff.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.name}
                    </option>
                  ))}
                </select>
              </label>
              <Controller
                control={managerForm.control}
                name="performance"
                render={({ field }) => (
                  <GlassInput label="Nilai Kinerja" type="number" value={field.value} onChange={field.onChange} />
                )}
              />
              <Controller
                control={managerForm.control}
                name="discipline"
                render={({ field }) => (
                  <GlassInput label="Nilai Kedisiplinan" type="number" value={field.value} onChange={field.onChange} />
                )}
              />
              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-700">Catatan Manager</span>
                <textarea className="glass-input min-h-[140px]" {...managerForm.register("note")} />
              </label>
              <GlassButton type="submit">Simpan Penilaian</GlassButton>
            </form>
          </GlassCard>

          <GlassCard title="Daftar Penilaian Manager">
            <div className="space-y-3">
              {managerState.value.map((review) => (
                <div key={review.id} className="glass-card p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-700">{review.staffName}</p>
                      <p className="text-sm text-slate-500">{formatDate(review.date)}</p>
                    </div>
                    <StatusBadge status={review.performance >= 8 ? "paid" : "waiting"} />
                  </div>
                  <div className="mt-3 grid gap-3 md:grid-cols-2">
                    <div className="rounded-2xl bg-white/20 p-3">
                      <p className="text-xs text-slate-400">Kinerja</p>
                      <p className="font-poppins text-2xl font-bold text-slate-800">{review.performance}/10</p>
                    </div>
                    <div className="rounded-2xl bg-white/20 p-3">
                      <p className="text-xs text-slate-400">Kedisiplinan</p>
                      <p className="font-poppins text-2xl font-bold text-slate-800">{review.discipline}/10</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">{review.note}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      ) : null}
    </div>
  );
}
