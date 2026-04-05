#!/bin/bash
echo "🧬 GeneMatch Setup"
echo "=================="

# Check node
if ! command -v node &> /dev/null; then
  echo "❌ Node.js not found. Install from https://nodejs.org (v18+)"
  exit 1
fi
echo "✓ Node.js $(node -v)"

# Check MongoDB
if ! command -v mongod &> /dev/null; then
  echo "⚠  mongod not found locally — ensure MongoDB is running (local or Atlas)"
  echo "   Update MONGO_URI in server/.env if using Atlas"
else
  echo "✓ MongoDB found"
fi

# Install server deps
echo ""
echo "Installing server dependencies..."
cd server && npm install
echo "✓ Server deps installed"

# Install client deps
echo ""
echo "Installing client dependencies..."
cd ../client && npm install
echo "✓ Client deps installed"

echo ""
echo "✅ Setup complete!"
echo ""
echo "To start the project, open TWO terminals:"
echo ""
echo "  Terminal 1 (server):  cd server && npm run dev"
echo "  Terminal 2 (client):  cd client && npm run dev"
echo ""
echo "Then open: http://localhost:5173"
