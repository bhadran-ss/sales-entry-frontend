# Sales Entry Frontend

A single-page Sales Entry application built with **React + Redux**.

## Features
- Header section with voucher details
- Detail section with dynamic rows (items, qty, rate, etc.)
- Validation of input fields
- API integration with backend:
  - Fetch headers and items
  - Save voucher (header + details) to backend
- Printable voucher view

## API Endpoints
- `GET http://5.189.180.8:8010/header`
- `GET http://5.189.180.8:8010/item`
- `POST http://5.189.180.8:8010/header/multiple`

## Installation

1. Clone the repo:
   ```bash
   git clone https://github.com/bhadran-ss/sales-entry-frontend.git
   cd sales-entry-frontend

2. Install dependencies:
          npm install

3. Start the app:
          npm run dev
          
                    