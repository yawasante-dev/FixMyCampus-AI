import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Filter,
  MapPin,
  CalendarDays,
  AlertTriangle,
  ClipboardList,
} from "lucide-react";
import { DashboardLayout } from "../../components/DashboardLayout";

type ReportStatus = "Pending" | "In Progress" | "Resolved" | "Rejected";
type ReportPriority = "Low" | "Medium" | "High" | "Critical";

interface Report {
  id: string;
  title: string;
  location: string;
  category: string;
  status: ReportStatus;
  priority: ReportPriority;
  date: string;
  student: string;
}

const sampleReports: Report[] = [
  {
    id: "RPT-001",
    title: "Broken water pipe",
    location: "Legon Hall",
    category: "Plumbing",
    status: "Pending",
    priority: "Critical",
    date: "Dec 18, 2026",
    student: "Kwame Mensah",
  },
  {
    id: "RPT-002",
    title: "Faulty streetlights",
    location: "Commonwealth Hall",
    category: "Electrical",
    status: "In Progress",
    priority: "High",
    date: "Dec 17, 2026",
    student: "Ama Boateng",
  },
  {
    id: "RPT-003",
    title: "Overflowing waste bins",
    location: "Balme Library",
    category: "Sanitation",
    status: "Resolved",
    priority: "Medium",
    date: "Dec 16, 2026",
    student: "Kojo Asare",
  },
  {
    id: "RPT-004",
    title: "Damaged classroom chairs",
    location: "Lecture Theatre 2",
    category: "Furniture",
    status: "Pending",
    priority: "Low",
    date: "Dec 15, 2026",
    student: "Abena Owusu",
  },
  {
    id: "RPT-005",
    title: "Blocked drainage",
    location: "Pentagon Hostel",
    category: "Sanitation",
    status: "In Progress",
    priority: "High",
    date: "Dec 14, 2026",
    student: "Yaw Ofori",
  },
  {
    id: "RPT-006",
    title: "Damaged classroom ceiling",
    location: "Business School",
    category: "Infrastructure",
    status: "Rejected",
    priority: "Low",
    date: "Dec 13, 2026",
    student: "Efua Addo",
  },
];

function getStatusStyles(status: ReportStatus) {
  const styles: Record<ReportStatus, string> = {
    Pending: "bg-amber-100 text-amber-700",
    "In Progress": "bg-blue-100 text-blue-700",
    Resolved: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
  };

  return styles[status];
}

function getPriorityStyles(priority: ReportPriority) {
  const styles: Record<ReportPriority, string> = {
    Low: "bg-gray-100 text-gray-700",
    Medium: "bg-yellow-100 text-yellow-700",
    High: "bg-orange-100 text-orange-700",
    Critical: "bg-red-100 text-red-700",
  };

  return styles[priority];
}

export default function AllReports() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const categories = [
    "All",
    ...new Set(sampleReports.map((report) => report.category)),
  ];

  const filteredReports = useMemo(() => {
    return sampleReports.filter((report) => {
      const searchTerm = search.toLowerCase();

      const matchesSearch =
        report.title.toLowerCase().includes(searchTerm) ||
        report.location.toLowerCase().includes(searchTerm) ||
        report.id.toLowerCase().includes(searchTerm) ||
        report.student.toLowerCase().includes(searchTerm);

      const matchesStatus =
        statusFilter === "All" || report.status === statusFilter;

      const matchesCategory =
        categoryFilter === "All" || report.category === categoryFilter;

      const matchesPriority =
        priorityFilter === "All" || report.priority === priorityFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory &&
        matchesPriority
      );
    });
  }, [search, statusFilter, categoryFilter, priorityFilter]);

  return (
    <DashboardLayout title="All Reports">
      <div className="space-y-7">
        {/* Page Heading */}
        <section>
          <p className="text-sm font-medium text-accent">
            ADMINISTRATION
          </p>

          <h2 className="mt-2 text-2xl font-semibold text-ink">
            All Reports
          </h2>

          <p className="mt-2 text-sm text-ink-muted">
            Review and monitor maintenance issues submitted across campus.
          </p>
        </section>

        {/* Summary */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-ui border border-line bg-cream-card p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-ui bg-cream p-2.5 text-accent">
                <ClipboardList size={20} />
              </div>

              <div>
                <p className="text-xs text-ink-muted">Total reports</p>
                <p className="text-2xl font-semibold text-ink">
                  {sampleReports.length}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-ui border border-line bg-cream-card p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-ui bg-cream p-2.5 text-amber-600">
                <AlertTriangle size={20} />
              </div>

              <div>
                <p className="text-xs text-ink-muted">Awaiting attention</p>
                <p className="text-2xl font-semibold text-ink">
                  {sampleReports.filter((r) => r.status === "Pending").length}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-ui border border-line bg-cream-card p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-ui bg-cream p-2.5 text-red-600">
                <AlertTriangle size={20} />
              </div>

              <div>
                <p className="text-xs text-ink-muted">High priority</p>
                <p className="text-2xl font-semibold text-ink">
                  {
                    sampleReports.filter(
                      (r) =>
                        r.priority === "High" ||
                        r.priority === "Critical"
                    ).length
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Search and Filters */}
        <section className="rounded-ui border border-line bg-cream-card p-5">
          <div className="mb-4 flex items-center gap-2">
            <Filter size={17} className="text-accent" />
            <h3 className="text-sm font-semibold text-ink">
              Search and filter reports
            </h3>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search reports..."
                className="w-full rounded-ui border border-line bg-cream py-2.5 pl-9 pr-3 text-sm text-ink outline-none transition focus:border-accent"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-ui border border-line bg-cream px-3 py-2.5 text-sm text-ink outline-none focus:border-accent"
            >
              <option value="All">All statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
              <option value="Rejected">Rejected</option>
            </select>

            <select
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="rounded-ui border border-line bg-cream px-3 py-2.5 text-sm text-ink outline-none focus:border-accent"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === "All" ? "All categories" : category}
                </option>
              ))}
            </select>

            <select
              value={priorityFilter}
              onChange={(event) => setPriorityFilter(event.target.value)}
              className="rounded-ui border border-line bg-cream px-3 py-2.5 text-sm text-ink outline-none focus:border-accent"
            >
              <option value="All">All priorities</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
        </section>

        {/* Reports Table */}
        <section className="overflow-hidden rounded-ui border border-line bg-cream-card">
          <div className="flex items-center justify-between border-b border-line p-5">
            <div>
              <h3 className="font-semibold text-ink">
                Submitted Reports
              </h3>

              <p className="mt-1 text-xs text-ink-muted">
                Showing {filteredReports.length} of {sampleReports.length} reports
              </p>
            </div>
          </div>

          {filteredReports.length === 0 ? (
            <div className="p-10 text-center">
              <ClipboardList
                size={32}
                className="mx-auto text-ink-subtle"
              />

              <p className="mt-3 font-medium text-ink">
                No reports found
              </p>

              <p className="mt-1 text-sm text-ink-muted">
                Try changing your search or filter criteria.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead>
                  <tr className="border-b border-line text-xs text-ink-muted">
                    <th className="px-5 py-4 font-medium">Report</th>
                    <th className="px-5 py-4 font-medium">Student</th>
                    <th className="px-5 py-4 font-medium">Category</th>
                    <th className="px-5 py-4 font-medium">Priority</th>
                    <th className="px-5 py-4 font-medium">Date</th>
                    <th className="px-5 py-4 font-medium">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredReports.map((report) => (
                    <tr
                      key={report.id}
                      className="border-b border-line last:border-0 hover:bg-cream/50"
                    >
                      <td className="px-5 py-4">
                        <Link
                          to={`/admin/reports/${report.id}`}
                          className="text-sm font-medium text-ink transition-colors hover:text-accent"
                        >
                          {report.title}
                        </Link>

                        <div className="mt-1 flex items-center gap-1 text-xs text-ink-muted">
                          <MapPin size={12} />
                          {report.location}
                        </div>

                        <p className="mt-1 text-xs text-ink-subtle">
                          {report.id}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm text-ink-muted">
                        {report.student}
                      </td>

                      <td className="px-5 py-4 text-sm text-ink-muted">
                        {report.category}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${getPriorityStyles(
                            report.priority
                          )}`}
                        >
                          {report.priority}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 text-xs text-ink-muted">
                          <CalendarDays size={14} />
                          {report.date}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyles(
                            report.status
                          )}`}
                        >
                          {report.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </DashboardLayout>
  );
}