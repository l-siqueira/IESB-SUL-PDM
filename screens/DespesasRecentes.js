import { useContext } from 'react';
import DespesaSaida from '../components/despesa/DespesaSaida';

function DespesasRecentes() {
  // Mock de despesas para teste inicial
  const despesas = [
    { id: 'd1', descricao: 'Par de sapatos', valor: 59.99, data: new Date('2026-04-05') },
    { id: 'd2', descricao: 'Camiseta', valor: 29.99, data: new Date('2026-04-08') },
  ];

  const despesasRecentes = despesas.filter((despesa) => {
    const hoje = new Date();
    const seteDiasAtras = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - 7);
    return despesa.data >= seteDiasAtras && despesa.data <= hoje;
  });

  return (
    <DespesaSaida despesas={despesasRecentes} periodo="Últimos 7 Dias" />
  );
}

export default DespesasRecentes;
