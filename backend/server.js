// server.js

const express = require('express');
const cors = require('cors');
const { errorHandler } = require('./middleware/errorMiddleware');
const dotenv = require('dotenv').config();
const colors = require('colors');
const connectDB = require('./database/db');
const {imageUploadMiddleware} = require('./middleware/imageUploaderMiddleware')

const fs = require('fs');
const path = require('path');

const dataFilePath = path.join(__dirname, 'data.json');
function readDataFromFile() {
  try {
    const data = fs.readFileSync(dataFilePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return {};
  }
}

function writeDataToFile(data) {
  fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf-8');
}

const stripe = require('stripe')(process.env.STRIPE_KEY);

const port = process.env.PORT;

connectDB();

const app = express();

app.use(cors());
// Use JSON parser for all non-webhook routes
app.use((req, res, next) => {
  if (req.originalUrl === '/webhook') {
    next();
  } else {
    express.json()(req, res, next);
  }
});
app.use(express.urlencoded({ extended: false }));

app.use('/api/profiles', require('./routes/profileRoutes'));
app.use('/api/profile', require('./routes/profileByIdRoutes'));
app.use('/api/user', require('./routes/userRoutes'));

app.use(errorHandler);

app.post('/api/create-checkout-session', async (req, res) => {
  console.log(req.body.client_reference_id)
  const session = await stripe.checkout.sessions.create({
    line_items: [
      {
        price: 'price_1LsJv5SB8P98qa619o60ivDF',
        quantity: 1,
      },
    ],
    mode: 'payment',
    success_url: 'https://hom-frontend.vercel.app/createprofile',
    cancel_url: 'https://hom-frontend.vercel.app/createprofile',
    client_reference_id: req.body.client_reference_id, 
  });

  res.json({ id: session.id });
});

// Route to get payment status based on client ID
app.get('/api/payment-status/:clientId', (req, res) => {
  const clientId = req.params.clientId;
  const serverData = readDataFromFile();
  const serverClientId = serverData.clientID;

  // Check if the client ID exists in the data
  if (serverClientId.trim() == clientId.trim()) {
    res.json({ paymentStatus: serverData.paymentStatus });
  } else {
    res.status(404).json({ error: 'Client ID not found' });
  }
});
app.use('/public', express.static(path.join(__dirname, 'public')));

app.post('/api/upload', imageUploadMiddleware, (req, res) => {
  res.status(200).json({ message: 'File uploaded successfully' , filePath: req.file.path});
});

app.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body.toString(), sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Webhook Error:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;
      console.log('Payment Successful:', session);
      const clientId = session.client_reference_id;
      writeDataToFile({"clientID":clientId,paymentStatus:true});
      break;
    case 'checkout.session.payment_failed':
      console.log('Payment failed:', event);
      const failedClientId = event.data.object.client_reference_id;
      writeDataToFile({"clientID":failedClientId,paymentStatus:false});
      break;
    default:
      console.log(`Unhandled event type ${event.type}`);
  }
  res.status(200).end();
});

app.listen(port, () => console.log(`Server started on port ${port}`));
