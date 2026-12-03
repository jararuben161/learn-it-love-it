// LADO: SERVIDOR (Node)
///sobre los enlaces 
const express = require('express');
const router = express.Router();
const controller = require('../controllers/enlaceController');

router.put('/:id', controller.actualizar);
router.delete('/:id', controller.eliminar);
router.post('/:id/votar', controller.votar);
module.exports = router;