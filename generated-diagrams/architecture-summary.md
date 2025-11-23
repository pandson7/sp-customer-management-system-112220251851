# Customer Information Management System - Architecture Diagrams

## Overview
Generated AWS Architecture Diagrams for the Customer Information Management System based on the technical design document.

## Generated Diagrams

### 1. Main Architecture Diagram
**File**: `customer-management-architecture.png`
**Location**: `/home/pandson/echo-architect-artifacts/sp-customer-management-system-112220251851/generated-diagrams/generated-diagrams/customer-management-architecture.png`

**Components Illustrated**:
- **User**: End user interacting with the system
- **API Gateway**: RESTful API endpoints for CRUD operations
- **Lambda Functions**: 5 serverless functions for each operation
  - Create Customer
  - Get Customers (list all)
  - Get Customer (single)
  - Update Customer
  - Delete Customer
- **DynamoDB**: Customer table with email GSI
- **IAM Role**: Lambda execution permissions
- **CloudWatch Logs**: Monitoring and logging

### 2. Customer Creation Flow Diagram
**File**: `customer-creation-flow.png`
**Location**: `/home/pandson/echo-architect-artifacts/sp-customer-management-system-112220251851/generated-diagrams/generated-diagrams/customer-creation-flow.png`

**Flow Steps**:
1. User fills customer form in React frontend
2. Frontend sends POST request to API Gateway
3. API Gateway invokes Create Customer Lambda
4. Lambda checks email uniqueness via GSI
5. GSI returns query result
6. Lambda creates new customer record in DynamoDB
7. DynamoDB confirms successful creation
8. Lambda returns customer object to API Gateway
9. API Gateway sends 201 response to frontend
10. Frontend displays success message to user

## Architecture Highlights

### Serverless Design
- Fully serverless architecture using AWS Lambda
- Cost-effective with pay-per-request pricing
- Auto-scaling based on demand

### Data Layer
- Single DynamoDB table design for efficiency
- Global Secondary Index on email for uniqueness validation
- JSON document storage for flexible customer attributes

### Security & Monitoring
- IAM roles with least privilege access
- CloudWatch Logs for comprehensive monitoring
- API Gateway throttling for abuse prevention

### API Design
- RESTful endpoints following HTTP standards
- Proper status codes (200, 201, 400, 404, 409, 500)
- CORS enabled for frontend integration

## Technical Stack
- **Frontend**: React.js with hooks
- **API**: AWS API Gateway
- **Compute**: AWS Lambda (Node.js 18.x)
- **Database**: Amazon DynamoDB
- **Security**: AWS IAM
- **Monitoring**: AWS CloudWatch

## Deployment
- Infrastructure as Code using AWS CDK
- Single stack deployment
- Environment-specific configurations
