import { Link } from 'react-router-dom';

export function Politica() {
  return (
    <section className="py-16 md:py-24 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl bg-white rounded-3xl shadow-sm p-8 md:p-12">
        <div className="border-b border-gray-100 pb-8 mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Política de Privacidade</h1>
          <p className="text-gray-500">Última atualização: 03 de setembro de 2024</p>
        </div>
        
        <div className="prose prose-green max-w-none text-gray-600 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introdução</h2>
            <p className="mb-4">
              O Instituto Ecovitta ("nós", "nosso" ou "Instituto") está comprometido em proteger 
              e respeitar sua privacidade. Esta Política de Privacidade explica como coletamos, 
              usamos, armazenamos e protegemos suas informações pessoais quando você visita nosso 
              site ou utiliza nossos serviços.
            </p>
            <p>
              Ao utilizar nosso site ou serviços, você concorda com a coleta e uso de informações 
              de acordo com esta política. Se você não concordar com qualquer parte desta política, 
              não utilize nossos serviços.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Informações que Coletamos</h2>
            <h3 className="text-xl font-semibold text-gray-800 mb-2 mt-6">2.1 Informações Fornecidas Voluntariamente</h3>
            <p className="mb-2">Coletamos informações que você nos fornece diretamente, incluindo:</p>
            <ul className="list-disc pl-6 space-y-1 mb-6">
              <li>Nome completo</li>
              <li>Endereço de e-mail</li>
              <li>Número de telefone</li>
              <li>CPF ou CNPJ (quando aplicável)</li>
              <li>Endereço postal</li>
              <li>Informações sobre áreas de interesse</li>
              <li>Outras informações fornecidas em formulários de contato ou cadastro</li>
            </ul>
            
            <h3 className="text-xl font-semibold text-gray-800 mb-2">2.2 Informações Coletadas Automaticamente</h3>
            <p className="mb-2">Quando você visita nosso site, podemos coletar automaticamente:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Endereço IP</li>
              <li>Tipo de navegador e versão</li>
              <li>Sistema operacional</li>
              <li>Páginas visitadas e tempo gasto no site</li>
              <li>Data e hora das visitas</li>
              <li>Referrer (site de origem)</li>
            </ul>
          </div>

          {/* Rest of the legal text can be summarized or continued similarly */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Como Usamos Suas Informações</h2>
            <p className="mb-2">Utilizamos suas informações pessoais para:</p>
            <ul className="list-disc pl-6 space-y-1">
              <li>Processar seu cadastro como voluntário ou apoiador</li>
              <li>Comunicar sobre nossos projetos e atividades</li>
              <li>Enviar newsletters e atualizações (com seu consentimento)</li>
              <li>Responder a suas perguntas e solicitações</li>
              <li>Melhorar nossos serviços e experiência do usuário</li>
              <li>Cumprir obrigações legais</li>
              <li>Proteger nossos direitos e propriedade</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Contato</h2>
            <p className="mb-4">
              Se você tiver dúvidas sobre esta Política de Privacidade ou quiser exercer 
              seus direitos, entre em contato conosco:
            </p>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
              <p className="font-bold text-gray-900 mb-2">Instituto Ecovitta</p>
              <p>Rua Pensilvania, 314, Jd Kennedy</p>
              <p>Londrina - PR</p>
              <p>E-mail: privacidade@institutoecovitta.org</p>
              <p>WhatsApp: +55 43 999301000</p>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-100 flex gap-4 justify-center">
          <Link to="/" className="px-6 py-3 bg-green-700 text-white font-medium rounded-full hover:bg-green-800 transition-colors">
            Voltar ao Site
          </Link>
          <Link to="/termos-uso" className="px-6 py-3 bg-white text-green-700 font-medium rounded-full border border-green-200 hover:bg-green-50 transition-colors">
            Termos de Uso
          </Link>
        </div>
      </div>
    </section>
  );
}
