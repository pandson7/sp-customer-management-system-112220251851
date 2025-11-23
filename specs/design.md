# Technical Design Document

## System Overview

The Customer Information Management System is a full-stack web application built with React frontend and Node.js backend, utilizing Amazon DynamoDB for data persistence. The system follows a serverless architecture pattern using AWS Lambda functions and API Gateway for scalable and cost-effective operations.

## Architecture Components

### Frontend Layer
- **Technology**: React.js with modern hooks and functional components
- **Hosting**: Local development server
- **Styling**: CSS modules for component-specific styling
- **State Management**: React useState and useEffect hooks for local state management
- **HTTP Client**: Fetch API for backend communication

### Backend Layer
- **Runtime**: Node.js 18.x
- **Framework**: Express.js for API routing and middleware
- **Deployment**: AWS Lambda functions
- **API Gateway**: RESTful API endpoints for CRUD operations

### Data Layer
- **Database**: Amazon DynamoDB
- **Table Design**: Single table with customer ID as partition key
- **Data Model**: JSON documents with customer attributes

## Data Model

### Customer Entity
```json
{
  "customerId": "string (UUID)",
  "name": "string (required)",
  "email": "string (required, unique)",
  "phone": "string (optional)",
  "address": "string (optional)",
  "registrationDate": "string (ISO 8601 timestamp)",
  "lastModified": "string (ISO 8601 timestamp)"
}
```

### DynamoDB Table Structure
- **Table Name**: `customers`
- **Partition Key**: `customerId` (String)
- **Global Secondary Index**: `email-index` on email attribute for uniqueness validation
- **Attributes**: All customer fields stored as document attributes

## API Design

### RESTful Endpoints

#### GET /api/customers
- **Purpose**: Retrieve all customer records
- **Response**: Array of customer objects
- **Status Codes**: 200 (success), 500 (server error)

#### GET /api/customers/{customerId}
- **Purpose**: Retrieve specific customer by ID
- **Response**: Single customer object
- **Status Codes**: 200 (success), 404 (not found), 500 (server error)

#### POST /api/customers
- **Purpose**: Create new customer record
- **Request Body**: Customer object (without customerId)
- **Response**: Created customer object with generated ID
- **Status Codes**: 201 (created), 400 (validation error), 409 (duplicate email), 500 (server error)

#### PUT /api/customers/{customerId}
- **Purpose**: Update existing customer record
- **Request Body**: Updated customer object
- **Response**: Updated customer object
- **Status Codes**: 200 (success), 400 (validation error), 404 (not found), 500 (server error)

#### DELETE /api/customers/{customerId}
- **Purpose**: Delete customer record
- **Response**: Success confirmation
- **Status Codes**: 200 (success), 404 (not found), 500 (server error)

## Component Architecture

### Frontend Components
```
App
├── CustomerList
│   ├── CustomerTable
│   └── SearchBar
├── CustomerForm (Create/Edit)
├── CustomerDetails
└── Navigation
```

### Backend Structure
```
src/
├── handlers/
│   ├── createCustomer.js
│   ├── getCustomers.js
│   ├── getCustomer.js
│   ├── updateCustomer.js
│   └── deleteCustomer.js
├── services/
│   └── dynamoService.js
├── utils/
│   └── validation.js
└── app.js
```

## Sequence Diagrams

### Customer Creation Flow
```
User -> Frontend: Fill customer form
Frontend -> Frontend: Validate input
Frontend -> API Gateway: POST /api/customers
API Gateway -> Lambda: Invoke createCustomer
Lambda -> DynamoDB: Check email uniqueness
DynamoDB -> Lambda: Return query result
Lambda -> DynamoDB: Put new customer item
DynamoDB -> Lambda: Confirm creation
Lambda -> API Gateway: Return customer object
API Gateway -> Frontend: 201 Created response
Frontend -> User: Display success message
```

### Customer Update Flow
```
User -> Frontend: Edit customer form
Frontend -> API Gateway: PUT /api/customers/{id}
API Gateway -> Lambda: Invoke updateCustomer
Lambda -> DynamoDB: Update customer item
DynamoDB -> Lambda: Return updated item
Lambda -> API Gateway: Return updated customer
API Gateway -> Frontend: 200 OK response
Frontend -> User: Display updated information
```

## Infrastructure as Code

### AWS CDK Stack Components
- **API Gateway**: REST API with CORS enabled
- **Lambda Functions**: Individual functions for each CRUD operation
- **DynamoDB Table**: Customer table with GSI for email lookups
- **IAM Roles**: Least privilege access for Lambda functions

### CDK Stack Structure
```
CustomerManagementStack
├── DynamoDB Table (customers)
├── Lambda Functions (5 functions)
├── API Gateway (REST API)
├── IAM Roles and Policies
└── CloudWatch Log Groups
```

## Security Considerations

### Data Protection
- Input validation on both frontend and backend
- SQL injection prevention through DynamoDB's NoSQL nature
- XSS protection through proper data sanitization

### Access Control
- API Gateway throttling to prevent abuse
- Lambda function timeout limits
- DynamoDB read/write capacity limits

## Performance Considerations

### Frontend Optimization
- Component-level code splitting
- Efficient re-rendering with React keys
- Debounced search functionality

### Backend Optimization
- DynamoDB single-table design for efficient queries
- Lambda cold start mitigation through proper function sizing
- Connection pooling for DynamoDB client

## Error Handling Strategy

### Frontend Error Handling
- Try-catch blocks for API calls
- User-friendly error messages
- Loading states and error boundaries

### Backend Error Handling
- Structured error responses with appropriate HTTP status codes
- CloudWatch logging for debugging
- Graceful degradation for partial failures

## Deployment Strategy

### Development Environment
- Local React development server
- LocalStack for DynamoDB testing
- CDK deployment to AWS development account

### Infrastructure Deployment
- Single CDK stack deployment
- Environment-specific configuration
- Automated resource cleanup capabilities
