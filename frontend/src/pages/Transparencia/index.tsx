import { FileText, Download, ShieldCheck, PieChart } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Transparencia() {
  const documents = [
    { title: 'Estatuto Registrado', status: 'Em breve' },
    { title: 'Ata de Eleição', status: 'Em breve' },
    { title: 'Cartão do CNPJ', status: 'Em breve' },
    { title: 'Demonstrações Contábeis', status: 'Em breve' },
    { title: 'Certidões Vigentes', status: 'Em breve' },
    { title: 'Política de Integridade', status: 'Em breve' },
  ];

  const indicators = [
    { label: 'Indicador de Impacto 1', value: 'Em levantamento' },
    { label: 'Indicador de Impacto 2', value: 'Em levantamento' },
    { label: 'Indicador de Impacto 3', value: 'Em levantamento' },
  ];

  return (
    <div className="pt-24 pb-16 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Portal de Transparência</h1>
            <p className="text-lg text-gray-600">
              Nosso compromisso com a clareza, ética e governança em todas as nossas ações.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-12">
            <div className="flex items-center gap-3 mb-8">
              <ShieldCheck className="text-green-600" size={32} />
              <h2 className="text-2xl font-bold text-gray-900">Documentos Institucionais</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {documents.map((doc, index) => (
                <div key={index} className="flex items-center justify-between p-5 rounded-2xl bg-gray-50 border border-gray-100 hover:border-green-200 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-white rounded-xl shadow-sm">
                      <FileText className="text-green-600" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{doc.title}</h3>
                      <span className="text-sm text-gray-500">{doc.status}</span>
                    </div>
                  </div>
                  <button disabled className="p-3 text-gray-400 cursor-not-allowed bg-white rounded-xl shadow-sm">
                    <Download size={20} />
                  </button>
                </div>
              ))}
              
              {/* Privacy Policy Link */}
              <div className="flex items-center justify-between p-5 rounded-2xl bg-green-50 border border-green-100 transition-colors md:col-span-2">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white rounded-xl shadow-sm">
                    <ShieldCheck className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Política de Privacidade e LGPD</h3>
                    <span className="text-sm text-gray-500">Diretrizes de proteção de dados</span>
                  </div>
                </div>
                <Link to="/politica-privacidade" className="px-5 py-2.5 bg-green-700 text-white text-sm font-medium rounded-xl hover:bg-green-800 transition-colors shadow-sm">
                  Acessar
                </Link>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-8">
              <PieChart className="text-green-600" size={32} />
              <h2 className="text-2xl font-bold text-gray-900">Indicadores de Impacto</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {indicators.map((indicator, index) => (
                <div key={index} className="p-6 bg-gray-50 rounded-2xl text-center border border-gray-100">
                  <div className="text-lg font-bold text-green-700 mb-2">{indicator.value}</div>
                  <div className="text-sm text-gray-600">{indicator.label}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
