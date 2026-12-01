import type { Product } from "@/features/types";

export const products: Product[] = [
  { id:"p1", slug:"anodized-desk-tray", name:"Anodized Desk Tray", price:68, category:"Desk", material:"Machined 6061 aluminum", description:"A low-profile desktop tray with softly beveled edges. Designed to keep daily tools organized without visual clutter.", image:"https://lh3.googleusercontent.com/aida/ALJJyrCwLrGlVHSdaL7zD1hArFxjocvkQ51t5aISpFiXX7zmNopr5MmDh3eQsYtBQVU_YQbJRSDziOw_J7UOYFnS7OwXblNw00t2hzf64-VqwltYua-KQ81jWtaJi1w3Zlnlz8Pzp7vv4fyWmpBBD-tUu9le2uh8hmXzdzyXJIxLgHw7tY5Vwx1Mqulhzbf15xvGWgkKid6uilcwsjbF8OMn2wlpDoRM7wvP09lGmefuWBZCYSbTwc-uXVS-ETnm", inStock:true },
  { id:"p2", slug:"machined-rollerball-pen", name:"Machined Rollerball Pen", price:42, category:"Desk", material:"Brushed stainless steel", description:"A balanced rollerball pen machined from solid stainless steel, with a precise refill and a satin finish.", image:"https://lh3.googleusercontent.com/aida/ALJJyrCqNc5ArhFmQq3o_ffcofA31qRFg2eF4fvc1YtJSFW5I-9OwKtVDaVi9Bo1zc9rXDuKq7lRNYqRaTFBDWOzPi2SXqEGMsbCkc_zGbskJWwQjpo-7Muty4KLPekOdCHr3NtCMQVgAXm4BHZO1s8UYdqNaMwn8TvY-7VKUW_IXlxVfi-Kao4mKSK8oo8vVeBHZsFmuSKAZJDvQLqng8IZitaSFtOuiRCsqGlyO0Wzf_pBbfYvkG4sLOhTfkFC", inStock:true },
  { id:"p3", slug:"waxed-canvas-carry-tote", name:"Waxed Canvas Carry Tote", price:96, category:"Carry", material:"Waxed cotton canvas", description:"A structured everyday tote made for commutes and errands, with reinforced handles and practical interior pockets.", image:"https://lh3.googleusercontent.com/aida/ALJJyrDvcFUFxgxuitrEtCvtxgUfSGyKxaFeAI54PK5AMeI5jlp-JQo1HR-ynEM2JJAYuORHIDHOKAJmLm_QNGHL7LKH3MREJx5KRv7OamVTd1sNUU8HpCGL8Ot3SFU9Q60y-we3rji8N5PBA2eoZh2hoHII7jLiBZGQ0lwXTjL-3f5--6ktmPc-5eAotOTMf8lgFJ1OgalD8HO_14hK2k9llHYWOFlyfM1Oii5sMz8mpjJdaTHX8uXsmgFpGRDbmX", inStock:true },
  { id:"p4", slug:"glazed-stoneware-mug", name:"Glazed Stoneware Mug", price:34, category:"Kitchen", material:"Hand-glazed stoneware", description:"A substantial 12-ounce mug shaped for a comfortable grip. Each piece is finished in a quiet slate glaze.", image:"https://lh3.googleusercontent.com/aida/ALJJyrBjch-0OUNpJDrRwIwWALecHqFpxz9hHDYWmVxGNtAJWzz1y-sARvJ4WvHDMnpHWmK-Btv7CsPrkJntnCSvA7wn60y2YKXV8viKSeCHvUlgcsYLhuvJZf04WP2NEnHEnyNs3LaaQGb2GT2aJlcHjW_3fBPu-rQy4XDr7MG69vhqafqkCvriYHmhzsNz_XT2uqToU1zHhsipQDHICoCEuUJzavKWUM6njIlEoWh451uynIuBz_QGocxUETQ5KDQ", inStock:false },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

