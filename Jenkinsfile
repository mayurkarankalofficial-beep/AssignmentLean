pipeline {
    agent any
    
    environment {
        NODE_VERSION = '18'
        PLAYWRIGHT_BROWSERS_PATH = "${WORKSPACE}/ms-playwright"
    }
    
    options {
        timeout(time: 1, unit: 'HOURS')
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }
    
    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out code...'
                checkout scm
            }
        }
        
        stage('Setup') {
            steps {
                echo 'Setting up Node.js environment...'
                sh '''
                    node --version
                    npm --version
                '''
            }
        }
        
        stage('Install Dependencies') {
            steps {
                echo 'Installing npm packages...'
                sh 'npm ci'
            }
        }
        
        stage('Install Browsers') {
            steps {
                echo 'Installing Playwright browsers...'
                sh 'npx playwright install --with-deps chromium'
            }
        }
        
        stage('Run Tests') {
            parallel {
                stage('Chromium Tests') {
                    steps {
                        echo 'Running Chromium tests...'
                        sh 'npx playwright test --project=chromium'
                    }
                }
                stage('Firefox Tests') {
                    when {
                        expression { params.RUN_ALL_BROWSERS == true }
                    }
                    steps {
                        echo 'Running Firefox tests...'
                        sh 'npx playwright install firefox'
                        sh 'npx playwright test --project=firefox'
                    }
                }
                stage('WebKit Tests') {
                    when {
                        expression { params.RUN_ALL_BROWSERS == true }
                    }
                    steps {
                        echo 'Running WebKit tests...'
                        sh 'npx playwright install webkit'
                        sh 'npx playwright test --project=webkit'
                    }
                }
            }
        }
        
        stage('Generate Report') {
            steps {
                echo 'Generating test report...'
                sh 'npx playwright show-report --host 0.0.0.0 || true'
            }
        }
    }
    
    post {
        always {
            echo 'Archiving test results...'
            
            // Archive test results
            archiveArtifacts artifacts: 'test-results/**/*', allowEmptyArchive: true
            archiveArtifacts artifacts: 'playwright-report/**/*', allowEmptyArchive: true
            
            // Publish HTML Report
            publishHTML([
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright Test Report',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: false
            ])
            
            // Publish JUnit results
            junit testResults: 'test-results/junit.xml', allowEmptyResults: true
            
            // Clean workspace
            cleanWs()
        }
        
        success {
            echo 'Tests passed successfully!'
            // Add notification here (email, Slack, etc.)
        }
        
        failure {
            echo 'Tests failed!'
            // Add notification here (email, Slack, etc.)
        }
    }
    
    parameters {
        booleanParam(
            name: 'RUN_ALL_BROWSERS',
            defaultValue: false,
            description: 'Run tests on all browsers (Chromium, Firefox, WebKit)'
        )
    }
}

