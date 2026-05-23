┌─────────────────────────────────────────────────────────┐
│                    MISMO ORIGEN                         │
├─────────────────────────────────────────────────────────┤
│  Frontend: http://localhost:3000/index.html            │
│  Backend:  http://localhost:3000/api/clientes          │
│                                                         │
│  ✅ MISMO puerto → MISMO origen → NO necesita CORS     │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                 ORÍGENES DIFERENTES                     │
├─────────────────────────────────────────────────────────┤
│  Frontend: http://localhost:5500/index.html            │
│  Backend:  http://localhost:3000/api/clientes          │
│                                                         │
│  ❌ DIFERENTE puerto → DIFERENTE origen → SÍ necesita  │
│     CORS para que el navegador lo permita              │
└─────────────────────────────────────────────────────────┘