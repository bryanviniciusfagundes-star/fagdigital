# Landing pages LATAM

Herrería, Tapicería e Electricidad usam o mesmo gerador de HTML estático. Cada oferta tem identidade, conteúdo e configuração próprios.

```sh
node build.mjs
python3 -m http.server 8000 --directory dist
```

A raiz mostra o índice de revisão. As páginas principais ficam em `/herreria/`, `/tapiceria/` e `/electricidad/`. Cada pasta também contém `oferta-pro/`, `pro-especial/`, `oferta-combo/`, `combo-especial/` e `gracias/`.

## Hospedagem estática

Use esta pasta como diretório raiz do projeto, `node build.mjs` como comando de build e `dist` como diretório publicado. Todos os caminhos geram arquivos HTML e funcionam sem redirecionamento para uma SPA.

## Configuração por oferta

Edite o objeto `release` em `config.mjs`. Aceita estes campos.

| Campo | Conteúdo |
| --- | --- |
| `basic`, `complete` | URLs HTTPS dos dois checkouts Hotmart |
| `basicFeatures`, `completeFeatures` | Listas em espanhol com a entrega real de cada plano |
| `completeQuantity` | Quantidade confirmada com unidade, por exemplo `4.000 proyectos` |
| `bonusesConfirmed` | Exibe a lista de bônus do briefing quando os arquivos estão incluídos |
| `photo`, `demo` | URLs HTTPS de imagem autorizada e demonstração |
| `testimonials` | Registros com `name`, `quote` e `approved: true` |
| `pixel` | ID numérico do Pixel Meta |
| `promotionEnd` | Prazo real ISO 8601 com fuso, como `2027-01-17T23:59:00-06:00` |
| `checkouts` | URLs de reserva, indexadas pelo slug de cada etapa pós-compra |
| `widgetEnabled` | Ative depois de cadastrar e validar o funil na Hotmart |
| `members`, `support` | URL da área de membros e e-mail de atendimento |
| `published` | Permite indexar a landing principal. As etapas pós-compra ficam fora do índice |

Confira a compra no México com IVA no checkout e verifique o valor final. Configure na Hotmart os quatro preços do funil, associe as URLs publicadas e teste aceitação, recusa, recuperação do checkout e entrega. O Pixel envia PageView e dispara InitiateCheckout ao abrir checkout da landing. O evento Purchase é da Hotmart. As páginas pós-compra não interpretam a visita como confirmação de pagamento.
