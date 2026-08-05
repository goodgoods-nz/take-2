const DOMAIN = import.meta.env.SHOPIFY_STORE_DOMAIN;
const TOKEN  = import.meta.env.SHOPIFY_STOREFRONT_TOKEN;
const API_VERSION = '2025-01';

if (!DOMAIN || !TOKEN) {
  console.warn('[shopify] Missing SHOPIFY_STORE_DOMAIN or SHOPIFY_STOREFRONT_TOKEN. Storefront API calls will fail until env vars are set.');
}

const ENDPOINT = `https://${DOMAIN}/api/${API_VERSION}/graphql.json`;

export async function shopifyFetch(query, variables = {}) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': TOKEN },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`Shopify Storefront ${res.status}`);
  const json = await res.json();
  if (json.errors) throw new Error(`Shopify GraphQL error: ${JSON.stringify(json.errors)}`);
  return json.data;
}

export const GET_COLLECTION = `
  query GetCollection($handle: String!, $first: Int = 24) {
    collection(handle: $handle) {
      title description
      products(first: $first) {
        nodes {
          id handle title vendor productType
          featuredImage { url altText }
          priceRange { minVariantPrice { amount currencyCode } }
          availableForSale tags
        }
      }
    }
  }
`;

export const GET_PRODUCT = `
  query GetProduct($handle: String!) {
    product(handle: $handle) {
      id handle title descriptionHtml vendor productType tags
      featuredImage { url altText }
      priceRange { minVariantPrice { amount currencyCode } }
      variants(first: 20) {
        nodes { id title sku availableForSale price { amount currencyCode } }
      }
      metafields(identifiers: [
        { namespace: "specs", key: "r_value" }
        { namespace: "specs", key: "thickness_mm" }
        { namespace: "specs", key: "coverage_m2" }
        { namespace: "specs", key: "application" }
        { namespace: "specs", key: "vapour_permeance" }
        { namespace: "specs", key: "codemark" }
        { namespace: "docs", key: "tds_url" }
        { namespace: "docs", key: "install_guide_url" }
        { namespace: "docs", key: "sds_url" }
      ]) { key namespace value }
    }
  }
`;
