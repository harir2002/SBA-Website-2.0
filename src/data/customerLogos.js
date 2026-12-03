/**
 * Customer logos — every image in /public/logos/customers/
 * Drop a new file in that folder and add an entry here (or ask to resync).
 */

function entry(filename) {
  const name = filename
    .replace(/\.(png|jpe?g|webp|svg)$/i, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\blogo\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
  const id = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return {
    id,
    name,
    src: `/logos/customers/${filename}`,
  }
}

/** Filenames must match files in public/logos/customers exactly (case-sensitive on Linux). */
const CUSTOMER_LOGO_FILES = [
  'Accesshealthcare.webp',,
  'Accord.webp',
  'BHEL.webp',
  'Brakes India Private Limited.webp',
  'Cavinkare.webp',
  'Chola.webp',
  'CRN.webp',
  'CUB.webp',
  'Dhanalaxmi Bank.webp',
  'Dvara.webp',
  'Equitas Bank.webp',
  'ESAF.webp',
  'FICHTNER.webp',
  'FIS.webp',
  'Hindu.webp',
  'Hyundai.webp',
  'IIT.webp',
  'IITM Pravartak.webp',
  'Indian Express.webp',
  'Keltron.webp',
  'kia.webp',
  'KVB.webp',
  'L&T Shipbuilding.webp',
  'Latentview.webp',
  'Lezdo.webp',
  'Movate logo.webp',
  'neurealm_logo.webp',
  'Novac.webp',
  'Ntrust.webp',
  'Ramco.webp',
  'Repco Bank.webp',
  'Royal Sundaram.webp',
  'Shriram Life Insurance.webp',
  'Star Health Insurance.webp',
  'Straive.webp',
  'TAFE.webp',
  'TMB.webp',
  'TNPL.webp',
  'TVS supply Chain.webp',
  'ViewZen Labs.webp',
  'WAVE.webp',
  'Wheels India limited.webp',
  'williamslea.webp',
  'Yalamanchili.webp',
]

export const CUSTOMER_LOGOS = CUSTOMER_LOGO_FILES.map(entry)