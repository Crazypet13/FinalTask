exports.config = {
    runner: 'local',
    specs: ['./test/**/*.test.js'],
    maxInstances: 2,
    capabilities: [
        { browserName: 'chrome' },
        { browserName: 'MicrosoftEdge' }
    ],
    logLevel: 'info',
    framework: 'mocha',
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },
    reporters: ['spec']
};