"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LoadingSkeleton } from "@/components/ui/LoadingSkeleton";
import { Navbar } from "@/components/ui/Navbar";
import { Sidebar } from "@/components/ui/Sidebar";
import { storageKeys } from "@/lib/storageKeys";

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [authorized, setAuthorized] = useState<boolean | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const auth = window.localStorage.getItem(storageKeys.auth);
    if (!auth) {
      setAuthorized(false);
      router.replace("/login");
      return;
    }
    setAuthorized(true);
  }, [pathname, router]);

  if (authorized !== true) {
    return (
      <div className="page-shell flex min-h-screen items-center justify-center p-6">
        <div className="glass-card w-full max-w-xl p-6">
          <LoadingSkeleton count={4} height={30} />
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="mx-auto grid min-h-screen max-w-[1600px] gap-4 p-4 lg:grid-cols-[290px,1fr]">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex min-h-screen flex-col gap-4">
          <Navbar onMenuClick={() => setSidebarOpen(true)} />
          <main className="pb-6">{children}</main>
        </div>
      </div>
    </div>
  );
}
