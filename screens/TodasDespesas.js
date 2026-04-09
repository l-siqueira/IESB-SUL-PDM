import DespesaSaida from '../components/despesa/DespesaSaida';

function TodasDespesas() {
  const despesas = [
    { id: 'd1', descricao: 'Par de sapatos', valor: 59.99, data: new Date('2026-04-05') },
    { id: 'd2', descricao: 'Camiseta', valor: 29.99, data: new Date('2026-04-08') },
    { id: 'd3', descricao: 'Almoço', valor: 15.50, data: new Date('2026-03-20') },
  ];

  return (
    <DespesaSaida despesas={despesas} periodo="Total" />
  );
}

export default TodasDespesas;
