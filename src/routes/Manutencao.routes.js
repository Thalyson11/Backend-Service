const express = require('express');
const controller = require('../controllers/Manutencao.controller');

const router = express.Router();

/*Tela de gestão de usuários*/

router.get('/', controller.listar_todos_user);
router.get('/nome/:nome', controller.listar_nome_user);
router.get('/:tipo_usuario', controller.listar_tipo_user);
router.post('/login', controller.login);
router.post('/', controller.criaruser)
router.delete('/:id', controller.deletar_user);
router.put('/:id', controller.atualizar_user);


/* Tela de gestão de solicitações*/
router.get('/solicitacao/teste/', controller.listar_todas_solicitacao);
router.get('/solicitacao/teste/:id', controller.listar_solicitacao_id);
router.get('/solicitacao/testee/:status_solicitacao', controller.lista_solicitacao_status); /*Usada pra listar em aberta sem tecnico*/
router.post('/solicitacao/teste/', controller.criar_solicitacao);
router.delete('/solicitacao/teste/:id', controller.deletar_solicitacao);
router.put('/solicitacao/teste/:id', controller.atualizar_solicitacao);


/*Tela de gestão de solicitações por usuario*/
router.get('/solicitacao/usuario/:id_solicitante', controller.listar_solicitacao_usuario_id);
router.get('/solicitacao/tecnico/:id_tecnico', controller.listar_solicitacao_tecnico_id);
router.put('/solicitacao/atribuir/tecnico/:id_solicitacao', controller.atribuir_tecnico);
router.get('/solicitacao/filtro/:status_solicitacao', controller.filtro_solicitacoes_status);
/*router.put('/solicitacao/usuario/:id_solicitante/:id_solicitacao', controller.atualizar_solicitacao_usuario);
router.delete('/solicitacao/usuario/:id_solicitante/:id_solicitacao', controller.deletar_solicitacao_usuario);*/




/*Tela de manutencção -> Marcar como concluida a Solicitação /Manutencao*/
router.put('/solicitacao/concluir/:id_solicitacao', controller.concluir_solicitacao);

module.exports = router;