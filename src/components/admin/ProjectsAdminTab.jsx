import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Image as ImageIcon,
  Loader2,
  Pencil,
  Plus,
  Save,
  Star,
  Trash2,
  Upload,
  Video,
  X,
} from 'lucide-react';
import { PROJECT_CATEGORIES } from '../../data/projects';
import {
  mapUiProjectToDb,
  normalizeProjectImages,
  slugify,
  uploadAssetToStorage,
} from '../../lib/portfolioData';
import { supabase } from '../../lib/supabase';

const CATEGORY_OPTIONS = PROJECT_CATEGORIES.filter((c) => c !== 'All');

const PHOTO_SLOT_LABELS = [
  { title: 'Slot 1 — Cover / Thumbnail', badge: 'PRIMARY COVER' },
  { title: 'Slot 2 — Angle / Detail 2', badge: 'OPTIONAL' },
  { title: 'Slot 3 — Angle / Detail 3', badge: 'OPTIONAL' },
];

const EMPTY_PROJECT = {
  title: '',
  date: '',
  category: 'IoT & Hardware',
  badge: '',
  patentNumber: '',
  domain: '',
  problem: '',
  solution: '',
  impact: '',
  techStackText: '',
  githubRepo: 'https://github.com/Velvishal/',
  imageSlots: ['', '', ''],
  videoUrl: '',
  files: [{ path: 'README.md', url: '', label: '' }],
};

export default function ProjectsAdminTab({
  projects,
  onRefresh,
  onNotify,
  onDbError,
}) {
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [saving, setSaving] = useState(false);
  const [uploadingSlot, setUploadingSlot] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const openNew = () => {
    setEditingItem('new');
    setForm(EMPTY_PROJECT);
  };

  const openEdit = (item) => {
    const existingImages = normalizeProjectImages(item);
    setEditingItem(item);
    setForm({
      title: item.title || '',
      date: item.date || '',
      category: item.category || 'IoT & Hardware',
      badge: item.badge || '',
      patentNumber: item.patentNumber || '',
      domain: item.domain || '',
      problem: item.problem || '',
      solution: item.solution || '',
      impact: item.impact || '',
      techStackText: (item.techStack || []).join(', '),
      githubRepo: item.githubRepo || '',
      imageSlots: [
        existingImages[0] || '',
        existingImages[1] || '',
        existingImages[2] || '',
      ],
      videoUrl: item.videoUrl || '',
      files:
        item.files && item.files.length > 0
          ? item.files.map((f) => ({
              path: f.path || '',
              url: f.url || '',
              label: f.label || '',
            }))
          : [{ path: 'README.md', url: '', label: '' }],
    });
  };

  const handleSlotUpload = async (slotIdx, e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingSlot(slotIdx);
    try {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const safeName = slugify(form.title || 'project') || 'project';
      const storagePath = `projects/${safeName}-slot${slotIdx + 1}-${Date.now()}.${ext}`;
      const publicUrl = await uploadAssetToStorage(file, storagePath);
      setForm((prev) => {
        const next = [...prev.imageSlots];
        next[slotIdx] = publicUrl;
        return { ...prev, imageSlots: next };
      });
      onNotify(`Photo Slot ${slotIdx + 1} uploaded — click Save Project!`);
    } catch (err) {
      onNotify(err?.message || 'Project photo upload failed.', 'error');
    } finally {
      setUploadingSlot(null);
      e.target.value = '';
    }
  };

  const handleSlotUrlChange = (slotIdx, value) => {
    setForm((prev) => {
      const next = [...prev.imageSlots];
      next[slotIdx] = value;
      return { ...prev, imageSlots: next };
    });
  };

  const handleClearSlot = (slotIdx) => {
    setForm((prev) => {
      const next = [...prev.imageSlots];
      next[slotIdx] = '';
      return { ...prev, imageSlots: next };
    });
  };

  const handleSwapSlots = (fromIdx, toIdx) => {
    if (toIdx < 0 || toIdx > 2 || fromIdx === toIdx) return;
    setForm((prev) => {
      const next = [...prev.imageSlots];
      const temp = next[fromIdx];
      next[fromIdx] = next[toIdx];
      next[toIdx] = temp;
      return { ...prev, imageSlots: next };
    });
  };

  const closeEditor = () => {
    setEditingItem(null);
  };

  const handleAddFileRow = () => {
    setForm((prev) => ({
      ...prev,
      files: [...prev.files, { path: '', url: '', label: '' }],
    }));
  };

  const handleFileChange = (index, field, value) => {
    setForm((prev) => {
      const nextFiles = [...prev.files];
      nextFiles[index] = { ...nextFiles[index], [field]: value };
      return { ...prev, files: nextFiles };
    });
  };

  const handleRemoveFileRow = (index) => {
    setForm((prev) => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index),
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!supabase) return;

    setSaving(true);
    try {
      const techStack = form.techStackText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      const cleanFiles = form.files
        .filter((f) => f.path.trim() || f.url.trim())
        .map((f) => {
          const entry = { path: f.path.trim() || 'file' };
          if (f.url.trim()) entry.url = f.url.trim();
          if (f.label.trim()) entry.label = f.label.trim();
          return entry;
        });

      const activeImages = form.imageSlots
        .map((u) => u.trim())
        .filter(Boolean)
        .slice(0, 3);

      const payload = mapUiProjectToDb(
        {
          id: editingItem !== 'new' ? editingItem.slug || editingItem.id : undefined,
          slug:
            editingItem !== 'new'
              ? editingItem.slug || slugify(form.title)
              : slugify(form.title),
          title: form.title,
          date: form.date,
          category: form.category,
          badge: form.badge,
          patentNumber: form.patentNumber,
          domain: form.domain,
          summary: form.solution,
          problem: form.problem,
          solution: form.solution,
          impact: form.impact,
          techStack,
          githubRepo: form.githubRepo,
          image: activeImages[0] || '',
          imageUrl: activeImages[0] || '',
          images: activeImages,
          videoUrl: form.videoUrl,
          files: cleanFiles,
          sortOrder:
            editingItem !== 'new' ? editingItem.sortOrder : projects.length,
        },
        projects.length
      );

      let error;
      if (editingItem === 'new') {
        ({ error } = await supabase.from('projects').insert(payload));
      } else {
        ({ error } = await supabase
          .from('projects')
          .update(payload)
          .eq('id', editingItem.dbId));
      }

      if (error) {
        onDbError(error);
        return;
      }

      await onRefresh();
      closeEditor();
      onNotify('Saved & Live!');
    } catch (err) {
      onNotify(err?.message || 'Failed to save project.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!supabase) return;
    setDeletingId(item.dbId);
    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', item.dbId);
      if (error) {
        onDbError(error);
        return;
      }
      await onRefresh();
      onNotify('Deleted');
    } catch (err) {
      onNotify(err?.message || 'Failed to delete project.', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-[#EAE8E1]">
            Projects ({projects.length})
          </h2>
          <p className="text-xs text-[#96948C]">
            Changes immediately update the live Projects grid &amp; Inspector
            Modal.
          </p>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#C9A84C] px-4 py-2 font-mono text-xs font-semibold text-[#0A0A0C] transition-colors hover:bg-[#E2C779]"
        >
          <Plus className="h-4 w-4" strokeWidth={2.2} />
          <span>Add Project</span>
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[rgba(201,168,76,0.22)] bg-[#121215] p-8 text-center text-sm text-[#96948C]">
          No rows in Supabase <code className="text-[#E2C779]">projects</code>{' '}
          table yet. Use the import button above or click{' '}
          <strong className="text-[#EAE8E1]">Add Project</strong>.
        </div>
      ) : (
        <div className="space-y-3">
          {projects.map((item) => (
            <div
              key={item.dbId}
              className="flex flex-col justify-between gap-4 rounded-lg border border-[rgba(201,168,76,0.16)] bg-[#121215] p-4 sm:flex-row sm:items-center sm:p-5"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-[#96948C]">
                    {item.date}
                  </span>
                  <span className="rounded border border-[rgba(201,168,76,0.24)] bg-[#0A0A0C] px-2 py-0.5 font-mono text-[10px] uppercase text-[#C9A84C]">
                    {item.category}
                  </span>
                  {item.badge && (
                    <span className="rounded border border-[#E2C779]/40 bg-[#C9A84C]/12 px-2 py-0.5 font-mono text-[10px] uppercase text-[#F5E1A4]">
                      {item.badge}
                    </span>
                  )}
                </div>
                <h3 className="mt-1.5 font-display text-base font-bold text-[#EAE8E1] sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-1 text-xs text-[#96948C]">
                  {item.domain} &bull; {item.files.length} repo files
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {item.githubRepo && (
                  <a
                    href={item.githubRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open GitHub Repo"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(201,168,76,0.18)] bg-[#0A0A0C] text-[#96948C] hover:border-[#C9A84C] hover:text-[#E2C779]"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-[rgba(201,168,76,0.28)] bg-[#0A0A0C] px-3 py-1.5 font-mono text-xs text-[#E2C779] hover:border-[#E2C779] hover:bg-[#18181D]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </button>

                <button
                  type="button"
                  disabled={deletingId === item.dbId}
                  onClick={() => handleDelete(item)}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg border border-red-400/25 bg-[#0A0A0C] px-3 py-1.5 font-mono text-xs text-red-300 hover:border-red-400/60 hover:bg-red-950/30 disabled:opacity-50"
                >
                  {deletingId === item.dbId ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Trash2 className="h-3.5 w-3.5" />
                  )}
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Editor Modal */}
      {editingItem && (
        <div
          onClick={closeEditor}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0C]/85 p-3 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90dvh] w-[95vw] max-w-3xl flex-col overflow-hidden rounded-xl border border-[rgba(201,168,76,0.28)] bg-[#121215]"
          >
            <div className="flex items-center justify-between border-b border-[rgba(201,168,76,0.16)] px-5 py-4">
              <h3 className="font-display text-lg font-bold text-[#EAE8E1]">
                {editingItem === 'new' ? 'Add New Project' : `Edit: ${editingItem.title}`}
              </h3>
              <button
                type="button"
                onClick={closeEditor}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] text-[#96948C] hover:text-[#EAE8E1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={handleSave}
              className="flex-1 space-y-4 overflow-y-auto p-5"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                    Title *
                  </label>
                  <input
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                    Date
                  </label>
                  <input
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    placeholder="Aug 2025"
                    className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                    Highlight Badge
                  </label>
                  <input
                    value={form.badge}
                    onChange={(e) => setForm({ ...form, badge: e.target.value })}
                    placeholder="Patent Published • No. 202641087567 A"
                    className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                    Patent / Filing Number (optional)
                  </label>
                  <input
                    value={form.patentNumber}
                    onChange={(e) =>
                      setForm({ ...form, patentNumber: e.target.value })
                    }
                    placeholder="202641087567 A"
                    className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 font-mono text-xs text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                    Demo Video URL (YouTube / MP4)
                  </label>
                  <div className="relative">
                    <Video className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C9A84C]" />
                    <input
                      value={form.videoUrl}
                      onChange={(e) =>
                        setForm({ ...form, videoUrl: e.target.value })
                      }
                      placeholder="https://youtube.com/watch?v=... or .mp4"
                      className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] py-2 pl-9 pr-3 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 3-Slot Photo Manager (Max 3 Photos) */}
              <div className="rounded-lg border border-[rgba(201,168,76,0.18)] bg-[#0A0A0C] p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-[#E2C779]">
                    <ImageIcon className="h-3.5 w-3.5 text-[#C9A84C]" />
                    <span>Project Photos (Max 3 • Slot 1 = Card Cover)</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#96948C]">
                    {form.imageSlots.filter((u) => u.trim()).length} / 3 ACTIVE
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  {form.imageSlots.map((slotUrl, slotIdx) => {
                    const meta = PHOTO_SLOT_LABELS[slotIdx];
                    const isUploadingThis = uploadingSlot === slotIdx;
                    const hasPhoto = Boolean(slotUrl.trim());

                    return (
                      <div
                        key={slotIdx}
                        className={`flex flex-col justify-between rounded-lg border p-3 ${
                          slotIdx === 0
                            ? 'border-[#C9A84C]/45 bg-[#121215]'
                            : 'border-[rgba(201,168,76,0.16)] bg-[#121215]'
                        }`}
                      >
                        <div>
                          <div className="mb-2 flex items-center justify-between gap-1.5">
                            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#EAE8E1]">
                              {meta.title}
                            </span>
                            <span
                              className={`rounded px-1.5 py-0.5 font-mono text-[9px] uppercase ${
                                slotIdx === 0
                                  ? 'bg-[#C9A84C]/20 text-[#E2C779]'
                                  : 'bg-[#0A0A0C] text-[#96948C]'
                              }`}
                            >
                              {meta.badge}
                            </span>
                          </div>

                          {/* Preview or Empty Zone */}
                          {hasPhoto ? (
                            <div className="mb-2.5 overflow-hidden rounded border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C]">
                              <img
                                src={slotUrl}
                                alt={`Project slot ${slotIdx + 1}`}
                                className="h-28 w-full object-cover"
                              />
                            </div>
                          ) : (
                            <div className="mb-2.5 flex h-28 items-center justify-center rounded border border-dashed border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] font-mono text-[11px] text-[#96948C]">
                              No photo
                            </div>
                          )}

                          <input
                            value={slotUrl}
                            onChange={(e) =>
                              handleSlotUrlChange(slotIdx, e.target.value)
                            }
                            placeholder="Image URL or upload"
                            className="mb-2 min-h-[34px] w-full rounded border border-[rgba(201,168,76,0.16)] bg-[#0A0A0C] px-2 py-1 font-mono text-[11px] text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                          />
                        </div>

                        {/* Slot Controls */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          <label className="inline-flex min-h-[34px] flex-1 cursor-pointer items-center justify-center gap-1 rounded border border-[#C9A84C]/55 bg-[#0A0A0C] px-2 py-1 font-mono text-[11px] text-[#F5E1A4] hover:border-[#E2C779]">
                            {isUploadingThis ? (
                              <Loader2 className="h-3 w-3 animate-spin" />
                            ) : (
                              <Upload className="h-3 w-3" />
                            )}
                            <span>
                              {isUploadingThis
                                ? 'Uploading...'
                                : hasPhoto
                                  ? 'Replace'
                                  : 'Upload'}
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              disabled={uploadingSlot !== null}
                              onChange={(e) => handleSlotUpload(slotIdx, e)}
                              className="hidden"
                            />
                          </label>

                          {hasPhoto && (
                            <button
                              type="button"
                              onClick={() => handleClearSlot(slotIdx)}
                              title="Remove photo"
                              aria-label={`Remove slot ${slotIdx + 1} photo`}
                              className="inline-flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded border border-red-400/30 bg-[#0A0A0C] text-red-300 hover:bg-red-950/30"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          )}

                          {slotIdx > 0 && hasPhoto && (
                            <button
                              type="button"
                              onClick={() => handleSwapSlots(slotIdx, 0)}
                              title="Promote to Slot 1 (Cover)"
                              className="inline-flex min-h-[34px] w-full cursor-pointer items-center justify-center gap-1 rounded border border-[rgba(201,168,76,0.28)] bg-[#0A0A0C] px-2 py-1 font-mono text-[10px] text-[#E2C779] hover:border-[#E2C779]"
                            >
                              <Star className="h-3 w-3" />
                              <span>Set as Cover</span>
                            </button>
                          )}

                          {/* Reorder Arrows */}
                          <div className="flex w-full items-center justify-between gap-1 pt-0.5">
                            <button
                              type="button"
                              disabled={slotIdx === 0}
                              onClick={() =>
                                handleSwapSlots(slotIdx, slotIdx - 1)
                              }
                              title="Move left"
                              className="inline-flex h-7 flex-1 cursor-pointer items-center justify-center rounded border border-[rgba(201,168,76,0.14)] bg-[#0A0A0C] text-[#96948C] hover:text-[#EAE8E1] disabled:cursor-not-allowed disabled:opacity-35"
                            >
                              <ArrowLeft className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              disabled={slotIdx === 2}
                              onClick={() =>
                                handleSwapSlots(slotIdx, slotIdx + 1)
                              }
                              title="Move right"
                              className="inline-flex h-7 flex-1 cursor-pointer items-center justify-center rounded border border-[rgba(201,168,76,0.14)] bg-[#0A0A0C] text-[#96948C] hover:text-[#EAE8E1] disabled:cursor-not-allowed disabled:opacity-35"
                            >
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                    Domain
                  </label>
                  <input
                    value={form.domain}
                    onChange={(e) =>
                      setForm({ ...form, domain: e.target.value })
                    }
                    placeholder="Industrial IoT (IIoT)"
                    className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                    GitHub Repo URL
                  </label>
                  <input
                    value={form.githubRepo}
                    onChange={(e) =>
                      setForm({ ...form, githubRepo: e.target.value })
                    }
                    placeholder="https://github.com/Velvishal/..."
                    className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                  Problem Statement
                </label>
                <textarea
                  rows={2}
                  value={form.problem}
                  onChange={(e) => setForm({ ...form, problem: e.target.value })}
                  className="w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                  Engineering Solution
                </label>
                <textarea
                  rows={2}
                  value={form.solution}
                  onChange={(e) =>
                    setForm({ ...form, solution: e.target.value })
                  }
                  className="w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                  Impact &amp; Uniqueness
                </label>
                <textarea
                  rows={2}
                  value={form.impact}
                  onChange={(e) => setForm({ ...form, impact: e.target.value })}
                  className="w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                  Tech Stack (comma-separated)
                </label>
                <input
                  value={form.techStackText}
                  onChange={(e) =>
                    setForm({ ...form, techStackText: e.target.value })
                  }
                  placeholder="ESP32, LoRa SX1278, Custom PCB"
                  className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                />
              </div>

              {/* Dynamic Repo Files List */}
              <div className="rounded-lg border border-[rgba(201,168,76,0.16)] bg-[#0A0A0C] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs uppercase text-[#E2C779]">
                    Repository Files
                  </span>
                  <button
                    type="button"
                    onClick={handleAddFileRow}
                    className="inline-flex cursor-pointer items-center gap-1 rounded border border-[rgba(201,168,76,0.3)] px-2.5 py-1 font-mono text-[11px] text-[#E2C779] hover:bg-[#18181D]"
                  >
                    <Plus className="h-3 w-3" />
                    <span>Add File</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {form.files.map((file, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]"
                    >
                      <input
                        value={file.path}
                        onChange={(e) =>
                          handleFileChange(idx, 'path', e.target.value)
                        }
                        placeholder="firmware/main.ino"
                        className="min-h-[38px] rounded border border-[rgba(201,168,76,0.18)] bg-[#121215] px-2.5 py-1.5 font-mono text-xs text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                      />
                      <input
                        value={file.url}
                        onChange={(e) =>
                          handleFileChange(idx, 'url', e.target.value)
                        }
                        placeholder="Direct URL (optional)"
                        className="min-h-[38px] rounded border border-[rgba(201,168,76,0.18)] bg-[#121215] px-2.5 py-1.5 font-mono text-xs text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveFileRow(idx)}
                        aria-label="Remove file row"
                        className="inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded border border-red-400/25 bg-[#121215] text-red-300 hover:bg-red-950/30"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2.5 border-t border-[rgba(201,168,76,0.14)] pt-4">
                <button
                  type="button"
                  onClick={closeEditor}
                  className="min-h-[42px] cursor-pointer rounded-lg border border-[rgba(201,168,76,0.2)] px-4 py-2 font-mono text-xs text-[#96948C] hover:text-[#EAE8E1]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || uploadingSlot !== null}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#C9A84C] px-5 py-2 font-mono text-xs font-semibold text-[#0A0A0C] hover:bg-[#E2C779] disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  <span>{saving ? 'Saving...' : 'Save Project'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
