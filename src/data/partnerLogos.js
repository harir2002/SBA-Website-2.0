/**
 * Partner logos - every image in /public/logos/partners/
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
    src: `/logos/partners/${filename}`,
  }
}

/** Filenames must match files in public/logos/partners exactly (case-sensitive on Linux). */
const PARTNER_LOGO_FILES = [
  'accops.webp',
  'Ansible.webp',
  'Autointelli.webp',
  'AWS.webp',
  'Azure.webp',
  'Cisco-logo.webp',
  'Commvault.webp',
  'Cortex.webp',
  'Dell-Logo.webp',
  'Elevenlabs.webp',
  'ELK.webp',
  'Exagrid.webp',
  'F5.webp',
  'Forcepoint.webp',
  'Fortinet.webp',
  'google.webp',
  'Hitachi.webp',
  'HPE.webp',
  'IBM.webp',
  'Imperva_logo.webp',
  'Infinity Labs.webp',
  'Keycloak.webp',
  'ManageEngine.webp',
  'Mcafee.webp',
  'Nagios.webp',
  'NetApp.webp',
  'Nutanix.webp',
  'Oracle.webp',
  'Paloalto.webp',
  'Perpetuuit.webp',
  'Radar.webp',
  'Redhat.webp',
  'sarvam-ai.webp',
  'Site24x7.webp',
  'Trend Micro.webp',
  'Twilio.webp',
  'Velx.webp',
  'Virsec.webp',
  'Vmware.webp',
  'Zimbra.webp',
  'Zoho.webp',
]

export const PARTNER_LOGOS = PARTNER_LOGO_FILES.map(entry)
