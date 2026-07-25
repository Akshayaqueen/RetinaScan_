import { motion } from "framer-motion";
import { Star, Users } from "lucide-react";

export default function DoctorCard({ doctor }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center text-white font-semibold text-lg flex-shrink-0">
          {doctor.name.split(" ")[1]?.[0] || doctor.name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900">{doctor.name}</h3>
          <p className="text-sm text-blue-600">{doctor.specialization}</p>
        </div>
        <div className="flex items-center gap-1 text-amber-500">
          <Star size={14} fill="currentColor" />
          <span className="text-sm font-medium text-gray-700">{doctor.rating}</span>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-4 text-sm text-gray-500">
        <div className="flex items-center gap-1.5">
          <Users size={14} />
          <span>{doctor.patients} patients</span>
        </div>
        <span className="text-xs text-gray-400">{doctor.email}</span>
      </div>
    </motion.div>
  );
}
