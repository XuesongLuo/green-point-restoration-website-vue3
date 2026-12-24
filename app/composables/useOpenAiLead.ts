/** Record a lead only after the request endpoint confirms success. */
export function recordOpenAiLead() {
  try { window.oaiq?.('measure', 'lead_created', { type: 'customer_action' }) } catch { /* Measurement must not affect form submissions. */ }
}
