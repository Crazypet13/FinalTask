exports.config = {
    runner: 'local',
    specs: ['./tests/**/*.js'],
    maxInstances: 2,

    capabilities: [
        {
            browserName: 'chrome'
        },
        {
            browserName: 'MicrosoftEdge'
        }
    ],

    framework: 'mocha',
    mochaOpts: {
        timeout: 60000
    },

    reporters: ['spec'],
};