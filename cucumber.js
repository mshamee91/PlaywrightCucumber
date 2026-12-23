module.exports = {
  default: {
    paths: ["features/**/*.feature"],
    require: ["support/**/*.ts", "stepdefinitions/**/*.ts"],
    requireModule: ["ts-node/register"],
    format: [
      "progress",
      "html:reports/cucumber-report.html",
      "allure-cucumberjs/reporter"
    ],
    formatOptions: {
      resultsDir: "allure-results"
    },
    publishQuiet: true
  }
};
