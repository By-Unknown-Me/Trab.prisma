const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = {
    async createUser(req, res) {
        const { nome, idade } = req.body;

        try {
            const newUser = await prisma.user.create({
                data: {
                    nome,
                    idade,
                },
            });
            res.status(201).json(newUser);
        } catch (error) {
            console.log(error);
            res.status(500).json({ error: 'Failed to create user' });
        }
    },


    async getAllUsers(req, res) {
        try {
            const users = await prisma.user.findMany();
            res.status(200).json(users);
        } catch (error) {
            console.log("teste");
            console.log(error);
            res.status(500).json({ error: 'Failed to retrieve users' });
        }
    },

    async getUserById(req, res) {
        const { id } = req.params;

        try {
            const user = await prisma.user.findUnique({
                where: { id: parseInt(id) },
            });
            if (!user) {
                return res.status(404).json({ error: 'User not found' })
            }
            res.status(200).json(user);
        } catch(error) {
            res.status(500).json({ error: 'Failed to retrieve user' });
        }
    },


    async updateUser(req, res) {
    const { id } = req.params;
    const { nome, idade } = req.body;

    try {
        const updateUser = await prisma.user.update({
            where: { id: parseInt(id) },
            data: {
                nome,
                idade,
            },
        });
        res.status(200).json(updateUser);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update user' });
    }
},

    async deleteUser(req, res) {
    const { id } = req.params;

    try {
        await prisma.user.delete({
            where: { id: parseInt(id) },
        });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete user' });
    }
}
}
// API.delete(`/Users/${id}`)