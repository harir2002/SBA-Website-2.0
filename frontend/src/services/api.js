
export async function apiRequest(endpoint, options = {}) {
  const { headers, ...requestOptions } = options

  let response

  try {
    response = await fetch(`/api${endpoint}`, {
      ...requestOptions,
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    })
  } catch {
    throw new Error(
      'Unable to connect to the server. Please try again later.'
    )
  }

  const data = await response.json().catch(() => null)

  if (!response.ok || data?.success !== true) {
    const error = new Error(
      data?.message || 'Unable to complete the request.'
    )

    error.status = response.status
    error.errors = data?.errors || {}

    throw error
  }

  return data
}

export function submitContactEnquiry(formData) {
  return apiRequest('/contact', {
    method: 'POST',
    body: JSON.stringify(formData),
  })
}

export function getPublicJobs(options = {}) {
  return apiRequest('/jobs', options)
}

export function getPublicJob(slug, options = {}) {
  return apiRequest(`/jobs/${encodeURIComponent(slug)}`, options)
}
