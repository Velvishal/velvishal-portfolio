import { useState } from 'react';
import {
  Image as ImageIcon,
  Loader2,
  Pencil,
  Plus,
  Save,
  Trash2,
  Trophy,
  Upload,
  X,
} from 'lucide-react';
import {
  getCertificateImageUrl,
  mapUiConferenceToDb,
  slugify,
  uploadAssetToStorage,
} from '../../lib/portfolioData';
import { supabase } from '../../lib/supabase';

const EMPTY_CONFERENCE = {
  conference: '',
  scope: 'International',
  date: '',
  venue: '',
  paperTitle: '',
  projectTag: '',
  isBestPaper: false,
  certificateId: '',
  certificateImage: '',
};

export default function ConferencesAdminTab({
  conferences,
  onRefresh,
  onNotify,
  onDbError,
}) {
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState(EMPTY_CONFERENCE);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const openNew = () => {
    setEditingItem('new');
    setForm(EMPTY_CONFERENCE);
  };

  const openEdit = (item) => {
    setEditingItem(item);
    setForm({
      conference: item.conference || '',
      scope: item.scope || 'International',
      date: item.date || '',
      venue: item.venue || '',
      paperTitle: item.paperTitle || '',
      projectTag: item.projectTag || '',
      isBestPaper: Boolean(item.isBestPaper),
      certificateId: item.certificateId || '',
      certificateImage: getCertificateImageUrl(item),
    });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const safeName = slugify(form.conference || 'conference') || 'conference';
      const storagePath = `certificates/${safeName}-${Date.now()}.${ext}`;
      const publicUrl = await uploadAssetToStorage(file, storagePath);
      setForm((prev) => ({ ...prev, certificateImage: publicUrl }));
      onNotify('Certificate uploaded — click Save to publish!');
    } catch (err) {
      onNotify(err?.message || 'Certificate upload failed.', 'error');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!supabase) return;

    setSaving(true);
    try {
      const payload = mapUiConferenceToDb(
        {
          id: editingItem !== 'new' ? editingItem.slug || editingItem.id : undefined,
          slug:
            editingItem !== 'new'
              ? editingItem.slug || slugify(form.conference)
              : slugify(`${form.conference}-${Date.now()}`),
          conference: form.conference,
          scope: form.scope,
          date: form.date,
          venue: form.venue,
          paperTitle: form.paperTitle,
          projectTag: form.projectTag,
          isBestPaper: form.isBestPaper,
          certificateId: form.certificateId,
          certificateImage: form.certificateImage,
          sortOrder:
            editingItem !== 'new' ? editingItem.sortOrder : conferences.length,
        },
        conferences.length
      );

      let error;
      if (editingItem === 'new') {
        ({ error } = await supabase.from('conferences').insert(payload));
      } else {
        ({ error } = await supabase
          .from('conferences')
          .update(payload)
          .eq('id', editingItem.dbId));
      }

      if (error) {
        onDbError(error);
        return;
      }

      await onRefresh();
      setEditingItem(null);
      onNotify('Saved & Live!');
    } catch (err) {
      onNotify(err?.message || 'Failed to save conference.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!supabase) return;
    setDeletingId(item.dbId);
    try {
      const { error } = await supabase
        .from('conferences')
        .delete()
        .eq('id', item.dbId);
      if (error) {
        onDbError(error);
        return;
      }
      await onRefresh();
      onNotify('Deleted');
    } catch (err) {
      onNotify(err?.message || 'Failed to delete conference.', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-[#EAE8E1]">
            Conferences &amp; Awards ({conferences.length})
          </h2>
          <p className="text-xs text-[#96948C]">
            Upload certificate images directly to Supabase Storage and manage
            publications.
          </p>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#C9A84C] px-4 py-2 font-mono text-xs font-semibold text-[#0A0A0C] transition-colors hover:bg-[#E2C779]"
        >
          <Plus className="h-4 w-4" strokeWidth={2.2} />
          <span>Add Conference</span>
        </button>
      </div>

      {conferences.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[rgba(201,168,76,0.22)] bg-[#121215] p-8 text-center text-sm text-[#96948C]">
          No rows in Supabase <code className="text-[#E2C779]">conferences</code>{' '}
          table yet.
        </div>
      ) : (
        <div className="space-y-3">
          {conferences.map((item) => (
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
                    {item.scope}
                  </span>
                  {item.isBestPaper && (
                    <span className="inline-flex items-center gap-1 rounded border border-[#E2C779]/50 bg-[#C9A84C]/18 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#F5E1A4]">
                      <Trophy className="h-2.5 w-2.5" />
                      BEST PAPER
                    </span>
                  )}
                </div>
                <h3 className="mt-1.5 font-display text-base font-bold text-[#EAE8E1] sm:text-lg">
                  {item.conference}
                </h3>
                <p className="mt-1 line-clamp-1 text-xs text-[#96948C]">
                  {item.paperTitle}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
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
          onClick={() => setEditingItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0C]/85 p-3 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90dvh] w-[95vw] max-w-2xl flex-col overflow-hidden rounded-xl border border-[rgba(201,168,76,0.28)] bg-[#121215]"
          >
            <div className="flex items-center justify-between border-b border-[rgba(201,168,76,0.16)] px-5 py-4">
              <h3 className="font-display text-lg font-bold text-[#EAE8E1]">
                {editingItem === 'new'
                  ? 'Add Conference Paper'
                  : `Edit: ${editingItem.conference}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] text-[#96948C] hover:text-[#EAE8E1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={handleSave}
              className="flex-1 space-y-4 overflow-y-auto p-5"
            >
              <div>
                <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                  Conference Name *
                </label>
                <input
                  required
                  value={form.conference}
                  onChange={(e) =>
                    setForm({ ...form, conference: e.target.value })
                  }
                  placeholder="ICET-SEMA-2026 — International Conference"
                  className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                    Type
                  </label>
                  <select
                    value={form.scope}
                    onChange={(e) =>
                      setForm({ ...form, scope: e.target.value })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                  >
                    <option value="International">International</option>
                    <option value="National">National</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                    Date
                  </label>
                  <input
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    placeholder="Oct 10–11, 2026"
                    className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                  Venue
                </label>
                <input
                  value={form.venue}
                  onChange={(e) => setForm({ ...form, venue: e.target.value })}
                  className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                  Paper Title *
                </label>
                <textarea
                  required
                  rows={2}
                  value={form.paperTitle}
                  onChange={(e) =>
                    setForm({ ...form, paperTitle: e.target.value })
                  }
                  className="w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                    Credential / Certificate ID
                  </label>
                  <input
                    value={form.certificateId}
                    onChange={(e) =>
                      setForm({ ...form, certificateId: e.target.value })
                    }
                    placeholder="IC059-1"
                    className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                    Project Tag (optional)
                  </label>
                  <input
                    value={form.projectTag}
                    onChange={(e) =>
                      setForm({ ...form, projectTag: e.target.value })
                    }
                    placeholder="AURASPARK"
                    className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                  />
                </div>
              </div>

              <label className="flex min-h-[44px] cursor-pointer items-center gap-3 rounded-lg border border-[rgba(201,168,76,0.18)] bg-[#0A0A0C] px-3.5 py-2.5">
                <input
                  type="checkbox"
                  checked={form.isBestPaper}
                  onChange={(e) =>
                    setForm({ ...form, isBestPaper: e.target.checked })
                  }
                  className="h-4 w-4 accent-[#C9A84C]"
                />
                <span className="font-mono text-xs text-[#E2C779]">
                  Best Paper Award Winner
                </span>
              </label>

              {/* Certificate Image Upload */}
              <div className="rounded-lg border border-[rgba(201,168,76,0.18)] bg-[#0A0A0C] p-4">
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase text-[#E2C779]">
                    Certificate Image
                  </span>
                  <label className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border border-[#C9A84C]/60 bg-[#121215] px-3 py-1.5 font-mono text-xs text-[#F5E1A4] hover:border-[#E2C779]">
                    {uploading ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Upload className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {uploading ? 'Uploading...' : 'Upload Certificate Image'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={uploading}
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <input
                  value={form.certificateImage}
                  onChange={(e) =>
                    setForm({ ...form, certificateImage: e.target.value })
                  }
                  placeholder="/certificates/edufutura-2026.jpg or Supabase Storage URL"
                  className="min-h-[38px] w-full rounded border border-[rgba(201,168,76,0.16)] bg-[#121215] px-2.5 py-1.5 font-mono text-xs text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                />

                {form.certificateImage && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={form.certificateImage}
                        alt="Certificate preview"
                        className="h-20 w-32 rounded border border-[rgba(201,168,76,0.25)] bg-black/40 p-1 object-contain"
                      />
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#96948C]">
                        <ImageIcon className="h-3.5 w-3.5 text-[#C9A84C]" />
                        Preview linked
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, certificateImage: '' }))
                      }
                      className="inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded border border-red-400/25 bg-[#121215] px-2.5 py-1 font-mono text-[11px] text-red-300 hover:border-red-400/60 hover:bg-red-950/30"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2.5 border-t border-[rgba(201,168,76,0.14)] pt-4">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="min-h-[42px] cursor-pointer rounded-lg border border-[rgba(201,168,76,0.2)] px-4 py-2 font-mono text-xs text-[#96948C] hover:text-[#EAE8E1]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || uploading}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#C9A84C] px-5 py-2 font-mono text-xs font-semibold text-[#0A0A0C] hover:bg-[#E2C779] disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  <span>{saving ? 'Saving...' : 'Save Conference'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
