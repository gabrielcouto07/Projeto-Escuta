import { useEffect } from 'react';

// A saída rápida nunca pode parar numa pergunta do navegador
let saidaLiberada = false;
export function liberarSaida() {
  saidaLiberada = true;
}

// Pede confirmação do navegador antes de fechar ou recarregar a aba
export function useAvisoAoSair(ativo) {
  useEffect(() => {
    if (!ativo) return undefined;
    function aoSair(evento) {
      if (saidaLiberada) return;
      evento.preventDefault();
      evento.returnValue = '';
    }
    window.addEventListener('beforeunload', aoSair);
    return () => window.removeEventListener('beforeunload', aoSair);
  }, [ativo]);
}
