"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { Pencil, Save, X, Upload, RefreshCw, FileText, FileImage, Download, Trash2, CircleAlert, Search, Loader2, CloudUpload } from "lucide-react";

import { getAllUploads, updateUpload, softDeleteUpload, saveUpload } from "@/lib/api/uploadFile";
import type { UploadFile as UploadFileType } from "@/Types/Types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { EmptyState, IconBadge, PageHeader } from "@/components/dashboard/primitives";
import { cn } from "@/lib/utils";

export default function UploadFilePage() {
  const [uploadFiles, setUploadFiles] = useState<UploadFileType[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const [editData, setEditData] = useState<{ name: string; type: string }>({
    name: "",
    type: "",
  });

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const MAX_FILE_SIZE = 10 * 1024 * 1024;
  const ALLOWED_TYPES = ["application/pdf", "image/jpeg","image/jpg"];

  useEffect(() => {
    fetchUploadFiles();
  }, []);

  async function fetchUploadFiles() {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllUploads();
      setUploadFiles(data);
    } catch (err: any) {
      console.error("UPLOADS ERROR:", err?.response?.status, err?.response?.data || err);
      setError(err?.response?.data?.message ?? "Impossibile caricare i file");
      toast.error(err?.response?.data?.message ?? "Errore nel caricamento dei file");
    } finally {
      setLoading(false);
    }
  }

  async function uploadFile(file: File) {
    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error("Formato non supportato. Carica solo PDF, JPEG o PNG.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      toast.error("Il file è troppo grande. Massimo 10MB.");
      return;
    }

    const name = file.name;

    const patientId = 1;

    setUploading(true);
    try {
      await saveUpload(file, patientId, name);
      toast.success("File caricato con successo!");
      await fetchUploadFiles();
    } catch (err) {
      console.error(err);
      toast.error("Errore durante il caricamento del file");
    } finally {
      setUploading(false);
    }
  }

  async function handleFileUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    await uploadFile(file);
    event.target.value = "";
  }

  function handleDrag(e: React.DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }

  async function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      await uploadFile(files[0]);
    }
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return uploadFiles;
    return uploadFiles.filter((u) => {
      const name = u.name?.toLowerCase() || "";
      const type = u.type?.toLowerCase() || "";
      return name.includes(q) || type.includes(q);
    });
  }, [uploadFiles, search]);

  function startEditing(uploadFile: UploadFileType) {
    setEditingId(uploadFile.id);
    setEditData({
      name: uploadFile.name,
      type: uploadFile.type || "",
    });
  }

  function cancelEditing() {
    setEditingId(null);
  }

  async function saveUploadFile(id: number) {
    try {
      const updated = await updateUpload(id, editData);
      setUploadFiles((prev) => prev.map((u) => (u.id === id ? { ...u, ...updated } : u)));
      toast.success("File aggiornato con successo");
      setEditingId(null);
    } catch (err) {
      console.error(err);
      toast.error("Errore durante l'aggiornamento");
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Sei sicuro di voler eliminare questo file? L'azione non potrà essere annullata."))
      return;
    try {
      await softDeleteUpload(id);
      setUploadFiles((prev) => prev.filter((u) => u.id !== id));
      toast.success("File eliminato");
    } catch (err) {
      console.error(err);
      toast.error("Errore durante l'eliminazione");
    }
  }

  const getFileIcon = (type?: string) => {
    if (type?.includes("pdf")) {
      return (
        <IconBadge tone="destructive">
          <FileText />
        </IconBadge>
      );
    }
    return (
      <IconBadge tone="info">
        <FileImage />
      </IconBadge>
    );
  };

  const getFileTypeLabel = (type?: string) => {
    if (type?.includes("pdf")) return "PDF";
    if (type?.includes("image")) return "Immagine";
    return "Documento";
  };

  return (
    <div className="space-y-6">
      <PageHeader
        icon={<FileText />}
        title="Gestione Documenti"
        description="Carica e gestisci i tuoi documenti sanitari in modo sicuro"
      />

      {error && (
        <div role="alert" className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-destructive">
          <CircleAlert className="mt-0.5 size-5 shrink-0" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={cn(
          "relative rounded-2xl border-2 border-dashed p-8 text-center transition-colors duration-200 sm:p-12",
          dragActive
            ? "border-primary bg-primary/5"
            : "border-border bg-muted/40 hover:border-primary/40"
        )}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={handleFileUpload}
          className="hidden"
          disabled={uploading}
        />

        <div className="flex flex-col items-center gap-4">
          <IconBadge size="lg" className={cn("size-14 rounded-2xl transition-transform duration-200", dragActive && "scale-105")}>
            <CloudUpload />
          </IconBadge>

          <div className="space-y-1">
            <p className="text-base font-semibold text-foreground sm:text-lg">
              {dragActive
                ? "Rilascia il file per caricarlo"
                : "Trascina il documento qui"}
            </p>
            <p className="text-sm text-muted-foreground">PDF o JPEG, massimo 10 MB</p>
          </div>

          <Button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
          >
            <Upload />
            Seleziona file
          </Button>
        </div>

        {uploading && (
          <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-card/70 backdrop-blur-sm">
            <div role="status" className="flex flex-col items-center gap-3">
              <Loader2 className="size-6 animate-spin text-primary" />
              <span className="text-sm font-medium text-foreground">Caricamento in corso...</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "documento" : "documenti"} trovati
        </p>

        <div className="flex w-full items-center gap-2 sm:w-auto">
          <div className="relative flex-1 sm:w-64 sm:flex-none">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cerca documenti..."
              aria-label="Cerca documenti"
              className="pl-9"
            />
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={fetchUploadFiles}
            disabled={loading}
            aria-label="Aggiorna lista"
            title="Aggiorna lista"
          >
            <RefreshCw className={cn(loading && "animate-spin")} />
          </Button>
        </div>
      </div>

      {loading && uploadFiles.length === 0 ? (
        <div className="surface flex flex-col items-center gap-3 p-12 text-center" role="status">
          <Loader2 className="size-8 animate-spin text-primary" />
          <p className="text-sm font-medium text-muted-foreground">Caricamento documenti...</p>
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<FileText />}
          title={uploadFiles.length === 0
            ? "Nessun documento caricato"
            : "Nessun documento trovato"}
          description={uploadFiles.length === 0
            ? "Inizia caricando il tuo primo documento"
            : "Prova con una ricerca diversa"}
        />
      ) : (
        <ul className="surface divide-y overflow-hidden">
          {filtered.map((u) => (
            <li
              key={u.id}
              className="flex flex-col gap-3 p-4 transition-colors hover:bg-muted/40 sm:flex-row sm:items-center sm:gap-4 sm:px-5"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3">
                {getFileIcon(u.type)}
                <div className="min-w-0 flex-1 space-y-1">
                  {editingId === u.id ? (
                    <Input
                      value={editData.name}
                      onChange={(e) =>
                        setEditData({ ...editData, name: e.target.value })
                      }
                      aria-label="Nome del documento"
                      className="h-9"
                    />
                  ) : (
                    <p className="truncate text-sm font-semibold text-foreground">
                      {u.name}
                    </p>
                  )}
                  {editingId === u.id ? (
                    <Badge variant="outline" className="rounded-full border-transparent bg-muted px-2.5 text-muted-foreground">
                      {getFileTypeLabel(editData.type)}
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="rounded-full border-transparent bg-primary/10 px-2.5 text-primary">
                      {getFileTypeLabel(u.type)}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 items-center justify-end gap-1">
                {editingId === u.id ? (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={cancelEditing}
                      title="Annulla"
                    >
                      <X />
                      Annulla
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => saveUploadFile(u.id)}
                      title="Salva"
                    >
                      <Save />
                      Salva
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => startEditing(u)}
                      aria-label="Modifica nome"
                      title="Modifica nome"
                    >
                      <Pencil />
                    </Button>
                    <Button asChild variant="ghost" size="icon">
                      <a
                        href={u.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Scarica"
                        title="Scarica"
                      >
                        <Download />
                      </a>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(u.id)}
                      aria-label="Elimina"
                      title="Elimina"
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive dark:hover:bg-destructive/15"
                    >
                      <Trash2 />
                    </Button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
