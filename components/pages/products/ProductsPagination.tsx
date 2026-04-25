"use client";
import { useState } from "react";
import ReactPaginate from "react-paginate";
import { Product } from "@/interfaces/Product";
import { Button } from "@/components/common/shadcn/Button";

export default function ProductsPagination({ items }: { items: Product[] }) {
  const perPage = 1;
  const total = items.length;
  const [current, setCurrent] = useState(1);

  const pageCount = Math.ceil(total / perPage);

  const handlePageClick = (event: { selected: number }) => {
    setCurrent(event.selected + 1);
  };

  return (
    <div className="w-full flex flex-row justify-center">
      <ReactPaginate
        className="flex flex-row items-center gap-2"
        disabledLinkClassName="text-black/50 cursor-not-allowed"
        activeClassName="bg-primary text-white hover:bg-primary/90"
        pageClassName="border-1 border-primary py-1 px-3 rounded-sm cursor-pointer hover:bg-primary/20"
        breakLabel="..."
        nextLabel={
          <Button className="px-2 py-1" variant="outline">
            <span className="icon-[bx--chevron-right]"></span>
          </Button>
        }
        onPageChange={handlePageClick}
        pageCount={pageCount}
        previousLabel={
          <Button className="px-2 py-1" variant="outline">
            <span className="icon-[bx--chevron-left]"></span>
          </Button>
        }
        renderOnZeroPageCount={null}
        forcePage={current - 1}
        pageRangeDisplayed={1} // Pages around current
        marginPagesDisplayed={1} // Pages at start and end
      />
    </div>
  );
}
