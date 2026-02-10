export const successResponse = (data) => ({
  is_success: true,
  official_email: process.env.OFFICIAL_EMAIL,
  data
});

export const errorResponse = (message) => ({
  is_success: false,
  official_email: process.env.OFFICIAL_EMAIL,
  error: message
});
