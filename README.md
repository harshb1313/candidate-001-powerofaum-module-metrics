This is the tech assessment Submission module for PowerOfAum, a SaaS platform :
> Frontend: React
> Backend: NodeJs, ExpressJs & Cors (MVC Folder structure)
> Style: Vanilla CSS
-------------------------------------------------------------------------------------------------------------------
-> RUNNING PROJECT:

->Activating BACKEND
cd Backend
node index.js

->ACTIVATING/INSTALLING & RUNNING FRONTEND
Simultaneously open another terminal 
npm install
npm run dev
-------------------------------------------------------------------------------------------------------------------
BACKEND:
-> created two endpoints:
GET /api/platform-commission-metrics
GET /api/overall-metrics

-> Follows MVC structure (routes and controllers inside src/)
-> Each response is wrapped in a success: true/false block
-> Supports error simulation using ?error=true query param

FRONTEND:
used useEffect() hook to fetch data to fetch both API
displays data with clean layout
a toggle button is present to switch between error mode and success mode (normally shouldnt be added for but just for submission and testing purpose)
proper error handling with UI
-------------------------------------------------------------------------------------------------------------------
AUTHOR: HARSH BHARDWAJ(VOX)
Frontend-focused full-stack dev | React, NodeJs, NextJs, UI/UX 