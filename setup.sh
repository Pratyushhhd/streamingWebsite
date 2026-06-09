#!/bin/bash
# GoalStream Setup Script
# Run this after cloning the repo to set up everything

set -e

echo "🚀 GoalStream Setup"
echo "===================="

# Check Node.js version
NODE_VERSION=$(node -v 2>/dev/null || echo "none")
if [ "$NODE_VERSION" = "none" ]; then
    echo "❌ Node.js not found. Please install Node.js 18+ first."
    exit 1
fi

echo "✓ Node.js $NODE_VERSION"

# Check Docker
if command -v docker &> /dev/null; then
    echo "✓ Docker found"
    DOCKER_AVAILABLE=true
else
    echo "⚠ Docker not found. You'll need to set up PostgreSQL and Redis manually."
    DOCKER_AVAILABLE=false
fi

# Install backend dependencies
echo ""
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

# Create environment file
if [ ! -f backend/.env ]; then
    echo ""
    echo "📝 Creating .env file..."
    cp backend/.env.example backend/.env
    echo "⚠ Please edit backend/.env with your actual secrets before running!"
fi

# Generate JWT secrets if not set
if grep -q "change_this_to_a_64_character" backend/.env; then
    echo ""
    echo "🔑 Generating JWT secrets..."
    JWT_SECRET=$(openssl rand -base64 48 2>/dev/null || node -e "console.log(require('crypto').randomBytes(48).toString('base64'))")
    JWT_REFRESH=$(openssl rand -base64 48 2>/dev/null || node -e "console.log(require('crypto').randomBytes(48).toString('base64'))")

    sed -i.bak "s|JWT_SECRET=change_this_to_a_64_character_random_string_in_production|JWT_SECRET=$JWT_SECRET|" backend/.env
    sed -i.bak "s|JWT_REFRESH_SECRET=change_this_to_another_64_character_random_string|JWT_REFRESH_SECRET=$JWT_REFRESH|" backend/.env
    rm -f backend/.env.bak

    echo "✓ JWT secrets generated"
fi

# Docker setup
if [ "$DOCKER_AVAILABLE" = true ]; then
    echo ""
    echo "🐳 Starting Docker services..."
    cd backend
    docker-compose up -d db redis
    cd ..

    echo "⏳ Waiting for PostgreSQL to be ready..."
    sleep 5

    # Check if DB is ready
    MAX_RETRIES=30
    RETRIES=0
    while ! docker exec goalstream-db-1 pg_isready -U postgres > /dev/null 2>&1; do
        RETRIES=$((RETRIES+1))
        if [ $RETRIES -ge $MAX_RETRIES ]; then
            echo "❌ PostgreSQL failed to start. Check docker-compose logs."
            exit 1
        fi
        sleep 2
    done

    echo "✓ PostgreSQL ready"

    # Initialize database
    echo ""
    echo "🗄️ Initializing database..."
    cd backend
    npm run db:init
    cd ..

    echo "✓ Database initialized"
    echo ""
    echo "🎉 Setup complete!"
    echo ""
    echo "Next steps:"
    echo "  1. Edit backend/.env with your actual API keys (Stripe, Firebase, Resend)"
    echo "  2. Start the server: cd backend && npm run dev"
    echo "  3. Open frontend: Open index.html in a browser or serve with a static server"
    echo "  4. Admin panel: Open admin.html and login with admin@goalstream.app / admin123"
    echo ""
    echo "Default credentials:"
    echo "  Admin: admin@goalstream.app / admin123"
    echo ""
else
    echo ""
    echo "🎉 Backend dependencies installed!"
    echo ""
    echo "Next steps:"
    echo "  1. Set up PostgreSQL and Redis manually"
    echo "  2. Edit backend/.env with your database credentials and secrets"
    echo "  3. Run: cd backend && npm run db:init"
    echo "  4. Start: cd backend && npm run dev"
fi
