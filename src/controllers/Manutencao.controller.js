const req = require('express/lib/request');
const model = require('../models/Manutencao.model');

exports.listar_todos_user = async (req, res, next) => {
    try {
        const usuarios = await model.listar_todos_user();
        res.json(usuarios);
        console.log(usuarios);
    }
    catch (err) {
        next(err);
    }
};


exports.listar_tipo_user = async (req, res, next) => {
    try {
        const tipo_usuario = req.params.tipo_usuario;
        console.log(tipo_usuario);
        const manutencao = await model.listar_tipo_user(tipo_usuario);
        res.json(manutencao);
        console.log(manutencao);
    }
    catch (err) {
        next(err);
    }
}

exports.login = async (req, res, next) => {
    try {
        const { email, senha } = req.body;

        const usuario = await model.buscarPorEmail(email);
        console.log(email, senha);

        if (usuario && usuario.senha === senha) {
            res.json({
                success: true,
                message: 'Login realizado com sucesso!',
            dados: {
                    id_usuario: usuario.id_usuario, 
                    nome: usuario.nome,
                    tipo_usuario: usuario.tipo_usuario
                    }
            });
        } else {
            res.status(401).json({
                success: false,
                message: 'E-mail ou senha inválidos.'
            });
        }
    } catch (err) {
        next(err);
    }
};

exports.criaruser = async (req, res, next) => {
    try {
        const { nome, email, senha, tipo_usuario, telefone } = req.body;
        console.log(nome, email, senha, tipo_usuario, telefone);
        const novoUsuario = await model.criaruser(nome, email, senha, tipo_usuario, telefone);
        res.status(201).json(novoUsuario);
    }   
    catch (err) {
        next(err);
    }
}


exports.deletar_user = async (req, res, next) => {
    try {
        const id = req.params.id;
        console.log(id);
        const resultado = await model.deletar_user(id);
        if (resultado) {
            res.json({ message: 'Usuário deletado com sucesso' });
        } else {
            res.status(404).json({ message: 'Usuário não encontrado' });
        }
    }
    catch (err) {
        next(err);
    }
}   

exports.atualizar_user = async (req, res, next) => {
    try {
        const id = req.params.id;
        const { nome, email, senha, tipo_usuario } = req.body;
        console.log(id, nome, email, senha, tipo_usuario);
        const resultado = await model.atualizar_user(id, nome, email, senha, tipo_usuario);
        if (resultado) { 
            res.json({ message: 'Usuário atualizado com sucesso' });
        } else {
            res.status(404).json({ message: 'Usuário não encontrado' });
        }
    }
    catch (err) {
        next(err);
    }
}


exports.listar_nome_user = async (req, res, next) => {
    try {
        const nome = req.params.nome;
        console.log(nome);
        const usuario = await model.listar_nome_user(nome);
        if (usuario) {
            res.json(usuario);
        }
        else {
            res.status(404).json({ message: 'Usuário não encontrado' });
        }
    }
    catch (err) {
        next(err);
    }
}



/*                          SOLICITAÇÕES             */

exports.listar_todas_solicitacao = async (req, res, next) => {
    try {
        const solicitacao = await model.listar_todas_solicitacao();
        console.log(solicitacao); 
        res.json(solicitacao);
    }
    catch (err) {
        next(err);
    }
}


exports.lista_solicitacao_status = async (req, res, next) => {
    try {
        const status_solicitacao = req.params.status_solicitacao;
        const solicitacao_aberta = await model.lista_solicitacao_status(status_solicitacao); 
        res.json(solicitacao_aberta);
    }
    catch (err) {
        next(err);
    }
}


exports.listar_solicitacao_id = async (req, res, next) => {
    try {
        const id = req.params.id;
        console.log(id);
        const solicitacao = await model.listar_solicitacao_id(id);
        if (solicitacao) {
            res.json(solicitacao);
        }
        else {
            res.status(404).json({ message: 'Solicitação não encontrada' });
        }
    }   
    catch (err) {
        next(err);
    }
}

exports.criar_solicitacao = async (req, res, next) => {
    try {
        const { id_solicitante, tipo_manutencao, descricao, prioridade, status_solicitacao,data_abertura, id_tecnico } = req.body;
        console.log(id_solicitante, tipo_manutencao, descricao, prioridade, status_solicitacao, data_abertura, id_tecnico);
        const novaSolicitacao = await model.criar_solicitacao(id_solicitante, tipo_manutencao, descricao, prioridade, status_solicitacao, data_abertura, id_tecnico);
        res.status(201).json(novaSolicitacao);
    }
    catch (err) {
        next(err);
    }
}

exports.deletar_solicitacao = async (req, res, next) => {
    try {
        const id = req.params.id;
        console.log(id);
        const resultado = await model.deletar_solicitacao(id);
        if (resultado) {
            res.json({ message: 'Solicitação deletada com sucesso' });
        } else {
            res.status(404).json({ message: 'Solicitação não encontrada' });
        }
    }
    catch (err) {
        next(err);
    }
} 


exports.atualizar_solicitacao = async (req, res, next) => {
    try {
        const id_solicitacao = req.params.id;

        const { id_solicitante, tipo_manutencao, descricao, prioridade, status_solicitacao} = req.body;
        console.log(id_solicitacao, id_solicitante, tipo_manutencao, descricao, prioridade, status_solicitacao );
        const resultado = await model.atualizar_solicitacao(id_solicitacao, id_solicitante, tipo_manutencao, descricao, prioridade, status_solicitacao );
        if (resultado) {
            res.json({ message: 'Solicitação atualizada com sucesso' });
        } else {
            res.status(404).json({ message: 'Solicitação não encontrada' });
        }
    }
    catch (err) {
        next(err);
    }
}

/* Solicitações por solicitante*/
exports.listar_solicitacao_usuario_id = async (req, res, next) => {
    try {
        const id_solicitante = req.params.id_solicitante;
        console.log(id_solicitante);
        const solicitacao = await model.listar_solicitacao_usuario_id(id_solicitante);
        if (solicitacao) {
            res.json(solicitacao);
        }
        else {
            res.status(404).json({ message: 'Solicitação não encontrada' });
        }
    }
    catch (err) {
        next(err);
    }
}
    

/* Solucitações por tencico */
exports.listar_solicitacao_tecnico_id = async (req, res, next) => {
    try {
        const id_tecnico = req.params.id_tecnico;
        console.log(id_tecnico);
        const solicitacao = await model.listar_solicitacao_tecnico_id(id_tecnico);
        if (solicitacao) {
            res.json(solicitacao);
        }
        else {
            res.status(404).json({ message: 'Solicitação para técnico não encontrada' });
        }
    }
    catch (err) {
        next(err);
    }
}


/*atribuir_tecnico*/

exports.atribuir_tecnico = async (req, res, next) => {
    try {
        const id_solicitacao = req.params.id_solicitacao;

        const { id_tecnico, status_solicitacao} = req.body;
        const resultado = await model.atribuir_tecnico( id_solicitacao, id_tecnico, status_solicitacao);
        console.log(id_solicitacao, id_tecnico, status_solicitacao)
        if (resultado) {
            res.json({ message: 'Tecnico atibuido com sucesso' });
        } else {
            res.status(404).json({ message: 'Tecnico não encontrado' });
        }
    }
    catch (err) {
        next(err);
    }
}

exports.filtro_solicitacoes_status = async(req, res, next) => {
    try {
        const status_solicitacao = req.params.status_solicitacao;
        const solicitacao_aberta = await model.filtro_solicitacoes_status(status_solicitacao); 
        res.json(solicitacao_aberta);
    }
    catch (err) {
        next(err);
    }
}



exports.concluir_solicitacao = async (req, res) => {
    try {
      const { id_solicitacao } = req.params;
      const { solucao, id_tecnico } = req.body;
  
      if (!id_solicitacao) return res.status(400).json({ erro: "ID obrigatório" });
      if (!solucao || solucao.trim().length < 10) return res.status(400).json({ erro: "Solução inválida" });
      if (!id_tecnico) return res.status(400).json({ erro: "Técnico obrigatório" });
  
      const resultado = await model.concluir_solicitacao(id_solicitacao, solucao, id_tecnico);
  
      return res.status(200).json({ sucesso: true, resultado });
  
    } catch (err) {
      console.error(err);
      return res.status(500).json({ erro: "Erro interno" });
    }
  };   
