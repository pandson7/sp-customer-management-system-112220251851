# Customer Information Management System Cost Analysis Estimate Report

## Service Overview

Customer Information Management System is a fully managed, serverless service that allows you to This project uses multiple AWS services.. This service follows a pay-as-you-go pricing model, making it cost-effective for various workloads.

## Pricing Model

This cost analysis estimate is based on the following pricing model:
- **ON DEMAND** pricing (pay-as-you-go) unless otherwise specified
- Standard service configurations without reserved capacity or savings plans
- No caching or optimization techniques applied

## Assumptions

- Standard ON DEMAND pricing model for all services
- US East (N. Virginia) region deployment
- No reserved instances or savings plans applied
- Average customer record size of 2KB
- Lambda functions with 512MB memory allocation
- Average Lambda execution time of 200ms per request
- DynamoDB On-Demand billing mode
- No caching enabled on API Gateway
- Standard CloudWatch logging enabled

## Limitations and Exclusions

- Data transfer costs between regions
- Custom domain names for API Gateway
- Enhanced monitoring and detailed CloudWatch metrics
- Development and testing environment costs
- SSL certificate costs
- Third-party integrations or services
- Backup and disaster recovery additional costs

## Cost Breakdown

### Unit Pricing Details

| Service | Resource Type | Unit | Price | Free Tier |
|---------|--------------|------|-------|------------|
| AWS Lambda | Requests | request | $0.0000002 | 1M requests and 400,000 GB-seconds per month free for first 12 months |
| AWS Lambda | Compute | GB-second (first 6B GB-seconds) | $0.0000166667 | 1M requests and 400,000 GB-seconds per month free for first 12 months |
| Amazon API Gateway | Requests | request (first 333M requests/month) | $0.0000035 | No free tier available for API Gateway |
| Amazon DynamoDB | Read Requests | read request unit | $0.000000125 | 25 GB storage and 25 RCU/WCU provisioned capacity free for first 12 months |
| Amazon DynamoDB | Write Requests | write request unit | $0.000000625 | 25 GB storage and 25 RCU/WCU provisioned capacity free for first 12 months |
| Amazon DynamoDB | Storage | GB-month (beyond 25GB free tier) | $0.25 | 25 GB storage and 25 RCU/WCU provisioned capacity free for first 12 months |
| Amazon CloudWatch | Log Ingestion | GB ingested | $0.50 | 5GB log ingestion, 10 custom metrics, 3 dashboards free per month |
| Amazon CloudWatch | Log Storage | GB-month stored | $0.03 | 5GB log ingestion, 10 custom metrics, 3 dashboards free per month |
| Amazon CloudWatch | Custom Metrics | metric per month | $0.30 | 5GB log ingestion, 10 custom metrics, 3 dashboards free per month |

### Cost Calculation

| Service | Usage | Calculation | Monthly Cost |
|---------|-------|-------------|-------------|
| AWS Lambda | 5 Lambda functions handling CRUD operations with varying request volumes | {'low': '10K requests × $0.0000002 + (10K × 0.2s × 0.5GB) × $0.0000166667 = $2.50', 'medium': '50K requests × $0.0000002 + (50K × 0.2s × 0.5GB) × $0.0000166667 = $12.50', 'high': '250K requests × $0.0000002 + (250K × 0.2s × 0.5GB) × $0.0000166667 = $62.50'} | N/A |
| Amazon API Gateway | REST API with 5 endpoints for customer management operations | {'low': '10K requests × $0.0000035 = $0.35', 'medium': '50K requests × $0.0000035 = $1.75', 'high': '250K requests × $0.0000035 = $8.75'} | N/A |
| Amazon DynamoDB | Single table with GSI for customer data storage using On-Demand billing | {'low': '5K reads × $0.000000125 + 2K writes × $0.000000625 + 0GB × $0.25 = $1.25', 'medium': '25K reads × $0.000000125 + 10K writes × $0.000000625 + 0GB × $0.25 = $6.25', 'high': '125K reads × $0.000000125 + 50K writes × $0.000000625 + 0GB × $0.25 = $31.25'} | N/A |
| Amazon CloudWatch | Basic monitoring and logging for Lambda functions and API Gateway | {'low': '0GB × $0.50 + 2GB × $0.03 + 0 metrics × $0.30 = $2.00', 'medium': '0GB × $0.50 + 5GB × $0.03 + 0 metrics × $0.30 = $5.00', 'high': '10GB × $0.50 + 15GB × $0.03 + 10 metrics × $0.30 = $15.00'} | N/A |

### Free Tier

Free tier information by service:
- **AWS Lambda**: 1M requests and 400,000 GB-seconds per month free for first 12 months
- **Amazon API Gateway**: No free tier available for API Gateway
- **Amazon DynamoDB**: 25 GB storage and 25 RCU/WCU provisioned capacity free for first 12 months
- **Amazon CloudWatch**: 5GB log ingestion, 10 custom metrics, 3 dashboards free per month

## Cost Scaling with Usage

The following table illustrates how cost estimates scale with different usage levels:

| Service | Low Usage | Medium Usage | High Usage |
|---------|-----------|--------------|------------|
| AWS Lambda | Varies | Varies | Varies |
| Amazon API Gateway | Varies | Varies | Varies |
| Amazon DynamoDB | Varies | Varies | Varies |
| Amazon CloudWatch | Varies | Varies | Varies |

### Key Cost Factors

- **AWS Lambda**: 5 Lambda functions handling CRUD operations with varying request volumes
- **Amazon API Gateway**: REST API with 5 endpoints for customer management operations
- **Amazon DynamoDB**: Single table with GSI for customer data storage using On-Demand billing
- **Amazon CloudWatch**: Basic monitoring and logging for Lambda functions and API Gateway

## Projected Costs Over Time

The following projections show estimated monthly costs over a 12-month period based on different growth patterns:

Insufficient data to generate cost projections. See Custom Analysis Data section for available cost information.

## Detailed Cost Analysis

### Pricing Model

ON DEMAND


### Exclusions

- Data transfer costs between regions
- Custom domain names for API Gateway
- Enhanced monitoring and detailed CloudWatch metrics
- Development and testing environment costs
- SSL certificate costs
- Third-party integrations or services
- Backup and disaster recovery additional costs

### Total Costs

| Key | Value |
|-----|-------|
| Low Usage | $6.10 |
| Medium Usage | $25.50 |
| High Usage | $117.50 |
### Recommendations

#### Immediate Actions

- Start with On-Demand billing for DynamoDB to optimize costs during initial low usage
- Monitor Lambda function execution times and optimize code to reduce compute costs
- Implement proper error handling to avoid unnecessary API Gateway and Lambda charges
- Use CloudWatch Logs retention policies to manage log storage costs



## Cost Optimization Recommendations

### Immediate Actions

- Start with On-Demand billing for DynamoDB to optimize costs during initial low usage
- Monitor Lambda function execution times and optimize code to reduce compute costs
- Implement proper error handling to avoid unnecessary API Gateway and Lambda charges

### Best Practices

- Regularly review costs with AWS Cost Explorer
- Consider reserved capacity for predictable workloads
- Implement automated scaling based on demand

## Conclusion

By following the recommendations in this report, you can optimize your Customer Information Management System costs while maintaining performance and reliability. Regular monitoring and adjustment of your usage patterns will help ensure cost efficiency as your workload evolves.
