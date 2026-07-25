# 🔒 Correção do Erro de Certificado SSL

## Problema Identificado

**Erro:** `net::ERR_CERT_COMMON_NAME_INVALID`  
**Mensagem:** "A sua ligação não é privada"

## Causa do Problema

O erro ocorre quando:
1. O domínio personalizado não está configurado corretamente no Netlify
2. O certificado SSL não foi gerado para o domínio correto
3. Há conflito entre www e não-www

## ✅ Soluções Implementadas no Código

### 1. Arquivo `_headers` criado
- Headers de segurança HTTPS
- Strict Transport Security (HSTS)
- Content Security Policy

### 2. Redirecionamentos HTTPS no `netlify.toml`
- Força redirecionamento HTTP → HTTPS
- Unifica www → não-www
- Configuração com `force = true`

## 🛠️ Configurações Necessárias no Netlify Dashboard

### Passo 1: Configurar Domínio Personalizado

1. Acesse o **Netlify Dashboard**
2. Vá em **Site Settings** → **Domain management**
3. Clique em **Add custom domain**
4. Adicione: `institutoecovitta.org`

### Passo 2: Configurar DNS

**No seu provedor de domínio (onde comprou o domínio):**

```
Tipo: A
Nome: @
Valor: 75.2.60.5

Tipo: CNAME
Nome: www
Valor: institutoecovitta.netlify.app
```

### Passo 3: Ativar HTTPS

1. No Netlify Dashboard → **HTTPS**
2. Aguarde a geração automática do certificado Let's Encrypt
3. Ative **Force HTTPS**

### Passo 4: Verificar Configurações

1. **Primary domain:** `institutoecovitta.org` (sem www)
2. **HTTPS:** Ativado e forçado
3. **Certificate:** Let's Encrypt ativo

## 🔍 Verificação Pós-Configuração

### Testes a Realizar:

1. **HTTP → HTTPS:**
   ```
   http://institutoecovitta.org → https://institutoecovitta.org ✅
   ```

2. **WWW → Não-WWW:**
   ```
   https://www.institutoecovitta.org → https://institutoecovitta.org ✅
   ```

3. **Certificado SSL:**
   - Verificar se o certificado é válido
   - Confirmar que não há avisos de segurança

## ⚠️ Tempo de Propagação

- **DNS:** 24-48 horas
- **Certificado SSL:** 5-10 minutos após DNS ativo
- **Cache do navegador:** Limpar cache/usar modo incógnito

## 🆘 Troubleshooting

### Se o erro persistir:

1. **Limpar cache do navegador**
2. **Testar em modo incógnito**
3. **Verificar DNS com:** `nslookup institutoecovitta.org`
4. **Regenerar certificado SSL** no Netlify
5. **Aguardar propagação completa do DNS**

### Ferramentas de Verificação:

- [SSL Labs Test](https://www.ssllabs.com/ssltest/)
- [DNS Checker](https://dnschecker.org/)
- [What's My DNS](https://www.whatsmydns.net/)

## 📞 Suporte

Se o problema persistir após 48 horas:
1. Verificar configurações DNS no provedor do domínio
2. Contatar suporte do Netlify
3. Considerar usar Cloudflare como proxy DNS

---

**Status:** Configurações de código implementadas ✅  
**Próximo passo:** Configurar domínio no Netlify Dashboard