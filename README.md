# Customer Management System

A full-stack customer information management system built with React TypeScript frontend and AWS serverless backend.

## 🏗️ Architecture

### Backend (AWS Serverless)
- **AWS CDK** - Infrastructure as Code
- **API Gateway** - RESTful API endpoints
- **Lambda Functions** - Business logic (Node.js 22.x)
- **DynamoDB** - NoSQL database with GSI
- **IAM** - Secure access management

### Frontend (React TypeScript)
- **React 18** - Modern UI framework
- **TypeScript** - Type-safe development
- **React Router** - Client-side routing
- **CSS Modules** - Responsive styling

## 🚀 Features

- ✅ **Complete CRUD Operations** - Create, Read, Update, Delete customers
- ✅ **Real-time Search** - Filter customers by name or email
- ✅ **Form Validation** - Client and server-side validation
- ✅ **Error Handling** - Comprehensive error management
- ✅ **Responsive Design** - Mobile-friendly interface
- ✅ **Email Uniqueness** - Prevents duplicate customer emails
- ✅ **Confirmation Dialogs** - Safe delete operations

## 📊 Data Model

```json
{
  "customerId": "UUID (auto-generated)",
  "name": "string (required)",
  "email": "string (required, unique)",
  "phone": "string (optional)",
  "address": "string (optional)",
  "registrationDate": "ISO timestamp (auto-set)",
  "lastModified": "ISO timestamp (auto-updated)"
}
```

## 🛠️ API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/customers` | Retrieve all customers |
| GET | `/customers/{id}` | Retrieve specific customer |
| POST | `/customers` | Create new customer |
| PUT | `/customers/{id}` | Update existing customer |
| DELETE | `/customers/{id}` | Delete customer |

## 🏃‍♂️ Quick Start

### Prerequisites
- Node.js 18+ and npm
- AWS CLI configured
- AWS CDK CLI installed

### Backend Deployment
```bash
cd backend
npm install
npm run build
cdk deploy
```

### Frontend Development
```bash
cd frontend
npm install
npm start
```

Access the application at `http://localhost:3000`

## 📁 Project Structure

```
sp-customer-management-system-112220251851/
├── backend/                    # AWS CDK Infrastructure
│   ├── lib/                   # CDK Stack definitions
│   ├── lambda/                # Lambda function code
│   ├── test/                  # Unit tests
│   └── cdk.json              # CDK configuration
├── frontend/                  # React TypeScript app
│   ├── src/
│   │   ├── components/       # React components
│   │   └── services/         # API client
│   └── public/               # Static assets
├── specs/                     # Project specifications
├── generated-diagrams/        # Architecture diagrams
├── pricing/                   # Cost analysis
└── README.md                 # This file
```

## 🔧 Development

### Backend Commands
```bash
cd backend
npm run build      # Compile TypeScript
npm run test       # Run unit tests
cdk diff          # Preview changes
cdk deploy        # Deploy to AWS
```

### Frontend Commands
```bash
cd frontend
npm start         # Development server
npm run build     # Production build
npm test          # Run tests
```

## 🎯 User Guide

### Adding a Customer
1. Click "Add New Customer" button
2. Fill in required fields (name, email)
3. Optionally add phone and address
4. Click "Create Customer"

### Viewing Customers
- Browse the customer list on the home page
- Use the search bar to filter by name or email
- Click "View" to see detailed information

### Editing a Customer
1. Navigate to customer details
2. Click "Edit Customer"
3. Modify the information
4. Click "Update Customer"

### Deleting a Customer
1. Navigate to customer details
2. Click "Delete Customer"
3. Confirm in the dialog box

## 🔒 Security Features

- Input validation and sanitization
- Email uniqueness enforcement
- CORS properly configured
- IAM least privilege access
- No hardcoded credentials

## 📈 Performance

- Serverless auto-scaling
- DynamoDB single-digit millisecond latency
- React component optimization
- Efficient API client with error handling

## 🧪 Testing

The system includes comprehensive validation:
- ✅ All CRUD operations functional
- ✅ Error handling tested
- ✅ Frontend-backend integration verified
- ✅ Data persistence confirmed
- ✅ CORS configuration validated

## 💰 Cost Analysis

Detailed cost analysis available in `/pricing/cost_analysis_report.md`
- Estimated monthly cost: $5-15 for development
- Production scaling available
- Pay-per-use serverless model

## 📋 Requirements Fulfilled

- [x] Customer CRUD operations
- [x] Data validation and error handling
- [x] Responsive web interface
- [x] RESTful API design
- [x] Serverless architecture
- [x] Infrastructure as Code
- [x] Type-safe development
- [x] Production-ready deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
1. Check the troubleshooting section in specs/
2. Review the API documentation
3. Check AWS CloudWatch logs for backend issues
4. Open an issue in the repository

---

**Built with ❤️ using AWS Serverless and React TypeScript**
