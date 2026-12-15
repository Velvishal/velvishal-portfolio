import { useState } from 'react';
import { Loader2, Pencil, Plus, Save, Trash2, X } from 'lucide-react';
import { SKILL_PRESET_CATEGORIES } from '../../data/skills';
import { mapUiSkillToDb } from '../../lib/portfolioData';
import { supabase } from '../../lib/supabase';

const CUSTOM_OPTION = '__CUSTOM__';

const DROPDOWN_CATEGORIES = [
  'HARDWARE',
  'BOARDS',
  'SOFTWARE',
  'SOFTWARE / SIMULATION',
  'EMBEDDED & IOT',
  'AI & VISION',
  'ROBOTICS',
];

export default function SkillsAdminTab({
  skills,
  onRefresh,
  onNotify,
  onDbError,
}) {
  const [editingItem, setEditingItem] = useState(null);
  const [form, setForm] = useState({
    name: '',
    selectedPreset: 'HARDWARE',
    customCategory: '',
    sortOrder: 0,
  });
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const openNew = () => {
    setEditingItem('new');
    setForm({
      name: '',
      selectedPreset: 'HARDWARE',
      customCategory: '',
      sortOrder: skills.length,
    });
  };

  const openEdit = (item) => {
    const normalized = (item.category || 'HARDWARE').trim().toUpperCase();
    const isPreset =
      DROPDOWN_CATEGORIES.includes(normalized) ||
      SKILL_PRESET_CATEGORIES.includes(normalized);
    setEditingItem(item);
    setForm({
      name: item.name || '',
      selectedPreset: isPreset ? normalized : CUSTOM_OPTION,
      customCategory: isPreset ? '' : normalized,
      sortOrder: item.sortOrder ?? 0,
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!supabase) return;

    const categoryValue =
      form.selectedPreset === CUSTOM_OPTION
        ? form.customCategory.trim()
        : form.selectedPreset;

    if (!categoryValue) {
      onNotify('Please enter a category name.', 'error');
      return;
    }

    setSaving(true);
    try {
      const payload = mapUiSkillToDb(
        {
          name: form.name,
          category: categoryValue,
          sortOrder: form.sortOrder,
        },
        skills.length
      );

      let error;
      if (editingItem === 'new') {
        ({ error } = await supabase.from('skills').insert(payload));
      } else {
        ({ error } = await supabase
          .from('skills')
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
      onNotify(err?.message || 'Failed to save skill.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!supabase) return;
    setDeletingId(item.dbId);
    try {
      const { error } = await supabase
        .from('skills')
        .delete()
        .eq('id', item.dbId);
      if (error) {
        onDbError(error);
        return;
      }
      await onRefresh();
      onNotify('Deleted');
    } catch (err) {
      onNotify(err?.message || 'Failed to delete skill.', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold text-[#EAE8E1]">
            Skills ({skills.length})
          </h2>
          <p className="text-xs text-[#96948C]">
            Manage skills, category tags, and display order shown in the
            Engineering Profile section.
          </p>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#C9A84C] px-4 py-2 font-mono text-xs font-semibold text-[#0A0A0C] transition-colors hover:bg-[#E2C779]"
        >
          <Plus className="h-4 w-4" strokeWidth={2.2} />
          <span>Add Skill</span>
        </button>
      </div>

      {skills.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[rgba(201,168,76,0.22)] bg-[#121215] p-8 text-center text-sm text-[#96948C]">
          No rows in Supabase <code className="text-[#E2C779]">skills</code>{' '}
          table yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {skills.map((item) => (
            <div
              key={item.dbId || item.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-[rgba(201,168,76,0.16)] bg-[#121215] p-4"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded border border-[rgba(201,168,76,0.18)] bg-[#0A0A0C] px-2 py-0.5 font-mono text-[10px] text-[#96948C]">
                    #{String(item.sortOrder ?? 0).padStart(2, '0')}
                  </span>
                  <span className="rounded border border-[rgba(201,168,76,0.26)] bg-[#C9A84C]/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#E2C779]">
                    {item.category}
                  </span>
                </div>
                <h3 className="mt-1.5 truncate font-display text-base font-bold text-[#EAE8E1]">
                  {item.name}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(item)}
                  aria-label={`Edit ${item.name}`}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[rgba(201,168,76,0.28)] bg-[#0A0A0C] px-3 py-1.5 font-mono text-xs text-[#E2C779] hover:border-[#E2C779] hover:bg-[#18181D]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Edit</span>
                </button>

                <button
                  type="button"
                  disabled={deletingId === item.dbId}
                  onClick={() => handleDelete(item)}
                  aria-label={`Delete ${item.name}`}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-red-400/25 bg-[#0A0A0C] px-3 py-1.5 font-mono text-xs text-red-300 hover:border-red-400/60 hover:bg-red-950/30 disabled:opacity-50"
                >
                  {deletingId === item.dbId ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Trash2 className="h-3.5 w-3.5" />
                  )}
                  <span className="hidden sm:inline">Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Skill Modal */}
      {editingItem && (
        <div
          onClick={() => setEditingItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0C]/85 p-3 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90dvh] w-[95vw] max-w-lg flex-col overflow-hidden rounded-xl border border-[rgba(201,168,76,0.28)] bg-[#121215]"
          >
            <div className="flex items-center justify-between border-b border-[rgba(201,168,76,0.16)] px-5 py-4">
              <h3 className="font-display text-lg font-bold text-[#EAE8E1]">
                {editingItem === 'new'
                  ? 'Add Skill'
                  : `Edit: ${editingItem.name}`}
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
                  Skill Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="e.g. RTOS / FreeRTOS"
                  className="w-full rounded-lg border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                  Category *
                </label>
                <select
                  value={form.selectedPreset}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      selectedPreset: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                >
                  {DROPDOWN_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                  <option value={CUSTOM_OPTION}>Custom Category...</option>
                </select>

                {form.selectedPreset === CUSTOM_OPTION && (
                  <input
                    type="text"
                    required
                    value={form.customCategory}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        customCategory: e.target.value,
                      }))
                    }
                    placeholder="Type custom category (e.g. RF & ANTENNA)"
                    className="mt-2.5 w-full rounded-lg border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] px-3 py-2 text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                  />
                )}
              </div>

              <div>
                <label className="mb-1 block font-mono text-[11px] uppercase text-[#C2BEB4]">
                  Display Order
                </label>
                <input
                  type="number"
                  min={0}
                  step={1}
                  value={form.sortOrder}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      sortOrder: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] px-3 py-2 font-mono text-sm text-[#EAE8E1] focus:border-[#E2C779] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap justify-end gap-2 border-t border-[rgba(201,168,76,0.14)] pt-4">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="min-h-[42px] cursor-pointer rounded-lg border border-[rgba(201,168,76,0.22)] px-4 py-2 font-mono text-xs text-[#C2BEB4] hover:text-[#EAE8E1]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#C9A84C] px-5 py-2 font-mono text-xs font-semibold text-[#0A0A0C] hover:bg-[#E2C779] disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  <span>{saving ? 'Saving...' : 'Save Skill'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
