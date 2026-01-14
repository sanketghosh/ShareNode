// packages
import { useState } from "react";
import { Loader2Icon } from "lucide-react";

// local modules
import type { CategoryItemType } from "@/types";
import { queryCategory } from "@/pages/categories/query-category";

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
import { DeleteCategoryAlert } from "@/pages/categories/components/delete-category-alert";

export function CategoryTable() {
  const { total_categories, error, isError, isLoading } = queryCategory();

  // console.log(data);

  // pagination state
  const [page, setPage] = useState(1);
  const rowsPerPage = 6;

  const total = total_categories.length;
  const totalPages = Math.ceil(total / rowsPerPage);

  const startIndex = (page - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;

  const currentRows = total_categories.slice(startIndex, endIndex);

  const goPrev = () => setPage((p) => Math.max(1, p - 1));
  const goNext = () => setPage((p) => Math.min(totalPages, p + 1));

  const changePage = (p: number) => setPage(p);

  // generate page numbers (1...N)
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return isLoading ? (
    <div>
      <Loader2Icon className="animate-spin" />
    </div>
  ) : isError ? (
    <p className="text-destructive font-medium">{error?.message}</p>
  ) : (
    <>
      {total <= 0 ? (
        <p>No category has been created yet. Create one to add to your blog.</p>
      ) : (
        <div className="space-y-4">
          <Table>
            <TableCaption>A list of blog categories.</TableCaption>

            <TableHeader>
              <TableRow>
                <TableHead>Category</TableHead>
                <TableHead>No. Of Posts</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {currentRows.map((d: CategoryItemType) => (
                <TableRow key={d.name}>
                  <TableCell className="capitalize">{d.name}</TableCell>
                  <TableCell>{d.postCount}</TableCell>

                  <TableCell className="space-x-2 text-right">
                    <DeleteCategoryAlert
                      categoryId={d.id}
                      postCount={d.postCount}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination */}
          {total > 6 && (
            <Pagination>
              <PaginationContent>
                {/* Previous */}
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

                {/* Dynamic 3-page window */}
                {(() => {
                  let pagesToShow: number[] = [];

                  if (totalPages <= 3) {
                    // if total pages = 1,2,3 → show all
                    pagesToShow = Array.from(
                      { length: totalPages },
                      (_, i) => i + 1,
                    );
                  } else if (page === 1) {
                    pagesToShow = [1, 2, 3];
                  } else if (page === totalPages) {
                    pagesToShow = [totalPages - 2, totalPages - 1, totalPages];
                  } else {
                    pagesToShow = [page - 1, page, page + 1];
                  }

                  return pagesToShow.map((p) => (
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
                  ));
                })()}

                {/* Next */}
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
