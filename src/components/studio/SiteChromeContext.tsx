"use client";

import { createContext, useContext } from "react";

// Existing page-level chrome defers to the persistent root layout.
export const SiteChromeContext = createContext(false);
export const useSharedSiteChrome = () => useContext(SiteChromeContext);
