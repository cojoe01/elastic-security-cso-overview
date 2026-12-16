module.exports = {
  style: 'elastic-web',
  name: 'elastic-security-cso-overview',
  title: 'Elastic Security CSO Overview',
  repo: 'cojoe01/elastic-security-cso-overview',
  gateway: 'https://api.fslides.dev',

  // Slide filenames in order, relative to the slides/ directory
  slides: [
    'cover.html',
    'who-is-elastic.html',
    'data-is-the-problem.html',
    'speed-scale-architecture.html',
    'your-ai-your-ingest.html',
    'xdr-your-endpoint.html',
    'track-record.html',
    'agents-and-analysts.html',
    'closing.html',
    'version.html',
  ],

  // Human-readable labels for the overview panel (must match slides array length)
  labels: [
    'Cover',
    'Who is Elastic',
    'Security is a data problem',
    'Speed, scale, flexibility',
    'Your AI, your ingest, your call',
    'XDR: your endpoint, ours, or both',
    'Track record of innovation',
    'Agents do the work, analysts decide',
    'Thank you',
    'Version history (hidden)',
  ],

  // Listed but skipped in the player and PDF
  disabled: ['version.html'],
};
