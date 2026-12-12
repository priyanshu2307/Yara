const IMAGE = `url altText width height`;
const MONEY = `amount currencyCode`;

// Run every Storefront request in the US market: USD prices, English, US checkout & shipping.
const CTX = `@inContext(country: US, language: EN)`;

// Product details stored as Shopify metafields (namespace "custom").
// Create these in Shopify admin → Settings → Custom data → Products, with "Storefronts" access on.
export const SPEC_KEYS = ["stone", "carat", "gold_karat", "gold_color", "gold_weight", "size", "instagram_url"] as const;
const SPECS = `specs: metafields(identifiers: [${SPEC_KEYS.map((k) => `{ namespace: "custom", key: "${k}" }`).join(", ")}]) { key value }`;

const PRODUCT_CARD = `
  fragment ProductCardFields on Product {
    id
    title
    handle
    availableForSale
    priceRange { minVariantPrice { ${MONEY} } }
    featuredImage { ${IMAGE} }
    images(first: 2) { nodes { ${IMAGE} } }
    createdAt
    ${SPECS}
  }
`;

export const PRODUCTS_QUERY = `
  query Products($first: Int!, $query: String, $sortKey: ProductSortKeys = CREATED_AT, $reverse: Boolean = true) ${CTX} {
    products(first: $first, query: $query, sortKey: $sortKey, reverse: $reverse) {
      nodes { ...ProductCardFields }
    }
  }
  ${PRODUCT_CARD}
`;

export const PRODUCT_BY_HANDLE_QUERY = `
  query ProductByHandle($handle: String!) ${CTX} {
    product(handle: $handle) {
      id
      title
      handle
      description
      descriptionHtml
      seo { title description }
      vendor
      availableForSale
      priceRange { minVariantPrice { ${MONEY} } }
      featuredImage { ${IMAGE} }
      ${SPECS}
      images(first: 10) { nodes { ${IMAGE} } }
      options { name values }
      variants(first: 100) {
        nodes {
          id
          title
          availableForSale
          price { ${MONEY} }
          selectedOptions { name value }
        }
      }
    }
  }
`;

export const COLLECTIONS_QUERY = `
  query Collections ${CTX} {
    collections(first: 20) {
      nodes { id title handle description image { ${IMAGE} } }
    }
  }
`;

export const COLLECTION_PRODUCTS_QUERY = `
  query CollectionProducts($handle: String!) ${CTX} {
    collection(handle: $handle) {
      id
      title
      handle
      description
      image { ${IMAGE} }
      products(first: 50) { nodes { ...ProductCardFields } }
    }
  }
  ${PRODUCT_CARD}
`;

const CART_FRAGMENT = `
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      subtotalAmount { ${MONEY} }
      totalAmount { ${MONEY} }
    }
    lines(first: 100) {
      nodes {
        id
        quantity
        merchandise {
          ... on ProductVariant {
            id
            title
            availableForSale
            quantityAvailable
            price { ${MONEY} }
            product { title handle }
            image { url altText }
          }
        }
        cost { totalAmount { ${MONEY} } }
      }
    }
  }
`;

const USER_ERRORS = `userErrors { field message } warnings { code message target }`;

export const CREATE_CART_MUTATION = `
  mutation CartCreate($lines: [CartLineInput!]) ${CTX} {
    cartCreate(input: { lines: $lines, buyerIdentity: { countryCode: US } }) { cart { ...CartFields } ${USER_ERRORS} }
  }
  ${CART_FRAGMENT}
`;

export const ADD_TO_CART_MUTATION = `
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) ${CTX} {
    cartLinesAdd(cartId: $cartId, lines: $lines) { cart { ...CartFields } ${USER_ERRORS} }
  }
  ${CART_FRAGMENT}
`;

export const UPDATE_CART_MUTATION = `
  mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) ${CTX} {
    cartLinesUpdate(cartId: $cartId, lines: $lines) { cart { ...CartFields } ${USER_ERRORS} }
  }
  ${CART_FRAGMENT}
`;

export const REMOVE_FROM_CART_MUTATION = `
  mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) ${CTX} {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) { cart { ...CartFields } ${USER_ERRORS} }
  }
  ${CART_FRAGMENT}
`;

export const GET_CART_QUERY = `
  query Cart($cartId: ID!) ${CTX} { cart(id: $cartId) { ...CartFields } }
  ${CART_FRAGMENT}
`;
