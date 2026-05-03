import { useState, useEffect, useRef } from "react";
import { useUpload } from "@workspace/object-storage-web";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Trash2, Upload, Award, FileImage, FileBadge } from "lucide-react";

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  issuedDate: string | null;
  objectPath: string;
  fileType: string;
  createdAt: string;
}

export function CertificatesManager() {
  const [certs, setCerts] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [issuer, setIssuer] = useState("");
  const [issuedDate, setIssuedDate] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  const formRef = useRef({ title, issuer, issuedDate, selectedFile });
  formRef.current = { title, issuer, issuedDate, selectedFile };

  useEffect(() => {
    fetch("/api/certificates", { credentials: "include" })
      .then((r) => r.json())
      .then((d: { certificates: Certificate[] }) => setCerts(d.certificates ?? []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const { uploadFile, isUploading, progress } = useUpload();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    const { title: t, issuer: iss, issuedDate: iDate, selectedFile: file } = formRef.current;
    if (!file) { setFormError("Please select a file."); return; }
    if (!t.trim() || !iss.trim()) { setFormError("Title and issuer are required."); return; }

    setSaving(true);
    const result = await uploadFile(file);
    if (!result) {
      setFormError("Upload failed. Please try again.");
      setSaving(false);
      return;
    }

    const fileType = file.type.startsWith("image/") ? "image" : "pdf";
    const res = await fetch("/api/admin/certificates", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: t.trim(),
        issuer: iss.trim(),
        issuedDate: iDate || null,
        objectPath: result.objectPath,
        fileType,
      }),
    });

    if (!res.ok) {
      setFormError("File uploaded but failed to save details. Try again.");
      setSaving(false);
      return;
    }

    const data = await res.json() as { certificate: Certificate };
    setCerts((prev) => [...prev, data.certificate]);
    setTitle("");
    setIssuer("");
    setIssuedDate("");
    setSelectedFile(null);
    setPreview(null);
    setFormSuccess("Certificate uploaded successfully.");
    setSaving(false);
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setSelectedFile(file);
    setPreview(file.type.startsWith("image/") ? URL.createObjectURL(file) : null);
  }

  async function handleDelete(id: number) {
    setDeleteId(id);
    await fetch(`/api/admin/certificates/${id}`, { method: "DELETE", credentials: "include" });
    setCerts((prev) => prev.filter((c) => c.id !== id));
    setDeleteId(null);
  }

  const isBusy = saving || isUploading;

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-4xl mx-auto p-6 space-y-8">

        {/* Upload form */}
        <div className="border border-border rounded-lg bg-card/50 p-6">
          <div className="flex items-center gap-2 mb-5">
            <Upload className="h-4 w-4 text-primary" />
            <h2 className="font-mono text-sm font-semibold uppercase tracking-wider text-foreground">Upload Certificate</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Certificate Title</Label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Simulink Onramp"
                  className="font-mono text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Issuing Organisation</Label>
                <Input
                  value={issuer}
                  onChange={(e) => setIssuer(e.target.value)}
                  placeholder="e.g. MathWorks"
                  className="font-mono text-sm"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Date Issued (optional)</Label>
              <Input
                type="month"
                value={issuedDate}
                onChange={(e) => setIssuedDate(e.target.value)}
                className="font-mono text-sm w-48"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Certificate File</Label>
              <div className="flex items-center gap-3 flex-wrap">
                <label className="cursor-pointer flex items-center gap-2 px-4 py-2 border border-dashed border-border rounded-md text-sm text-muted-foreground hover:border-primary hover:text-foreground transition-colors font-mono">
                  <FileImage className="h-4 w-4" />
                  {selectedFile ? selectedFile.name : "Choose image or PDF"}
                  <input type="file" accept="image/*,.pdf" onChange={handleFileChange} className="hidden" />
                </label>
                {preview && (
                  <img src={preview} alt="preview" className="h-14 w-20 object-cover rounded border border-border" />
                )}
              </div>
            </div>

            {formError && (
              <p className="text-xs text-red-500 font-mono bg-red-500/10 border border-red-500/20 rounded px-3 py-2">{formError}</p>
            )}
            {formSuccess && (
              <p className="text-xs text-green-500 font-mono bg-green-500/10 border border-green-500/20 rounded px-3 py-2">{formSuccess}</p>
            )}

            <Button type="submit" disabled={isBusy} className="font-mono font-medium">
              {isBusy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  {isUploading && progress > 0 ? `Uploading ${progress}%…` : "Saving…"}
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Certificate
                </>
              )}
            </Button>
          </form>
        </div>

        {/* Certificate list */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-primary" />
            <h2 className="font-mono text-sm font-semibold uppercase tracking-wider text-foreground">
              Uploaded Certificates ({certs.length})
            </h2>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : certs.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground font-mono text-sm border border-dashed border-border rounded-lg">
              No certificates uploaded yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {certs.map((cert) => (
                <div key={cert.id} className="border border-border rounded-lg bg-card/40 overflow-hidden group relative">
                  {cert.fileType === "image" ? (
                    <img
                      src={`/api/storage${cert.objectPath}`}
                      alt={cert.title}
                      className="w-full h-36 object-cover bg-muted"
                    />
                  ) : (
                    <div className="w-full h-36 flex items-center justify-center bg-muted">
                      <FileBadge className="h-10 w-10 text-muted-foreground" />
                    </div>
                  )}
                  <div className="p-3">
                    <p className="font-semibold text-sm text-foreground leading-tight">{cert.title}</p>
                    <p className="text-xs text-muted-foreground font-mono mt-0.5">{cert.issuer}</p>
                    {cert.issuedDate && (
                      <p className="text-xs text-muted-foreground/60 font-mono mt-0.5">{cert.issuedDate}</p>
                    )}
                  </div>
                  <button
                    onClick={() => handleDelete(cert.id)}
                    disabled={deleteId === cert.id}
                    className="absolute top-2 right-2 h-7 w-7 bg-background/80 border border-border rounded flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-500"
                  >
                    {deleteId === cert.id ? <Loader2 className="h-3 w-3 animate-spin" /> : <Trash2 className="h-3 w-3" />}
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
