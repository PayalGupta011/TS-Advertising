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
    alt: "Responsive website laptop and smartphone showcase",
  },
  "app-development": {
    src: appDevImg,
    alt: "Android and iOS mobile app smartphones showcase",
  },
  "digital-marketing": {
    src: digitalMarketingImg,
    alt: "Digital marketing growth charts laptop and 3D icons",
  },
  seo: {
    src: seoImg,
    alt: "Search engine optimization top ranking laptop and magnifying lens",
  },
  "social-media-management": {
    src: socialMediaImg,
    alt: "Smartphone social media feed with floating 3D engagement icons",
  },
  "graphic-designing": {
    src: graphicDesignImg,
    alt: "iPad Pro vector logo design with Apple Pencil and purple color swatches",
  },
  "video-editing-content-creation": {
    src: videoEditingImg,
    alt: "Video editing laptop, cinema camera, and vertical reel smartphone rig",
  },
  "meta-ads-paid-advertising": {
    src: metaAdsImg,
    alt: "Meta Ads Manager laptop and Instagram sponsored ad smartphone",
  },
};

export default function ServiceHeroVisual({ service }) {
  const prefersReducedMotion = useReducedMotion();
  const asset = SERVICE_HERO_IMAGES[service?.slug] || {
    src: webDevImg,
    alt: `${service?.title || "TS Advertising"} showcase`,
  };

  return (
    <motion.div
      key={asset.src}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[540px] lg:max-w-[570px]"
    >
      {/* Subtle Offset Outline Accent (matches About hero frame) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute -bottom-3 -right-3 top-3 left-3 rounded-[28px] border border-[#DDD4FE] bg-[#F5F1FF]/45"
      />

      {/* Crisp Pure-White Studio Stage — eliminates cutout edge halos */}
      <div className="relative z-10 rounded-[28px] bg-white border border-[#E5DFFA] p-6 sm:p-8 shadow-[0_12px_32px_-20px_rgba(64,51,185,0.18)] flex items-center justify-center aspect-[16/11.5] overflow-hidden">
        <img
          src={asset.src}
          alt={asset.alt}
          className="w-full h-full max-h-[340px] object-contain select-none"
        />
      </div>
    </motion.div>
  );
}
