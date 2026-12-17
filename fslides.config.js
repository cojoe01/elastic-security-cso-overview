module.exports = {
  style: 'elastic-web',
  name: 'elastic-security-cso-overview',
  title: 'Elastic Security CSO Overview',
  repo: 'cojoe01/elastic-security-cso-overview',
  gateway: 'https://api.fslides.dev',

  // Slide filenames in order, relative to the slides/ directory
  slides: [
    'cover.html',
    'one-engine.html',
    'who-is-elastic.html',
    'track-record.html',
    'data-is-the-problem.html',
    'speed-scale-architecture.html',
    'xdr-your-endpoint.html',
    'your-ai-your-ingest.html',
    'agents-and-workflows.html',
    'closing.html',
    'version.html',
  ],

  // Human-readable labels for the overview panel (must match slides array length)
  labels: [
    'Cover',
    'From ingest to action, one engine',
    'High stakes, real results',
    'Security is not new here',
    'Security is a data problem',
    'Land it, age it, keep it in region',
    'XDR: your endpoint, ours, or both',
    'Your AI, your ingest, your call',
    'Agents think, workflows act, you decide',
    'Thank you',
    'Version history (hidden)',
  ],

  // Listed but skipped in the player and PDF
  disabled: ['version.html'],
};
