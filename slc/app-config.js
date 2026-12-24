// Runtime classroom endpoints (read by src/env.ts before the app starts).
// Keep this file empty in the repository: static hosting (GitHub Pages) must have no classroom endpoint.
// The Docker web container replaces it at start-up, for example:
// window.__AIK_CONFIG__ = { deployment: 'server', apiUrl: 'same-origin', peerEndpoint: 'same-origin',
//     peerPath: '/peerjs', peerKey: 'classroom-local', iceTransportPolicy: 'relay' };
window.__AIK_CONFIG__ = window.__AIK_CONFIG__ || {};
