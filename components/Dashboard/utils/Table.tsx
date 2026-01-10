"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export interface TableColumn<T> {
  key: keyof T | string;
  label: string | React.ReactNode;
  render?: (value: any, row: T) => React.ReactNode;
  className?: string;
}

interface DynamicTableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  rowKey: (row: T) => string;
  color?: string;
  handleViewBooking?: (id: string) => void;
}

export function DynamicTable<T>({
  columns,
  data,
  rowKey,
  handleViewBooking,
  color,
}: DynamicTableProps<T>) {
  return (
    <div
      className="overflow-x-auto w-full scrollbar-hide "
      style={{
        msOverflowStyle: "none",
        scrollbarWidth: "none",
      }}
      css={{
        "&::-webkit-scrollbar": {
          display: "none",
        },
      }}
    >
      <Table className="min-w-[600px]">
        <TableHeader>
          <TableRow>
            {columns.map((col) => (
              <TableHead
                key={col.key as string}
                className={`${color} ${col.className ?? ""}`}
              >
                {col.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row) => (
            <TableRow key={rowKey(row)}>
              {columns.map((col) => (
                <TableCell
                  key={col.key as string}
                  className="md:p-4 py-2 px-[6px]"
                >
                  {col.render
                    ? col.render(row[col.key as keyof T], row)
                    : row[col.key as keyof T]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
