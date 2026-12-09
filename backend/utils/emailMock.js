/**
 * Mock Email Service
 * Simulates SMTP notifications by outputting beautiful logs to the backend terminal console.
 */
const sendMockEmail = async ({ to, subject, body, html }) => {
  const border = '='.repeat(60);
  console.log(`
${border}
✉️  MOCK EMAIL DISPATCHED SUCCESSFULLY
${border}
TO:      ${to}
SUBJECT: ${subject}
DATE:    ${new Date().toLocaleString()}
${border}
CONTENT:
${body || (html ? html.replace(/<[^>]*>/g, '') : 'No content')}
${border}
  `);
  return { success: true, messageId: `mock-msg-${Date.now()}` };
};

module.exports = { sendMockEmail };
