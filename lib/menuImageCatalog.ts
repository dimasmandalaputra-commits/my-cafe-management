import { MenuItem } from "@/types/menu";

const menuPhotoCatalog = {
  riceBowl:
    "https://images.pexels.com/photos/34628052/pexels-photo-34628052.jpeg?cs=srgb&dl=pexels-undo-kim-2153633398-34628052.jpg&fm=jpg",
  pasta:
    "https://images.pexels.com/photos/5203691/pexels-photo-5203691.jpeg?cs=srgb&dl=pexels-jackie-3483270-5203691.jpg&fm=jpg",
  pastry:
    "https://images.pexels.com/photos/3850330/pexels-photo-3850330.jpeg?cs=srgb&dl=pexels-readymade-3850330.jpg&fm=jpg",
  coffee:
    "https://images.pexels.com/photos/32855261/pexels-photo-32855261.jpeg?cs=srgb&dl=pexels-nguy-n-ti-n-th-nh-2150376175-32855261.jpg&fm=jpg",
  matcha:
    "https://images.pexels.com/photos/32108584/pexels-photo-32108584.jpeg?cs=srgb&dl=pexels-richard-l-2150581203-32108584.jpg&fm=jpg",
  freshDrink:
    "https://images.pexels.com/photos/33433782/pexels-photo-33433782.jpeg?cs=srgb&dl=pexels-scenehaus-33433782.jpg&fm=jpg",
  cheesecake:
    "https://images.pexels.com/photos/10885314/pexels-photo-10885314.jpeg?cs=srgb&dl=pexels-midtrack-10885314.jpg&fm=jpg",
  sweetDessert:
    "https://images.pexels.com/photos/31731616/pexels-photo-31731616.jpeg?cs=srgb&dl=pexels-fatih-sucu-43042350-31731616.jpg&fm=jpg"
};

export function isPlaceholderMenuImage(image: string) {
  return !image || image.includes("placehold.co");
}

export function resolveMenuImage(item: Pick<MenuItem, "name" | "category" | "image">) {
  if (!isPlaceholderMenuImage(item.image)) {
    return item.image;
  }

  const name = item.name.toLowerCase();

  if (name.includes("matcha")) {
    return menuPhotoCatalog.matcha;
  }

  if (name.includes("latte") || name.includes("kopi")) {
    return menuPhotoCatalog.coffee;
  }

  if (name.includes("berry") || name.includes("tea") || name.includes("mojito") || name.includes("yuzu")) {
    return menuPhotoCatalog.freshDrink;
  }

  if (name.includes("pasta")) {
    return menuPhotoCatalog.pasta;
  }

  if (name.includes("croissant")) {
    return menuPhotoCatalog.pastry;
  }

  if (
    name.includes("cheesecake") ||
    name.includes("brownies") ||
    name.includes("panna") ||
    name.includes("churros") ||
    name.includes("tiramisu")
  ) {
    return name.includes("cheesecake") ? menuPhotoCatalog.cheesecake : menuPhotoCatalog.sweetDessert;
  }

  if (
    name.includes("nasi") ||
    name.includes("katsu") ||
    name.includes("salmon") ||
    name.includes("mentai") ||
    name.includes("sando") ||
    name.includes("fries") ||
    name.includes("chicken") ||
    name.includes("nachos") ||
    name.includes("onigiri")
  ) {
    return menuPhotoCatalog.riceBowl;
  }

  if (item.category === "Dessert") {
    return menuPhotoCatalog.cheesecake;
  }

  if (item.category === "Minuman") {
    return menuPhotoCatalog.coffee;
  }

  if (item.category === "Snack") {
    return menuPhotoCatalog.pastry;
  }

  return menuPhotoCatalog.riceBowl;
}

export function normalizeMenuCatalog(items: MenuItem[]) {
  let changed = false;

  const normalizedItems = items.map((item) => {
    const resolvedImage = resolveMenuImage(item);

    if (resolvedImage !== item.image) {
      changed = true;
      return {
        ...item,
        image: resolvedImage
      };
    }

    return item;
  });

  return { items: normalizedItems, changed };
}
