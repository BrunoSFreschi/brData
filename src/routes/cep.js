export async function buscarEnderecoPorCep(req, res, cep) {

    // Validação do CEP
    if (!/^\d{5}-?\d{3}$/.test(cep)) {
        res.writeHead(400, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        return res.end(JSON.stringify({
            mensagem: 'CEP inválido. Informe um CEP com 8 dígitos.'
        }));
    }

    // Remove o hífen, caso exista
    const cepFormatado = cep.replace('-', '');

    try {

        // Consulta ao ViaCEP
        const response = await fetch(
            `https://viacep.com.br/ws/${cepFormatado}/json/`
        );

        if (!response.ok) {
            res.writeHead(502, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            return res.end(JSON.stringify({
                mensagem: 'Não foi possível consultar o serviço ViaCEP.'
            }));
        }

        const endereco = await response.json();

        // Verifica se o CEP existe
        if (endereco.erro) {
            res.writeHead(404, {
                'Content-Type': 'application/json; charset=utf-8'
            });

            return res.end(JSON.stringify({
                mensagem: 'CEP não encontrado.'
            }));
        }

        // Retorna o endereço
        res.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        return res.end(JSON.stringify(endereco));

    } catch (error) {

        res.writeHead(502, {
            'Content-Type': 'application/json; charset=utf-8'
        });

        return res.end(JSON.stringify({
            mensagem: 'Erro ao consultar o serviço ViaCEP.'
        }));
    }
}
