import { CONFERENCES, PATENT_SPOTLIGHT } from '../data/achievements';
import { INTERNSHIPS } from '../data/experience';
import { PROJECTS } from '../data/projects';
import { DEFAULT_SKILLS } from '../data/skills';
import { STORAGE_BUCKET, supabase } from './supabase';

export const DEFAULT_RESUME_URL = '/Velvishal_Resume.pdf';
export const DEFAULT_PATENT_IMAGE = PATENT_SPOTLIGHT.certificateImage;

export function slugify(text) {
  return (text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getCertificateImageUrl(item) {
  if (!item || typeof item !== 'object') return '';
  return (
    item.certificateUrl ||
    item.certificate_url ||
    item.certificateImage ||
    item.certificate_image ||
    item.image ||
    item.imageUrl ||
    item.image_url ||
    ''
  ).trim();
}

export function normalizeProjectImages(item) {
  const rawArray = Array.isArray(item?.images)
    ? item.images
        .map((u) => (typeof u === 'string' ? u.trim() : ''))
        .filter(Boolean)
    : [];
  const fallbackSingle = (
    item?.image ||
    item?.image_url ||
    item?.imageUrl ||
    ''
  ).trim();

  if (rawArray.length > 0) {
    return rawArray.slice(0, 3);
  }
  return fallbackSingle ? [fallbackSingle] : [];
}

export function mapDbProjectToUi(row) {
  const slug = row.slug || row.id;
  const isAgnispark = slug === 'the-agnispark';
  const rawBadge = row.badge || 'CORE BUILD';
  const normalizedBadge =
    isAgnispark &&
    (rawBadge === 'PATENT OBTAINED' || rawBadge === 'PATENT PUBLISHED')
      ? 'Patent Published • No. 202641087567 A'
      : rawBadge;
  const rawPatentNo = row.patent_number || '';
  const normalizedPatentNo =
    isAgnispark && (!rawPatentNo || rawPatentNo === 'PATENT_NUMBER_PENDING')
      ? '202641087567 A'
      : rawPatentNo;
  const images = normalizeProjectImages(row);

  return {
    id: slug,
    dbId: row.id,
    slug,
    title: row.title || '',
    date: isAgnispark && row.date === 'Aug 2025' ? '07 Aug 2026' : row.date || '',
    category: row.category || 'IoT & Hardware',
    badge: normalizedBadge,
    patentNumber: normalizedPatentNo,
    inventionTitle: isAgnispark
      ? 'Integrated LoRa-Based Telemetry Architecture for Precision Smart Farming'
      : '',
    filingDate: isAgnispark ? '17 Jul 2026' : '',
    publicationDate: isAgnispark ? '07 Aug 2026' : '',
    inventor: isAgnispark ? 'Velvishal S' : '',
    applicant: isAgnispark ? 'Meenakshi Sundararajan Engineering College' : '',
    domain: row.domain || '',
    summary: row.summary || row.solution || '',
    problem: row.problem || '',
    solution: row.solution || '',
    impact: row.impact || '',
    techStack: Array.isArray(row.tech_stack) ? row.tech_stack : [],
    githubRepo: row.github_repo || 'https://github.com/Velvishal',
    defaultBranch: row.default_branch || 'main',
    files: Array.isArray(row.files) ? row.files : [],
    image: images[0] || '',
    imageUrl: images[0] || '',
    images,
    videoUrl: row.video_url || '',
    sortOrder: row.sort_order ?? 0,
  };
}

export function mapUiProjectToDb(project, sortOrder = 0) {
  const slug = project.slug || project.id || slugify(project.title);
  const images = normalizeProjectImages(project);
  return {
    slug,
    title: project.title.trim(),
    date: (project.date || '').trim(),
    category: project.category || 'IoT & Hardware',
    badge: (project.badge || '').trim(),
    patent_number: (project.patentNumber || '').trim() || null,
    domain: (project.domain || '').trim(),
    summary: (project.summary || project.solution || '').trim(),
    problem: (project.problem || '').trim(),
    solution: (project.solution || '').trim(),
    impact: (project.impact || '').trim(),
    tech_stack: Array.isArray(project.techStack) ? project.techStack : [],
    github_repo: (project.githubRepo || '').trim(),
    default_branch: (project.defaultBranch || 'main').trim() || 'main',
    files: Array.isArray(project.files) ? project.files : [],
    image: images[0] || null,
    image_url: images[0] || null,
    images,
    video_url: (project.videoUrl || '').trim() || null,
    sort_order: project.sortOrder ?? sortOrder,
  };
}

export function mapDbConferenceToUi(row) {
  const scope = row.scope === 'National' ? 'National' : 'International';
  const isBestPaper = Boolean(row.is_best_paper);
  const badges = [
    ...(isBestPaper ? ['BEST PAPER AWARD'] : []),
    scope === 'National' ? 'NATIONAL CONFERENCE' : 'INTERNATIONAL CONFERENCE',
  ];
  const certUrl = getCertificateImageUrl(row) || null;

  return {
    id: row.slug || row.id,
    dbId: row.id,
    slug: row.slug || row.id,
    conference: row.conference || '',
    date: row.date || '',
    venue: row.venue || '',
    paperTitle: row.paper_title || '',
    projectTag: row.project_tag || null,
    scope,
    isBestPaper,
    badges,
    certificateId: row.certificate_id || null,
    certificateImage: certUrl,
    certificateUrl: certUrl,
    sortOrder: row.sort_order ?? 0,
  };
}

export function mapUiConferenceToDb(conf, sortOrder = 0) {
  const slug = conf.slug || conf.id || slugify(conf.conference);
  const certUrl = getCertificateImageUrl(conf) || null;
  return {
    slug,
    conference: (conf.conference || '').trim(),
    date: (conf.date || '').trim(),
    venue: (conf.venue || '').trim(),
    paper_title: (conf.paperTitle || '').trim(),
    project_tag: conf.projectTag ? conf.projectTag.trim() : null,
    scope: conf.scope === 'National' ? 'National' : 'International',
    is_best_paper: Boolean(conf.isBestPaper),
    certificate_id: conf.certificateId ? conf.certificateId.trim() : null,
    certificate_image: certUrl,
    certificate_url: certUrl,
    sort_order: conf.sortOrder ?? sortOrder,
  };
}

export function mapDbInternshipToUi(row) {
  const certUrl = getCertificateImageUrl(row) || null;
  return {
    id: row.slug || row.id,
    dbId: row.id,
    slug: row.slug || row.id,
    role: row.role || '',
    period: row.period || '',
    organization: row.organization || '',
    meta: Array.isArray(row.meta) ? row.meta : [],
    summary: row.summary || '',
    certificateId: row.certificate_id || null,
    certificateImage: certUrl,
    certificateUrl: certUrl,
    sortOrder: row.sort_order ?? 0,
  };
}

export function mapUiInternshipToDb(intern, sortOrder = 0) {
  const slug =
    intern.slug || intern.id || slugify(`${intern.organization}-${intern.role}`);
  const certUrl = getCertificateImageUrl(intern) || null;
  return {
    slug,
    role: (intern.role || '').trim(),
    period: (intern.period || '').trim(),
    organization: (intern.organization || '').trim(),
    meta: Array.isArray(intern.meta) ? intern.meta : [],
    summary: (intern.summary || '').trim(),
    certificate_id: intern.certificateId ? intern.certificateId.trim() : null,
    certificate_image: certUrl,
    certificate_url: certUrl,
    sort_order: intern.sortOrder ?? sortOrder,
  };
}

export function mapDbSkillToUi(row) {
  return {
    id: row.id || slugify(row.name),
    dbId: row.id,
    name: row.name || '',
    category: (row.category || 'HARDWARE').trim().toUpperCase(),
    sortOrder: row.sort_order ?? 0,
  };
}

export function mapUiSkillToDb(skill, sortOrder = 0) {
  const parsedOrder = Number(skill.sortOrder);
  return {
    name: (skill.name || '').trim(),
    category: (skill.category || 'HARDWARE').trim().toUpperCase(),
    sort_order: Number.isFinite(parsedOrder) ? parsedOrder : sortOrder,
  };
}

export function mergeWithDefaults(dbItems, defaultItems, keyField = 'title') {
  if (!dbItems || dbItems.length === 0) return defaultItems;
  const seenSlugs = new Set(
    dbItems.map((item) => (item.slug || item.id || '').toLowerCase())
  );
  const seenKeys = new Set(
    dbItems.map((item) => (item[keyField] || '').trim().toLowerCase())
  );

  const remainingDefaults = defaultItems.filter((item) => {
    const slugMatch = seenSlugs.has((item.id || '').toLowerCase());
    const keyMatch = seenKeys.has((item[keyField] || '').trim().toLowerCase());
    return !slugMatch && !keyMatch;
  });

  return [...dbItems, ...remainingDefaults];
}

export async function uploadAssetToStorage(file, storagePath) {
  if (!supabase) {
    throw new Error('Supabase client is not configured.');
  }
  const { error: uploadError } = await supabase.storage
    .from(STORAGE_BUCKET)
    .upload(storagePath, file, {
      cacheControl: '3600',
      upsert: true,
      contentType: file.type || undefined,
    });

  if (uploadError) throw uploadError;

  const { data } = supabase.storage
    .from(STORAGE_BUCKET)
    .getPublicUrl(storagePath);

  if (!data?.publicUrl) {
    throw new Error('Could not resolve public URL after upload.');
  }

  // Append cache-buster so immediate previews reflect updated files
  return `${data.publicUrl}?v=${Date.now()}`;
}

export async function seedPortfolioDataToSupabase() {
  if (!supabase) {
    throw new Error('Supabase client is not configured.');
  }

  const projectPayload = PROJECTS.map((p, idx) => mapUiProjectToDb(p, idx));
  const conferencePayload = CONFERENCES.map((c, idx) =>
    mapUiConferenceToDb(c, idx)
  );
  const internshipPayload = INTERNSHIPS.map((i, idx) =>
    mapUiInternshipToDb(i, idx)
  );
  const skillPayload = DEFAULT_SKILLS.map((s, idx) => mapUiSkillToDb(s, idx));

  const [projRes, confRes, internRes, skillRes, seedRes] = await Promise.all([
    supabase
      .from('projects')
      .upsert(projectPayload, { onConflict: 'slug', ignoreDuplicates: true }),
    supabase
      .from('conferences')
      .upsert(conferencePayload, { onConflict: 'slug', ignoreDuplicates: true }),
    supabase
      .from('internships')
      .upsert(internshipPayload, { onConflict: 'slug', ignoreDuplicates: true }),
    supabase
      .from('skills')
      .upsert(skillPayload, { onConflict: 'name', ignoreDuplicates: true }),
    supabase
      .from('site_settings')
      .upsert(
        {
          key: 'portfolio_seeded',
          value: 'true',
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'key' }
      ),
  ]);

  const firstError =
    projRes.error ||
    confRes.error ||
    internRes.error ||
    skillRes.error ||
    seedRes.error;
  if (firstError) throw firstError;
}
