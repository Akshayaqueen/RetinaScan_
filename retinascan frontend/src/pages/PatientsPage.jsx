import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import SearchBar from "../components/ui/SearchBar";
import PatientCard from "../components/ui/PatientCard";
import EmptyState from "../components/ui/EmptyState";
import { Users } from "lucide-react";
import { getPatients } from "../services/api";

export default function PatientsPage() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getPatients()
      .then(setPatients)
      .catch((err) => setError(err.message || "Could not load patients."))
      .finally(() => setLoading(false));
  }, []);

  const filtered = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) || p.mrn.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6"
      >
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Patients</h2>
          <p className="text-gray-500">{filtered.length} patients registered</p>
        </div>
        <div className="w-72">
          <SearchBar value={search} onChange={setSearch} placeholder="Search by name or MRN..." />
        </div>
      </motion.div>

      {loading ? (
        <p className="text-center text-gray-400 py-16">Loading patients...</p>
      ) : error ? (
        <p className="text-center text-red-500 py-16">{error}</p>
      ) : filtered.length === 0 ? (
        <EmptyState icon={Users} title="No patients found" description="No patients match your search, or none have been registered yet." />
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {filtered.map((patient, i) => (
            <motion.div
              key={patient.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
            >
              <PatientCard patient={patient} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
