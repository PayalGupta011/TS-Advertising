import { createContext, useContext, useEffect, useState, useCallback } from "react";
import api from "../services/api";

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [settings, setSettings] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const refreshSiteData = useCallback(async () => {
    try {
      const [settingsRes, servicesRes] = await Promise.all([
        api.get("/settings"),
        api.get("/services?limit=50"),
      ]);
      setSettings(settingsRes.data.data);
      setServices(servicesRes.data.data || []);
    } catch (err) {
      console.error("Failed to load site data:", err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    Promise.all([api.get("/settings"), api.get("/services?limit=50")])
      .then(([settingsRes, servicesRes]) => {
        if (!active) return;
        setSettings(settingsRes.data.data);
        setServices(servicesRes.data.data || []);
      })
      .catch((err) => {
        console.error("Failed to load site data:", err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <SiteContext.Provider value={{ settings, services, loading, refreshSiteData }}>
      {children}
    </SiteContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside SiteProvider");
  return ctx;
}
