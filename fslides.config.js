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
    'your-ai-your-ingest.html',
    'xdr-your-endpoint.html',
    'agents-and-analysts.html',
    'workflows-deterministic.html',
    'closing.html',
    'version.html',
  ],

  // Human-readable labels for the overview panel (must match slides array length)
  labels: [
    'Cover',
    'From ingest to action, one engine',
    'Who is Elastic',
    'Track record of innovation',
    'Security is a data problem',
    'Speed, scale, flexibility',
    'Your AI, your ingest, your call',
    'XDR: your endpoint, ours, or both',
    'Agents do the work, analysts decide',
    'Workflows: deterministic plus agentic',
    'Thank you',
    'Version history (hidden)',
  ],

  // Listed but skipped in the player and PDF
  disabled: ['version.html'],
};
