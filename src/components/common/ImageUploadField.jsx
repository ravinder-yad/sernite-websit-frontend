import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { Upload, Link2, Loader2, X, Image as ImageIcon } from "lucide-react";
import api from "../../api/axios";

/**
 * Dual-mode Image Upload Field (Multer file upload OR direct URL paste + preview).
 *
 * Props:
 * - label: string
 * - value: string (URL or /uploads/... path)
 * - onChange: (nextUrl: string) => void
 * - endpoint: "/upload/image" (admin) | "/upload/public-image" (public user reviews)
 * - shape: "circle" | "cover"
 * - maxSizeMB: number (display hint)
 * - placeholder: string
 * - required: boolean
 */
const ImageUploadField = ({
  label = "Image",
  value = "",
  onChange,
  endpoint = "/upload/image",
  shape = "cover",
  maxSizeMB = 5,
  placeholder = "https://example.com/image.jpg",
  required = false,
}) => {
  const inputRef = useRef(null);
  const [mode, setMode] = useState("upload"); // "upload" | "url"
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowed.includes(file.type)) {
      toast.error("Please select a JPG, PNG, WEBP, or GIF image.");
      e.target.value = "";
      return;
    }
    if (file.size > maxSizeMB * 1024 * 1024) {
      toast.error(`Image must be smaller than ${maxSizeMB} MB.`);
      e.target.value = "";
      return;
    }

    const formData = new FormData();
    formData.append("image", file);

    setUploading(true);
    try {
      const res = await api.post(endpoint, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (res.data?.url) {
        onChange(res.data.url);
        toast.success("Image uploaded!");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not upload image.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="block text-xs font-bold text-slate-700">
          {label}{" "}
          {required ? (
            <span className="text-rose-500">*</span>
          ) : (
            <span className="text-slate-400 font-normal">(optional)</span>
          )}
        </label>

        {/* Mode Toggle: Upload vs URL */}
        <div className="inline-flex items-center rounded-lg bg-slate-100 p-0.5 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setMode("upload")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
              mode === "upload"
                ? "bg-white text-blue-700 shadow-xs"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Upload className="w-3 h-3" />
            Upload
          </button>
          <button
            type="button"
            onClick={() => setMode("url")}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
              mode === "url"
                ? "bg-white text-blue-700 shadow-xs"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Link2 className="w-3 h-3" />
            URL
          </button>
        </div>
      </div>

      {/* Input Area */}
      {mode === "upload" ? (
        <div>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="w-full rounded-xl border border-dashed border-slate-300 hover:border-blue-400 bg-[#F8FAFC] hover:bg-blue-50/30 px-4 py-3 flex items-center justify-center gap-2.5 text-xs font-semibold text-slate-600 hover:text-blue-700 transition-colors cursor-pointer disabled:opacity-60"
          >
            {uploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                Uploading image...
              </>
            ) : (
              <>
                <ImageIcon className="w-4 h-4 text-blue-600" />
                <span>
                  Click to choose image{" "}
                  <span className="text-slate-400 font-normal">
                    (JPG, PNG, WEBP, GIF · max {maxSizeMB} MB)
                  </span>
                </span>
              </>
            )}
          </button>
        </div>
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl bg-[#F8FAFC] border border-slate-200 px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
        />
      )}

      {/* Live Preview */}
      {value && (
        <div
          className={`relative mt-2 ${
            shape === "circle" ? "flex items-center gap-3 p-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80" : ""
          }`}
        >
          {shape === "circle" ? (
            <>
              <img
                src={value}
                alt="Avatar preview"
                className="w-12 h-12 rounded-full object-cover border border-slate-200 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold text-slate-800">
                  Image ready
                </p>
                <p className="text-[10.5px] text-slate-400 truncate">{value}</p>
              </div>
              <button
                type="button"
                onClick={() => onChange("")}
                aria-label="Remove image"
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <img
                src={value}
                alt="Preview"
                className="w-full aspect-video max-h-40 rounded-xl object-cover border border-slate-200"
              />
              <button
                type="button"
                onClick={() => onChange("")}
                aria-label="Remove image"
                className="absolute top-2 right-2 p-1.5 rounded-full bg-slate-950/70 hover:bg-rose-600 text-white shadow-sm cursor-pointer transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default ImageUploadField;
