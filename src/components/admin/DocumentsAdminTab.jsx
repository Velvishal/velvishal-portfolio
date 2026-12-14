import { useState } from 'react';
import {
  ExternalLink,
  FileText,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import {
  DEFAULT_PATENT_IMAGE,
  DEFAULT_RESUME_URL,
  uploadAssetToStorage,
} from '../../lib/portfolioData';
import { supabase } from '../../lib/supabase';

export default function DocumentsAdminTab({
  settingsMap,
  onRefresh,
  onNotify,
  onDbError,
}) {
  const [uploadingResume, setUploadingResume] = useState(false);
  const [uploadingPatent, setUploadingPatent] = useState(false);

  const activeResumeUrl = settingsMap.resume_pdf_url || DEFAULT_RESUME_URL;
  const activePatentUrl =
    settingsMap.patent_image_url || DEFAULT_PATENT_IMAGE;

  const upsertSetting = async (key, value) => {
    if (!supabase) return;
    const { error } = await supabase.from('site_settings').upsert(
      {
        key,
        value,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'key' }
    );
    if (error) throw error;
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingResume(true);
    try {
      const publicUrl = await uploadAssetToStorage(file, 'docs/resume.pdf');
      await upsertSetting('resume_pdf_url', publicUrl);
      await onRefresh();
      onNotify('Saved & Live! Resume PDF updated.');
    } catch (err) {
      if (err?.code) onDbError(err);
      else onNotify(err?.message || 'Resume upload failed.', 'error');
    } finally {
      setUploadingResume(false);
      e.target.value = '';
    }
  };

  const handlePatentUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingPatent(true);
    try {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const storagePath =
        ext === 'jpg' || ext === 'jpeg' ? 'docs/patent.jpg' : `docs/patent.${ext}`;
      const publicUrl = await uploadAssetToStorage(file, storagePath);
      await upsertSetting('patent_image_url', publicUrl);
      await onRefresh();
      onNotify('Saved & Live! Patent document updated.');
    } catch (err) {
      if (err?.code) onDbError(err);
      else onNotify(err?.message || 'Patent image upload failed.', 'error');
    } finally {
      setUploadingPatent(false);
      e.target.value = '';
    }
  };

  const handleReset = async (key, label) => {
    if (!supabase) return;
    try {
      const { error } = await supabase
        .from('site_settings')
        .delete()
        .eq('key', key);
      if (error) {
        onDbError(error);
        return;
      }
      await onRefresh();
      onNotify(`${label} reverted to static default.`);
    } catch (err) {
      onNotify(err?.message || 'Failed to reset document.', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-[#EAE8E1]">
          Resume &amp; Patent Documents
        </h2>
        <p className="text-xs text-[#96948C]">
          Upload fresh files to Supabase Storage (<code className="text-[#E2C779]">portfolio-assets/docs/</code>) to override the public defaults in real time.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Resume PDF Card */}
        <div className="flex flex-col justify-between rounded-xl border border-[rgba(201,168,76,0.2)] bg-[#121215] p-5 sm:p-6">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(201,168,76,0.3)] bg-[#0A0A0C] text-[#C9A84C]">
                  <FileText className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#EAE8E1]">
                    Curriculum Vitae (PDF)
                  </h3>
                  <p className="font-mono text-[10px] uppercase text-[#96948C]">
                    site_settings // resume_pdf_url
                  </p>
                </div>
              </div>
              {settingsMap.resume_pdf_url ? (
                <span className="rounded border border-[#E2C779]/50 bg-[#C9A84C]/16 px-2 py-0.5 font-mono text-[10px] text-[#F5E1A4]">
                  LIVE OVERRIDE
                </span>
              ) : (
                <span className="rounded border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-2 py-0.5 font-mono text-[10px] text-[#96948C]">
                  DEFAULT FILE
                </span>
              )}
            </div>

            <div className="rounded-lg border border-[rgba(201,168,76,0.14)] bg-[#0A0A0C] p-3.5">
              <p className="font-mono text-[11px] text-[#96948C]">
                Active Source:
              </p>
              <p className="mt-1 break-all font-mono text-xs text-[#E2C779]">
                {activeResumeUrl}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <label className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C9A84C] px-4 py-2 font-mono text-xs font-semibold text-[#0A0A0C] transition-colors hover:bg-[#E2C779]">
              {uploadingResume ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              <span>
                {uploadingResume ? 'Uploading PDF...' : 'Upload New Resume PDF'}
              </span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                disabled={uploadingResume}
                onChange={handleResumeUpload}
                className="hidden"
              />
            </label>

            <a
              href={activeResumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[rgba(201,168,76,0.28)] bg-[#0A0A0C] px-3.5 py-2 font-mono text-xs text-[#EAE8E1] hover:border-[#E2C779]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#C9A84C]" />
              <span>Preview</span>
            </a>

            {settingsMap.resume_pdf_url && (
              <button
                type="button"
                onClick={() => handleReset('resume_pdf_url', 'Resume PDF')}
                title="Revert to /Velvishal_Resume.pdf"
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 font-mono text-xs text-[#96948C] hover:text-[#EAE8E1]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Patent Document Image Card */}
        <div className="flex flex-col justify-between rounded-xl border border-[rgba(201,168,76,0.2)] bg-[#121215] p-5 sm:p-6">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(201,168,76,0.3)] bg-[#0A0A0C] text-[#C9A84C]">
                  <ShieldCheck className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#EAE8E1]">
                    AGNISPARK Patent Image
                  </h3>
                  <p className="font-mono text-[10px] uppercase text-[#96948C]">
                    site_settings // patent_image_url
                  </p>
                </div>
              </div>
              {settingsMap.patent_image_url ? (
                <span className="rounded border border-[#E2C779]/50 bg-[#C9A84C]/16 px-2 py-0.5 font-mono text-[10px] text-[#F5E1A4]">
                  LIVE OVERRIDE
                </span>
              ) : (
                <span className="rounded border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-2 py-0.5 font-mono text-[10px] text-[#96948C]">
                  DEFAULT FILE
                </span>
              )}
            </div>

            <div className="overflow-hidden rounded-lg border border-[rgba(201,168,76,0.16)] bg-[#0A0A0C] p-2">
              <img
                src={activePatentUrl}
                alt="AGNISPARK Patent document preview"
                className="h-36 w-full rounded object-contain"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <label className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C9A84C] px-4 py-2 font-mono text-xs font-semibold text-[#0A0A0C] transition-colors hover:bg-[#E2C779]">
              {uploadingPatent ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              <span>
                {uploadingPatent
                  ? 'Uploading Image...'
                  : 'Upload Patent Image'}
              </span>
              <input
                type="file"
                accept="image/*"
                disabled={uploadingPatent}
                onChange={handlePatentUpload}
                className="hidden"
              />
            </label>

            {settingsMap.patent_image_url && (
              <button
                type="button"
                onClick={() =>
                  handleReset('patent_image_url', 'Patent Document')
                }
                title="Revert to default local patent scan"
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-3 py-2 font-mono text-xs text-[#96948C] hover:text-[#EAE8E1]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
