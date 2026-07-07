import { AdminCategoryToggle } from "@/components/admin/AdminCategoryToggle";

export default function AdminCategoriesPage() {
  return (
    <div>
      <h1 className="mb-1 font-display text-xl font-semibold text-plum-950">
        Kategóriák kezelése
      </h1>
      <p className="mb-5 text-sm text-noir-500">
        Az érzékeny kategóriák (pl. aroma/party termékek) alapértelmezetten
        inaktívak, és csak jogi megfelelőségi megerősítés után kapcsolhatók be.
      </p>
      <AdminCategoryToggle />
    </div>
  );
}
