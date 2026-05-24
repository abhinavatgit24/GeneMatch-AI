# GeneMatch — Genetic Compatibility & Offspring Risk Analysis

A full-stack MERN application that analyzes genetic variant data from two parents and generates a comprehensive offspring risk report using Mendelian inheritance principles.

> ⚠ Educational demonstration only. Not a clinical diagnostic tool.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS |
| State | Zustand |
| Charts | Recharts |
| Backend | Node.js + Express |
| Database | MongoDB + Mongoose |
| File Upload | Multer |

## Project Structure

```bash
genematch/
├── client/              React frontend (Vite)
│   └── src/
│       ├── pages/       LandingPage, AnalyzePage, ResultsPage, AboutPage
│       ├── components/
│       └── context/     Zustand store
│
├── server/              Express backend
│   ├── services/        variantParser, carrierDetection, riskCalculator
│   ├── models/          Session, ParentProfile, AnalysisReport
│   ├── controllers/     analysisController
│   └── routes/          analysis, diseases
│
└── sample CSVs/         Example genetic variant CSV files for testing uploads
```

## Setup

### Prerequisites
- Node.js 18+
- MongoDB running locally (or MongoDB Atlas URI)

### Server

```bash
cd server
npm install

# Edit .env — set MONGO_URI if needed
npm run dev
```

### Client

```bash
cd client
npm install
npm run dev
```

Visit `http://localhost:5173`

## API Endpoints

| Method | Route | Description |
|---|---|---|
| POST | /api/analysis/session | Create analysis session |
| POST | /api/analysis/upload/:sessionId/:parent | Upload parent variant file |
| POST | /api/analysis/demo/:sessionId | Load demo profiles |
| POST | /api/analysis/run/:sessionId | Run full analysis |
| GET | /api/analysis/result/:sessionId | Fetch report |
| GET | /api/diseases | List disease database |

## Supported File Formats

### CSV

```csv
variantid,gene,chromosome,position,present,mutationType
rs334,HBB,11,5246696,true,SNV
```

### VCF

Standard VCF 4.x format with `#CHROM` header.

## Diseases Screened

- Sickle Cell Anemia
- Cystic Fibrosis
- Tay-Sachs
- PKU
- Beta-Thalassemia
- SMA
- Gaucher Disease
- Fragile X
- Hemophilia A
- Wilson Disease
- MCAD Deficiency
- Huntington's Disease

## Inheritance Patterns Supported

- Autosomal Recessive
- Autosomal Dominant
- X-Linked

## Sample Files

The project folder also contains a `sample CSVs` directory with example genetic variant datasets that can be directly used for testing and demo uploads inside the application.