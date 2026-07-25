/**
 * SCRIPT DE CORREÇÃO DE IMAGENS
 * Instituto EcoVitta - Fix para imagens não carregadas
 * 
 * Este script força o recarregamento de todas as imagens
 * e adiciona fallbacks para casos de erro
 */

(function() {
    'use strict';
    
    console.log('🔧 Iniciando correção de imagens...');
    
    // Função para forçar recarregamento de imagem
    function forceImageReload(img) {
        const originalSrc = img.src;
        const timestamp = new Date().getTime();
        
        // Adiciona timestamp para evitar cache
        const separator = originalSrc.includes('?') ? '&' : '?';
        const newSrc = originalSrc + separator + 'v=' + timestamp;
        
        console.log('🔄 Recarregando:', originalSrc);
        
        // Cria nova imagem para testar carregamento
        const testImg = new Image();
        
        testImg.onload = function() {
            console.log('✅ Imagem carregada:', originalSrc);
            img.src = newSrc;
        };
        
        testImg.onerror = function() {
            console.error('❌ Erro ao carregar:', originalSrc);
            
            // Fallback: tenta carregar sem cache
            img.src = originalSrc.split('?')[0];
            
            // Se ainda falhar, adiciona classe de erro
            setTimeout(() => {
                if (img.naturalWidth === 0) {
                    img.classList.add('image-error');
                    console.error('💥 Imagem definitivamente quebrada:', originalSrc);
                }
            }, 2000);
        };
        
        testImg.src = newSrc;
    }
    
    // Função para verificar e corrigir todas as imagens
    function fixAllImages() {
        const images = document.querySelectorAll('img');
        console.log(`🖼️ Encontradas ${images.length} imagens`);
        
        images.forEach((img, index) => {
            // Verifica se a imagem não carregou
            if (img.complete && img.naturalWidth === 0) {
                console.warn(`⚠️ Imagem ${index + 1} não carregou:`, img.src);
                forceImageReload(img);
            } else if (!img.complete) {
                // Aguarda o carregamento
                img.onload = function() {
                    console.log(`✅ Imagem ${index + 1} carregada:`, img.src);
                };
                
                img.onerror = function() {
                    console.error(`❌ Erro na imagem ${index + 1}:`, img.src);
                    forceImageReload(img);
                };
            } else {
                console.log(`✅ Imagem ${index + 1} OK:`, img.src);
            }
        });
    }
    
    // Adiciona CSS para imagens com erro
    function addErrorStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .image-error {
                border: 2px dashed #ff6b6b !important;
                background: #ffe0e0 !important;
                position: relative !important;
            }
            
            .image-error::after {
                content: '❌ Imagem não carregou' !important;
                position: absolute !important;
                top: 50% !important;
                left: 50% !important;
                transform: translate(-50%, -50%) !important;
                background: rgba(255, 107, 107, 0.9) !important;
                color: white !important;
                padding: 5px 10px !important;
                border-radius: 4px !important;
                font-size: 12px !important;
                font-weight: bold !important;
                z-index: 1000 !important;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Executa quando DOM estiver pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            addErrorStyles();
            fixAllImages();
        });
    } else {
        addErrorStyles();
        fixAllImages();
    }
    
    // Executa novamente após 3 segundos para pegar imagens lazy-loaded
    setTimeout(() => {
        console.log('🔄 Verificação adicional de imagens...');
        fixAllImages();
    }, 3000);
    
    // Adiciona botão de debug (apenas em desenvolvimento)
    if (window.location.hostname === 'localhost' || window.location.hostname.includes('127.0.0.1')) {
        const debugBtn = document.createElement('button');
        debugBtn.textContent = '🔧 Debug Imagens';
        debugBtn.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            z-index: 9999;
            background: #ff6b6b;
            color: white;
            border: none;
            padding: 10px;
            border-radius: 5px;
            cursor: pointer;
            font-weight: bold;
        `;
        
        debugBtn.onclick = function() {
            console.clear();
            console.log('🔧 DEBUG: Forçando recarregamento de todas as imagens...');
            fixAllImages();
        };
        
        document.body.appendChild(debugBtn);
    }
    
    console.log('✅ Script de correção de imagens carregado!');
})();