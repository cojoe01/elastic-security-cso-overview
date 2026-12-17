module.exports = {
  style: 'elastic-web',
  name: 'elastic-security-cso-overview',
  title: 'Elastic Security CSO Overview',
  repo: 'cojoe01/elastic-security-cso-overview',
  gateway: 'https://api.fslides.dev',

  // Slide filenames in order, relative to the slides/ directory
  slides: [
    'cover.html',
    'data-is-the-problem.html',
    'speed-scale-architecture.html',
    'who-is-elastic.html',
    'track-record.html',
    'xdr-your-endpoint.html',
    'your-ai-your-ingest.html',
    'agents-and-workflows.html',
    'closing.html',
    'version.html',
  ],

  // Human-readable labels for the overview panel (must match slides array length)
  labels: [
    'Cover',
    'Security is a data problem',
    'Land it, age it, keep it in region',
    'High stakes, real results',
    'Security is not new here, the experience is',
    'XDR: your endpoint, ours, or both',
    'Your AI, your ingest, your call',
    'Workflows orchestrate, agents never fatigue',
    'Thank you',
    'Version history (hidden)',
  ],

  // Listed but skipped in the player and PDF
  disabled: ['version.html'],
};
