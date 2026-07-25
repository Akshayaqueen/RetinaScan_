import { motion } from "framer-motion";

export default function Timeline({ items }) {
  return (
    <div className="relative">
      <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gray-200" />
      <div className="space-y-6">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="relative flex gap-6"
          >
            <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
              item.active ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-400"
            }`}>
              {item.icon}
            </div>
            <div className="flex-1 pb-6">
              <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">{item.title}</h4>
                  <span className="text-xs text-gray-400">{item.date}</span>
                </div>
                <p className="text-sm text-gray-600">{item.description}</p>
                {item.meta && (
                  <div className="flex gap-3 mt-3 pt-3 border-t border-gray-100">
                    {item.meta.map((m, i) => (
                      <span key={i} className="text-xs px-2 py-1 bg-gray-50 rounded-md text-gray-500">{m}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
