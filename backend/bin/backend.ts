#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { CustomerManagementStack112220251851 } from '../lib/backend-stack';

const app = new cdk.App();
new CustomerManagementStack112220251851(app, 'CustomerManagementStack112220251851', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: process.env.CDK_DEFAULT_REGION,
  },
});
