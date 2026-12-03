import type { ProductSpec } from '../data/chillersData';

/** Derived images preserve the official label and aspect ratio. Originals remain intact. */
export function productImageProps(product: ProductSpec, sizes: string) {
  const stem = product.image.split('/').pop()?.replace(/\.webp$/, '');
  if (!stem || !['peach-mango', 'ice-citrus-twist', 'mzansi-sunrise', 'tequila-sunrise-zero'].includes(stem)) return { src: product.image };
  const heights: Record<string, number> = { 'peach-mango': 1196, 'ice-citrus-twist': 1192, 'mzansi-sunrise': 943, 'tequila-sunrise-zero': 1189 };
  return { src: product.image, srcSet: `/assets/derived/${stem}-240.webp 240w, /assets/derived/${stem}-360.webp 360w, ${product.image} 600w`, sizes, width: 600, height: heights[stem] };
}
