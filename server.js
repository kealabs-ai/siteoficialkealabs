import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware para logs
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Proxy para API Asaas
app.all('/api/asaas/*', async (req, res) => {
  try {
    const asaasPath = req.path.replace('/api/asaas', '');
    const asaasUrl = `https://api-sandbox.asaas.com/v3${asaasPath}`;
    let asaasToken = process.env.VITE_ASAAS_API_KEY || process.env.ASAAS_API_KEY;
    
    // Remover $ do início do token se existir
    if (asaasToken?.startsWith('$')) {
      asaasToken = asaasToken.substring(1);
    }

    console.log(`Proxy request: ${req.method} ${asaasUrl}`);

    if (!asaasToken) {
      console.error('Token Asaas nao configurado');
      return res.status(400).json({ error: 'Token Asaas nao configurado' });
    }

    const options = {
      method: req.method,
      headers: {
        'accept': 'application/json',
        'access_token': asaasToken,
      },
    };

    // Passar query string
    const queryString = new URLSearchParams(req.query).toString();
    const finalUrl = queryString ? `${asaasUrl}?${queryString}` : asaasUrl;

    // Passar body para POST/PUT
    if (req.method !== 'GET' && req.method !== 'DELETE') {
      options.body = JSON.stringify(req.body);
      options.headers['Content-Type'] = 'application/json';
    }

    console.log(`Fetching: ${finalUrl}`);
    console.log(`Token: ${asaasToken.substring(0, 20)}...`);

    const response = await fetch(finalUrl, options);
    const contentType = response.headers.get('content-type');
    
    console.log(`Response status: ${response.status}`);
    console.log(`Response content-type: ${contentType}`);

    if (!contentType?.includes('application/json')) {
      const text = await response.text();
      console.error('Resposta nao-JSON:', text.substring(0, 500));
      return res.status(response.status).json({ 
        error: 'Resposta invalida do servidor Asaas',
        status: response.status,
        contentType: contentType
      });
    }

    const data = await response.json();
    console.log(`Response data:`, JSON.stringify(data).substring(0, 200));

    res.status(response.status).json(data);
  } catch (error) {
    console.error('Erro no proxy Asaas:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// Servir arquivos estáticos do site principal
app.use(express.static(path.join(__dirname, 'build')));

// Servir arquivos estáticos do owner em /owner
app.use('/owner', express.static(path.join(__dirname, 'owner', 'build')));

// Rota para /owner/* - retorna index.html do owner para SPA routing
app.get('/owner/*', (req, res) => {
  res.sendFile(path.join(__dirname, 'owner', 'build', 'index.html'));
});

// Rota catch-all para SPA (React Router) do site principal.
// Usa app-shell.html, pois index.html é a home pré-renderizada (ver scripts/prerender.mjs).
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'app-shell.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📍 Site: http://localhost:${PORT}`);
  console.log(`📍 API Proxy: http://localhost:${PORT}/api/asaas`);
  console.log(`📍 Health: http://localhost:${PORT}/api/health`);
});
