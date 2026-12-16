# Beatriz Alcaças — Psicologia Clínica (CRP 06/223068)

Versão Next.js 15 + TypeScript + Tailwind CSS v4 fiel ao design editorial e interativo aprovado.

## Como rodar

1. Instale as dependências:
```bash
npm install
```

2. Coloque a foto da Beatriz em:
```text
public/beatriz.jpg
```

3. Ajuste o número do WhatsApp em `src/data/siteData.ts` (`WHATSAPP_NUMBER`) e a URL definitiva em `SITE_URL`.

4. Para carregar avaliações reais do Google, crie uma chave no Google Cloud, habilite a Places API (New) e obtenha o Place ID do perfil. Configure no arquivo local `.env.local`:
```text
GOOGLE_PLACES_API_KEY=sua_chave
GOOGLE_PLACE_ID=seu_place_id
```
Não use o prefixo `NEXT_PUBLIC_` na chave e não a compartilhe nem a envie ao repositório. A rota busca as avaliações ao vivo, sem cache; o Google pode retornar até cinco avaliações por consulta. Consulte as [regras do Places API](https://developers.google.com/maps/documentation/places/web-service/policies) e os [preços atuais](https://developers.google.com/maps/billing-and-pricing/pricing) antes de habilitar a integração.

5. Rode o servidor local:
```bash
npm run dev
```
