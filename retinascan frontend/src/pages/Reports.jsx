import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FileText, Download, Eye, ChevronRight } from "lucide-react";
import SearchBar from "../components/ui/SearchBar";
import FilterBar from "../components/ui/FilterBar";
import Table from "../components/ui/Table";
import EmptyState from "../components/ui/EmptyState";
import { getReports } from "../services/api";

const diseaseColors = {
  Normal: "text-emerald-600 bg-emerald-50",
  Diabetic: "text-amber-600 bg-amber-50",
  Cataract: "text-blue-600 bg-blue-50",
  Glaucoma: "text-orange-600 bg-orange-50",
};

const filters = [
  { label: "All", value: "all" },
  { label: "Normal", value: "Normal" },
  { label: "Cataract", value: "Cataract" },
  { label: "Diabetic", value: "Diabetic" },
  { label: "Glaucoma", value: "Glaucoma" },
];

export default function ReportsPage() {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [view, setView] = useState("table");

  useEffect(() => {
    getReports()
      .then(setReports)
      .catch((err) => setError(err.message || "Could not load reports."))
      .finally(() => setLoading(false));
  }, []);

  const filtered = reports.filter((r) => {
    const patientName = r.patient?.name || "";
    const matchesSearch =
      patientName.toLowerCase().includes(search.toLowerCase()) ||
      r.disease.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = activeFilter === "all" || r.disease === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6"
      >
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Reports</h2>
          <p className="text-gray-500">{filtered.length} reports found</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-64">
            <SearchBar value={search} onChange={setSearch} placeholder="Search reports..." />
          </div>
          <div className="flex border border-gray-200 rounded-xl overflow-hidden">
            <button onClick={() => setView("table")} className={`px-3 py-2 text-sm ${view === "table" ? "bg-blue-600 text-white" : "text-gray-500 hover:bg-gray-50"}`}>
              Table
            </button>
            <button onClick={() => setView("cards")} className={`px-3 py-2 text-sm ${view === "cards" ? "bg-blue-600 text-white" : "text-gray-500 hover:bg-gray-50"}`}>
              Cards
            </button>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="mb-6"
      >
        <FilterBar filters={filters} activeFilter={activeFilter} onFilterChange={setActiveFilter} />
      </motion.div>

      {loading ? (
        <p className="text-center text-gray-400 py-16">Loading reports...</p>
      ) : error ? (
        <p className="text-center text-red-500 py-16">{error}</p>
      ) : filtered.length === 0 ? (
        <EmptyState icon={FileText} title="No reports found" description="No reports match your current search or filter criteria." />
      ) : view === "table" ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
        >
          <Table
            columns={[
              { header: "Patient", render: (row) => row.patient?.name || "—" },
              { header: "Date", render: (row) => new Date(row.scan_date).toLocaleDateString() },
              { header: "Disease", render: (row) => (
                <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${diseaseColors[row.disease] || "text-gray-600 bg-gray-100"}`}>{row.disease}</span>
              )},
              { header: "DR Severity", render: (row) => row.dr_severity || "—" },
              { header: "Confidence", render: (row) => `${Math.round(row.confidence * 100)}%` },
              { header: "Actions", render: (row) => (
                <div className="flex gap-1">
                  <button onClick={(e) => { e.stopPropagation(); navigate(`/analysis/${row.id}`); }} className="p-1.5 hover:bg-blue-50 rounded-lg text-blue-600"><Eye size={14} /></button>
                  <button onClick={(e) => { e.stopPropagation(); window.open(row.pdf_url, "_blank"); }} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500"><Download size={14} /></button>
                </div>
              )},
            ]}
            data={filtered}
            onRowClick={(row) => navigate(`/analysis/${row.id}`)}
          />
        </motion.div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((report, i) => (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => navigate(`/analysis/${report.id}`)}
              className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-blue-50 rounded-xl">
                  <FileText size={18} className="text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{report.patient?.name || "—"}</p>
                  <p className="text-xs text-gray-400">{new Date(report.scan_date).toLocaleDateString()}</p>
                </div>
                <ChevronRight size={16} className="text-gray-300" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Disease</span>
                  <span className="font-medium text-gray-900">{report.disease}</span>
                </div>
                {report.dr_severity && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">DR Severity</span>
                    <span className="text-gray-700">{report.dr_severity}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${diseaseColors[report.disease] || "text-gray-600 bg-gray-100"}`}>
                    {Math.round(report.confidence * 100)}% confidence
                  </span>
                  <Download
                    size={14}
                    className="text-gray-400 cursor-pointer hover:text-gray-600"
                    onClick={(e) => { e.stopPropagation(); window.open(report.pdf_url, "_blank"); }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
