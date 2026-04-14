"use client";

import { useEffect, useMemo, useState } from "react";
import { ImageIcon, Plus, Sparkles, Tags } from "lucide-react";
import { MenuForm } from "@/components/forms/MenuForm";
import { ConfirmModal } from "@/components/ui/ConfirmModal";
import { GlassButton } from "@/components/ui/GlassButton";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlassModal } from "@/components/ui/GlassModal";
import { SearchBar } from "@/components/ui/SearchBar";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { MenuTable } from "@/components/tables/MenuTable";
import { dummyMenu } from "@/data/dummyMenu";
import { useDebounce } from "@/hooks/useDebounce";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { formatCurrency } from "@/lib/formatCurrency";
import { normalizeMenuCatalog } from "@/lib/menuImageCatalog";
import { storageKeys } from "@/lib/storageKeys";
import { MenuFormValues } from "@/lib/validations";
import { MenuItem, MenuCategory } from "@/types/menu";

const categories: Array<MenuCategory | "Semua"> = ["Semua", "Makanan", "Minuman", "Snack", "Dessert"];

export default function MenuPage() {
  const { value: menus, setValue: setMenus, isLoaded } = useLocalStorage(storageKeys.menu, dummyMenu);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | "Semua">("Semua");
  const [openModal, setOpenModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<MenuItem | null>(null);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const debouncedSearch = useDebounce(search, 250);
  const normalizedMenuState = useMemo(() => normalizeMenuCatalog(menus), [menus]);
  const normalizedMenus = normalizedMenuState.items;

  useEffect(() => {
    if (!isLoaded || !normalizedMenuState.changed) {
      return;
    }

    setMenus(normalizedMenuState.items);
  }, [isLoaded, normalizedMenuState, setMenus]);

  const filteredMenus = useMemo(() => {
    return normalizedMenus.filter((item) => {
      const matchCategory = selectedCategory === "Semua" ? true : item.category === selectedCategory;
      const matchSearch = [item.name, item.description, item.category]
        .join(" ")
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [debouncedSearch, normalizedMenus, selectedCategory]);

  const handleSubmit = (values: MenuFormValues) => {
    if (editingItem) {
      setMenus((current) =>
        current.map((item) =>
          item.id === editingItem.id
            ? {
                ...item,
                ...values
              }
            : item
        )
      );
    } else {
      setMenus((current) => [
        {
          id: `menu-${Date.now()}`,
          soldCount: 0,
          createdAt: new Date().toISOString(),
          ...values
        },
        ...current
      ]);
    }

    setEditingItem(null);
    setOpenModal(false);
  };

  if (!isLoaded) {
    return <GlassCard title="Memuat Menu">Menyiapkan data menu...</GlassCard>;
  }

  const specialCount = normalizedMenus.filter((item) => item.isSpecial).length;
  const discountedCount = normalizedMenus.filter((item) => item.discount > 0).length;
  const photoCount = normalizedMenus.filter((item) => Boolean(item.image)).length;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          { title: "Total Menu", value: normalizedMenus.length, hint: "Semua item aktif di katalog.", icon: <Tags className="h-5 w-5" /> },
          { title: "Menu Spesial", value: specialCount, hint: "Item unggulan yang dipin.", icon: <Sparkles className="h-5 w-5" /> },
          { title: "Dengan Diskon", value: discountedCount, hint: "Menu promo yang masih berjalan.", icon: <Tags className="h-5 w-5" /> },
          { title: "Foto Menu", value: photoCount, hint: "Foto aktif untuk katalog visual.", icon: <ImageIcon className="h-5 w-5" /> }
        ].map((item) => (
          <GlassCard key={item.title} className="overflow-hidden">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">{item.title}</p>
                <h2 className="mt-2 font-poppins text-3xl font-bold text-slate-50">{item.value}</h2>
                <p className="mt-2 text-sm text-slate-400">{item.hint}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-3 text-soft-blue">{item.icon}</div>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard
        title="Kelola Menu Cafe"
        description="Nuansa katalog dibuat lebih gelap dan setiap menu sekarang tampil dengan foto yang lebih menonjol."
        action={
          <GlassButton
            onClick={() => {
              setEditingItem(null);
              setOpenModal(true);
            }}
          >
            <Plus className="h-4 w-4" />
            Tambah Menu
          </GlassButton>
        }
      >
        <div className="mb-5 grid gap-4 lg:grid-cols-[1fr,220px]">
          <SearchBar value={search} onChange={setSearch} placeholder="Cari nama menu, kategori, atau deskripsi..." />
          <label className="block">
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value as MenuCategory | "Semua")}
              className="glass-input"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredMenus.map((item) => (
            <article key={item.id} className="glass-card overflow-hidden">
              <div className="relative">
                <img src={item.image} alt={item.name} className="h-52 w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050816] via-[#050816]/50 to-transparent" />
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-xs font-semibold text-slate-100">
                    {item.category}
                  </span>
                  {item.discount > 0 ? (
                    <span className="rounded-full border border-white/10 bg-soft-blue/85 px-3 py-1 text-xs font-semibold text-slate-950">
                      Diskon {item.discount}%
                    </span>
                  ) : null}
                </div>
              </div>
              <div className="space-y-4 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-poppins text-lg font-semibold text-slate-50">{item.name}</h3>
                    <p className="mt-1 text-sm text-slate-400">{item.description}</p>
                  </div>
                  {item.isSpecial ? <StatusBadge status="ready" /> : null}
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Harga</p>
                    <p className="mt-1 font-poppins text-xl font-semibold text-soft-blue">{formatCurrency(item.price)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Stok</p>
                    <p className="mt-1 text-sm font-semibold text-slate-100">{item.stock} item</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <MenuTable
          data={filteredMenus}
          onEdit={(item) => {
            setEditingItem(item);
            setOpenModal(true);
          }}
          onDelete={(item) => setDeleteTarget(item)}
          onToggleSpecial={(item) =>
            setMenus((current) =>
              current.map((currentItem) =>
                currentItem.id === item.id ? { ...currentItem, isSpecial: !currentItem.isSpecial } : currentItem
              )
            )
          }
        />
      </GlassCard>

      <GlassModal
        open={openModal}
        onClose={() => {
          setOpenModal(false);
          setEditingItem(null);
        }}
        title={editingItem ? "Edit Menu" : "Tambah Menu Baru"}
        description="Semua perubahan langsung disimpan ke localStorage."
      >
        <MenuForm
          initialValues={
            editingItem
              ? {
                  name: editingItem.name,
                  category: editingItem.category,
                  description: editingItem.description,
                  price: editingItem.price,
                  stock: editingItem.stock,
                  discount: editingItem.discount,
                  isSpecial: editingItem.isSpecial,
                  image: editingItem.image
                }
              : undefined
          }
          onSubmit={handleSubmit}
          onCancel={() => {
            setOpenModal(false);
            setEditingItem(null);
          }}
        />
      </GlassModal>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() =>
          setMenus((current) => current.filter((item) => item.id !== deleteTarget?.id))
        }
        title="Hapus Menu"
        description={`Menu ${deleteTarget?.name ?? ""} akan dihapus dari localStorage.`}
      />
    </div>
  );
}
