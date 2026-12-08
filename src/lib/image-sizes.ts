// Desktop cards follow the 1728px inner rail, with 40–80px responsive gutters and 12px gaps.
// Full-bleed portal hero art uses the viewport; reader and mobile sizes are unchanged.
export const GUIDE_CARD_SIZES = "(max-width:420px) calc(100vw - 32px), (max-width:767px) calc(50vw - 22px), (max-width:1000px) calc(33.333vw - 34.667px), (max-width:1878px) calc(30.667vw - 8px), 568px";
export const HOME_CARD_SIZES = "(max-width:480px) calc(100vw - 32px), (max-width:767px) calc(50vw - 24px), (max-width:1000px) calc(50vw - 46px), (max-width:1023px) calc(46vw - 6px), (max-width:1878px) calc(23vw - 9px), 423px";
export const HOME_VIDEO_SIZES = "(max-width:480px) calc(100vw - 66px), (max-width:767px) calc(50vw - 41px), (max-width:1000px) calc(50vw - 67px), (max-width:1023px) calc(46vw - 27px), (max-width:1878px) calc(23vw - 19.5px), 413px";
export const CONTENT_IMAGE_SIZES = "(max-width:767px) calc(100vw - 32px), 100vw";
export const READER_COVER_SIZES = "(max-width:767px) calc(100vw - 32px), (max-width:1252px) calc(100vw - 72px), 1180px";

// Games > All content: three tablet, four desktop, five wide-screen columns.
// Home card widths are unchanged (only heights shrink), so retain their existing sizes.
export const CATALOG_CARD_SIZES = "(max-width:420px) calc(100vw - 32px), (max-width:767px) calc(50vw - 22px), (max-width:1000px) calc(33.333vw - 34.667px), (max-width:1023px) calc(30.667vw - 8px), (max-width:1599px) calc(23vw - 9px), (max-width:1878px) calc(18.4vw - 9.6px), 336px";
