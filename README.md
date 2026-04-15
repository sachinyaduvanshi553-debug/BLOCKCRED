# 🛡️ BLOCKCRED - Decentralized Certificate Verification System

**BLOCKCRED** is a state-of-the-art decentralized platform designed to eliminate credential fraud using Blockchain transparency and AI-powered verification. It allows institutions to issue immutable certificates and enables verifiers to instantly check authenticity using OCR and fraud detection models.

---

## 🚀 Key Features

- **Decentralized Issuance**: Certificates are anchored to the Polygon Blockchain, ensuring they are tamper-proof and permanent.
- **AI-Powered OCR & Extraction**: Automated skill and information extraction from certificate images using EasyOCR and SpaCy.
- **Multi-Modal Fraud Detection**: Detects image manipulation (EXIF metadata analysis) and layout inconsistencies to flag fake certificates.
- **Trust Scoring & Ranking**: A sophisticated algorithm that ranks certificates based on issuer reputation, global verification volume, and AI authenticity ratings.
- **Glassmorphism UI**: A premium, modern dashboard built with Next.js and Framer Motion for a seamless user experience.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) & [GSAP](https://greensock.com/gsap/)
- **Icons**: [Lucide React](https://lucide.dev/)

### Backend (Microservices)
- **Primary Backend**: [Node.js](https://nodejs.org/) & [Express 5](https://expressjs.com/) (TypeScript)
- **AI Service**: [FastAPI](https://fastapi.tiangolo.com/) (Python 3.13)
- **Database**: [MongoDB](https://www.mongodb.com/) (via Mongoose)

### Blockchain & AI
- **Smart Contracts**: [Solidity 0.8.20](https://soliditylang.org/)
- **Network**: [Polygon (Amoy Testnet)](https://polygon.technology/)
- **Development Utility**: [Hardhat](https://hardhat.org/)
- **AI Models**: [EasyOCR](https://github.com/JaidedAI/EasyOCR), [SpaCy](https://spacy.io/) (NER), [OpenCV](https://opencv.org/) (Image Processing)

---

## 🏗️ Solution Architecture

1.  **Issuance**: An authorized Issuer uploads certificate data. The backend generates a unique hash, stores metadata on IPFS, and mints the record onto the `BlockCred` smart contract.
2.  **Verification**: A Verifier uploads a certificate image. The **AI Service** performs OCR to extract the certificate hash and runs fraud detection models. 
3.  **Blockchain Validation**: The backend queries the smart contract using the extracted hash to verify its existence and active status.
4.  **Trust Analysis**: The system calculates a trust score (0-100) combining blockchain data and AI authenticity ratings.

---

## ⚙️ Installation & Setup

### 🐳 Option 1: Docker (Recommended)
Run the entire stack concurrently using Docker Compose:

```bash
docker-compose up --build
```
This will start:
- **MongoDB**: `localhost:27017`
- **AI Service**: `localhost:8000`
- **Backend API**: `localhost:5000`
- **Frontend**: `localhost:3000`

### 🛠️ Option 2: Manual Setup

#### 1. AI Service
```bash
cd ai-service
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
python -m spacy download en_core_web_sm
python main.py
```

#### 2. Backend
```bash
cd backend
npm install
npm run dev
```

#### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```

---

## 📄 Environment Configuration
Create a `.env` file in the root based on `.env.example`:

```env
PRIVATE_KEY=your_wallet_private_key
RPC_URL=https://rpc-amoy.polygon.technology
CONTRACT_ADDRESS=your_deployed_contract_address
PINATA_API_KEY=your_ipfs_key
MONGO_URI=mongodb://localhost:27017/blockcred
```

---

## 🛡️ License
This project is licensed under the ISC License.
