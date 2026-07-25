import { useState, useRef } from "react";
import { Upload, File, X, CheckCircle, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function UploadBox({ onUpload, accept = ".jpg,.png,.jpeg,.dcm", maxSize = 50 }) {
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState(null);
  const inputRef = useRef();

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    if (f) validateAndSet(f);
  };

  const handleSelect = (e) => {
    const f = e.target.files[0];
    if (f) validateAndSet(f);
  };

  const validateAndSet = (f) => {
    const ext = "." + f.name.split(".").pop().toLowerCase();
    const allowed = accept.split(",").map((a) => a.trim().toLowerCase());
    if (!allowed.includes(ext) && !allowed.includes("." + ext)) {
      setStatus("error");
      return;
    }
    if (f.size > maxSize * 1024 * 1024) {
      setStatus("error");
      return;
    }
    setFile(f);
    setStatus(null);
    simulateUpload(f);
  };

  const simulateUpload = (currentFile) => {
    setUploading(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setUploading(false);
          setStatus("success");
          if (onUpload) onUpload(currentFile);
          return 100;
        }
        return p + Math.random() * 15;
      });
    }, 200);
  };

  const reset = () => {
    setFile(null);
    setStatus(null);
    setProgress(0);
    setUploading(false);
  };

  return (
    <div className="w-full">
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => !uploading && inputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
          dragOver ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-blue-400 hover:bg-gray-50"
        }`}
      >
        <input ref={inputRef} type="file" accept={accept} onChange={handleSelect} className="hidden" />
        <div className="flex flex-col items-center gap-3">
          <div className="p-3 bg-blue-50 rounded-xl">
            <Upload size={28} className="text-blue-600" />
          </div>
          <div>
            <p className="text-base font-medium text-gray-700">
              {dragOver ? "Drop your file here" : "Drag & drop or browse files"}
            </p>
            <p className="text-sm text-gray-400 mt-1">Supported: {accept} (Max {maxSize}MB)</p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {file && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 p-4 bg-white rounded-xl border border-gray-200"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${status === "success" ? "bg-emerald-50" : status === "error" ? "bg-red-50" : "bg-gray-100"}`}>
                {status === "success" ? <CheckCircle size={20} className="text-emerald-600" />
                  : status === "error" ? <AlertCircle size={20} className="text-red-500" />
                  : <File size={20} className="text-gray-500" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-700 truncate">{file.name}</p>
                <p className="text-xs text-gray-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              {!uploading && <button onClick={reset} className="p-1 hover:bg-gray-100 rounded"><X size={16} className="text-gray-400" /></button>}
            </div>
            {uploading && (
              <div className="mt-3">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Uploading...</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    className="h-full bg-blue-600 rounded-full"
                  />
                </div>
              </div>
            )}
            {status === "success" && <p className="text-xs text-emerald-600 mt-2">Upload completed successfully</p>}
            {status === "error" && <p className="text-xs text-red-500 mt-2">Invalid file format or size exceeded</p>}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
