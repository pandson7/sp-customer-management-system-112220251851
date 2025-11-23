#!/bin/bash

API_URL="https://j31twqwdwh.execute-api.us-east-1.amazonaws.com/prod"
FRONTEND_URL="http://localhost:3000"

echo "=== Customer Management System Validation ==="
echo

# Test 1: Frontend Accessibility
echo "1. Testing Frontend Accessibility..."
if curl -s -f $FRONTEND_URL > /dev/null; then
    echo "✅ Frontend is accessible at $FRONTEND_URL"
else
    echo "❌ Frontend is not accessible"
    exit 1
fi

# Test 2: API Endpoints
echo
echo "2. Testing API Endpoints..."

# Test GET /customers
echo "   Testing GET /customers..."
CUSTOMERS=$(curl -s "$API_URL/customers")
if [[ $? -eq 0 ]]; then
    echo "   ✅ GET /customers successful"
    CUSTOMER_COUNT=$(echo $CUSTOMERS | jq length)
    echo "   📊 Found $CUSTOMER_COUNT customers"
else
    echo "   ❌ GET /customers failed"
    exit 1
fi

# Test POST /customers (Create)
echo "   Testing POST /customers (Create)..."
TIMESTAMP=$(date +%s)
NEW_CUSTOMER=$(curl -s -X POST "$API_URL/customers" \
    -H "Content-Type: application/json" \
    -d "{\"name\": \"Test User\", \"email\": \"test$TIMESTAMP@validation.com\", \"phone\": \"555-TEST\", \"address\": \"Test Address\"}")

if echo $NEW_CUSTOMER | jq -e '.customerId' > /dev/null; then
    CUSTOMER_ID=$(echo $NEW_CUSTOMER | jq -r '.customerId')
    echo "   ✅ POST /customers successful - Created customer: $CUSTOMER_ID"
else
    echo "   ❌ POST /customers failed"
    echo "   Response: $NEW_CUSTOMER"
    exit 1
fi

# Test GET /customers/{id}
echo "   Testing GET /customers/{id}..."
CUSTOMER_DETAIL=$(curl -s "$API_URL/customers/$CUSTOMER_ID")
if echo $CUSTOMER_DETAIL | jq -e '.customerId' > /dev/null; then
    echo "   ✅ GET /customers/{id} successful"
else
    echo "   ❌ GET /customers/{id} failed"
    exit 1
fi

# Test PUT /customers/{id} (Update)
echo "   Testing PUT /customers/{id} (Update)..."
UPDATED_CUSTOMER=$(curl -s -X PUT "$API_URL/customers/$CUSTOMER_ID" \
    -H "Content-Type: application/json" \
    -d '{"name": "Test User Updated", "email": "test.updated@validation.com", "phone": "555-TEST", "address": "Updated Address"}')

if echo $UPDATED_CUSTOMER | jq -e '.lastModified' > /dev/null; then
    echo "   ✅ PUT /customers/{id} successful"
else
    echo "   ❌ PUT /customers/{id} failed"
    exit 1
fi

# Test DELETE /customers/{id}
echo "   Testing DELETE /customers/{id}..."
DELETE_RESULT=$(curl -s -X DELETE "$API_URL/customers/$CUSTOMER_ID")
if echo $DELETE_RESULT | jq -e '.message' > /dev/null; then
    echo "   ✅ DELETE /customers/{id} successful"
else
    echo "   ❌ DELETE /customers/{id} failed"
    exit 1
fi

# Test 3: Error Handling
echo
echo "3. Testing Error Handling..."

# Test validation errors
echo "   Testing validation errors..."
VALIDATION_ERROR=$(curl -s -X POST "$API_URL/customers" \
    -H "Content-Type: application/json" \
    -d '{"name": "", "email": "invalid-email"}')

if echo $VALIDATION_ERROR | jq -e '.error' > /dev/null; then
    echo "   ✅ Validation errors handled correctly"
else
    echo "   ❌ Validation errors not handled properly"
    exit 1
fi

# Test 404 errors
echo "   Testing 404 errors..."
NOT_FOUND=$(curl -s "$API_URL/customers/non-existent-id")
if echo $NOT_FOUND | jq -e '.error' > /dev/null; then
    echo "   ✅ 404 errors handled correctly"
else
    echo "   ❌ 404 errors not handled properly"
    exit 1
fi

# Test 4: CORS Configuration
echo
echo "4. Testing CORS Configuration..."
CORS_TEST=$(curl -s -H "Origin: http://localhost:3000" -v "$API_URL/customers" 2>&1 | grep -i "access-control-allow-origin")
if [[ ! -z "$CORS_TEST" ]]; then
    echo "   ✅ CORS headers present"
else
    echo "   ❌ CORS headers missing"
    exit 1
fi

# Test 5: Data Persistence
echo
echo "5. Testing Data Persistence..."
FINAL_CUSTOMERS=$(curl -s "$API_URL/customers")
FINAL_COUNT=$(echo $FINAL_CUSTOMERS | jq length)
echo "   📊 Final customer count: $FINAL_COUNT"

if [[ $FINAL_COUNT -gt 0 ]]; then
    echo "   ✅ Data persistence verified"
else
    echo "   ❌ No customers found - data persistence issue"
    exit 1
fi

echo
echo "=== All Tests Passed! ==="
echo "✅ Backend API: Fully functional"
echo "✅ Frontend: Accessible"
echo "✅ CRUD Operations: Working"
echo "✅ Error Handling: Proper"
echo "✅ CORS: Configured"
echo "✅ Data Persistence: Verified"
echo
echo "🎉 Customer Management System is ready for use!"
echo "   Frontend: $FRONTEND_URL"
echo "   API: $API_URL"
