module.exports = {
  style: 'elastic-web',
  name: 'elastic-security-cso-overview',
  title: 'Elastic Security CSO Overview',

  // Slide filenames in order, relative to the slides/ directory
  slides: [
    'cover.html',
    'why-security-is-data.html',
    'who-we-are.html',
    'platform-data-plane.html',
    'speed-scale-flexibility.html',
    'security-architecture.html',
    'siem-differentiators.html',
    'siem-plus-endpoint-xdr.html',
    'endpoint-choice.html',
    'release-timeline.html',
    'agentic-soc.html',
    'workflows-orchestration.html',
    'government-ready.html',
    'closing.html',
    'version.html',
  ],

  // Human-readable labels for the overview panel (must match slides array length)
  labels: [
    'Cover',
    'Security is a data problem',
    'Who we are',
    'One platform, one data plane',
    'Speed, scale, flexibility',
    'How Elastic Security is architected',
    'SIEM differentiators',
    'SIEM plus endpoint is XDR',
    'Native, bring your own, or both',
    'Release timeline',
    'The agentic SOC',
    'Workflow orchestration',
    'Government ready',
    'Thank you',
    'Version history (hidden)',
  ],

  // Listed but skipped in the player and PDF
  disabled: ['version.html'],
};
