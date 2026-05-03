import { useState, useEffect, useRef } from "react";
import { useUpload } from "@workspace/object-storage-web";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Trash2, Upload, Image, Video, User, FolderOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { portfolioData } from "@/data/portfolioData";

type Category = "profile" | "project" | "gallery";

interface MediaItem {
  id: number;
  title: string | null;
  caption: string | null;
  objectPath: string;
  fileType: string;
  category: string;
  projectId: string | null;
  createdAt: string;
}

const CATEGORIES: { id: Category; label: string; icon: React.ElementType; hint: string }[] = [
  { id: "profile", label: "My Photo", icon: User, hint: "Your personal photo shown in the About section" },
  { id: "project", label: "Project Media", icon: FolderOpen, hint: "Photos and videos attached to your projects" },
  { id: "gallery", label: "Gallery", icon: Image, hint: "A public media gallery visible to visitors" },
];

export function MediaManager() {
  const [activeCategory, setActiveCategory] = useState<Category>("profile");
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [caption, setCaption] = useState("");
  const [projectId, setProjectId] = useState(portfolioData.featuredProjects[0]?.id ?? "");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  const formRef = useRef({ caption, projectId, selectedFile });
  formRef.current = { caption, projectId, selectedFile };

  const { uploadFile, isUploading, progress } = useUpload();

  async function loadItems(cat: Category) {
    setLoading(true);
    try {
      const res = await fetch(`/api/media?category=${cat}`, { credentials: "include" });
      const d = await res.json() as { items: MediaItem[] };
      setItems(d.items ?? []);
    } catch { /* ignore */ }
    setLoading(false);
  }

  useEffect(() => { loadItems(activeCategory); }, [activeCategory]);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    if (file.type.startsWith("image/") || file.type.startsWith("video/")) {
      setPreview(URL.createObjectURL(file));
    } else setPreview(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(""); setFormSuccess("");
    const { caption: cap, projectId: pid, selectedFile: file } = formRef.current;
    if (!file) { setFormError("Please select a file."); return; }
    setSaving(true);

    const result = await uploadFile(file);
    if (!result) { setFormError("Upload failed. Please try again."); setSaving(false); return; }

    const fileType = file.type.startsWith("video/") ? "video" : "image";
    const body: Record<string, string | number | null> = {
      objectPath: result.objectPath,
      fileType,
      category: activeCategory,
      caption: cap || null,
      sortOrder: 0,
    };
    if (activeCategory === "project") body.projectId = pid;

    const res = await fetch("/api/admin/media", {
      method: "POST", credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) { setFormError("Upload succeeded but failed to save details."); setSaving(false); return; }
    const data = await res.json() as { item: MediaItem };

    if (activeCategory === "profile") {
      setItems([data.item]);
    } else {
      setItems((prev) => [...prev, data.item]);
    }
    setCaption(""); setSelectedFile(null); setPreview(null);
    setFormSuccess("Uploaded successfully.");
    setSaving(false);
  }

  async function handleDelete(id: number) {
    setDeleteId(id);
    await fetch(`/api/admin/media/${id}`, { method: "DELETE", credentials: "include" });
    setItems((prev) => prev.filter((m) => m.id !== id));
    setDeleteId(null);
  }

  const isBusy = saving || isUploading;
  const accepts = activeCategory === "gallery" ? "image/*,video/*" : activeCategory === "project" ? "image/*,video/*" : "image/*";

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto p-6 space-y-6">

        {/* Category tabs */}
        <div className="flex gap-1 bg-muted/30 rounded-lg p-1 border border-border">
          {CATEGORIES.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => { setActiveCategory(id); setFormError(""); setFormSuccess(""); setSelectedFile(null); setPreview(null); }}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-md text-xs font-mono font-medium transition-colors",
                activeCategory === id ? "bg-background text-primary border border-border shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="h-3.5 w-3.5" /> {label}
            </button>
          ))}
        </div>

        <p className="text-xs text-muted-foreground font-mono">
          {CATEGORIES.find(c => c.id === activeCategory)?.hint}
        </p>

        {/* Upload form */}
        <div className="border border-border rounded-lg bg-card/50 p-5">
          <div className="flex items-center gap-2 mb-4">
            <Upload className="h-4 w-4 text-primary" />
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider">
              {activeCategory === "profile" ? "Upload Your Photo" : activeCategory === "project" ? "Add Project Media" : "Add to Gallery"}
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {activeCategory === "project" && (
              <div className="space-y-1.5">
                <Label className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Project</Label>
                <select
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  className="w-full h-9 rounded-md border border-input bg-background px-3 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-ring"
                >
                  {portfolioData.featuredProjects.map((p) => (
                    <option key={p.id} value={p.id}>{p.title}</option>
                  ))}
                </select>
              </div>
            )}

            {activeCategory !== "profile" && (
              <div className="space-y-1.5">
                <Label className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Caption (optional)</Label>
                <Input
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Describe what's shown…"
                  className="font-mono text-sm"
                />
              </div>
            )}

            <div className="space-y-1.5">
              <Label className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                {activeCategory === "profile" ? "Photo (JPG, PNG)" : "File (Image or Video)"}
              </Label>
              <div className="flex items-start gap-3 flex-wrap">
                <label className="cursor-pointer flex items-center gap-2 px-4 py-2 border border-dashed border-border rounded-md text-sm text-muted-foreground hover:border-primary hover:text-foreground transition-colors font-mono">
                  {activeCategory === "gallery" || activeCategory === "project" ? <Video className="h-4 w-4" /> : <Image className="h-4 w-4" />}
                  {selectedFile ? selectedFile.name : "Choose file…"}
                  <input type="file" accept={accepts} onChange={handleFileChange} className="hidden" />
                </label>
                {preview && (
                  selectedFile?.type.startsWith("video/") ? (
                    <video src={preview} className="h-20 rounded border border-border" controls muted />
                  ) : (
                    <img src={preview} alt="preview" className="h-20 rounded border border-border object-cover" />
                  )
                )}
              </div>
            </div>

            {formError && <p className="text-xs text-red-500 font-mono bg-red-500/10 border border-red-500/20 rounded px-3 py-2">{formError}</p>}
            {formSuccess && <p className="text-xs text-green-500 font-mono bg-green-500/10 border border-green-500/20 rounded px-3 py-2">{formSuccess}</p>}

            <Button type="submit" disabled={isBusy} className="font-mono text-sm">
              {isBusy ? (
                <><Loader2 className="h-4 w-4 animate-spin mr-2" />{isUploading && progress > 0 ? `Uploading ${progress}%…` : "Saving…"}</>
              ) : (
                <><Upload className="h-4 w-4 mr-2" />Upload</>
              )}
            </Button>
          </form>
        </div>

        {/* Uploaded items */}
        <div className="space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {activeCategory === "profile" ? "Current Photo" : `Uploaded (${items.length})`}
          </p>

          {loading ? (
            <div className="flex justify-center py-10"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
          ) : items.length === 0 ? (
            <div className="text-center py-10 text-muted-foreground font-mono text-xs border border-dashed border-border rounded-lg">
              Nothing uploaded yet.
            </div>
          ) : (
            <div className={cn("grid gap-4", activeCategory === "profile" ? "grid-cols-1 max-w-xs" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4")}>
              {items.map((item) => (
                <div key={item.id} className="relative group border border-border rounded-lg overflow-hidden bg-card/40">
                  {item.fileType === "video" ? (
                    <video src={`/api/storage${item.objectPath}`} className="w-full h-32 object-cover bg-muted" muted playsInline />
                  ) : (
                    <img src={`/api/storage${item.objectPath}`} alt={item.caption ?? ""} className="w-full h-32 object-cover bg-muted" />
                  )}
                  {item.caption && (
                    <p className="px-2 py-1.5 text-[10px] text-muted-foreground font-mono truncate">{item.caption}</p>
                  )}
                  {item.projectId && (
                    <p className="px-2 pb-1.5 text-[10px] text-primary/70 font-mono truncate">{item.projectId}</p>
                  )}
                  <button
                    onClick={() => handleDelete(item.id)}
                    disabled={deleteId === item.id}
                    className="absolute top-1.5 right-1.5 h-6 w-6 bg-background/80 border border-border rounded flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-500"
                  >
                    {deleteId === item.id ? <Loader2 className="h-3 w-3 animate-spin" /> : <Trash2 className="h-3 w-3" />}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
