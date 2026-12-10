import { apiRequest } from './api'

/**
 * Submit basic applicant information to the backend.
 *
 * Applicant data is stored in SQLite3 for 90 days.
 * Resume files are not uploaded or stored.
 * Applicants must email their resumes separately.
 *
 * Success is returned only after backend confirmation.
 */

export async function submitJobApplication(formData) {
  return apiRequest('/jobs/apply', {
    method: 'POST',
    body: JSON.stringify({
      jobId: formData.jobId,
      jobSlug: formData.jobSlug,
      jobTitle: formData.jobTitle,
      fullName: formData.fullName,
      email: formData.email,
      mobile: formData.mobile,
      currentLocation: formData.currentLocation,
      yearsOfExperience: formData.yearsOfExperience,
      linkedinUrl: formData.linkedinUrl,
      coverNote: formData.coverNote || '',
      consent: formData.consent,
    }),
  })
}