// packages
import { useState } from "react";
import { Loader2Icon } from "lucide-react";
import type { TagItemType } from "@/types";
import { queryTags } from "@/pages/tags/query-tags";

// components
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { DeleteTagAlert } from "@/pages/tags/components/delete-tag-alert";

export function TagsTable() {
  const { error, isError, isLoading, total_tags } = queryTags();

  const [page, setPage] = useState(1);
  const rowsPerPage = 6;

  const total = total_tags.length;
  const totalPages = Math.ceil(total / rowsPerPage);

  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;

  const currentRows = total_tags.slice(startIndex, endIndex);

  const goPrev = () => setPage((p) => Math.max(1, p - 1));
  const goNext = () => setPage((p) => Math.min(totalPages, p + 1));
  const changePage = (p: number) => setPage(p);

  const getVisiblePages = () => {
    if (totalPages <= 3)
      return Array.from({ length: totalPages }, (_, i) => i + 1);

    if (page === 1) return [1, 2, 3];
    if (page === totalPages)
      return [totalPages - 2, totalPages - 1, totalPages];

    return [page - 1, page, page + 1];
  };

  const visiblePages = getVisiblePages();

  return isLoading ? (
    <div>
      <Loader2Icon className="animate-spin" />
    </div>
  ) : isError ? (
    <p className="text-destructive font-medium">{error?.message}</p>
  ) : (
    <>
      {total <= 0 ? (
        <p>
          No tag has been created yet, click on the create tag button and create
          one.
        </p>
      ) : (
        <div className="space-y-4">
          <Table>
            <TableCaption>A list of blog tags.</TableCaption>

            <TableHeader>
              <TableRow>
                <TableHead>Tag</TableHead>
                <TableHead>No. Of Posts</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {currentRows.map((d: TagItemType) => (
                <TableRow key={d.name}>
                  <TableCell>{d.name}</TableCell>
                  <TableCell>{d.postCount}</TableCell>

                  <TableCell className="space-x-2 text-right">
                    <DeleteTagAlert postCount={d.postCount} tagId={d.id} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination */}
          {total > 6 && (
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      goPrev();
                    }}
                    aria-disabled={page === 1}
                    className={
                      page === 1 ? "pointer-events-none opacity-50" : ""
                    }
                    size={"sm"}
                  />
                </PaginationItem>

                {/* max 3 page buttons */}
                {visiblePages.map((p) => (
                  <PaginationItem key={p}>
                    <PaginationLink
                      href="#"
                      isActive={page === p}
                      onClick={(e) => {
                        e.preventDefault();
                        changePage(p);
                      }}
                      size={"icon"}
                    >
                      {p}
                    </PaginationLink>
                  </PaginationItem>
                ))}

                <PaginationItem>
                  <PaginationNext
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      goNext();
                    }}
                    aria-disabled={page === totalPages}
                    className={
                      page === totalPages
                        ? "pointer-events-none opacity-50"
                        : ""
                    }
                    size={"sm"}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </div>
      )}
    </>
  );
}
