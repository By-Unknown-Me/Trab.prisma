const filmeController = require( '../controllers/filmeController.js');
const express = require('express');

const router = express.Router();

// Pegar filmes de um user
router.get('/user/:userId', filmeController.getFilmeByUserId);

//Pegar todos os filmes.
router.get('/', filmeController.getAllFilmes);

// Route to create a new filme onde o user deve ser passado no corpo da requisição (body)
router.post('/', filmeController.createFilme);

// Route to get a Filme by ID
router.get('/:id', filmeController.getFilmeById);

// Route to update a Filme by ID
router.put('/:id', filmeController.updateFilme);

// Route to delete a Filme by ID
router.delete('/:id', filmeController.deleteFilme);

module.exports = router;