const db = require('../config/db');

exports.listar_todos_user = async () => {
    const [rows] = await db.promise().query('SELECT * FROM usuarios');
    return rows;
}

exports.listar_tipo_user = async (tipo_usuario) => {
    const [rows] = await db.promise().query('SELECT id_usuario, nome, tipo_usuario  FROM usuarios WHERE tipo_usuario = ?', [tipo_usuario]);
    return rows;
}


exports.buscarPorEmail = async (email) => {
    const [rows] = await db.promise().query(
        'SELECT * FROM usuarios WHERE email = ?',
        [email]
    );
    return rows[0];
};

exports.validar_credenciais = async (usuario, senha) => {
    const [rows] = await db.promise().query('SELECT * FROM usuarios WHERE email = ? AND senha = ?', [usuario, senha]);
    return rows;
}

exports.criaruser = async (nome, email, senha, tipo_usuario, telefone) => {
    const [result] = await db.promise().query('INSERT INTO usuarios (nome, email, senha, tipo_usuario, telefone) VALUES (?, ?, ?, ?, ?)',
        [nome, email, senha, tipo_usuario, telefone]);
    return { id: result.insertId, nome, email, senha, tipo_usuario, telefone };
}


exports.deletar_user = async (id) => {
    const [result] = await db.promise().query('DELETE FROM usuarios WHERE id_usuario = ?', [id]);
    return result.affectedRows > 0;
}


exports.atualizar_user = async (id, nome, email, senha, tipo_usuario) => {
    const [resultado] = await db.promise().query('UPDATE usuarios SET nome = ?, email = ?, senha = ?, tipo_usuario = ? WHERE id_usuario = ?',
        [nome, email, senha, tipo_usuario, id]);
    return resultado;
}

exports.listar_nome_user = async (nome) => {
    const [rows] = await db.promise().query(
        'SELECT id_usuario, nome, email, tipo_usuario FROM usuarios WHERE nome LIKE ?',
        [`%${nome}%`]
    );
    return rows;
};
/*--------------------------------------------------------------------------------------



                                    SOLICITAÇÕES                              */

exports.listar_todas_solicitacao = async () => {
    const sql = `
        SELECT 
            s.id_solicitacao,
            s.id_solicitante,
            s.tipo_manutencao,
            s.descricao,
            s.prioridade,
            s.status_solicitacao,
            
            us.nome AS nome_solicitante,
            s.id_tecnico,
            ut.nome AS nome_tecnico,
            s.solucao,
            s.data_conclusao

        FROM solicitacoes s

        LEFT JOIN usuarios us 
            ON us.id_usuario = s.id_solicitante

        LEFT JOIN usuarios ut 
            ON ut.id_usuario = s.id_tecnico
            `;
    console.log(sql)

    const [rows] = await db.promise().query(sql);
    return rows;
};


exports.lista_solicitacao_status = async (status_solicitacao) => {
    const sql = `
    SELECT 
        s.id_solicitacao,
        s.id_solicitante,
        s.tipo_manutencao,
        s.descricao,
        s.prioridade,
        s.status_solicitacao,
        us.nome AS nome_solicitante,
        ut.nome AS nome_tecnico
    FROM solicitacoes s

    LEFT JOIN usuarios us
        ON us.id_usuario = s.id_solicitante

    LEFT JOIN usuarios ut
        ON ut.id_usuario = s.id_tecnico

    WHERE
        s.status_solicitacao = ?
        AND s.id_tecnico IS NULL
`;
    const [rows] = await db.promise().query(sql, [status_solicitacao]);
    return rows;
};

exports.listar_solicitacao_id = async (id) => {
    const [rows] = await db.promise().query('SELECT * FROM solicitacoes WHERE id_solicitacao = ?', [id]);
    return rows;
}


exports.criar_solicitacao = async (id_solicitante, tipo_manutencao, descricao, prioridade, status_solicitacao, data_abertura, id_tecnico) => {
    const [resultado] = await db.promise().query('INSERT INTO solicitacoes (id_solicitante, tipo_manutencao, descricao, prioridade ,status_solicitacao, data_abertura, id_tecnico) VALUES (?, ?, ?, ?,?,?,?)',
        [id_solicitante, tipo_manutencao, descricao, prioridade, status_solicitacao, data_abertura, id_tecnico]);
    return { id: resultado.insertId, id_solicitante, tipo_manutencao, descricao, prioridade, status_solicitacao, data_abertura, id_tecnico };
}

exports.deletar_solicitacao = async (id_solicitacao) => {
    const [resultado] = await db.promise().query('DELETE FROM solicitacoes WHERE id_solicitacao = ?', [id_solicitacao]);
    return resultado;
}


exports.atualizar_solicitacao = async (id_solicitacao, id_solicitante, tipo_manutencao, descricao, prioridade, status_solicitacao) => {
    const [resultado] = await db.promise().query('UPDATE solicitacoes SET id_solicitante = ?, tipo_manutencao = ?, descricao = ?, prioridade = ?, status_solicitacao = ? WHERE id_solicitacao = ?',
        [id_solicitante, tipo_manutencao, descricao, prioridade, status_solicitacao, id_solicitacao]);
    return resultado;
}
/*Listar solicitações por Solicitante*/
exports.listar_solicitacao_usuario_id = async (id_solicitante) => {
    const sql = `
    SELECT 
        s.id_solicitacao,
        s.id_solicitante,
        s.tipo_manutencao,
        s.descricao,
        s.prioridade,
        s.status_solicitacao,
        us.nome AS nome_solicitante,
        ut.nome AS nome_tecnico
    
    FROM solicitacoes s
    
    LEFT JOIN usuarios us 
        ON us.id_usuario = s.id_solicitante
    
    LEFT JOIN usuarios ut 
        ON ut.id_usuario = s.id_tecnico
    
    WHERE s.id_solicitante = ?
    `;
    console.log(sql)
    const [rows] = await db.promise().query(sql, [id_solicitante]);
    return rows;

}


exports.listar_solicitacao_tecnico_id = async (id_tecnico) => {
    const sql = `
        SELECT 
            s.id_solicitacao,
            s.id_solicitante,
            s.tipo_manutencao,
            s.descricao,
            s.prioridade,
            s.status_solicitacao,
            us.nome AS nome_solicitante,
            s.id_tecnico,
            ut.nome AS nome_tecnico,
            s.solucao,
            s.data_conclusao,
            s.data_abertura
        FROM solicitacoes s
        LEFT JOIN usuarios us 
        ON us.id_usuario = s.id_solicitante
        LEFT JOIN usuarios ut 
        ON ut.id_usuario = s.id_tecnico
        WHERE
            s.id_tecnico = ?
    `;
    const [rows] = await db.promise().query(sql, [id_tecnico]);
    return rows;
}

/*Atribuir para tecnico*/

exports.atribuir_tecnico = async (id_solicitacao, id_tecnico, status_solicitacao) => {
    const [resultado] = await db.promise().query('UPDATE solicitacoes SET id_tecnico = ?, status_solicitacao = ? WHERE id_solicitacao = ?',
        [id_tecnico, status_solicitacao, id_solicitacao]);
    return resultado;
}


/*Serve para o filtro */
exports.filtro_solicitacoes_status = async (status_solicitacao) => {
    const sql = `
        SELECT 
        s.id_solicitacao,
        s.id_solicitante,
        s.tipo_manutencao,
        s.descricao,
        s.prioridade,
        s.status_solicitacao,
        
        us.nome AS nome_solicitante,
        s.id_tecnico,
        ut.nome AS nome_tecnico,
        
        s.data_abertura
    
    FROM solicitacoes s
    
    LEFT JOIN usuarios us 
        ON us.id_usuario = s.id_solicitante
    
    LEFT JOIN usuarios ut 
        ON ut.id_usuario = s.id_tecnico
        WHERE
            (s.status_solicitacao = ?)
    `;
    const [rows] = await db.promise().query(sql, [status_solicitacao]);
    return rows;
};

exports.concluir_solicitacao = async (id_solicitacao, solucao, id_tecnico) => {
    const sql = `
      UPDATE solicitacoes
      SET solucao = ?, id_tecnico = ?, status_solicitacao = 'concluida', data_conclusao = NOW()
      WHERE id_solicitacao = ?
    `;
    const [resultado] = await db.promise().query(sql, [solucao, id_tecnico, id_solicitacao]);
    return resultado;
  };