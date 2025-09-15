# 🚀 Mini CRM Platform - AI-Powered Customer Relationship Management

A comprehensive Mini CRM Platform built with Node.js, React, and AI integration using Google Gemini API. This platform enables customer segmentation, personalized campaign delivery, and intelligent insights with modern pub-sub architecture.

## ✨ Features

### ✅ Core Features
- **Data Ingestion APIs** - Secure REST APIs for customer and order data
- **Campaign Creation UI** - Dynamic rule builder with AND/OR logic
- **Campaign Delivery & Logging** - Asynchronous message delivery with tracking
- **Google OAuth 2.0** - Secure authentication system
- **Campaign History** - Complete campaign management and analytics

### 🤖 AI-Powered Features (Using Gemini API)
- **Natural Language to Rules** - Convert text descriptions to segmentation rules
- **AI Message Generation** - Generate personalized message suggestions
- **Performance Summarization** - AI-generated campaign insights
- **Smart Send Time Suggestions** - Optimal timing recommendations
- **Lookalike Audience Generation** - Find similar customer segments
- **Auto-tagging Campaigns** - Intelligent campaign categorization

### 🏗️ Architecture Features
- **Pub-Sub Architecture** - RabbitMQ for asynchronous processing
- **Batch Processing** - Efficient delivery receipt processing
- **Message Queues** - Scalable data ingestion and campaign delivery
- **Consumer Services** - Dedicated workers for different tasks

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **RabbitMQ** for message queuing
- **Google Gemini AI** for intelligent features
- **Passport.js** for OAuth authentication

### Frontend
- **React.js** with TypeScript
- **Tailwind CSS** for styling
- **Shadcn/ui** components
- **React Router** for navigation
- **Axios** for API calls

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB
- RabbitMQ
- Google Gemini API key

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/mini-crm-platform.git
cd mini-crm-platform
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create .env file
cp .env.example .env
```

Update `.env` file:
```env
# Database
MONGO_URI=mongodb://localhost:27017/mini_crm

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
SESSION_SECRET=your_session_secret

# AI Integration
GEMINI_API_KEY=AIzaSyD20EjSlcaEG79WD_8qH7cL3EG8SlAUsAI

# Message Broker
RABBITMQ_URL=amqp://localhost:5672

# Server
PORT=5000
NODE_ENV=development
```

### 3. Frontend Setup
```bash
cd frontend
npm install

# Create .env file
echo "VITE_API_URL=http://localhost:5000" > .env
```

### 4. Start Services

#### Start MongoDB
```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest

# Or using local installation
mongod
```

#### Start RabbitMQ
```bash
# Using Docker
docker run -d -p 5672:5672 -p 15672:15672 --name rabbitmq rabbitmq:3-management

# Or using local installation
rabbitmq-server
```

#### Start Backend
```bash
cd backend
npm start
```

#### Start Frontend
```bash
cd frontend
npm run dev
```

## 📊 API Endpoints

### Customer Management
- `POST /api/customers` - Create customer
- `GET /api/customers` - Get all customers
- `GET /api/customers/:id` - Get customer by ID

### Campaign Management
- `POST /api/campaigns` - Create campaign
- `GET /api/campaigns` - Get all campaigns
- `GET /api/campaigns/:id` - Get campaign details
- `POST /api/campaigns/preview` - Preview audience size

### AI Features
- `POST /api/campaigns/ai/natural-language-rules` - Convert text to rules
- `POST /api/campaigns/ai/message-suggestions` - Generate message suggestions
- `POST /api/campaigns/ai/performance-summary/:id` - Get AI insights
- `POST /api/campaigns/ai/suggest-send-times` - Get optimal send times
- `POST /api/campaigns/ai/lookalike-audiences` - Generate lookalike audiences
- `POST /api/campaigns/ai/auto-tag/:id` - Auto-tag campaign

### Order Management
- `POST /api/orders` - Create order
- `GET /api/orders` - Get all orders

### Delivery Receipts
- `POST /api/delivery-receipt` - Update delivery status

## 🤖 AI Features Usage

### 1. Natural Language to Rules
```javascript
// Example: Convert natural language to segmentation rules
const response = await fetch('/api/campaigns/ai/natural-language-rules', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    naturalLanguageQuery: "People who haven't shopped in 6 months and spent over ₹5K"
  })
});

// Response:
{
  "rules": [
    {"field": "inactiveDays", "operator": ">", "value": 180},
    {"field": "totalSpend", "operator": ">", "value": 5000}
  ],
  "logicOperator": "AND"
}
```

### 2. AI Message Generation
```javascript
// Example: Generate personalized messages
const response = await fetch('/api/campaigns/ai/message-suggestions', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    campaignObjective: "Bring back inactive users",
    audienceType: "Inactive Customers",
    customerData: { totalSpend: 15000, visitCount: 2 }
  })
});

// Response: Array of message suggestions with subject, body, and tone
```

### 3. Performance Analysis
```javascript
// Example: Get AI-powered campaign insights
const response = await fetch('/api/campaigns/ai/performance-summary/campaign_id', {
  method: 'POST'
});

// Response: Human-readable performance summary with insights
```

## 🏗️ Architecture

### System Architecture
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Frontend │    │  Node.js API    │    │   MongoDB       │
│                 │◄──►│                 │◄──►│                 │
│  - Campaign UI   │    │  - REST APIs    │    │  - Customers    │
│  - AI Features   │    │  - AI Services  │    │  - Campaigns    │
│  - Analytics     │    │  - Auth         │    │  - Orders       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │
                                ▼
                       ┌─────────────────┐
                       │   RabbitMQ      │
                       │                 │
                       │  - Message Queue│
                       │  - Pub-Sub      │
                       │  - Consumers    │
                       └─────────────────┘
```

### Message Flow
```
1. User creates campaign → API validates → Publishes to queue
2. Campaign Consumer → Processes campaign → Sends messages
3. Vendor API → Sends delivery receipts → Queue for batch processing
4. Receipt Consumer → Updates database in batches
5. Analytics → AI generates insights
```

## 📈 Performance Features

### Pub-Sub Architecture
- **Asynchronous Processing** - Non-blocking campaign delivery
- **Scalable** - Add more consumers as needed
- **Reliable** - Message persistence and retry logic
- **Batch Processing** - Efficient database updates

### AI Integration
- **Smart Segmentation** - Natural language to rules conversion
- **Personalized Messaging** - AI-generated content
- **Performance Insights** - Automated analysis and recommendations
- **Optimal Timing** - AI-suggested send times

## 🔧 Development

### Project Structure
```
mini-crm-platform/
├── backend/
│   ├── controllers/          # API controllers
│   ├── models/              # Database models
│   ├── routes/              # API routes
│   ├── services/            # Business logic
│   │   ├── consumers/       # Message queue consumers
│   │   ├── aiService.js     # AI integration
│   │   └── messageBroker.js # RabbitMQ integration
│   ├── middleware/          # Auth and validation
│   └── config/              # Database and auth config
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── AIFeatures/  # AI-powered components
│   │   │   └── ui/          # UI components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom hooks
│   │   └── services/        # API services
│   └── public/              # Static assets
└── README.md
```

### Running Tests
```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

### Code Quality
```bash
# Lint backend
cd backend
npm run lint

# Lint frontend
cd frontend
npm run lint
```

## 🚀 Deployment

### Using Docker
```bash
# Build and run with Docker Compose
docker-compose up -d
```

### Manual Deployment
1. **Backend**: Deploy to Heroku, Railway, or AWS
2. **Frontend**: Deploy to Vercel, Netlify, or AWS S3
3. **Database**: Use MongoDB Atlas
4. **Message Queue**: Use CloudAMQP or AWS SQS

### Environment Variables for Production
```env
NODE_ENV=production
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/mini_crm
RABBITMQ_URL=amqp://username:password@host:port
GEMINI_API_KEY=your_production_gemini_key
GOOGLE_CLIENT_ID=your_production_google_client_id
GOOGLE_CLIENT_SECRET=your_production_google_client_secret
```

## 📊 Monitoring & Analytics

### Built-in Analytics
- Campaign performance metrics
- Delivery success rates
- Customer engagement tracking
- AI-generated insights

### Logging
- Application logs in `crm.log`
- Error tracking and monitoring
- Performance metrics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- Google Gemini AI for intelligent features
- RabbitMQ for message queuing
- MongoDB for data storage
- React and Node.js communities

---

## 🎯 Key Achievements

### ✅ All Required Features Implemented
- [x] Data Ingestion APIs with validation
- [x] Campaign Creation UI with rule builder
- [x] Campaign Delivery & Logging with tracking
- [x] Google OAuth 2.0 authentication
- [x] AI Integration with Gemini API

### 🏆 Brownie Points Earned
- [x] **Pub-Sub Architecture** - RabbitMQ implementation
- [x] **Clean UX** - Drag-drop rule builder with AI features
- [x] **Consumer-driven Batch Processing** - Efficient delivery receipt handling
- [x] **AI Integration** - 6 different AI-powered features

### 🚀 Advanced Features
- [x] Natural Language to Rules conversion
- [x] AI-powered message generation
- [x] Performance summarization
- [x] Smart send time suggestions
- [x] Lookalike audience generation
- [x] Auto-tagging campaigns
- [x] Batch processing for scalability
- [x] Comprehensive error handling
- [x] Real-time analytics dashboard

This Mini CRM Platform demonstrates modern full-stack development with AI integration, scalable architecture, and production-ready features. The combination of Node.js, React, MongoDB, RabbitMQ, and Google Gemini AI creates a powerful and intelligent customer relationship management system.