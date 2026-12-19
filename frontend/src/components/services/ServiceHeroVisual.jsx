import { motion, useReducedMotion } from "framer-motion";
import webDevImg from "../../assets/services/service-web-dev.png";
import appDevImg from "../../assets/services/service-app-dev.png";
import digitalMarketingImg from "../../assets/services/service-digital-marketing.png";
import seoImg from "../../assets/services/service-seo.png";
import socialMediaImg from "../../assets/services/service-social-media.png";
import graphicDesignImg from "../../assets/services/service-graphic-design.png";
import videoEditingImg from "../../assets/services/service-video-editing.png";
import metaAdsImg from "../../assets/services/service-meta-ads.png";

const SERVICE_HERO_IMAGES = {
  "website-development": {
    src: webDevImg,
    alt: "Isolated responsive website laptop and smartphone showcase",
  },
  "app-development": {
    src: appDevImg,
    alt: "Isolated Android and iOS mobile app smartphones showcase",
  },
  "digital-marketing": {
    src: digitalMarketingImg,
    alt: "Isolated digital marketing growth charts laptop and 3D icons",
  },
  seo: {
    src: seoImg,
    alt: "Isolated search engine optimization top ranking laptop and magnifying lens",
  },
  "social-media-management": {
    src: socialMediaImg,
    alt: "Isolated smartphone social media feed with floating 3D engagement icons",
  },
  "graphic-designing": {
    src: graphicDesignImg,
    alt: "Isolated iPad Pro vector logo design with Apple Pencil and purple color swatches",
  },
  "video-editing-content-creation": {
    src: videoEditingImg,
    alt: "Isolated video editing laptop, cinema camera, and vertical reel smartphone rig",
  },
  "meta-ads-paid-advertising": {
    src: metaAdsImg,
    alt: "Isolated Meta Ads Manager laptop and Instagram sponsored ad smartphone",
  },
};

export default function ServiceHeroVisual({ service }) {
  const prefersReducedMotion = useReducedMotion();
  const asset = SERVICE_HERO_IMAGES[service?.slug] || {
    src: webDevImg,
    alt: `${service?.title || "TS Advertising"} showcase`,
  };

  return (
    <div className="relative flex items-center justify-center py-2">
      {/* Soft Ambient Purple Aura */}
      <div className="pointer-events-none absolute inset-10 rounded-full bg-[#6254E8]/12 blur-3xl" />

      {/* True Transparent Cutout PNG — Zero Background, Zero Square Container */}
      <motion.img
        key={asset.src}
        src={asset.src}
        alt={asset.alt}
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
        animate={
          prefersReducedMotion
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 1, scale: 1, y: [0, -8, 0] }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.45 }
            : {
                opacity: { duration: 0.5, ease: "easeOut" },
                scale: { duration: 0.5, ease: "easeOut" },
                y: { duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 0.45 },
              }
        }
        className="relative z-10 w-full max-w-[540px] lg:max-w-[570px] max-h-[420px] h-auto object-contain select-none drop-shadow-[0_22px_36px_rgba(64,51,185,0.18)]"
      />
    </div>
  );
}
