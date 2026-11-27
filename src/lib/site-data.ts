import {
  siteConfig,
  type Commitment,
  type Fact,
  type FaqItem,
  type LocationItem,
  type ServiceItem
} from "@/site.config";

/**
 * Typed views of the config collections. Templates read these instead of
 * siteConfig.* so a config that omits optional fields (no image, no faq, an
 * empty array) still type-checks.
 */
const mainServices: ServiceItem[] = siteConfig.mainServices;
const secondaryCategories: ServiceItem[] = siteConfig.secondaryCategories;

export const site = {
  mainServices,
  secondaryCategories,
  allServices: [...mainServices, ...secondaryCategories],
  locations: siteConfig.locations as LocationItem[],
  commitments: siteConfig.commitments as Commitment[],
  faq: siteConfig.faq as FaqItem[],
  facts: siteConfig.facts as Fact[]
};
