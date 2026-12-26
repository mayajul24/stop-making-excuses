/**
 * Demo mode: open the app with ?demo in the URL to try everything without
 * touching the real player's data. Progress stays in the visitor's own
 * browser, nothing is synced, and push notifications are off.
 */
export const isDemo = new URLSearchParams(window.location.search).has('demo')
