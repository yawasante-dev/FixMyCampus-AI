import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PlusCircle, Search } from "lucide-react";
import { DashboardLayout } from "../../components/DashboardLayout";
import { Button } from "../../components/ui";
import { useAuth } from "../../context/authContextValue";
import { supabase } from "../../lib/supabase";

interface IssueItem {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  priority: string;
  status: "Pending" | "In Progress" | "Resolved";
  image_url: string | null;
  created_at: string;
}

const STATUS_FILTERS = ["All", "Pending", "In Progress", "Resolved"] as const;

const statusStyles: Record<string, string> = {
  Pending: "border border-line bg-cream text-ink-muted",
  "In Progress": "border border-accent bg-cream text-accent",
  Resolved: "border border-ink bg-ink text-cream",
};

function MyReports() {
  const { user } = useAuth();
  const [reports, setReports] = useState<IssueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<(typeof STATUS_FILTERS)[number]>("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!user) return;
    let active = true;

    supabase
      .from("issues")
      .select(
        "id, title, description, category, location, priority, status, image_url, created_at"
      )
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (!error && data) {
          setReports(data as IssueItem[]);
        }
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [user]);

  const filtered = reports.filter((item) => {
    const matchesStatus = filter === "All" || item.status === filter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <DashboardLayout title="My Reports">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-serif text-3xl font-normal tracking-tight text-ink">
            My Reports
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            All campus issues you have submitted and their current status.
          </p>
        </div>

        <Link to="/dashboard/report-issue">
          <Button variant="accent">
            <PlusCircle size={16} strokeWidth={1.5} />
            Report an Issue
          </Button>
        </Link>
      </div>

      {/* Filters and Search */}
      <div className="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {STATUS_FILTERS.map((status) => {
            const active = filter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(status)}
                className={`rounded-ui border px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  active
                    ? "border-ink bg-ink text-cream"
                    : "border-line bg-cream-card text-ink-muted hover:border-ink hover:text-ink"
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search
            size={15}
            strokeWidth={1.5}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-subtle"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title or location"
            className="w-full rounded-ui border border-line bg-cream-card py-2 pl-9 pr-3 text-xs text-ink placeholder:text-ink-subtle transition-colors duration-150 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>
      </div>

      {/* Reports List */}
      <div className="mt-6 rounded-ui border border-line bg-cream-card">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead className="border-b border-line text-xs font-medium text-ink-subtle">
              <tr>
                <th className="px-6 py-3.5 font-medium">Issue</th>
                <th className="px-6 py-3.5 font-medium">Location</th>
                <th className="px-6 py-3.5 font-medium">Urgency</th>
                <th className="px-6 py-3.5 font-medium">Date</th>
                <th className="px-6 py-3.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {loading ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-10 text-center text-sm text-ink-muted"
                  >
                    Loading your reports...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-10 text-center text-sm text-ink-muted"
                  >
                    {reports.length === 0
                      ? "No reports submitted yet."
                      : "No reports match your current filter."}
                  </td>
                </tr>
              ) : (
                filtered.map((report) => (
                  <tr
                    key={report.id}
                    className="transition-colors duration-150 hover:bg-cream-hover/50"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {report.image_url && (
                          <img
                            src={report.image_url}
                            alt={report.title}
                            className="h-10 w-10 shrink-0 rounded-sm border border-line object-cover"
                          />
                        )}
                        <div>
                          <p className="text-sm font-medium text-ink">
                            {report.title}
                          </p>
                          <p className="mt-0.5 text-xs text-ink-subtle">
                            {report.id.slice(0, 8).toUpperCase()} ·{" "}
                            {report.category}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-ink-muted">
                      {report.location}
                    </td>
                    <td className="px-6 py-4 text-xs text-ink-muted">
                      {report.priority}
                    </td>
                    <td className="px-6 py-4 text-sm text-ink-muted">
                      {new Date(report.created_at).toLocaleDateString(
                        undefined,
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        }
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-block rounded-sm px-2.5 py-1 text-xs font-medium ${statusStyles[report.status]}`}
                      >
                        {report.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default MyReports;
