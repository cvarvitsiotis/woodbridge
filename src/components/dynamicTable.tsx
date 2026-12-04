"use client";

import { EmptyState, Table, TableLayout, Virtualizer } from "@heroui/react";
import { JSX, ReactNode } from "react";
import { ColumnProps } from "react-aria-components/Table";

const layoutOptions = { rowHeight: 37 };

export default function DynamicTable({
  tableKey,
  topContent,
  columns,
  ariaLabel,
  children,
}: {
  tableKey: string;
  topContent: JSX.Element;
  columns: ColumnProps[];
  ariaLabel: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-fit max-w-full space-y-4">
      {topContent}
      <Virtualizer layout={TableLayout} layoutOptions={layoutOptions}>
        <Table
          key={tableKey} //to force rerender - bug was preventing
        >
          <Table.ScrollContainer>
            <Table.Content
              aria-label={ariaLabel}
              className="max-h-[70dvh] min-h-52 overflow-auto whitespace-nowrap"
            >
              <Table.Header columns={columns} className="h-full">
                {(column) => (
                  <Table.Column
                    id={column.id}
                    isRowHeader={column.isRowHeader}
                    width={column.width}
                  >
                    {column.textValue}
                  </Table.Column>
                )}
              </Table.Header>
              {children}
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      </Virtualizer>
    </div>
  );
}

export function TableEmptyState() {
  return (
    <EmptyState className="flex h-full flex-col items-center justify-center gap-4">
      <span className="text-sm text-zinc-500">No results found</span>
    </EmptyState>
  );
}
