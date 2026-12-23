pipeline {

    parameters {
        choice(
            name: 'TEST_SCRIPT',
            choices: [
                'test:all',
                'test',
                'test:api',
                'test:db',
                'test:launch',
                'test:registration',
                'test:shared',
                'test:independent'
            ],
            description: 'NPM test script'
        )
    }

    agent any

    tools {
        nodejs 'Node 22'
        allure 'allure'
    }

    environment {
        ENV = 'qa'
        BASEURL = 'https://automationexercise.com/'
        API_BASEURL = 'https://automationexercise.com'
        AUTH_BASEURL = 'https://dummyjson.com'
        MONGO_DB = 'Practice'
        MONGO_URL = credentials('mongodb-url')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install dependencies') {
            steps {
                bat 'npm ci'
                bat 'npx playwright install chromium'
            }
        }

        stage('Run tests') {
            steps {
                bat "npm run ${params.TEST_SCRIPT}"
            }
            post {
                always {
                    allure([
                        includeProperties: false,
                        jdk: '',
                        reportBuildPolicy: 'ALWAYS',
                        results: [[path: 'allure-results']]
                    ])

                    archiveArtifacts(
                        artifacts: 'reports/cucumber-report.html,allure-results/**/*',
                        allowEmptyArchive: true
                    )
                }
            }
        }
    }
}