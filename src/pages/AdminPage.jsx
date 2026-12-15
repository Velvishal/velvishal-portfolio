import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  Award,
  Briefcase,
  Check,
  Copy,
  Database,
  ExternalLink,
  FileText,
  Layers,
  Loader2,
  LogOut,
  Microchip,
  Sparkles,
} from 'lucide-react';
import AdminLogin from '../components/admin/AdminLogin';
import ConferencesAdminTab from '../components/admin/ConferencesAdminTab';
import DocumentsAdminTab from '../components/admin/DocumentsAdminTab';
import InternshipsAdminTab from '../components/admin/InternshipsAdminTab';
import ProjectsAdminTab from '../components/admin/ProjectsAdminTab';
import SkillsAdminTab from '../components/admin/SkillsAdminTab';
import {
  mapDbConferenceToUi,
  mapDbInternshipToUi,
  mapDbProjectToUi,
  mapDbSkillToUi,
  seedPortfolioDataToSupabase,
} from '../lib/portfolioData';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import schemaSql from '../../supabase/schema.sql?raw';

const ADMIN_TABS = [
  { id: 'projects', label: 'Projects', icon: Microchip },
  { id: 'conferences', label: 'Conferences', icon: Award },
  { id: 'internships', label: 'Internships', icon: Briefcase },
  { id: 'skills', label: 'Skills', icon: Layers },
  { id: 'documents', label: 'Documents', icon: FileText },
];

export default function AdminPage() {
  const [session, setSession] = useState(null);
  const [authReady, setAuthReady] = useState(!isSupabaseConfigured);
  const [activeTab, setActiveTab] = useState('projects');

  const [dbProjects, setDbProjects] = useState([]);
  const [dbConferences, setDbConferences] = useState([]);
  const [dbInternships, setDbInternships] = useState([]);
  const [dbSkills, setDbSkills] = useState([]);
  const [settingsMap, setSettingsMap] = useState({});

  const [loadingData, setLoadingData] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [needsSchemaSetup, setNeedsSchemaSetup] = useState(false);
  const [showSql, setShowSql] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);
  const [toast, setToast] = useState(null);

  const notify = useCallback((message, type = 'success') => {
    setToast({ id: Date.now(), message, type });
    window.setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3200);
  }, []);

  const handleDbError = useCallback(
    (err) => {
      const msg = err?.message || '';
      if (
        err?.code === '42P01' ||
        err?.code === 'PGRST205' ||
        err?.code === 'PGRST204' ||
        msg.toLowerCase().includes('does not exist') ||
        msg.toLowerCase().includes('could not find the table') ||
        msg.toLowerCase().includes('could not find the')
      ) {
        setNeedsSchemaSetup(true);
        notify(
          'Supabase schema needs update. Run schema SQL in Supabase SQL Editor.',
          'error'
        );
      } else {
        notify(msg || 'Database operation failed.', 'error');
      }
    },
    [notify]
  );

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data?.session ?? null);
      setAuthReady(true);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        setSession(nextSession ?? null);
        setAuthReady(true);
      }
    );

    return () => {
      mounted = false;
      listener?.subscription?.unsubscribe();
    };
  }, []);

  const fetchAdminData = useCallback(async () => {
    if (!supabase || !session) return;

    setLoadingData(true);
    try {
      const [projRes, confRes, internRes, skillRes, settingsRes] =
        await Promise.all([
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
          supabase
            .from('skills')
            .select('*')
            .order('sort_order', { ascending: true })
            .order('created_at', { ascending: true }),
          supabase.from('site_settings').select('key, value'),
        ]);

      const firstError =
        projRes.error ||
        confRes.error ||
        internRes.error ||
        skillRes.error ||
        settingsRes.error;
      if (firstError) {
        handleDbError(firstError);
        return;
      }

      setNeedsSchemaSetup(false);
      setDbProjects((projRes.data || []).map(mapDbProjectToUi));
      setDbConferences((confRes.data || []).map(mapDbConferenceToUi));
      setDbInternships((internRes.data || []).map(mapDbInternshipToUi));
      setDbSkills((skillRes.data || []).map(mapDbSkillToUi));

      const map = {};
      for (const row of settingsRes.data || []) {
        map[row.key] = row.value;
      }
      setSettingsMap(map);
    } finally {
      setLoadingData(false);
    }
  }, [session, handleDbError]);

  useEffect(() => {
    if (session) {
      fetchAdminData();
    }
  }, [session, fetchAdminData]);

  const handleSeedData = async () => {
    setSeeding(true);
    try {
      await seedPortfolioDataToSupabase();
      await fetchAdminData();
      notify('Imported current portfolio data to live DB!');
    } catch (err) {
      handleDbError(err);
    } finally {
      setSeeding(false);
    }
  };

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(schemaSql);
      setCopiedSql(true);
      window.setTimeout(() => setCopiedSql(false), 2000);
    } catch {
      notify('Select and copy SQL manually.', 'error');
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
  };

  if (!authReady) {
    return (
      <div className="pcb-grid-bg flex min-h-screen items-center justify-center bg-[#0A0A0C] text-[#EAE8E1]">
        <Loader2 className="h-6 w-6 animate-spin text-[#C9A84C]" />
      </div>
    );
  }

  if (!session) {
    return <AdminLogin />;
  }

  const showSeedBanner =
    !needsSchemaSetup &&
    !loadingData &&
    (dbProjects.length === 0 ||
      dbConferences.length === 0 ||
      dbInternships.length === 0 ||
      dbSkills.length === 0);

  return (
    <div className="pcb-grid-bg min-h-screen overflow-x-clip bg-[#0A0A0C] text-[#EAE8E1]">
      {/* Admin Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[rgba(201,168,76,0.18)] bg-[#0A0A0C]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-sm font-bold tracking-[0.08em] text-[#F6F1E5] sm:text-base">
              VELVISHAL // ADMIN CONSOLE
            </h1>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A84C]/35 bg-[#121215] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#E2C779]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C9A84C]" />
              <span>LIVE_SYNC</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[rgba(201,168,76,0.3)] bg-[#121215] px-3.5 py-2 font-mono text-xs text-[#E2C779] transition-colors hover:border-[#E2C779] hover:bg-[#18181D]"
            >
              <span>View Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-[rgba(201,168,76,0.2)] bg-[#121215] px-3.5 py-2 font-mono text-xs text-[#C2BEB4] transition-colors hover:border-red-400/45 hover:text-red-200"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Missing Schema Notice */}
        {needsSchemaSetup && (
          <div className="mb-6 rounded-xl border border-amber-400/40 bg-[#18140C] p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#E2C779]" />
                <div>
                  <h2 className="font-display text-base font-bold text-[#F5E1A4]">
                    Supabase Tables Not Initialized Yet
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#C2BEB4]">
                    Run <code className="text-[#E2C779]">supabase/schema.sql</code>{' '}
                    in your Supabase SQL Editor to create the tables, RLS
                    policies, and <code className="text-[#E2C779]">portfolio-assets</code>{' '}
                    bucket.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopySql}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#C9A84C] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#0A0A0C] hover:bg-[#E2C779]"
                >
                  {copiedSql ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied SQL!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Schema SQL</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSql((prev) => !prev)}
                  className="inline-flex min-h-[38px] cursor-pointer items-center rounded-lg border border-[rgba(201,168,76,0.3)] px-3 py-1.5 font-mono text-xs text-[#E2C779]"
                >
                  {showSql ? 'Hide SQL' : 'Inspect SQL'}
                </button>
              </div>
            </div>

            {showSql && (
              <pre className="mt-4 max-h-64 overflow-auto rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] p-3 font-mono text-[11px] text-[#C2BEB4]">
                {schemaSql}
              </pre>
            )}
          </div>
        )}

        {/* One-Click Seed Utility Banner */}
        {showSeedBanner && (
          <div className="mb-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-[rgba(226,199,121,0.38)] bg-[linear-gradient(135deg,rgba(201,168,76,0.12)_0%,#121215_65%)] p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2C779]/40 bg-[#0A0A0C] text-[#E2C779]">
                <Database className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-base font-bold text-[#EAE8E1]">
                  Seed Existing Portfolio Items to Live Database
                </h2>
                <p className="mt-1 text-xs text-[#C2BEB4]">
                  Import all 7 projects, 4 conferences, 3 internships, and 15
                  skills into Supabase in one click so every item can be edited
                  directly here.
                </p>
              </div>
            </div>

            <button
              type="button"
              disabled={seeding}
              onClick={handleSeedData}
              className="inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C9A84C] px-4 py-2 font-mono text-xs font-semibold text-[#0A0A0C] shadow-[0_6px_20px_-6px_rgba(201,168,76,0.4)] hover:bg-[#E2C779] disabled:opacity-60 sm:w-auto"
            >
              {seeding ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Importing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Import Current Portfolio Data to Live DB</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* 5 Management Tabs */}
        <div
          role="tablist"
          aria-label="Admin sections"
          className="mb-8 flex flex-wrap gap-1.5 rounded-xl border border-[rgba(201,168,76,0.16)] bg-[#121215] p-1.5"
        >
          {ADMIN_TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            const tabLabel =
              tab.id === 'skills' ? `${tab.label} (${dbSkills.length})` : tab.label;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2 font-mono text-xs transition-colors sm:flex-initial ${
                  isSelected
                    ? 'font-semibold text-[#0A0A0C]'
                    : 'text-[#C2BEB4] hover:text-[#EAE8E1]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="admin-tab-pill"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-[#C9A84C]"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" strokeWidth={1.85} />
                <span className="relative z-10">{tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content */}
        {loadingData ? (
          <div className="flex items-center justify-center rounded-xl border border-[rgba(201,168,76,0.14)] bg-[#121215] py-16">
            <Loader2 className="h-6 w-6 animate-spin text-[#C9A84C]" />
          </div>
        ) : (
          <>
            {activeTab === 'projects' && (
              <ProjectsAdminTab
                projects={dbProjects}
                onRefresh={fetchAdminData}
                onNotify={notify}
                onDbError={handleDbError}
              />
            )}
            {activeTab === 'conferences' && (
              <ConferencesAdminTab
                conferences={dbConferences}
                onRefresh={fetchAdminData}
                onNotify={notify}
                onDbError={handleDbError}
              />
            )}
            {activeTab === 'internships' && (
              <InternshipsAdminTab
                internships={dbInternships}
                onRefresh={fetchAdminData}
                onNotify={notify}
                onDbError={handleDbError}
              />
            )}
            {activeTab === 'skills' && (
              <SkillsAdminTab
                skills={dbSkills}
                onRefresh={fetchAdminData}
                onNotify={notify}
                onDbError={handleDbError}
              />
            )}
            {activeTab === 'documents' && (
              <DocumentsAdminTab
                settingsMap={settingsMap}
                onRefresh={fetchAdminData}
                onNotify={notify}
                onDbError={handleDbError}
              />
            )}
          </>
        )}
      </main>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border px-4 py-3 font-mono text-xs shadow-2xl ${
              toast.type === 'error'
                ? 'border-red-400/45 bg-[#1B1012] text-red-200'
                : 'border-[#E2C779]/55 bg-[#18140C] text-[#F5E1A4]'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                toast.type === 'error' ? 'bg-red-400' : 'bg-[#E2C779]'
              }`}
            />
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
