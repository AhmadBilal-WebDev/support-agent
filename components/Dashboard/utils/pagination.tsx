"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

interface PaginationProps {
Lenght:string,
flterContent:string,
}

export const Pagination = ({
  flterContent,
  Lenght,
}: PaginationProps) => {
 return(
      <div className="flex items-center justify-between bg-white border rounded-b-lg py-2 px-2">
                  <p className="md:text-sm text-[12px] text-gray-700">
              Showing 1 to {flterContent.length} of {Lenght.length} results
            </p>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" disabled>
                Prev
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="bg-green-600 text-white"
              >
                1
              </Button>
              <Button variant="outline" size="sm" disabled>
                Next
              </Button>
            </div>
          </div>
 )
};