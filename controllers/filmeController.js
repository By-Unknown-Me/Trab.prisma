const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = {
    async createFilme(req, res) {
        const { titulo, sinopse, status, data_de_lancamento, id_users } = req.body;

        try {
            const newFilme = await prisma.filme.create({
                data: {
                    titulo,
                    sinopse,
                    status,
                    data_de_lancamento,
                    id_users,
                },
            });
            res.status(201).json(newFilme);
        } catch (error) {
            res.status(500).json({ error: 'Failed to create filme' });
        }
    },
     async getFilmeById(req, res) {
        const { id } = req.params;

        try {
            const filme = await prisma.filme.findUnique({
                where: { id: parseInt(id) },
            });
            if (!filme) {
                return res.status(404).json({ error: 'Filme not found' })
            }
            res.status(200).json(filme);
        } catch(error) {
            res.status(500).json({ error: 'Failed to retrieve filme' });
        }
    },

    async getAllFilmes(req, res) {
        try {
            const filme = await prisma.filme.findMany();
            res.status(200).json(filme);
        } catch (error) {
            res.status(500).json({ error: 'Failed to retrieve filmes' });
        }
    },

  async getFilmeByUserId(req, res) {
    const raw = req.params.userId ?? req.params.id;
    const userId = Number(raw);

    if (!raw || Number.isNaN(userId)) {
      return res.status(400).json({ error: 'Parâmetro de id inválido.' });
    }

    try {
      const filmes = await prisma.filme.findMany({
        where: { id_users: userId }
      });

      if (!filmes || filmes.length === 0) {
        return res.status(404).json({ error: 'Nenhum filme encontrado para esse usuário.' });
      }

      return res.status(200).json(filmes);
    } catch (error) {
      console.error('getFilmeByUserId error:', error);
      return res.status(500).json({ error: 'Failed to retrieve filmes for this specified user', details: error.message });
    }
  },


    async updateFilme(req, res) {
    const { id } = req.params;
    const { titulo, sinopse, status, data_de_lancamento, id_users } = req.body;

    try {
        const updateFilme = await prisma.filme.update({
            where: { id: parseInt(id) },
            data: {
                titulo,
                sinopse,
                status,
                data_de_lancamento,
                id_users,
            },
        });
        res.status(200).json(updateFilme);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update filme' });
    }
},

    async deleteFilme(req, res) {
    const { id } = req.params;

    try {
        await prisma.filme.delete({
            where: { id: parseInt(id) },
        });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete filme' });
    }
}
}