import { useState } from 'react';
import {
  Image as ImageIcon,
  Loader2,
  Pencil,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  getCertificateImageUrl,
  mapUiInternshipToDb,
  slugify,
  uploadAssetToStorage,
} from '../../lib/portfolioData';
import { supabase } from '../../lib/supabase';

const EMPTY_INTERNSHIP = {
  role: '',
  organization: '',
  period: '',
  metaText: '',
  summary: '',
  certificateId: '',
  certificateImage: '',
};

export default function InternshipsAdminTab({
  internships,
  onRefresh,
  onNotify,
  onDbError,
}) {
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState(EMPTY_INTERNSHIP);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const openNew = () => {
    setEditingItem('new');
    setForm(EMPTY_INTERNSHIP);
  };

  const openEdit = (item) => {
    setEditingItem(item);
    setForm({
      role: item.role || '',
      organization: item.organization || '',
      period: item.period || '',
      metaText: (item.meta || []).join(', '),
      summary: item.summary || '',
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
      const safeName =
        slugify(form.organization || form.role || 'internship') || 'internship';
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
      const meta = form.metaText
        .split(',')
        .map((m) => m.trim())
        .filter(Boolean);

      const payload = mapUiInternshipToDb(
        {
          id: editingItem !== 'new' ? editingItem.slug || editingItem.id : undefined,
          slug:
            editingItem !== 'new'
              ? editingItem.slug || slugify(form.organization)
              : slugify(`${form.organization}-${Date.now()}`),
          role: form.role,
          organization: form.organization,
          period: form.period,
          meta,
          summary: form.summary,
          certificateId: form.certificateId,
          certificateImage: form.certificateImage,
          sortOrder:
            editingItem !== 'new' ? editingItem.sortOrder : internships.length,
        },
        internships.length
      );

      let error;
      if (editingItem === 'new') {
        ({ error } = await supabase.from('internships').insert(payload));
      } else {
        ({ error } = await supabase
          .from('internships')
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
      onNotify(err?.message || 'Failed to save internship.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!supabase) return;
    setDeletingId(item.dbId);
    try {
      const { error } = await supabase
        .from('internships')
        .delete()
        .eq('id', item.dbId);
      if (error) {
        onDbError(error);
        return;
      }
      await onRefresh();
      onNotify('Deleted');
    } catch (err) {
      onNotify(err?.message || 'Failed to delete internship.', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-[#EAE8E1]">
            Internships ({internships.length})
          </h2>
          <p className="text-xs text-[#96948C]">
            Manage timeline roles and upload internship certificates to
            Supabase Storage.
          </p>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#C9A84C] px-4 py-2 font-mono text-xs font-semibold text-[#0A0A0C] transition-colors hover:bg-[#E2C779]"
        >
          <Plus className="h-4 w-4" strokeWidth={2.2} />
          <span>Add Internship</span>
        </button>
      </div>

      {internships.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[rgba(201,168,76,0.22)] bg-[#121215] p-8 text-center text-sm text-[#96948C]">
          No rows in Supabase <code className="text-[#E2C779]">internships</code>{' '}
          table yet.
        </div>
      ) : (
        <div className="space-y-3">
          {internships.map((item) => (
            <div
              key={item.dbId}
              className="flex flex-col justify-between gap-4 rounded-lg border border-[rgba(201,168,76,0.16)] bg-[#121215] p-4 sm:flex-row sm:items-center sm:p-5"
            >
              <div className="min-w-0 flex-1">
                <span className="font-mono text-xs text-[#C9A84C]">
                  {item.period}
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-[#EAE8E1] sm:text-lg">
                  {item.role}
                </h3>
                <p className="mt-0.5 text-xs text-[#E2C779]">
                  {item.organization}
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
                  ? 'Add Internship'
                  : `Edit: ${editingItem.organization}`}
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
                  Role *
                </label>
                <input
                  required
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  placeholder="Intern — Internet of Things and its Applications"
                  className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                    Organization *
                  </label>
                  <input
                    required
                    value={form.organization}
                    onChange={(e) =>
                      setForm({ ...form, organization: e.target.value })
                    }
                    className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                    Period
                  </label>
                  <input
                    value={form.period}
                    onChange={(e) =>
                      setForm({ ...form, period: e.target.value })
                    }
                    placeholder="Jun 15, 2026 – Jun 26, 2026"
                    className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                    Meta Tags (comma-separated)
                  </label>
                  <input
                    value={form.metaText}
                    onChange={(e) =>
                      setForm({ ...form, metaText: e.target.value })
                    }
                    placeholder="Chromepet, Chennai, Two-Week Programme"
                    className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                    Certificate / Internship ID
                  </label>
                  <input
                    value={form.certificateId}
                    onChange={(e) =>
                      setForm({ ...form, certificateId: e.target.value })
                    }
                    placeholder="Cert. No: MIT/EE/2026/IoT21"
                    className="min-h-[42px] w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                  Summary
                </label>
                <textarea
                  rows={3}
                  value={form.summary}
                  onChange={(e) =>
                    setForm({ ...form, summary: e.target.value })
                  }
                  className="w-full rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                />
              </div>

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
                  placeholder="/certificates/intern-mit.jpg or Supabase Storage URL"
                  className="min-h-[38px] w-full rounded border border-[rgba(201,168,76,0.16)] bg-[#121215] px-2.5 py-1.5 font-mono text-xs text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                />

                {form.certificateImage && (
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={form.certificateImage}
                        alt="Internship certificate preview"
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
                  <span>{saving ? 'Saving...' : 'Save Internship'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
