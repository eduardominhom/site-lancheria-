document.addEventListener("DOMContentLoaded", function() {
    
    // Encontra o formulário de pedido na página
    const formPedido = document.getElementById('form-pedido');

    // Se o formulário não existir nesta página, o script não faz mais nada.
    if (!formPedido) {
        return; 
    }
    
    console.log("Script de pedido iniciado. Formulário encontrado.");

    formPedido.addEventListener('submit', function(event) {
        // Previne que a página recarregue ao clicar no botão
        event.preventDefault();
        console.log("Botão 'Finalizar Pedido' clicado.");

        // --- DADOS PARA O QR CODE ---
        // Em um aplicativo real, aqui você calcularia o total e geraria uma chave PIX única.
        // Para o nosso projeto, usaremos um valor de exemplo fixo.
        const chavePixExemplo = "00020126580014br.gov.bcb.pix0136123e4567-e12b-12d1-a456-4266554400005204000053039865802BR5913NOME DO RECEBEDOR6008CIDADE62070503***6304ABCD";
        console.log("Chave PIX de exemplo definida.");

        // --- MONTAGEM DO QR CODE USANDO A API ---

        const qrcodeContainer = document.getElementById('qrcode');
        // Limpa qualquer QR Code que já estivesse ali
        qrcodeContainer.innerHTML = "";
        console.log("Container do QR Code limpo.");

        // Monta a URL da API com os dados da nossa chave PIX
        const tamanho = "200x200";
        const dados = encodeURIComponent(chavePixExemplo); // Garante que o texto seja seguro para uma URL
        const apiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${tamanho}&data=${dados}`;
        console.log("URL da API gerada:", apiUrl);

        // Cria um elemento de imagem no HTML
        const qrCodeImage = document.createElement('img');
        
        // Define a fonte (src) da imagem para ser a URL da API.
        // O navegador vai chamar essa URL e receber a imagem do QR Code como resposta.
        qrCodeImage.src = apiUrl;
        qrCodeImage.alt = "QR Code para Pagamento PIX";
        
        // Adiciona a imagem criada dentro da div 'qrcode' do seu modal
        qrcodeContainer.appendChild(qrCodeImage);
        console.log("Imagem do QR Code adicionada ao modal.");

        // --- EXIBIÇÃO DO MODAL ---
        
        // Pega a referência do modal do Bootstrap
        const confirmacaoModal = new bootstrap.Modal(document.getElementById('confirmacaoModal'));
        
        // Exibe o modal na tela
        confirmacaoModal.show();
        console.log("Modal de confirmação exibido.");
    });
});