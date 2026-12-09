require('dotenv').config({ path: __dirname + '/../.env' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('../models/User');
const App = require('../models/App');
const Evaluation = require('../models/Evaluation');
const Notification = require('../models/Notification');
const ActivityLog = require('../models/ActivityLog');

const seedData = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/uxpulse';
    console.log(`Connecting to database for seeding: ${mongoURI}`);
    await mongoose.connect(mongoURI);

    // 1. Clear existing database
    console.log('Clearing existing database collections...');
    await User.deleteMany({});
    await App.deleteMany({});
    await Evaluation.deleteMany({});
    await Notification.deleteMany({});
    await ActivityLog.deleteMany({});

    // Drop legacy unique index on appId to support multiple evaluations/re-evaluation history
    await Evaluation.collection.dropIndex('appId_1').catch(() => {});

    console.log('Creating passwords hashes...');
    const adminHash = await bcrypt.hash('Admin@123', 10);
    const ownerHash = await bcrypt.hash('Owner@123', 10);
    const evalHash = await bcrypt.hash('Eval@123', 10);

    // 2. Create Users
    console.log('Seeding user accounts...');
    
    // Admin
    const adminUser = await User.create({
      name: 'System Admin',
      email: 'admin@uxpulse.com',
      password: adminHash,
      role: 'admin',
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    });

    // Owner 1 & 2
    const owner1 = await User.create({
      name: 'Alpha Predictive Technologies',
      email: 'owner1@uxpulse.com',
      password: ownerHash,
      role: 'owner',
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
    });

    const owner2 = await User.create({
      name: 'Quantum Systems Inc',
      email: 'owner2@uxpulse.com',
      password: ownerHash,
      role: 'owner',
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&auto=format&fit=crop&q=80'
    });

    // Evaluator 1 (Active) & Evaluator 2 (Pending approval!)
    const evaluator1 = await User.create({
      name: 'Sarah Connor (UX Auditor)',
      email: 'evaluator1@uxpulse.com',
      password: evalHash,
      role: 'evaluator',
      status: 'active',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80'
    });

    const evaluator2 = await User.create({
      name: 'Marcus Wright (Junior Auditor)',
      email: 'evaluator2@uxpulse.com',
      password: evalHash,
      role: 'evaluator',
      status: 'pending', // Starts as pending to test approvals!
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80'
    });

    console.log(`Users seeded! Created ${User.length} entries.`);

    // 3. Create App Submissions
    console.log('Seeding application submissions...');

    // App 1: Vertex AI Studio (Completed evaluation)
    const app1 = await App.create({
      ownerId: owner1._id,
      appName: 'Vertex AI Studio Explorer',
      appUrl: 'https://vertex.alpha-predict.com',
      category: 'Model Management & Fine-tuning',
      description: 'A developer-first playground for fine-tuning large language models, adjusting temperature hyperparameters, and running concurrent inference pipelines with live vector token charts.',
      predictiveType: 'Large Language Models (Fine-Tuning)',
      version: '1.2.0',
      platformType: 'web',
      priority: 'high',
      assignedEvaluator: evaluator1._id,
      status: 'completed',
      screenshots: [], // Starts empty, visual analyzer mock covers it
      aiAnalysis: {
        clutterDensity: 32,
        contrastScore: 84,
        layoutBalance: 78,
        fontReadability: 82,
        navigationComplexity: 40,
        suggestions: [
          'Excellent visual allocation. Left control weights are balanced with center inference response text fields.',
          'Slight contrast drops on secondary YAML metrics settings tabs. Consider shifting tab label weights from slate-400 to slate-200.'
        ],
        analyzedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
      },
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
    });

    // App 2: SageMaker Forecast Hub (Completed evaluation)
    const app2 = await App.create({
      ownerId: owner1._id,
      appName: 'SageMaker Forecast Hub',
      appUrl: 'https://sagemaker.alpha-predict.com',
      category: 'Time-Series Forecasting',
      description: 'An enterprise planning dashboard comparing multi-covariate time series models (DeepAR+, ARIMA, Prophet) for supply chain inventory forecasts and customer demand trends.',
      predictiveType: 'Time-Series Forecast Classifier',
      version: '2.0.4',
      platformType: 'dashboard',
      priority: 'medium',
      assignedEvaluator: evaluator1._id,
      status: 'completed',
      screenshots: [],
      aiAnalysis: {
        clutterDensity: 64,
        contrastScore: 58,
        layoutBalance: 52,
        fontReadability: 60,
        navigationComplexity: 65,
        suggestions: [
          'WARNING: Extreme visual clutter detected in settings sidebars. Sliders and checkboxes are tightly packed together.',
          'Low overall color contrast. Some charts labels are virtually unreadable in grey-on-dark-slate styles. Verify WCAG AA standards.'
        ],
        analyzedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000)
    });

    // App 3: Dataiku AutoPilot (Pending Review / Assigned status!)
    const app3 = await App.create({
      ownerId: owner2._id,
      appName: 'Dataiku AutoPilot ML Suite',
      appUrl: 'https://dataiku-autopilot.quantum.com',
      category: 'AutoML & Tabular Analytics',
      description: 'An automated machine learning software that ingests tabular CSV files, automatically trains 12 classifier configurations, and scores them on ROC-AUC curves.',
      predictiveType: 'AutoML Tabular Pipeline Generator',
      version: '0.9.1',
      platformType: 'web',
      priority: 'high',
      assignedEvaluator: evaluator1._id,
      status: 'assigned', // Evaluator assigned but hasn't submitted heuristics review yet!
      screenshots: [],
      aiAnalysis: {
        clutterDensity: 28,
        contrastScore: 89,
        layoutBalance: 81,
        fontReadability: 91,
        navigationComplexity: 35,
        suggestions: [
          'Excellent clean visual spacing. Progress bar layout aligns nicely with user expectancy.',
          'Strong contrast and readable font weights. Bounding panels are cleanly divided.'
        ],
        analyzedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
      },
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    });

    console.log('Apps seeded! Created 3 entries.');

    // 4. Create Heuristic Evaluations (Completed for App 1 and App 2)
    console.log('Seeding heuristic evaluations...');
    
    // Evaluation 1 (App 1: Vertex AI Studio - Outstanding score: 8.125)
    await Evaluation.create({
      appId: app1._id,
      evaluatorId: evaluator1._id,
      usability: 8,
      learnability: 7,
      accessibility: 8,
      navigation: 9,
      consistency: 8,
      responsiveness: 9,
      taskSpeed: 8,
      satisfaction: 8,
      strengths: [
        'Progressive disclosure of hyperparameter variables reduces cognitive load.',
        'Model training status features excellent, waving skeleton telemetry that alerts user during wait states.',
        'High agency controls. Domain experts can override inference parameters instantly.'
      ],
      weaknesses: [
        'Vector charts lack clear descriptions of SHAP feature importance for newcomers.',
        'Minor contrast issues in slate-on-dark tabs labels.'
      ],
      recommendations: [
        'Embed micro-onboarding interactive wizard tool to explain temperature and top-p variables to non-technical users.',
        'Increase text contrast weights on active model status badges.'
      ],
      status: 'completed',
      reviewStartedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      reviewCompletedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
    });

    // Evaluation 2 (App 2: SageMaker Forecast - Needs Improvement score: 5.625)
    await Evaluation.create({
      appId: app2._id,
      evaluatorId: evaluator1._id,
      usability: 6,
      learnability: 5,
      accessibility: 6,
      navigation: 5,
      consistency: 7,
      responsiveness: 6,
      taskSpeed: 4,
      satisfaction: 5,
      strengths: [
        'Powerful weights configurations panel and rich customization capabilities.',
        'Model comparisons grid features complete tabular metrics for comprehensive comparisons.'
      ],
      weaknesses: [
        'Heavy black-box output: forecasts display absolute predictions without showing confidence bounds.',
        'Opaque dashboard loaders lock visual inputs for 20+ seconds during calculations, creating perceived system lockup.',
        'Settings panel contains 35+ tightly-packed configurations in a single view, creating severe screen clutter.'
      ],
      recommendations: [
        'Introduce progressive disclosure: hide secondary configurations behind a collapsible "Advanced Options" toggle.',
        'Implement an active telemetry loading progress indicator describing background operations ("Adjusting hyper-parameters...", "Plotting Prophet curves...").',
        'Expose LIME or SHAP charts attribution explaining the core covariates driving the forecast upward or downward.'
      ],
      status: 'completed',
      reviewStartedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      reviewCompletedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    });

    console.log('Evaluations seeded! Created 2 completed audits.');

    // 5. Seed Activity Logs & Notifications
    console.log('Seeding system activity logs & alerts queue...');
    
    await Notification.create([
      {
        userId: owner1._id,
        message: 'Welcome to UXPulse! Upload your predictive platform to receive certified expert UX audits.',
        type: 'user_status_changed',
        read: true,
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
      },
      {
        userId: owner1._id,
        message: 'Your platform "Vertex AI Studio Explorer" has been successfully uploaded and analyzed by AI.',
        type: 'app_submitted',
        relatedId: app1._id,
        read: true,
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
      },
      {
        userId: owner1._id,
        message: 'Sarah Connor (UX Auditor) has been assigned to evaluate "Vertex AI Studio Explorer".',
        type: 'evaluator_assigned',
        relatedId: app1._id,
        read: true,
        createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000)
      },
      {
        userId: owner1._id,
        message: 'Excellent news! The UX Evaluation report for your platform "Vertex AI Studio Explorer" has been completed. Final score: 8.13/10.',
        type: 'review_completed',
        relatedId: app1._id,
        read: false,
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
      },
      {
        userId: evaluator1._id,
        message: 'You have been assigned to evaluate the platform "Dataiku AutoPilot ML Suite". Please review screenshots and submit a heuristics report.',
        type: 'evaluator_assigned',
        relatedId: app3._id,
        read: false,
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
      }
    ]);

    await ActivityLog.create([
      { userId: owner1._id, action: 'User Registered', ipAddress: '192.168.1.45', createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) },
      { userId: owner1._id, action: 'Submitted Analytics Platform', metadata: { appName: 'Vertex AI Studio Explorer' }, ipAddress: '192.168.1.45', createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) },
      { userId: adminUser._id, action: 'Assigned Evaluator to App', metadata: { appName: 'Vertex AI Studio Explorer', evaluatorName: 'Sarah Connor' }, ipAddress: '127.0.0.1', createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000) },
      { userId: evaluator1._id, action: 'Completed UX Evaluation', metadata: { appName: 'Vertex AI Studio Explorer', score: 8.13 }, ipAddress: '192.168.1.20', createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) },
      { userId: owner2._id, action: 'User Registered', ipAddress: '192.168.1.66', createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
      { userId: owner2._id, action: 'Submitted Analytics Platform', metadata: { appName: 'Dataiku AutoPilot ML Suite' }, ipAddress: '192.168.1.66', createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
      { userId: adminUser._id, action: 'Assigned Evaluator to App', metadata: { appName: 'Dataiku AutoPilot ML Suite', evaluatorName: 'Sarah Connor' }, ipAddress: '127.0.0.1', createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) }
    ]);

    console.log('Seeding fully completed!');
    console.log('============================================================');
    console.log('✅ DATABASE SUCCESSFULLY SEEDED WITH 100% PRODUCTION READY DATA');
    console.log('============================================================');
    
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Seeding Failed:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedData();
