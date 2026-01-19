'use client'

import { useState } from 'react'
import {
    ChevronLeftIcon,
    ChevronRightIcon,
    DownloadIcon,
    EllipsisVerticalIcon,
    PlusIcon,
    SearchIcon
} from 'lucide-react'

import type { ColumnDef, ColumnFiltersState, PaginationState } from '@tanstack/react-table'
import {
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable
} from '@tanstack/react-table'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem } from '@/components/ui/pagination'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'

import { usePagination } from '@/hooks/usePagination'
import { type Item } from '@/utils/DataProvider'


export const columns: ColumnDef<Item>[] = [
    {
        accessorKey: 'name',
        header: 'Customer',
        cell: ({ row }) => (
            <div className='flex items-center gap-2'>
                <Avatar className='size-9'>
                    <AvatarImage src={row.original.avatar} alt={row.original.name} />
                    <AvatarFallback className='text-xs'>{row.original.avatarFallback}</AvatarFallback>
                </Avatar>
                <div className='flex flex-col text-sm'>
                    <span className='text-card-foreground font-medium'>{row.getValue('name')}</span>
                    <span className='text-muted-foreground text-xs'>{row.original.email}</span>
                </div>
            </div>
        )
    },
    {
        accessorKey: 'amount',
        header: 'Amount',
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue('amount'))

            const formatted = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
            }).format(amount)

            return <span>{formatted}</span>
        }
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => (
            <Badge className='bg-primary/10 text-primary rounded-sm px-1.5 capitalize'>{row.getValue('status')}</Badge>
        )
    },
    {
        accessorKey: 'paidBy',
        header: () => <span className='w-fit'>Paid by</span>,
        cell: ({ row }) => (
            <img
                src={
                    row.getValue('paidBy') === 'mastercard'
                        ? 'https://cdn.shadcnstudio.com/ss-assets/blocks/data-table/image-1.png'
                        : 'https://cdn.shadcnstudio.com/ss-assets/blocks/data-table/image-2.png'
                }
                alt='Payment platform'
                className='w-10.5'
            />
        )
    },
    {
        id: 'actions',
        header: () => 'Actions',
        cell: () => <RowActions />,
        size: 60,
        enableHiding: false
    }
]

const TransactionDatatable = ({ data }: { data: Item[] }) => {
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
    const [pagination, setPagination] = useState<PaginationState>({
        pageIndex: 0,
        pageSize: 5
    })

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onPaginationChange: setPagination,
        onColumnFiltersChange: setColumnFilters,
        state: {
            pagination,
            columnFilters
        }
    })

    const { pages, showLeftEllipsis, showRightEllipsis } = usePagination({
        currentPage: table.getState().pagination.pageIndex + 1,
        totalPages: table.getPageCount(),
        paginationItemsToDisplay: 2
    })

    return (
        <div className='w-full'>
            {/* Filters Section */}
            <div className='p-6 space-y-6'>
                <div>
                    <h2 className='text-lg font-semibold mb-4'>Filter</h2>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                        <div className='space-y-2'>
                            <Label>Select Status</Label>
                            <Select
                                value={(table.getColumn('status')?.getFilterValue() as string) ?? 'all'}
                                onValueChange={(value) => table.getColumn('status')?.setFilterValue(value === 'all' ? '' : value)}
                            >
                                <SelectTrigger className='w-full'>
                                    <SelectValue placeholder='All' />
                                </SelectTrigger>
                                <SelectContent position='popper' align='start' sideOffset={4}>
                                    <SelectItem value='all'>All</SelectItem>
                                    <SelectItem value='paid'>Paid</SelectItem>
                                    <SelectItem value='pending'>Pending</SelectItem>
                                    <SelectItem value='processing'>Processing</SelectItem>
                                    <SelectItem value='failed'>Failed</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className='space-y-2'>
                            <Label>Select Payment Method</Label>
                            <Select
                                value={(table.getColumn('paidBy')?.getFilterValue() as string) ?? 'all'}
                                onValueChange={(value) => table.getColumn('paidBy')?.setFilterValue(value === 'all' ? '' : value)}
                            >
                                <SelectTrigger className='w-full'>
                                    <SelectValue placeholder='All' />
                                </SelectTrigger>
                                <SelectContent position='popper' align='end' sideOffset={4}>
                                    <SelectItem value='all'>All</SelectItem>
                                    <SelectItem value='mastercard'>Mastercard</SelectItem>
                                    <SelectItem value='visa'>Visa</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>

                <div className='flex flex-wrap items-center justify-between gap-4'>
                    <div className='relative w-full max-w-sm'>
                        <SearchIcon className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground' />
                        <Input
                            placeholder='Search customer...'
                            value={(table.getColumn('name')?.getFilterValue() as string) ?? ''}
                            onChange={(event) => table.getColumn('name')?.setFilterValue(event.target.value)}
                            className='pl-9'
                        />
                    </div>

                    <div className='flex items-center gap-2'>
                        <Select
                            value={table.getState().pagination.pageSize.toString()}
                            onValueChange={(value) => table.setPageSize(Number(value))}
                        >
                            <SelectTrigger className='w-[70px]'>
                                <SelectValue placeholder={table.getState().pagination.pageSize.toString()} />
                            </SelectTrigger>
                            <SelectContent position='popper' align='start' sideOffset={4}>
                                {[5, 10, 20, 30, 40, 50].map((pageSize) => (
                                    <SelectItem key={pageSize} value={pageSize.toString()}>
                                        {pageSize}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Button variant='outline' className='flex items-center gap-2'>
                            <DownloadIcon className='size-4' />
                            Export
                        </Button>
                        <Button className='flex items-center gap-2'>
                            <PlusIcon className='size-4' />
                            Add Transaction
                        </Button>
                    </div>
                </div>
            </div>

            <div className='border-y'>
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map(headerGroup => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map(header => {
                                    return (
                                        <TableHead key={header.id} className='text-muted-foreground h-14 first:pl-4'>
                                            {header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map(row => (
                                <TableRow key={row.id} data-state={row.getIsSelected() && 'selected'}>
                                    {row.getVisibleCells().map(cell => (
                                        <TableCell key={cell.id} className='first:pl-4 py-3'>
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={columns.length} className='h-24 text-center'>
                                    No results.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            <div className='flex items-center justify-between gap-3 px-6 py-4 max-sm:flex-col md:max-lg:flex-col'>
                <p className='text-muted-foreground text-sm whitespace-nowrap' aria-live='polite'>
                    Showing{' '}
                    <span className='font-medium text-foreground'>
                        {table.getState().pagination.pageIndex * table.getState().pagination.pageSize + 1} to{' '}
                        {Math.min(
                            Math.max(
                                table.getState().pagination.pageIndex * table.getState().pagination.pageSize +
                                table.getState().pagination.pageSize,
                                0
                            ),
                            table.getFilteredRowModel().rows.length
                        )}
                    </span>{' '}
                    of <span className='font-medium text-foreground'>{table.getFilteredRowModel().rows.length} entries</span>
                </p>

                <div>
                    <Pagination>
                        <PaginationContent>
                            <PaginationItem>
                                <Button
                                    className='disabled:pointer-events-none disabled:opacity-50'
                                    variant={'ghost'}
                                    onClick={() => table.previousPage()}
                                    disabled={!table.getCanPreviousPage()}
                                    aria-label='Go to previous page'
                                >
                                    <ChevronLeftIcon className='size-4' aria-hidden='true' />
                                    Previous
                                </Button>
                            </PaginationItem>

                            {showLeftEllipsis && (
                                <PaginationItem>
                                    <PaginationEllipsis />
                                </PaginationItem>
                            )}

                            {pages.map(page => {
                                const isActive = page === table.getState().pagination.pageIndex + 1

                                return (
                                    <PaginationItem key={page}>
                                        <Button
                                            size='icon'
                                            variant={isActive ? 'default' : 'ghost'}
                                            className={`${!isActive && 'bg-primary/10 text-primary hover:bg-primary/20 focus-visible:ring-primary/20 dark:focus-visible:ring-primary/40'}`}
                                            onClick={() => table.setPageIndex(page - 1)}
                                            aria-current={isActive ? 'page' : undefined}
                                        >
                                            {page}
                                        </Button>
                                    </PaginationItem>
                                )
                            })}

                            {showRightEllipsis && (
                                <PaginationItem>
                                    <PaginationEllipsis />
                                </PaginationItem>
                            )}

                            <PaginationItem>
                                <Button
                                    className='disabled:pointer-events-none disabled:opacity-50'
                                    variant={'ghost'}
                                    onClick={() => table.nextPage()}
                                    disabled={!table.getCanNextPage()}
                                    aria-label='Go to next page'
                                >
                                    Next
                                    <ChevronRightIcon className='size-4' aria-hidden='true' />
                                </Button>
                            </PaginationItem>
                        </PaginationContent>
                    </Pagination>
                </div>
            </div>
        </div>
    )
}

export default TransactionDatatable

function RowActions() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <div className='flex'>
                    <Button size='icon' variant='ghost' className='rounded-full p-2' aria-label='Edit item'>
                        <EllipsisVerticalIcon className='size-5' aria-hidden='true' />
                    </Button>
                </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end'>
                <DropdownMenuGroup>
                    <DropdownMenuItem>
                        <span>Edit</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                        <span>Duplicate</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem variant='destructive'>
                        <span>Delete</span>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
