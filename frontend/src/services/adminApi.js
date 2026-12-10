import { apiRequest } from './api'

export function adminLogin(username, password) {
  return apiRequest('/admin/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  })
}

export function getAdminSession() {
  return apiRequest('/admin/me')
}

export function adminLogout(csrfToken) {
  return apiRequest('/admin/logout', {
    method: 'POST',
    headers: {
      'X-CSRF-Token': csrfToken,
    },
    body: JSON.stringify({}),
  })
}

export function getAdminStats() {
  return apiRequest('/admin/stats')
}

export function getContactEnquiries(source = 'all') {
  return apiRequest(
    `/admin/contacts?source=${encodeURIComponent(source)}`
  )
}

export function getJobApplications() {
  return apiRequest('/admin/applications')
}
export function updateAdminAccount(formData, csrfToken) {
  return apiRequest('/admin/account', {
    method: 'POST',
    headers: { 'X-CSRF-Token': csrfToken },
    body: JSON.stringify(formData),
  })
}

export function deleteContactEnquiry(id, csrfToken) {
  return apiRequest(`/admin/contacts/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: {
      'X-CSRF-Token': csrfToken,
    },
  })
}

export function deleteJobApplication(id, csrfToken) {
  return apiRequest(`/admin/applications/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: {
      'X-CSRF-Token': csrfToken,
    },
  })
}


export function getAdminJobs() {
  return apiRequest('/admin/jobs')
}

export function createAdminJob(formData, csrfToken) {
  return apiRequest('/admin/jobs', {
    method: 'POST',
    headers: {
      'X-CSRF-Token': csrfToken,
    },
    body: JSON.stringify(formData),
  })
}

export function updateAdminJob(id, formData, csrfToken) {
  return apiRequest(
    `/admin/jobs/${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
      headers: {
        'X-CSRF-Token': csrfToken,
      },
      body: JSON.stringify(formData),
    }
  )
}
