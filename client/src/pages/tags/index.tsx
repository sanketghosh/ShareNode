// components
import { CreateNewTagDialog } from "@/pages/tags/components/create-new-tag-dialog";
import { TagsTable } from "@/pages/tags/components/tags-table";

export default function Tags() {
  return (
    <div className="space-y-6">
      <CreateNewTagDialog />
      <TagsTable />
    </div>
  );
}
