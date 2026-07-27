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
    <section id="registration" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4 tracking-tight">Faça Parte do Movimento</h2>
          <p className="text-lg text-muted-foreground">
            Cadastre-se e contribua para um futuro mais sustentável
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto bg-card rounded-3xl shadow-lg overflow-hidden border border-border">
          <div className="flex flex-col sm:flex-row border-b border-border">
            <button 
              className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${activeTab === 'pf' ? 'bg-primary/10 text-primary border-b-2 border-primary' : 'text-muted-foreground hover:bg-background hover:text-foreground'}`}
              onClick={() => setActiveTab('pf')}
            >
              Pessoa Física
            </button>
            <button 
              className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${activeTab === 'pj' ? 'bg-primary/10 text-primary border-b-2 border-primary' : 'text-muted-foreground hover:bg-background hover:text-foreground'}`}
              onClick={() => setActiveTab('pj')}
            >
              Pessoa Jurídica
            </button>
            <button 
              className={`flex-1 py-4 px-6 text-center font-medium transition-colors ${activeTab === 'ong' ? 'bg-primary/10 text-primary border-b-2 border-primary' : 'text-muted-foreground hover:bg-background hover:text-foreground'}`}
              onClick={() => setActiveTab('ong')}
            >
              Instituto/ONG
            </button>
          </div>
          
          <div className="p-8 md:p-12">
            {message && (
              <div className={`mb-6 p-4 rounded-xl text-center font-medium ${message.type === 'success' ? 'bg-primary/10 text-primary' : 'bg-destructive/10 text-destructive'}`}>
                {message.text}
              </div>
            )}
            
            {activeTab === 'pf' && (
              <form className="space-y-6" onSubmit={(e) => handleSubmit(e, 'pf')}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-foreground">Nome Completo *</label>
                    <input type="text" name="name" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">CPF *</label>
                    <input type="text" name="document" placeholder="000.000.000-00" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Telefone *</label>
                    <input type="tel" name="phone" placeholder="(43) 99999-9999" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-foreground">E-mail *</label>
                    <input type="email" name="email" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-foreground">Endereço</label>
                    <input type="text" name="address" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-foreground">Área de Interesse</label>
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
                    <input type="checkbox" name="consent" id="consent_pf" required className="mt-1 accent-primary" />
                    <label htmlFor="consent_pf" className="text-sm text-foreground">
                      Li e concordo com a <a href="/politica-privacidade" className="text-primary underline hover:text-primary/80">Política de Privacidade</a> *
                    </label>
                  </div>
                </div>
                <button type="submit" disabled={loading} className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors shadow-lg mt-8 disabled:opacity-70">
                  {loading ? 'Enviando...' : 'Cadastrar'}
                </button>
              </form>
            )}

            {activeTab === 'pj' && (
              <form className="space-y-6" onSubmit={(e) => handleSubmit(e, 'pj')}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-foreground">Razão Social *</label>
                    <input type="text" name="name" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">CNPJ *</label>
                    <input type="text" name="document" placeholder="00.000.000/0000-00" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Telefone *</label>
                    <input type="tel" name="phone" placeholder="(43) 99999-9999" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-foreground">E-mail Corporativo *</label>
                    <input type="email" name="email" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-foreground">Responsável pelo Contato *</label>
                    <input type="text" name="contact_person" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-foreground">Área de Atuação</label>
                    <input type="text" name="activity_area" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2 flex items-start gap-2 mt-2">
                    <input type="checkbox" name="consent" id="consent_pj" required className="mt-1 accent-primary" />
                    <label htmlFor="consent_pj" className="text-sm text-foreground">
                      Li e concordo com a <a href="/politica-privacidade" className="text-primary underline hover:text-primary/80">Política de Privacidade</a> *
                    </label>
                  </div>
                </div>
                <button type="submit" disabled={loading} className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors shadow-lg mt-8 disabled:opacity-70">
                  {loading ? 'Enviando...' : 'Cadastrar Empresa'}
                </button>
              </form>
            )}

            {activeTab === 'ong' && (
              <form className="space-y-6" onSubmit={(e) => handleSubmit(e, 'ong')}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-foreground">Nome da Organização *</label>
                    <input type="text" name="name" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">CNPJ (se houver)</label>
                    <input type="text" name="document" placeholder="00.000.000/0000-00" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Telefone *</label>
                    <input type="tel" name="phone" placeholder="(43) 99999-9999" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-foreground">E-mail Institucional *</label>
                    <input type="email" name="email" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-foreground">Representante Legal *</label>
                    <input type="text" name="contact_person" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-foreground">Missão da Organização</label>
                    <textarea name="activity_area" rows={3} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 outline-none transition-all resize-none"></textarea>
                  </div>
                  <div className="space-y-2 md:col-span-2 flex items-start gap-2 mt-2">
                    <input type="checkbox" name="consent" id="consent_ong" required className="mt-1 accent-primary" />
                    <label htmlFor="consent_ong" className="text-sm text-foreground">
                      Li e concordo com a <a href="/politica-privacidade" className="text-primary underline hover:text-primary/80">Política de Privacidade</a> *
                    </label>
                  </div>
                </div>
                <button type="submit" disabled={loading} className="w-full py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-colors shadow-lg mt-8 disabled:opacity-70">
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
