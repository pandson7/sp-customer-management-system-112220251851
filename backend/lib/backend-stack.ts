import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

export class CustomerManagementStack112220251851 extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // DynamoDB Table
    const customersTable = new dynamodb.Table(this, 'CustomersTable112220251851', {
      tableName: 'customers-112220251851',
      partitionKey: { name: 'customerId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // Add GSI for email uniqueness
    customersTable.addGlobalSecondaryIndex({
      indexName: 'email-index',
      partitionKey: { name: 'email', type: dynamodb.AttributeType.STRING },
      readCapacity: 5,
      writeCapacity: 5,
    });

    // Lambda Functions
    const createCustomerFn = new lambda.Function(this, 'CreateCustomer112220251851', {
      functionName: 'createCustomer-112220251851',
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'createCustomer.handler',
      code: lambda.Code.fromAsset('lambda'),
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const getCustomersFn = new lambda.Function(this, 'GetCustomers112220251851', {
      functionName: 'getCustomers-112220251851',
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'getCustomers.handler',
      code: lambda.Code.fromAsset('lambda'),
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const getCustomerFn = new lambda.Function(this, 'GetCustomer112220251851', {
      functionName: 'getCustomer-112220251851',
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'getCustomer.handler',
      code: lambda.Code.fromAsset('lambda'),
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const updateCustomerFn = new lambda.Function(this, 'UpdateCustomer112220251851', {
      functionName: 'updateCustomer-112220251851',
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'updateCustomer.handler',
      code: lambda.Code.fromAsset('lambda'),
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    const deleteCustomerFn = new lambda.Function(this, 'DeleteCustomer112220251851', {
      functionName: 'deleteCustomer-112220251851',
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'deleteCustomer.handler',
      code: lambda.Code.fromAsset('lambda'),
      environment: {
        TABLE_NAME: customersTable.tableName,
      },
    });

    // Grant DynamoDB permissions
    customersTable.grantReadWriteData(createCustomerFn);
    customersTable.grantReadWriteData(getCustomersFn);
    customersTable.grantReadWriteData(getCustomerFn);
    customersTable.grantReadWriteData(updateCustomerFn);
    customersTable.grantReadWriteData(deleteCustomerFn);

    // API Gateway
    const api = new apigateway.RestApi(this, 'CustomerAPI112220251851', {
      restApiName: 'customer-api-112220251851',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'X-Amz-Date', 'Authorization', 'X-Api-Key'],
      },
    });

    const customersResource = api.root.addResource('customers');
    const customerResource = customersResource.addResource('{customerId}');

    // API Gateway integrations
    customersResource.addMethod('GET', new apigateway.LambdaIntegration(getCustomersFn));
    customersResource.addMethod('POST', new apigateway.LambdaIntegration(createCustomerFn));
    customerResource.addMethod('GET', new apigateway.LambdaIntegration(getCustomerFn));
    customerResource.addMethod('PUT', new apigateway.LambdaIntegration(updateCustomerFn));
    customerResource.addMethod('DELETE', new apigateway.LambdaIntegration(deleteCustomerFn));

    // Output API URL
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'Customer Management API URL',
    });
  }
}
