import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Save, FileJson } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const SECTIONS = [
  "hero",
  "whatIDo",
  "featuredProjects",
  "explorations",
  "skills",
  "achievements",
  "about",
  "contact"
];

export function ContentEditor() {
  const [data, setData] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    fetch("/api/admin/content", { credentials: "include" })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        toast({ title: "Error loading content", description: err.message, variant: "destructive" });
        setLoading(false);
      });
  }, [toast]);

  const handleSave = async (section: string, sectionData: any) => {
    setSaving(section);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section, data: sectionData }),
        credentials: "include"
      });

      if (!res.ok) throw new Error("Failed to save");
      
      toast({ title: "Saved", description: `Section "${section}" updated successfully.` });
    } catch (err: any) {
      toast({ title: "Error saving", description: err.message, variant: "destructive" });
    } finally {
      setSaving(null);
    }
  };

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
        <p className="text-sm text-muted-foreground mt-1">Manage your portfolio data</p>
      </div>

      <Tabs defaultValue="hero" className="flex-1 flex flex-col md:flex-row overflow-hidden">
        <div className="w-full md:w-48 border-b md:border-b-0 md:border-r border-border bg-card/30 p-2 overflow-x-auto md:overflow-y-auto">
          <TabsList className="flex md:flex-col h-auto bg-transparent space-x-1 md:space-x-0 md:space-y-1 p-0 justify-start">
            {SECTIONS.map((sec) => (
              <TabsTrigger
                key={sec}
                value={sec}
                className="justify-start px-3 py-2 text-sm font-medium data-[state=active]:bg-primary/10 data-[state=active]:text-primary rounded-md whitespace-nowrap md:whitespace-normal"
              >
                {sec.charAt(0).toUpperCase() + sec.slice(1)}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <ScrollArea className="flex-1 p-4 md:p-6 pb-24 md:pb-6">
          {SECTIONS.map((sec) => (
            <TabsContent key={sec} value={sec} className="mt-0 outline-none">
              <SectionForm
                section={sec}
                initialData={data[sec]}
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

function SectionForm({ section, initialData, onSave, isSaving }: { section: string, initialData: any, onSave: (data: any) => void, isSaving: boolean }) {
  const [formData, setFormData] = useState(initialData || {});
  
  // Format JSON arrays as strings for editing
  const [jsonText, setJsonText] = useState(() => {
    if (Array.isArray(initialData)) return JSON.stringify(initialData, null, 2);
    return "";
  });

  const isArray = Array.isArray(initialData);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isArray) {
      try {
        const parsed = JSON.parse(jsonText);
        onSave(parsed);
      } catch (err) {
        alert("Invalid JSON");
      }
    } else {
      onSave(formData);
    }
  };

  const handleFormatJson = () => {
    try {
      const parsed = JSON.parse(jsonText);
      setJsonText(JSON.stringify(parsed, null, 2));
    } catch (err) {
      alert("Invalid JSON - cannot format");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-serif font-medium">{section.charAt(0).toUpperCase() + section.slice(1)} Data</h3>
        <Button type="submit" disabled={isSaving} size="sm" className="gap-2">
          {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Changes
        </Button>
      </div>

      {isArray ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-muted-foreground font-mono flex items-center gap-2">
              <FileJson className="h-4 w-4" /> Edit as JSON array
            </Label>
            <Button type="button" variant="outline" size="sm" onClick={handleFormatJson}>
              Format JSON
            </Button>
          </div>
          <Textarea
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
            className="font-mono text-sm h-[400px] bg-secondary/50"
          />
        </div>
      ) : (
        <div className="space-y-4">
          {Object.keys(formData).map((key) => {
            const val = formData[key];
            if (typeof val === "string") {
              if (val.length > 50 || key === "text" || key === "description" || key === "message") {
                return (
                  <div key={key} className="space-y-2">
                    <Label className="capitalize">{key}</Label>
                    <Textarea
                      value={val}
                      onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                      className="min-h-[100px]"
                    />
                  </div>
                );
              }
              return (
                <div key={key} className="space-y-2">
                  <Label className="capitalize">{key}</Label>
                  <Input
                    value={val}
                    onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                  />
                </div>
              );
            }
            // For nested objects/arrays in simple sections (like hero.ctas, about.stats)
            return (
              <div key={key} className="space-y-2 p-4 border border-border rounded-md bg-secondary/20">
                <Label className="capitalize">{key} (JSON)</Label>
                <Textarea
                  value={typeof val === "string" ? val : JSON.stringify(val, null, 2)}
                  onChange={(e) => {
                    try {
                      setFormData({ ...formData, [key]: JSON.parse(e.target.value) });
                    } catch {
                      setFormData({ ...formData, [key]: e.target.value });
                    }
                  }}
                  className="font-mono text-xs h-[150px]"
                />
              </div>
            );
          })}
        </div>
      )}
    </form>
  );
}
