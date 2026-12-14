import { useCallback, useEffect, useState } from 'react';
import { CONFERENCES, PATENT_SPOTLIGHT } from '../data/achievements';
import { INTERNSHIPS } from '../data/experience';
import { PROJECTS } from '../data/projects';
import {
  DEFAULT_PATENT_IMAGE,
  DEFAULT_RESUME_URL,
  mapDbConferenceToUi,
  mapDbInternshipToUi,
  mapDbProjectToUi,
  mergeWithDefaults,
} from '../lib/portfolioData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

export function usePortfolioData() {
  const [projects, setProjects] = useState(PROJECTS);
  const [conferences, setConferences] = useState(CONFERENCES);
  const [internships, setInternships] = useState(INTERNSHIPS);
  const [resumeUrl, setResumeUrl] = useState(DEFAULT_RESUME_URL);
  const [patent, setPatent] = useState(PATENT_SPOTLIGHT);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) return;

    setLoading(true);
    try {
      const [projRes, confRes, internRes, settingsRes] = await Promise.all([
        supabase
          .from('projects')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false }),
        supabase
          .from('conferences')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false }),
        supabase
          .from('internships')
          .select('*')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false }),
        supabase.from('site_settings').select('key, value'),
      ]);

      const settingsMap = {};
      if (!settingsRes.error && Array.isArray(settingsRes.data)) {
        for (const row of settingsRes.data) {
          settingsMap[row.key] = row.value;
        }
      }
      const isSeeded = settingsMap.portfolio_seeded === 'true';

      if (!projRes.error && Array.isArray(projRes.data)) {
        if (projRes.data.length > 0) {
          const mapped = projRes.data.map(mapDbProjectToUi);
          setProjects(
            isSeeded ? mapped : mergeWithDefaults(mapped, PROJECTS, 'title')
          );
        } else {
          setProjects(PROJECTS);
        }
      }

      if (!confRes.error && Array.isArray(confRes.data)) {
        if (confRes.data.length > 0) {
          const mapped = confRes.data.map(mapDbConferenceToUi);
          setConferences(
            isSeeded
              ? mapped
              : mergeWithDefaults(mapped, CONFERENCES, 'conference')
          );
        } else {
          setConferences(CONFERENCES);
        }
      }

      if (!internRes.error && Array.isArray(internRes.data)) {
        if (internRes.data.length > 0) {
          const mapped = internRes.data.map(mapDbInternshipToUi);
          setInternships(
            isSeeded ? mapped : mergeWithDefaults(mapped, INTERNSHIPS, 'role')
          );
        } else {
          setInternships(INTERNSHIPS);
        }
      }

      if (settingsMap.resume_pdf_url) {
        setResumeUrl(settingsMap.resume_pdf_url);
      } else {
        setResumeUrl(DEFAULT_RESUME_URL);
      }

      if (settingsMap.patent_image_url) {
        setPatent({
          ...PATENT_SPOTLIGHT,
          certificateImage: settingsMap.patent_image_url,
        });
      } else {
        setPatent({
          ...PATENT_SPOTLIGHT,
          certificateImage: DEFAULT_PATENT_IMAGE,
        });
      }
    } catch {
      // Keep static fallback defaults silently if Supabase is unreachable
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return {
    projects,
    conferences,
    internships,
    resumeUrl,
    patent,
    loading,
    refresh,
  };
}
