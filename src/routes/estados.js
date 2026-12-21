import estados from '../data/estados.json' with { type: 'json' };

export function listarEstados(req, res) {
    res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8'
    });

    res.end(JSON.stringify(estados));
}

export function buscarEstadoPorId(req, res, id) {
    const estado = estados.find(estado => estado.id === id);

    if (!estado) {
        res.writeHead(404, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        return res.end(JSON.stringify({
            mensagem: 'Estado não encontrado.'
        }));
    }

    res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8'
    });

    res.end(JSON.stringify(estado));
}
