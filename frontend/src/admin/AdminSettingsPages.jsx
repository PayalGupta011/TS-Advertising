import { useEffect, useState } from "react";
import { Save, Loader2, Plus, Trash2, CheckCircle2 } from "lucide-react";
import api from "../services/api";
import { useSite } from "../context/SiteContext";
import { ErrorBanner } from "../components/common/StateViews";

const PAGE_SEO_KEYS = ["home", "about", "services", "portfolio", "clients", "case-studies", "blog", "contact", "get-a-quote"];

export default function AdminSettingsPages({ mode = "content" }) {
  const { refreshSiteData } = useSite();
  const [settings, setSettings] = useState(null);
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [error, setError] = useState("");
  const [passwords, setPasswords] = useState({ currentPassword: "", newPassword: "" });

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await api.get("/settings");
        setSettings(res.data.data);
        if (mode === "settings") {
          const subRes = await api.get("/newsletter");
          setSubscribers(subRes.data.data || []);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [mode]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg("");
    setError("");
    try {
      await api.put("/settings", settings);
      await refreshSiteData();
      setStatusMsg("Saved successfully and synced with live website.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setStatusMsg("");
    setError("");
    try {
      await api.put("/auth/password", passwords);
      setPasswords({ currentPassword: "", newPassword: "" });
      setStatusMsg("Admin password updated successfully.");
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading || !settings) {
    return <div className="p-8 bg-white rounded-3xl border border-[#E8E5F8]">Loading settings...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E1B3A]">
          {mode === "content"
            ? "Website Content Management"
            : mode === "seo"
            ? "SEO & Analytics Settings"
            : "General Settings & Security"}
        </h1>
        <p className="text-sm text-[#4A4668] mt-1">
          Updates reflect immediately on the public TS Advertising website.
        </p>
      </div>

      {error && <ErrorBanner message={error} />}
      {statusMsg && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-medium">
          <CheckCircle2 className="w-4 h-4" />
          <span>{statusMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        {mode === "content" && (
          <>
            <div className="rounded-3xl bg-white border border-[#E8E5F8] p-6 space-y-4 ts-card-shadow">
              <h2 className="text-lg font-extrabold text-[#1E1B3A]">Homepage Hero & Story</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Hero Badge</label>
                  <input
                    type="text"
                    value={settings.heroBadge || ""}
                    onChange={(e) => setSettings({ ...settings, heroBadge: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Tagline</label>
                  <input
                    type="text"
                    value={settings.tagline || ""}
                    onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Hero Headline</label>
                <input
                  type="text"
                  value={settings.heroHeadline || ""}
                  onChange={(e) => setSettings({ ...settings, heroHeadline: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Hero Subheadline</label>
                <textarea
                  rows={2}
                  value={settings.heroSubheadline || ""}
                  onChange={(e) => setSettings({ ...settings, heroSubheadline: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">About Us Story</label>
                <textarea
                  rows={3}
                  value={settings.aboutStory || ""}
                  onChange={(e) => setSettings({ ...settings, aboutStory: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Mission</label>
                  <textarea
                    rows={3}
                    value={settings.mission || ""}
                    onChange={(e) => setSettings({ ...settings, mission: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Vision</label>
                  <textarea
                    rows={3}
                    value={settings.vision || ""}
                    onChange={(e) => setSettings({ ...settings, vision: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-[#E8E5F8] p-6 space-y-4 ts-card-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-extrabold text-[#1E1B3A]">Verified Statistics</h2>
                  <p className="text-xs text-[#706B8E]">Only stats marked “Verified” appear on the homepage.</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      verifiedStats: [
                        ...(settings.verifiedStats || []),
                        { label: "", value: "", suffix: "+", isVerified: true },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#F5F3FF] text-[#4033B9] text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Stat
                </button>
              </div>
              {(settings.verifiedStats || []).map((st, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
                  <input
                    placeholder="Value (e.g. 45)"
                    value={st.value}
                    onChange={(e) => {
                      const next = [...settings.verifiedStats];
                      next[idx].value = e.target.value;
                      setSettings({ ...settings, verifiedStats: next });
                    }}
                    className="sm:col-span-2 px-3 py-2 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                  />
                  <input
                    placeholder="Suffix (+)"
                    value={st.suffix}
                    onChange={(e) => {
                      const next = [...settings.verifiedStats];
                      next[idx].suffix = e.target.value;
                      setSettings({ ...settings, verifiedStats: next });
                    }}
                    className="sm:col-span-2 px-3 py-2 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                  />
                  <input
                    placeholder="Label (e.g. Active Clients)"
                    value={st.label}
                    onChange={(e) => {
                      const next = [...settings.verifiedStats];
                      next[idx].label = e.target.value;
                      setSettings({ ...settings, verifiedStats: next });
                    }}
                    className="sm:col-span-5 px-3 py-2 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                  />
                  <label className="sm:col-span-2 flex items-center gap-1.5 text-xs font-semibold">
                    <input
                      type="checkbox"
                      checked={Boolean(st.isVerified)}
                      onChange={(e) => {
                        const next = [...settings.verifiedStats];
                        next[idx].isVerified = e.target.checked;
                        setSettings({ ...settings, verifiedStats: next });
                      }}
                    />
                    Verified
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setSettings({
                        ...settings,
                        verifiedStats: settings.verifiedStats.filter((_, i) => i !== idx),
                      })
                    }
                    className="p-2 text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {mode === "seo" && (
          <div className="rounded-3xl bg-white border border-[#E8E5F8] p-6 space-y-6 ts-card-shadow">
            <h2 className="text-lg font-extrabold text-[#1E1B3A]">Analytics & Search Console</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold mb-1">Google Analytics Measurement ID</label>
                <input
                  placeholder="G-XXXXXXXXXX"
                  value={settings.analytics?.gaMeasurementId || ""}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      analytics: { ...settings.analytics, gaMeasurementId: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Google Search Console Verification Code</label>
                <input
                  placeholder="Verification token"
                  value={settings.analytics?.gscVerificationCode || ""}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      analytics: { ...settings.analytics, gscVerificationCode: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#F0EEFA] space-y-4">
              <h3 className="text-base font-extrabold text-[#1E1B3A]">Per-Page SEO Overrides</h3>
              {PAGE_SEO_KEYS.map((key) => {
                const existing = settings.pageSeo?.find((p) => p.pageKey === key) || {
                  pageKey: key,
                  title: "",
                  description: "",
                };
                const updateSeo = (field, val) => {
                  const list = [...(settings.pageSeo || [])];
                  const idx = list.findIndex((p) => p.pageKey === key);
                  const updated = { ...existing, [field]: val };
                  if (idx >= 0) list[idx] = updated;
                  else list.push(updated);
                  setSettings({ ...settings, pageSeo: list });
                };
                return (
                  <div key={key} className="p-4 rounded-2xl bg-[#F7F7FB] border border-[#E8E5F8] space-y-2">
                    <p className="text-xs font-extrabold uppercase text-[#4033B9]">/{key === "home" ? "" : key}</p>
                    <input
                      placeholder="Custom Meta Title"
                      value={existing.title || ""}
                      onChange={(e) => updateSeo("title", e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#E8E5F8] text-sm"
                    />
                    <input
                      placeholder="Custom Meta Description"
                      value={existing.description || ""}
                      onChange={(e) => updateSeo("description", e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#E8E5F8] text-sm"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {mode === "settings" && (
          <div className="rounded-3xl bg-white border border-[#E8E5F8] p-6 space-y-4 ts-card-shadow">
            <h2 className="text-lg font-extrabold text-[#1E1B3A]">Contact & Social Links</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold mb-1">Contact Email</label>
                <input
                  value={settings.contactEmail || ""}
                  onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Contact Phone</label>
                <input
                  value={settings.contactPhone || ""}
                  onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">WhatsApp Number (with country code, e.g. 9198...)</label>
                <input
                  value={settings.whatsappNumber || ""}
                  onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Office Address / City</label>
                <input
                  value={settings.address || ""}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Instagram URL</label>
                <input
                  value={settings.socialLinks?.instagram || ""}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      socialLinks: { ...settings.socialLinks, instagram: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">LinkedIn URL</label>
                <input
                  value={settings.socialLinks?.linkedin || ""}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      socialLinks: { ...settings.socialLinks, linkedin: e.target.value },
                    })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
                />
              </div>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="px-7 py-3 rounded-xl ts-gradient-primary text-white font-semibold text-sm inline-flex items-center gap-2 ts-glow cursor-pointer"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Changes
        </button>
      </form>

      {mode === "settings" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
          <form
            onSubmit={handlePasswordChange}
            className="rounded-3xl bg-white border border-[#E8E5F8] p-6 space-y-4 ts-card-shadow"
          >
            <h2 className="text-lg font-extrabold text-[#1E1B3A]">Change Admin Password</h2>
            <input
              type="password"
              required
              placeholder="Current Password"
              value={passwords.currentPassword}
              onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
            />
            <input
              type="password"
              required
              minLength={8}
              placeholder="New Password (min 8 chars)"
              value={passwords.newPassword}
              onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7FB] border border-[#E8E5F8] text-sm"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#F5F3FF] text-[#4033B9] text-sm font-semibold cursor-pointer"
            >
              Update Password
            </button>
          </form>

          <div className="rounded-3xl bg-white border border-[#E8E5F8] p-6 ts-card-shadow">
            <h2 className="text-lg font-extrabold text-[#1E1B3A] mb-3">
              Newsletter Subscribers ({subscribers.length})
            </h2>
            {subscribers.length === 0 ? (
              <p className="text-sm text-[#706B8E]">No newsletter subscribers yet.</p>
            ) : (
              <ul className="divide-y divide-[#F0EEFA] max-h-56 overflow-y-auto text-sm">
                {subscribers.map((s) => (
                  <li key={s._id} className="py-2 flex items-center justify-between">
                    <span>{s.email}</span>
                    <span className="text-xs text-[#706B8E]">
                      {new Date(s.createdAt).toLocaleDateString("en-IN")}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
