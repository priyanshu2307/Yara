export type Money = { amount: string; currencyCode: string };

export type Image = {
  url: string;
  altText: string | null;
  width: number;
  height: number;
};

export type ProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: Money;
  selectedOptions: { name: string; value: string }[];
};

export type Product = {
  id: string;
  title: string;
  handle: string;
  description: string;
  descriptionHtml: string;
  /** Shopify "Search engine listing" fields; empty when not filled in. */
  seo?: { title: string | null; description: string | null };
  vendor?: string;
  availableForSale: boolean;
  priceRange: { minVariantPrice: Money };
  featuredImage: Image | null;
  images: { nodes: Image[] };
  options: { name: string; values: string[] }[];
  variants: { nodes: ProductVariant[] };
  /** Shopify metafields (custom.*); entries are null when not set. */
  specs?: ({ key: string; value: string } | null)[];
  createdAt?: string;
};

export type ProductCard = Pick<
  Product,
  "id" | "title" | "handle" | "availableForSale" | "priceRange" | "featuredImage"
> & { images?: { nodes: Image[] }; specs?: Product["specs"]; createdAt?: string };

export type Collection = {
  id: string;
  title: string;
  handle: string;
  description: string;
  image: Image | null;
};

export type CartLine = {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    availableForSale: boolean;
    /** Units in stock; null when the storefront token can't read inventory. */
    quantityAvailable: number | null;
    price: Money;
    product: { title: string; handle: string };
    image: { url: string; altText: string | null } | null;
  };
  cost: { totalAmount: Money };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: Money; totalAmount: Money };
  lines: { nodes: CartLine[] };
};
