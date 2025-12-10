'use client';
import { useEffect, useState, FormEvent } from 'react';

interface Asset {
  id: string;
  symbol: string;
  amount: number;
  price: number;
  type: string;
}

export default function Home() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);

  // Estado do Modal e do Formulário
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    symbol: '',
    amount: '',
    price: '',
    type: 'STOCK'
  });

  // Busca dados do Backend
  const fetchAssets = () => {
    setLoading(true);
    fetch('http://localhost:3000/assets')
      .then(res => res.json())
      .then(data => {
        setAssets(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erro ao buscar ativos:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  // Enviar dados para o Backend
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault(); // Evita recarregar a página

    try {
      const response = await fetch('http://localhost:3000/assets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symbol: formData.symbol.toUpperCase(),
          amount: Number(formData.amount), // Converte string para número
          price: Number(formData.price),   // Converte string para número
          type: formData.type
        })
      });

      if (response.ok) {
        setIsModalOpen(false); // Fecha modal
        setFormData({ symbol: '', amount: '', price: '', type: 'STOCK' }); // Limpa form
        fetchAssets(); // Atualiza a tabela na hora
      } else {
        alert('Erro ao criar ativo. Verifique os dados.');
      }
    } catch (error) {
      console.error('Erro no submit:', error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-8">

      {/* --- HEADER --- */}
      <header className="flex justify-between items-center mb-8 bg-white p-4 rounded-lg shadow-sm">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-800">
            Ártico <span className="text-blue-600">Capital</span>
          </h1>
          <p className="text-sm text-slate-500">POC - Gestão de Ativos (Fatto a Mano)</p>
        </div>
        <div className="text-right">
          <span className="text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded border border-green-200">
            Sistema Online
          </span>
        </div>
      </header>

      {/* --- CONTEÚDO --- */}
      <main className="max-w-5xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">

          {/* Barra de Ações */}
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <h2 className="font-semibold text-lg text-slate-700">Carteira de Ativos</h2>
            <div className="flex gap-3">
              <button
                onClick={fetchAssets}
                className="text-sm text-slate-600 hover:text-slate-900 px-3 py-2"
              >
                Atualizar
              </button>
              <button
                onClick={() => setIsModalOpen(true)}
                className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow-sm transition-all"
              >
                + Novo Ativo
              </button>
            </div>
          </div>

          {/* Tabela */}
          {loading ? (
            <div className="p-12 text-center text-slate-400 animate-pulse">Carregando dados...</div>
          ) : assets.length === 0 ? (
            <div className="p-8 text-center text-slate-500">
              Nenhum ativo. Clique em <strong>+ Novo Ativo</strong> para começar.
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-500 text-xs uppercase tracking-wider font-semibold">
                  <th className="px-6 py-3">Ativo</th>
                  <th className="px-6 py-3">Tipo</th>
                  <th className="px-6 py-3 text-right">Qtd</th>
                  <th className="px-6 py-3 text-right">Preço Médio</th>
                  <th className="px-6 py-3 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {assets.map((asset) => (
                  <tr key={asset.id} className="hover:bg-blue-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-900">{asset.symbol}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        {asset.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-mono text-slate-600">{asset.amount}</td>
                    <td className="px-6 py-4 text-right font-mono text-slate-600">
                      R$ {Number(asset.price).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-blue-900">
                      R$ {(asset.amount * asset.price).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>

      {/* --- MODAL DE INPUT --- */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md mx-4 animate-in fade-in zoom-in duration-200">
            <h3 className="text-xl font-bold mb-4 text-slate-800">Adicionar Novo Ativo</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Código (Ticker)</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: HGLG11"
                  className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none uppercase"
                  value={formData.symbol}
                  onChange={e => setFormData({ ...formData, symbol: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Quantidade</label>
                  <input
                    type="number"
                    required
                    min="1"
                    className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.amount}
                    onChange={e => setFormData({ ...formData, amount: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Preço</label>
                  <input
                    type="number"
                    required
                    step="0.01"
                    min="0.01"
                    className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Tipo</label>
                <select
                  className="w-full p-2 border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                  value={formData.type}
                  onChange={e => setFormData({ ...formData, type: e.target.value })}
                >
                  <option value="STOCK">Ação (STOCK)</option>
                  <option value="FII">Fundo Imobiliário (FII)</option>
                  <option value="FIXED">Renda Fixa</option>
                  <option value="CRYPTO">Cripto</option>
                </select>
              </div>

              <div className="flex gap-3 mt-6 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-2 text-slate-600 hover:bg-slate-100 rounded transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium transition-colors"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}