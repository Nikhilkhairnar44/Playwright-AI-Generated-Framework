module.exports = {
  default: {
    require: ['steps/**/*.ts', 'hooks/**/*.ts'],
    requireModule: ['ts-node/register'],
    format: [
      'progress',
      'json:reports/cucumber/report.json'
    ],
    parallel: 4,
    publishQuiet: true,
    tags: process.env.TAGS || ''
  }
};
