"use client"

import * as React from "react"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { ArrowUpDown, ListFilter, Loader2, RotateCcw, CheckCircle2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { investorComplaints } from "@/lib/Data.js"

export function DataTableDemo() {
  const [data, setData] = React.useState([])
  const [loading, setLoading] = React.useState(true)
  const [sorting, setSorting] = React.useState([])
  const [columnFilters, setColumnFilters] = React.useState([])

  /*
  // Function to toggle status between Closed and Open
  const handleStatusChange = (rowNo, newStatus) => {
    setData((prevData) =>
      prevData.map((item) =>
        item.rowNo === rowNo ? { ...item, status: newStatus } : item
      )
    )
  }
  */

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setTimeout(() => {
          setData(investorComplaints)
          setLoading(false)
        }, 500)
      } catch (error) {
        console.error("Error:", error)
        setData(investorComplaints)
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const columns = [
    {
      accessorKey: "rowNo",
      header: ({ column }) => (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")} className="-ml-4 h-8 font-bold">
          Row No <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => <div className="font-medium">{row.getValue("rowNo")}</div>,
    },
    {
      accessorKey: "visitName",
      header: ({ column }) => (
        <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")} className="-ml-4 h-8 font-bold">
          Visit Name <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => <div className="font-medium">{row.getValue("visitName")}</div>,
    },
    {
      accessorKey: "visitEmail",
      header: "Visit Email",
    },
    {
      accessorKey: "visitMobileNumber",
      header: "Mobile Number",
    },
    {
      accessorKey: "visitMessage",
      header: "Message",
    },
    {
      accessorKey: "sendTime",
      header: "Send Time",
    },
    {
      accessorKey: "status",
      header: ({ column }) => (
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" className="-ml-3 h-8 font-bold" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
            Status <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0"><ListFilter className="h-4 w-4" /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>Filter Status</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => column.setFilterValue("")}>All</DropdownMenuItem>
              <DropdownMenuItem onClick={() => column.setFilterValue("open")}>Open</DropdownMenuItem>
              <DropdownMenuItem onClick={() => column.setFilterValue("pending")}>Pending</DropdownMenuItem>
              <DropdownMenuItem onClick={() => column.setFilterValue("closed")}>Closed</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
      cell: ({ row }) => {
        const status = row.getValue("status")?.toLowerCase()
        let styles = "bg-slate-100 text-slate-700"
        if (status === "open") styles = "bg-blue-100 text-blue-700 border-blue-200"
        if (status === "pending") styles = "bg-yellow-100 text-yellow-700 border-yellow-200"
        if (status === "closed") styles = "bg-green-100 text-green-700 border-green-200"

        return (
          <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize ${styles}`}>
            {status}
          </span>
        )
      },
    },
    {
      accessorKey: "assignedPerson",
      header: "Assigned Person",
    },
    {
      accessorKey: "source",
      header: "Source",
    },
    {
      accessorKey: "actionTime",
      header: "Action Time",
    },
    /*
    {
      id: "actions",
      header: "Action",
      cell: ({ row }) => {
        const status = row.original.status.toLowerCase()
        const isClosed = status === "closed"

        return (
          <div className="flex items-center gap-2">
            {isClosed ? (
              <Button
                variant="outline"
                size="sm"
                className="h-8 text-xs border-orange-200 text-orange-600 hover:bg-orange-50"
                onClick={() => handleStatusChange(row.original.rowNo, "open")}
              >
                <RotateCcw className="mr-1 h-3 w-3" />
                Re-open
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                className="h-8 text-xs border-green-200 text-green-600 hover:bg-green-50"
                onClick={() => handleStatusChange(row.original.rowNo, "closed")}
              >
                <CheckCircle2 className="mr-1 h-3 w-3" />
                Complete
              </Button>
            )}
          </div>
        )
      },
    },
    */
  ]

  const table = useReactTable({
    data,
    columns,
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    state: { sorting, columnFilters },
  })

  if (loading) return <div className="flex h-64 items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-slate-400" /></div>

  return (
    <div className="w-full p-4">
      <div className="flex items-center py-4">
        <Input
          placeholder="Search by name..."
          value={(table.getColumn("visitName")?.getFilterValue()) ?? ""}
          onChange={(event) => table.getColumn("visitName")?.setFilterValue(event.target.value)}
          className="max-w-sm bg-white shadow-sm"
        />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50/50">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id} className="h-12 px-4 text-slate-900">
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} className="hover:bg-slate-50/50 transition-colors">
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="px-4 py-3">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center text-slate-500">
                  No records found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-between py-4">
        <div className="text-sm text-slate-500">
          Showing {table.getRowModel().rows.length} records
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="bg-white"
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="bg-white"
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}