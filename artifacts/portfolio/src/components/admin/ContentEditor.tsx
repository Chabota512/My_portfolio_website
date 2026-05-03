import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUpload } from "@workspace/object-storage-web";
import {
  Loader2, Save, Plus, Trash2, ChevronDown, ChevronUp, Sparkles, Check, X, Image as ImageIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ─── Field schema types ──────────────────────────────────────────────────── */
type FieldType = "text" | "textarea" | "tags" | "image";
interface FieldDef { key: string; label: string; type: FieldType }

const ARRAY_SCHEMAS: Record<string, FieldDef[]> = {
  whatIDo: [
    { key: "title",       label: "Title",                         type: "text"     },
    { key: "description", label: "Description",                   type: "textarea" },
    { key: "tools",       label: "Tools (comma-separated)",       type: "tags"     },
    { key: "icon",        label: "Icon name (e.g. Cpu, Code…)",   type: "text"     },
    { key: "image",       label: "Photo / Image",                 type: "image"    },
  ],
  featuredProjects: [
    { key: "title",    label: "Title",                            type: "text"     },
    { key: "category", label: "Category",                         type: "text"     },
    { key: "summary",  label: "Summary",                          type: "textarea" },
    { key: "problem",  label: "Problem",                          type: "textarea" },
    { key: "approach", label: "Approach",                         type: "textarea" },
    { key: "tools",    label: "Tools (comma-separated)",          type: "tags"     },
    { key: "results",  label: "Results",                          type: "textarea" },
    { key: "image",    label: "Project Image / Video",            type: "image"    },
  ],
  explorations: [
    { key: "title",       label: "Title",                         type: "text"     },
    { key: "description", label: "Description",                   type: "textarea" },
    { key: "tags",        label: "Tags (comma-separated)",        type: "tags"     },
    { key: "image",       label: "Photo / Image",                 type: "image"    },
  ],
  skills: [
    { key: "category", label: "Category",                         type: "text"     },
    { key: "items",    label: "Skills (comma-separated)",         type: "tags"     },
  ],
  achievements: [
    { key: "year",        label: "Year",                          type: "text"     },
    { key: "title",       label: "Title",                         type: "text"     },
    { key: "description", label: "Description",                   type: "textarea" },
    { key: "image",       label: "Photo / Image",                 type: "image"    },
  ],
};

const OBJECT_FIELDS: Record<string, FieldDef[]> = {
  hero: [
    { key: "name",     label: "Name",     type: "text"     },
    { key: "headline", label: "Headline", type: "text"     },
    { key: "subtext",  label: "Subtext",  type: "textarea" },
  ],
  about: [
    { key: "text",  label: "About text",            type: "textarea" },
    { key: "image", label: "Your Photo",             type: "image"    },
  ],
  contact: [
    { key: "email",    label: "Email",        type: "text"     },
    { key: "phone",    label: "Phone",        type: "text"     },
    { key: "whatsapp", label: "WhatsApp",     type: "text"     },
    { key: "linkedin", label: "LinkedIn URL", type: "text"     },
    { key: "github",   label: "GitHub URL",   type: "text"     },
    { key: "location", label: "Location",     type: "text"     },
    { key: "message",  label: "Tagline",      type: "textarea" },
  ],
};

const SECTIONS = ["hero", "whatIDo", "featuredProjects", "explorations", "skills", "achievements", "about", "contact"];

/* ─── Helpers ─────────────────────────────────────────────────────────────── */
function tagsToString(val: unknown): string {
  if (Array.isArray(val)) return val.join(", ");
  return String(val ?? "");
}
function stringToTags(val: string): string[] {
  return val.split(",").map((s) => s.trim()).filter(Boolean);
}
function emptyItem(schema: FieldDef[]): Record<string, unknown> {
  const obj: Record<string, unknown> = { id: `item-${Date.now()}` };
  for (const f of schema) {
    obj[f.key] = f.type === "tags" ? [] : "";
  }
  return obj;
}
function itemTitle(item: Record<string, unknown>): string {
  return (item.title ?? item.category ?? item.name ?? "New item") as string;
}

/* ─── Image Upload Field ──────────────────────────────────────────────────── */
function ImageUploadField({ value, onChange }: { value: string; onChange: (path: string) => void }) {
  const { uploadFile, isUploading, progress } = useUpload();

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const result = await uploadFile(file);
    if (result) onChange(result.objectPath);
  }

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <label className={cn(
        "cursor-pointer flex items-center gap-2 px-3 py-1.5 border border-dashed border-border rounded text-xs font-mono transition-colors",
        isUploading ? "text-primary border-primary/50" : "text-muted-foreground hover:border-primary hover:text-foreground"
      )}>
        {isUploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ImageIcon className="h-3.5 w-3.5" />}
        {isUploading ? `Uploading ${progress}%…` : value ? "Replace image" : "Upload image"}
        <input type="file" accept="image/*,video/*" onChange={handleChange} disabled={isUploading} className="hidden" />
      </label>

      {value && !isUploading && (
        <div className="relative group">
          <img
            src={`/api/storage${value}`}
            alt=""
            className="h-14 w-20 object-cover rounded border border-border"
          />
          <button
            type="button"
            onClick={() => onChange("")}
            className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-background border border-border flex items-center justify-center hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-500 transition-colors"
          >
            <X className="h-2.5 w-2.5" />
          </button>
        </div>
      )}
    </div>
  );
}

/* ─── AI edit panel ───────────────────────────────────────────────────────── */
function AIEditPanel({
  section, currentData, onApply,
}: {
  section: string;
  currentData: unknown;
  onApply: (newData: unknown) => void;
}) {
  const [open, setOpen] = useState(false);
  const [instruction, setInstruction] = useState("");
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<unknown | null>(null);
  const [error, setError] = useState("");
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!instruction.trim()) return;
    setLoading(true);
    setPreview(null);
    setError("");
    try {
      const res = await fetch("/api/admin/ai-content-edit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ section, currentData, instruction }),
      });
      if (!res.ok) {
        const e = (await res.json()) as { error: string };
        throw new Error(e.error);
      }
      const { data } = (await res.json()) as { data: unknown };
      setPreview(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "AI edit failed";
      setError(msg);
      toast({ title: "AI error", description: msg, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleApply = () => {
    if (preview !== null) {
      onApply(preview);
      setPreview(null);
      setInstruction("");
      setOpen(false);
    }
  };

  return (
    <div className="mb-6 border border-primary/20 rounded-lg bg-primary/5 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-2 px-4 py-3 text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
      >
        <Sparkles className="h-4 w-4" />
        <span>AI Edit — describe what you want to change</span>
        {open ? <ChevronUp className="h-4 w-4 ml-auto" /> : <ChevronDown className="h-4 w-4 ml-auto" />}
      </button>

      {open && (
        <div className="px-4 pb-4 space-y-3 border-t border-primary/20">
          <Textarea
            placeholder={`e.g. "Add a new project called Smart Home Controller about Arduino-based home automation" or "Update the Motorized Gyroscope summary to mention it won a department award"`}
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            className="mt-3 min-h-[80px] text-sm bg-background"
          />
          {error && (
            <p className="text-xs text-red-500 font-mono bg-red-500/10 border border-red-500/20 rounded px-3 py-2">
              {error}
            </p>
          )}
          {preview !== null && (
            <div className="space-y-2">
              <p className="text-xs font-mono text-muted-foreground">AI preview — looks good?</p>
              <pre className="text-xs font-mono bg-secondary/60 rounded p-3 max-h-40 overflow-auto whitespace-pre-wrap">
                {JSON.stringify(preview, null, 2)}
              </pre>
              <div className="flex gap-2">
                <Button size="sm" onClick={handleApply} className="gap-1.5">
                  <Check className="h-3.5 w-3.5" /> Apply
                </Button>
                <Button size="sm" variant="outline" onClick={() => setPreview(null)} className="gap-1.5">
                  <X className="h-3.5 w-3.5" /> Discard
                </Button>
              </div>
            </div>
          )}
          {preview === null && (
            <Button size="sm" onClick={handleGenerate} disabled={loading || !instruction.trim()} className="gap-1.5">
              {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
              {loading ? "Thinking…" : "Generate"}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

/* ─── Tag / comma-list input ──────────────────────────────────────────────── */
function TagsInput({
  value, onChange, placeholder,
}: { value: string[]; onChange: (v: string[]) => void; placeholder?: string }) {
  const [raw, setRaw] = useState(value.join(", "));
  const handleBlur = () => onChange(stringToTags(raw));

  return (
    <Input
      value={raw}
      onChange={(e) => setRaw(e.target.value)}
      onBlur={handleBlur}
      placeholder={placeholder ?? "item1, item2, item3"}
      className="font-mono text-sm"
    />
  );
}

/* ─── Single item card (for arrays) ──────────────────────────────────────── */
function ItemCard({
  item, schema, onUpdate, onDelete, defaultOpen,
}: {
  item: Record<string, unknown>;
  schema: FieldDef[];
  onUpdate: (updated: Record<string, unknown>) => void;
  onDelete: () => void;
  defaultOpen?: boolean;
}) {
  const [expanded, setExpanded] = useState(defaultOpen ?? false);
  const [draft, setDraft] = useState<Record<string, unknown>>({ ...item });

  const setField = (key: string, val: unknown) => setDraft((d) => ({ ...d, [key]: val }));

  const handleSave = () => {
    onUpdate(draft);
    setExpanded(false);
  };

  return (
    <div className="border border-border rounded-lg bg-background overflow-hidden">
      <div className="flex items-center gap-3 px-4 py-3">
        {/* Thumbnail preview in collapsed state */}
        {draft.image && typeof draft.image === "string" && !expanded && (
          <img
            src={`/api/storage${draft.image}`}
            alt=""
            className="h-8 w-10 object-cover rounded border border-border shrink-0"
          />
        )}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex-1 text-left text-sm font-medium text-foreground hover:text-primary transition-colors truncate"
        >
          {itemTitle(draft) || "Untitled"}
        </button>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="p-1.5 rounded text-muted-foreground hover:text-foreground transition-colors"
          >
            {expanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="p-1.5 rounded text-muted-foreground hover:text-red-500 transition-colors"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="border-t border-border px-4 pb-4 pt-3 space-y-4 bg-secondary/20">
          {schema.map((field) => (
            <div key={field.key} className="space-y-1.5">
              <Label className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                {field.label}
              </Label>
              {field.type === "textarea" ? (
                <Textarea
                  value={String(draft[field.key] ?? "")}
                  onChange={(e) => setField(field.key, e.target.value)}
                  className="min-h-[80px] text-sm resize-y"
                />
              ) : field.type === "tags" ? (
                <TagsInput
                  value={Array.isArray(draft[field.key]) ? (draft[field.key] as string[]) : []}
                  onChange={(v) => setField(field.key, v)}
                />
              ) : field.type === "image" ? (
                <ImageUploadField
                  value={String(draft[field.key] ?? "")}
                  onChange={(path) => setField(field.key, path)}
                />
              ) : (
                <Input
                  value={String(draft[field.key] ?? "")}
                  onChange={(e) => setField(field.key, e.target.value)}
                  className="text-sm"
                />
              )}
            </div>
          ))}
          <Button size="sm" onClick={handleSave} className="gap-1.5 mt-2">
            <Check className="h-3.5 w-3.5" /> Done
          </Button>
        </div>
      )}
    </div>
  );
}

/* ─── Array section editor ────────────────────────────────────────────────── */
function ArraySectionEditor({
  section, items, onChange,
}: {
  section: string;
  items: Record<string, unknown>[];
  onChange: (items: Record<string, unknown>[]) => void;
}) {
  const schema = ARRAY_SCHEMAS[section] ?? [];

  const updateItem = (idx: number, updated: Record<string, unknown>) => {
    const next = [...items];
    next[idx] = updated;
    onChange(next);
  };

  const deleteItem = (idx: number) => {
    onChange(items.filter((_, i) => i !== idx));
  };

  const addItem = () => {
    onChange([...items, emptyItem(schema)]);
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <ItemCard
          key={(item.id as string) ?? idx}
          item={item}
          schema={schema}
          onUpdate={(updated) => updateItem(idx, updated)}
          onDelete={() => deleteItem(idx)}
        />
      ))}
      <Button type="button" variant="outline" size="sm" onClick={addItem} className="gap-1.5 w-full">
        <Plus className="h-4 w-4" /> Add Item
      </Button>
    </div>
  );
}

/* ─── Object section editor ───────────────────────────────────────────────── */
function ObjectSectionEditor({
  section, data, onChange,
}: {
  section: string;
  data: Record<string, unknown>;
  onChange: (data: Record<string, unknown>) => void;
}) {
  const fields = OBJECT_FIELDS[section] ?? [];
  const knownKeys = new Set(fields.map((f) => f.key));

  return (
    <div className="space-y-5">
      {fields.map((field) => (
        <div key={field.key} className="space-y-1.5">
          <Label className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
            {field.label}
          </Label>
          {field.type === "textarea" ? (
            <Textarea
              value={String(data[field.key] ?? "")}
              onChange={(e) => onChange({ ...data, [field.key]: e.target.value })}
              className="min-h-[120px] text-sm resize-y"
            />
          ) : field.type === "image" ? (
            <ImageUploadField
              value={String(data[field.key] ?? "")}
              onChange={(path) => onChange({ ...data, [field.key]: path })}
            />
          ) : (
            <Input
              value={String(data[field.key] ?? "")}
              onChange={(e) => onChange({ ...data, [field.key]: e.target.value })}
              className="text-sm"
            />
          )}
        </div>
      ))}

      {/* Remaining fields not in schema — show as simple inputs */}
      {Object.entries(data)
        .filter(([k]) => !knownKeys.has(k))
        .map(([key, val]) =>
          typeof val === "string" ? (
            <div key={key} className="space-y-1.5">
              <Label className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                {key}
              </Label>
              <Input
                value={val}
                onChange={(e) => onChange({ ...data, [key]: e.target.value })}
                className="text-sm"
              />
            </div>
          ) : null,
        )}
    </div>
  );
}

/* ─── Per-section wrapper ─────────────────────────────────────────────────── */
function SectionEditor({
  section, data, onSave, isSaving,
}: {
  section: string;
  data: unknown;
  onSave: (newData: unknown) => void;
  isSaving: boolean;
}) {
  const isArray = Array.isArray(data);
  const [localData, setLocalData] = useState<unknown>(data);

  useEffect(() => setLocalData(data), [data]);

  return (
    <div className="space-y-4 max-w-3xl">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-serif font-medium">
          {section.charAt(0).toUpperCase() + section.slice(1)}
        </h3>
        <Button
          size="sm"
          onClick={() => onSave(localData)}
          disabled={isSaving}
          className="gap-1.5"
        >
          {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save
        </Button>
      </div>

      <AIEditPanel
        section={section}
        currentData={localData}
        onApply={(newData) => {
          setLocalData(newData);
          onSave(newData);
        }}
      />

      {isArray ? (
        <ArraySectionEditor
          section={section}
          items={localData as Record<string, unknown>[]}
          onChange={(items) => setLocalData(items)}
        />
      ) : (
        <ObjectSectionEditor
          section={section}
          data={(localData ?? {}) as Record<string, unknown>}
          onChange={(d) => setLocalData(d)}
        />
      )}
    </div>
  );
}

/* ─── Root component ──────────────────────────────────────────────────────── */
export function ContentEditor() {
  const [data, setData] = useState<Record<string, unknown>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    fetch("/api/admin/content", { credentials: "include" })
      .then((r) => r.json() as Promise<Record<string, unknown>>)
      .then((json) => { setData(json); setLoading(false); })
      .catch(() => { toast({ title: "Error loading content", variant: "destructive" }); setLoading(false); });
  }, [toast]);

  const handleSave = useCallback(async (section: string, sectionData: unknown) => {
    setSaving(section);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section, data: sectionData }),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to save");
      setData((prev) => ({ ...prev, [section]: sectionData }));
      toast({ title: "Saved", description: `"${section}" updated.` });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Save failed";
      toast({ title: "Error", description: msg, variant: "destructive" });
    } finally {
      setSaving(null);
    }
  }, [toast]);

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-background/50">
      <div className="p-6 border-b border-border bg-card/50">
        <h2 className="text-xl font-serif font-semibold tracking-tight">Content Editor</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Edit your portfolio sections — use the AI panel to describe changes, or upload images directly inside each card.
        </p>
      </div>

      <Tabs defaultValue="hero" className="flex-1 flex flex-col md:flex-row overflow-hidden">
        <div className="w-full md:w-48 border-b md:border-b-0 md:border-r border-border bg-card/30 p-2 overflow-x-auto md:overflow-y-auto">
          <TabsList className="flex md:flex-col h-auto bg-transparent space-x-1 md:space-x-0 md:space-y-1 p-0 justify-start">
            {SECTIONS.map((sec) => (
              <TabsTrigger
                key={sec}
                value={sec}
                className={cn(
                  "justify-start px-3 py-2 text-sm font-medium rounded-md whitespace-nowrap md:whitespace-normal",
                  "data-[state=active]:bg-primary/10 data-[state=active]:text-primary",
                )}
              >
                {sec.charAt(0).toUpperCase() + sec.slice(1)}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <ScrollArea className="flex-1 p-4 md:p-6 pb-24 md:pb-6">
          {SECTIONS.map((sec) => (
            <TabsContent key={sec} value={sec} className="mt-0 outline-none">
              <SectionEditor
                section={sec}
                data={data[sec]}
                onSave={(newData) => handleSave(sec, newData)}
                isSaving={saving === sec}
              />
            </TabsContent>
          ))}
        </ScrollArea>
      </Tabs>
    </div>
  );
}
