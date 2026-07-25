import { useState } from 'react';
import type { FormEvent } from 'react';

export function Registration() {
  const [activeTab, setActiveTab] = useState<'pf' | 'pj' | 'ong'>('pf');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>, type: 'pf' | 'pj' | 'ong') => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    
    // Convert checkbox to boolean and add type to payload
    const payload = { ...data, type, consent: data.consent === 'on' };

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
      const response = await fetch(`${apiUrl}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        setMessage({ type: 'success', text: 'Cadastro realizado com sucesso!' });
        (e.target as HTMLFormElement).reset();
      } else {
        setMessage({ type: 'error', text: 'Erro ao realizar o cadastro. Tente novamente.' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Erro de conexão com o servidor.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="registration" className="py-20 md:py-32 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">Faça Parte do Movimento</h2>
          <p className="text-lg text-gray-500">
            Cadastre-se e contribua para um futuro mais sustentável
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden">
          <div className="flex flex-col sm:flex-row border-b border-gray-100">
            <button 
              className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${activeTab === 'pf' ? 'bg-green-50 text-green-800 border-b-2 border-green-600' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'}`}
              onClick={() => setActiveTab('pf')}
            >
              Pessoa Física
            </button>
            <button 
              className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${activeTab === 'pj' ? 'bg-green-50 text-green-800 border-b-2 border-green-600' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'}`}
              onClick={() => setActiveTab('pj')}
            >
              Pessoa Jurídica
            </button>
            <button 
              className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${activeTab === 'ong' ? 'bg-green-50 text-green-800 border-b-2 border-green-600' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'}`}
              onClick={() => setActiveTab('ong')}
            >
              Instituto/ONG
            </button>
          </div>
          
          <div className="p-8 md:p-12">
            {message && (
              <div className={`mb-6 p-4 rounded-xl text-center font-medium ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {message.text}
              </div>
            )}
            
            {activeTab === 'pf' && (
              <form className="space-y-6" onSubmit={(e) => handleSubmit(e, 'pf')}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700">Nome Completo *</label>
                    <input type="text" name="name" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">CPF *</label>
                    <input type="text" name="document" placeholder="000.000.000-00" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Telefone *</label>
                    <input type="tel" name="phone" placeholder="(43) 99999-9999" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700">E-mail *</label>
                    <input type="email" name="email" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700">Endereço</label>
                    <input type="text" name="address" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700">Área de Interesse</label>
                    <select name="interest" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all bg-white">
                      <option value="">Selecione uma opção</option>
                      <option value="educacao">Educação Ambiental</option>
                      <option value="reflorestamento">Reflorestamento</option>
                      <option value="reciclagem">Reciclagem</option>
                      <option value="preservacao">Preservação de Nascentes</option>
                      <option value="voluntariado">Voluntariado Geral</option>
                    </select>
                  </div>
                  <div className="space-y-2 md:col-span-2 flex items-start gap-2 mt-2">
                    <input type="checkbox" name="consent" id="consent_pf" required className="mt-1 accent-green-600" />
                    <label htmlFor="consent_pf" className="text-sm text-gray-700">
                      Li e concordo com a <a href="/politica-privacidade" className="text-green-600 underline hover:text-green-700">Política de Privacidade</a> *
                    </label>
                  </div>
                </div>
                <button type="submit" disabled={loading} className="w-full py-4 bg-green-700 text-white font-bold rounded-xl hover:bg-green-800 transition-colors shadow-lg mt-8 disabled:opacity-70">
                  {loading ? 'Enviando...' : 'Cadastrar'}
                </button>
              </form>
            )}

            {activeTab === 'pj' && (
              <form className="space-y-6" onSubmit={(e) => handleSubmit(e, 'pj')}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700">Razão Social *</label>
                    <input type="text" name="name" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">CNPJ *</label>
                    <input type="text" name="document" placeholder="00.000.000/0000-00" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Telefone *</label>
                    <input type="tel" name="phone" placeholder="(43) 99999-9999" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700">E-mail Corporativo *</label>
                    <input type="email" name="email" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700">Responsável pelo Contato *</label>
                    <input type="text" name="contact_person" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700">Área de Atuação</label>
                    <input type="text" name="activity_area" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2 flex items-start gap-2 mt-2">
                    <input type="checkbox" name="consent" id="consent_pj" required className="mt-1 accent-green-600" />
                    <label htmlFor="consent_pj" className="text-sm text-gray-700">
                      Li e concordo com a <a href="/politica-privacidade" className="text-green-600 underline hover:text-green-700">Política de Privacidade</a> *
                    </label>
                  </div>
                </div>
                <button type="submit" disabled={loading} className="w-full py-4 bg-green-700 text-white font-bold rounded-xl hover:bg-green-800 transition-colors shadow-lg mt-8 disabled:opacity-70">
                  {loading ? 'Enviando...' : 'Cadastrar Empresa'}
                </button>
              </form>
            )}

            {activeTab === 'ong' && (
              <form className="space-y-6" onSubmit={(e) => handleSubmit(e, 'ong')}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700">Nome da Organização *</label>
                    <input type="text" name="name" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">CNPJ (se houver)</label>
                    <input type="text" name="document" placeholder="00.000.000/0000-00" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Telefone *</label>
                    <input type="tel" name="phone" placeholder="(43) 99999-9999" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700">E-mail Institucional *</label>
                    <input type="email" name="email" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700">Representante Legal *</label>
                    <input type="text" name="contact_person" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700">Missão da Organização</label>
                    <textarea name="activity_area" rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all resize-none"></textarea>
                  </div>
                  <div className="space-y-2 md:col-span-2 flex items-start gap-2 mt-2">
                    <input type="checkbox" name="consent" id="consent_ong" required className="mt-1 accent-green-600" />
                    <label htmlFor="consent_ong" className="text-sm text-gray-700">
                      Li e concordo com a <a href="/politica-privacidade" className="text-green-600 underline hover:text-green-700">Política de Privacidade</a> *
                    </label>
                  </div>
                </div>
                <button type="submit" disabled={loading} className="w-full py-4 bg-green-700 text-white font-bold rounded-xl hover:bg-green-800 transition-colors shadow-lg mt-8 disabled:opacity-70">
                  {loading ? 'Enviando...' : 'Cadastrar Organização'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
