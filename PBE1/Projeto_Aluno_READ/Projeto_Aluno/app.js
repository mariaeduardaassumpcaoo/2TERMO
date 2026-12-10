
 // PROJETO DO ALUNO - complete as funções abaixo.
 // Execute com: npm start

const fs = require('node:fs');
const caminho = require('node:path');
const ARQUIVO = caminho.join(__dirname, 'maquinas.json');

function carregarMaquinas() {
  const texto = fs.readFileSync(ARQUIVO, 'utf8');
  const maquinas = JSON.parse(texto);
  return maquinas;
}

function listarMaquinas(maquinas) {
  maquinas.forEach((maquina) => {
    console.log(
      maquina.id + ' - ' + maquina.nome + ' - ' + maquina.status
    );
  });
}

function buscarPorId(maquinas, id) {
  return maquinas.find((maquina) => maquina.id === id);
}

function filtrarPorStatus(maquinas, status) {
  return maquinas.filter((maquina) => maquina.status === status);
}

function filtrarPorSetor(maquinas, setor) {
  return maquinas.filter((maquina) => maquina.setor === setor);
}

function executar() {
  console.log('Sistema de consultas industriais - CRUD READ');

  const maquinas = carregarMaquinas();

  console.log('\nTotal de máquinas: ' + maquinas.length);

  console.log('\n===== LISTA DE MÁQUINAS =====');
  listarMaquinas(maquinas);

  console.log('\n===== BUSCA POR ID =====');

  console.log('\nBusca por ID 3:');
  console.log(buscarPorId(maquinas, 3) || 'Máquina não encontrada.');

  console.log('\nBusca por ID 99:');
  console.log(buscarPorId(maquinas, 99) || 'Máquina não encontrada.');

  console.log('\n===== MÁQUINAS EM MANUTENÇÃO =====');

  const manutencao = filtrarPorStatus(maquinas, 'manutencao');

  if (manutencao.length > 0) {
    manutencao.forEach((maquina) => {
      console.log(
        maquina.id + ' - ' + maquina.nome + ' - ' + maquina.status
      );
    });
  } else {
    console.log('Nenhuma máquina em manutenção encontrada.');
  }

  console.log('\nQuantidade em manutenção: ' + manutencao.length);

  console.log('\n===== MÁQUINAS OPERANDO =====');
  console.log(filtrarPorStatus(maquinas, 'operando'));

  console.log('\n===== FILTRO COM STATUS INEXISTENTE =====');
  console.log(filtrarPorStatus(maquinas, 'inexistente'));

  console.log('\n===== MÁQUINAS DO SETOR USINAGEM =====');

  const usinagem = filtrarPorSetor(maquinas, 'Usinagem');
  console.log(usinagem);
  console.log('Quantidade no setor Usinagem: ' + usinagem.length);
}

if (require.main === module) executar();

module.exports = {
  carregarMaquinas,
  listarMaquinas,
  buscarPorId,
  filtrarPorStatus,
  filtrarPorSetor
};
