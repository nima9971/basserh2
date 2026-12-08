
'use client';

import React from 'react';
import { 
  Users, 
  Gamepad2, 
  Trophy, 
  TrendingUp, 
  BookOpen, 
  Clock,
  MoreHorizontal
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Badge,
} from '../../../components/ui/admin-ui';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

// --- Types for Table ---
type RecentAction = {
  id: string;
  action: string;
  user: string;
  date: string;
  status: "Published" | "Updated" | "Draft" | "Pending";
};

// --- Sample Data ---
const data: RecentAction[] = [
  { id: "1", action: 'Added New Course: Tajweed 101', user: 'Alireza', date: '2 mins ago', status: 'Published' },
  { id: "2", action: 'Updated Product Stock: Prayer Mat', user: 'Admin', date: '1 hour ago', status: 'Updated' },
  { id: "3", action: 'New Star Profile: Prophet Yusuf', user: 'Alireza', date: 'Yesterday', status: 'Draft' },
  { id: "4", action: 'Created Quiz: Prophet Nuh', user: 'Fatima', date: '2 days ago', status: 'Pending' },
  { id: "5", action: 'Deleted User: spam_bot_99', user: 'System', date: '3 days ago', status: 'Published' },
];

// --- Columns Definition ---
const columns: ColumnDef<RecentAction>[] = [
  {
    accessorKey: "action",
    header: "Action",
    cell: ({ row }) => <div className="font-medium text-slate-900">{row.getValue("action")}</div>,
  },
  {
    accessorKey: "user",
    header: "User",
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
          {(row.getValue("user") as string)[0]}
        </div>
        <span>{row.getValue("user")}</span>
      </div>
    ),
  },
  {
    accessorKey: "date",
    header: "Date",
    cell: ({ row }) => (
      <div className="flex items-center gap-1 text-slate-500">
        <Clock size={14} />
        {row.getValue("date")}
      </div>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      let variant: "default" | "secondary" | "success" | "outline" = "outline";
      
      if (status === "Published") variant = "success";
      if (status === "Updated") variant = "secondary";
      if (status === "Draft") variant = "outline";
      if (status === "Pending") variant = "default";

      return (
        <Badge variant={variant}>{status}</Badge>
      );
    },
  },
];

export default function AdminDashboard() {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <p className="text-slate-500">Welcome back, Alireza! Overview of the Kingdom.</p>
        </div>
        <div className="flex items-center gap-2">
           <Badge variant="success" className="px-3 py-1 text-sm font-medium">System Operational</Badge>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Total Students" 
          value="1,234" 
          change="+12%" 
          icon={<Users className="text-emerald-500" size={20} />}
        />
        <StatCard 
          title="Games Played" 
          value="8,542" 
          change="+24%" 
          icon={<Gamepad2 className="text-violet-500" size={20} />}
        />
        <StatCard 
          title="Wisdom Orbs" 
          value="45.2k" 
          change="+8%" 
          icon={<Trophy className="text-amber-500" size={20} />}
        />
        <StatCard 
          title="Active Courses" 
          value="12" 
          change="3 New" 
          icon={<BookOpen className="text-pink-500" size={20} />}
        />
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-7 gap-8">
        
        {/* Activity Chart Section - Spans 4 cols */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Learning Activity</CardTitle>
            <CardDescription>Overview of student engagement this week.</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Mock Chart */}
            <div className="h-[250px] flex items-end justify-between gap-2 mt-4">
              {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                <div key={i} className="w-full flex flex-col gap-2 group cursor-pointer">
                  <div 
                    className="w-full bg-slate-100 rounded-t-md relative overflow-hidden transition-all duration-300 group-hover:bg-emerald-500"
                    style={{ height: `${h}%` }}
                  ></div>
                  <span className="text-xs font-medium text-slate-400 text-center group-hover:text-emerald-600">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Students - Spans 3 cols */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Top Scholars</CardTitle>
            <CardDescription>Highest achieving students this month.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {[
              { name: 'Fatima Zahra', score: 1250, initials: 'FZ' },
              { name: 'Ali Reza', score: 1100, initials: 'AR' },
              { name: 'Hassan', score: 980, initials: 'H' },
              { name: 'Zainab', score: 950, initials: 'Z' },
              { name: 'Mahdi', score: 890, initials: 'M' },
            ].map((student, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700">
                    {student.initials}
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">{student.name}</p>
                    <p className="text-xs text-slate-500">Level 5 Explorer</p>
                  </div>
                </div>
                <div className="font-bold text-sm text-slate-900">
                  {student.score} pts
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Actions Table - Full Width */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Kingdom Updates</CardTitle>
          <CardDescription>A log of recent administrative actions.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      return (
                        <TableHead key={header.id}>
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </TableHead>
                      )
                    })}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow
                      key={row.id}
                      data-state={row.getIsSelected() && "selected"}
                    >
                      {row.getVisibleCells().map((cell) => (
                        <TableCell key={cell.id}>
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={columns.length}
                      className="h-24 text-center"
                    >
                      No results.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

const StatCard = ({ title, value, change, icon }: any) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">
        {title}
      </CardTitle>
      {icon}
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p className="text-xs text-slate-500 flex items-center mt-1">
        <TrendingUp className="mr-1 h-3 w-3 text-emerald-500" />
        <span className="text-emerald-500 font-medium">{change}</span>
        <span className="ml-1">from last month</span>
      </p>
    </CardContent>
  </Card>
);
