# Cleiton Pinheiro - Portfólio

Bem-vindo ao meu portfólio online! Sou **Cleiton Pinheiro**, um desenvolvedor em transição da área de infraestrutura de TI para o desenvolvimento de software. Este portfólio destaca minhas **habilidades**, **projetos** e formas de **contato**.

---

## 🚀 Tecnologias Usadas

Este portfólio foi desenvolvido utilizando as seguintes tecnologias:

- **HTML5**: Estruturação das páginas.
- **CSS3**: Estilização e layout responsivo.
- **JavaScript**: Para interatividade, filtros de projetos e suporte a português, inglês e espanhol.
- **Font Awesome**: Ícones sociais e de habilidades.
- **Netlify Functions e Nodemailer**: Envio do formulário de contato por email.

---

## 📋 Funcionalidades

O portfólio conta com as seguintes funcionalidades:

- **Página Inicial**: Apresentação do meu nome e ocupação com animação de texto.
- **Seção "Sobre Mim"**: Breve descrição da minha carreira e interesses.
- **Seção de Habilidades**: Apresenta as tecnologias utilizadas em projetos.
- **Seção de Projetos**: Destaca projetos selecionados, com descrição, tecnologias e link para o GitHub.
- **Seção de Contato**: Links para entrar em contato comigo por **email**, **LinkedIn** e **WhatsApp**.
- **Formulário de contato**: Envia mensagens por uma função serverless.

## Configuração do email

Configure estas variáveis no ambiente de deploy da Netlify (ou em um arquivo `.env` local):

- `SMTP_HOST`: servidor SMTP.
- `SMTP_PORT`: porta SMTP (normalmente `465` ou `587`).
- `SMTP_USER`: usuário/endereço de email SMTP.
- `SMTP_PASS`: senha ou senha de aplicativo SMTP.
- `CONTACT_EMAIL`: destinatário das mensagens; opcional, usa o email de contato do portfólio por padrão.

Sem as credenciais SMTP, o formulário informa que o serviço está indisponível e não confirma o envio.

---

## ⚙️ Como rodar o projeto

1. Clone o repositório e entre na pasta.
2. Instale as dependências com `npm ci`.
3. Copie `.env.example` para `.env` e configure as credenciais SMTP para habilitar o formulário.
4. Inicie o servidor local com `npm start` e abra `http://localhost:3000`.
5. Execute `npm test` para verificar o envio do formulário.

O deploy está configurado para Netlify. Defina as mesmas variáveis SMTP nas configurações de ambiente do site.

## 💡 Como Contribuir
Se você gostaria de sugerir melhorias, corrigir bugs ou contribuir de alguma forma, sinta-se à vontade para:

1. Fazer um **fork** deste repositório.<br>
2. Criar uma **branch** com sua feature ou correção.<br>
3. **Commitar** suas alterações.
<br>
4 **Submeter um Pull Request.**
<br>
Caso encontre algum bug ou tenha sugestões, você pode abrir uma issue.

🔗 Links Importantes
- **GitHub:** Cleiton Pinheiro no GitHub[<img src="https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg" width="40" height="40">](https://github.com/cleitonvpinheiro)<br>
- **LinkedIn:** Cleiton Pinheiro no LinkedIn [<img src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_%282019%29.svg" width="40" height="40">](https://www.linkedin.com/in/cleiton-vicente-pinheiro/)<br>
- **WhatsApp:** Fale comigo no WhatsApp[<img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" width="40" height="40">](https://wa.me/5541998412058)<br><br>
✨ Obrigado por visitar meu portfólio! ✨