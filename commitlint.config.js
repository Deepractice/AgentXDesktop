module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',     // New feature
        'fix',      // Bug fix
        'docs',     // Documentation
        'style',    // Formatting
        'refactor', // Refactoring
        'perf',     // Performance
        'test',     // Testing
        'chore',    // Maintenance
        'revert',   // Revert
        'build',    // Build
        'ci'        // CI/CD
      ]
    ],
    'subject-case': [0]
  }
}
