function gerarRelatorioStatus(maquinas) {
    console.log("=== RELATORIO DO SUPERVISOR ===");

    console.log('Total de maquinas cadastradas: ${maquinas.length}');

    // aplicação de filtro por status
    const emManutencao = maquinas.filter((m) => m.status === "manutencao");
    console.log('maquinas em manutencao (${emManutencao.length}):')
    emManutencao.forEach((m) => console.log (`- ID ${m.id}: ${m.nome}`));

    // por setor
    const setorUsinagem = maquinas.filter((m) => m.setor === 'Usinagem');
    console.log(`maquinas no setor de Usinagem (${setorUsinagem.length}):`);  
}