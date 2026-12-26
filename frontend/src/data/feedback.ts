// The server rejects any other value: keep in step with
// backend/feedback/public/api/feedback.php.
export const feedbackCategories = [
  'General enquiry',
  'Suggestion',
  'Complaint',
  'Accessibility issue',
  'Technical issue',
  'Reader services',
  'ISBN or legal deposit',
]

// Used by the membership portal, which sends through the same endpoint.
export const membershipCategory = 'Membership application'
