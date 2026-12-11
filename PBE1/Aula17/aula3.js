function gerarRelatorioStatus(maquinas) {
    console.log("=== RELATORIO DO SUPERVISOR ==="); // mostra o título do relatório

    console.log('Total de maquinas cadastradas: ${maquinas.length}');

    // aplicação de filtro por status
    const emManutencao = maquinas.filter((m) => m.status === "manutencao");
    console.log('maquinas em manutencao (${emManutencao.length}):')
    emManutencao.forEach((m) => console.log (`- ID ${m.id}: ${m.nome}`)); // Mostra o ID e o nome de cada máquina encontrada

    // por setor
    const setorUsinagem = maquinas.filter((m) => m.setor === 'Usinagem'); // Separa somente as máquinas do setor usinagem
    console.log(`maquinas no setor de Usinagem (${setorUsinagem.length}):`);  
}