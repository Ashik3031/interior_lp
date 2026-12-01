import type { CampaignAttribution, VillaLead } from "./validation";

const UTM_STORAGE_KEY = "richman_villa_utm_attribution";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function captureCampaignAttribution(): CampaignAttribution {
  if (typeof window === "undefined") {
    return {};
  }

  const params = new URLSearchParams(window.location.search);
  const fromUrl: CampaignAttribution = {};

  const utmKeys = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
  ] as const;

  let hasNewParams = false;
  for (const key of utmKeys) {
    const val = params.get(key);
    if (val) {
      fromUrl[key] = val;
      hasNewParams = true;
    }
  }

  if (hasNewParams) {
    const attribution: CampaignAttribution = {
      ...fromUrl,
      landingPageUrl: window.location.href,
    };
    try {
      window.sessionStorage.setItem(
        UTM_STORAGE_KEY,
        JSON.stringify(attribution)
      );
    } catch {
      // Ignore storage failures in restricted browsing modes
    }
    return attribution;
  }

  try {
    const stored = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as CampaignAttribution;
      return {
        ...parsed,
        landingPageUrl: parsed.landingPageUrl || window.location.href,
      };
    }
  } catch {
    // Ignore storage read errors
  }

  return {
    landingPageUrl: window.location.href,
  };
}

export function trackCTAClick(ctaName: string, location: string): void {
  if (typeof window === "undefined") return;

  window.gtag?.("event", "cta_click", {
    cta_name: ctaName,
    cta_location: location,
  });

  window.fbq?.("trackCustom", "CTAClick", {
    cta_name: ctaName,
    cta_location: location,
  });
}

export function trackWhatsAppClick(location: string): void {
  if (typeof window === "undefined") return;

  window.gtag?.("event", "whatsapp_click", {
    contact_channel: "whatsapp",
    click_location: location,
  });

  window.fbq?.("track", "Contact", {
    contact_channel: "whatsapp",
    click_location: location,
  });
}

export function trackLeadSubmission(lead: VillaLead): void {
  if (typeof window === "undefined") return;

  const eventPayload = {
    villa_location: lead.villaLocation,
    property_type: lead.propertyType,
    renovation_scope: lead.renovationScope,
    expected_budget: lead.expectedBudget,
    project_timeline: lead.projectTimeline,
    utm_source: lead.attribution?.utm_source,
    utm_medium: lead.attribution?.utm_medium,
    utm_campaign: lead.attribution?.utm_campaign,
  };

  // GA4 conversion event (never logs PII like name or phone number)
  window.gtag?.("event", "generate_lead", eventPayload);

  // Google Ads conversion event when configured
  const googleAdsConversionId =
    process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID;
  const googleAdsConversionLabel =
    process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;

  if (googleAdsConversionId && googleAdsConversionLabel) {
    window.gtag?.("event", "conversion", {
      send_to: `${googleAdsConversionId}/${googleAdsConversionLabel}`,
    });
  }

  // Meta Pixel Lead event
  window.fbq?.("track", "Lead", eventPayload);
}
