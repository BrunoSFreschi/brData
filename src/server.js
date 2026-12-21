import { createServer } from 'node:http';

import {
    listarEstados,
    buscarEstadoPorId
} from './routes/estados.js';

const server = createServer((req, res) => {

    const url = new URL(req.url, `http://${req.headers.host}`);

    if (req.method === 'GET' && url.pathname === '/api/estados') {
        return listarEstados(req, res);
    }

    const rotaEstado = url.pathname.match(/^\/api\/estados\/(\d+)$/);

    if (req.method === 'GET' && rotaEstado) {
        const id = Number(rotaEstado[1]);

        return buscarEstadoPorId(req, res, id);
    }

    res.writeHead(404, {
        'Content-Type': 'application/json; charset=utf-8'
    });

    res.end(JSON.stringify({
        mensagem: 'Rota não encontrada.'
    }));
});

server.listen(3000, '127.0.0.1', () => {
    console.log('Servidor rodando em http://127.0.0.1:3000');
});