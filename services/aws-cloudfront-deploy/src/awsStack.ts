import * as cdk from 'aws-cdk-lib';

import { TheNewsChallengeAppPage } from './translationApp';

const app = new cdk.App();

new TheNewsChallengeAppPage(app);
