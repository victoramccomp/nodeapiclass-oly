const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 3000;

// Rota principal: Consulta repositórios de um usuário específico
app.get('/github/:username', async (req, res) => {
    const { username } = req.params;

    try {
        // Faz a chamada para a API oficial do GitHub
        const response = await axios.get(`https://api.github.com/users/${username}/repos`);

        // Mapeia apenas as informações mais importantes para limpar o resultado
        const repositorios = response.data.map(repo => {
            return {
                nome: repo.name,
                url: repo.html_url,
                linguagem: repo.language
            };
        });

        res.json({
            usuario: username,
            total: repositorios.length,
            repositorios
        });

    } catch (error) {
        // Trata erros (ex: usuário não encontrado)
        res.status(404).json({ mensagem: "Usuário não encontrado no GitHub." });
    }
});

// Inicia o servidor na porta definida
app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});