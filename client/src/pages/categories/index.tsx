// components
import { CreateNewCategoryDialog } from "@/pages/categories/components/create-new-category-dialog";
import { CategoryTable } from "@/pages/categories/components/category-table";

export default function Categories() {
  return (
    <div className="space-y-6">
      <CreateNewCategoryDialog />
      <CategoryTable />
    </div>
  );
}
