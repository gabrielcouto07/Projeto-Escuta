import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { INSTITUICAO } from '../config';
import Marca from './Marca';

export default function Cabecalho() {
  const { pathname } = useLocation();
  const denunciando = pathname.startsWith('/denuncia');
  const [rolou, setRolou] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  const cabecalho = useRef(null);

  // Sombra discreta quando a página rola por baixo do cabeçalho fixo
  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > 8);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  // Menu do celular fecha com Esc ou com um toque fora dele
  useEffect(() => {
    if (!menuAberto) return undefined;
    const aoTeclar = (evento) => evento.key === 'Escape' && setMenuAberto(false);
    const aoTocar = (evento) => {
      if (!cabecalho.current?.contains(evento.target)) setMenuAberto(false);
    };
    window.addEventListener('keydown', aoTeclar);
    window.addEventListener('pointerdown', aoTocar);
    return () => {
      window.removeEventListener('keydown', aoTeclar);
      window.removeEventListener('pointerdown', aoTocar);
    };
  }, [menuAberto]);

  return (
    <header ref={cabecalho} className={rolou ? 'cabecalho rolou' : 'cabecalho'}>
      <div className="cabecalho-interno">
        <Marca subtitulo={INSTITUICAO} />
        <button
          type="button"
          className="botao-menu"
          aria-expanded={menuAberto}
          aria-controls="nav-principal"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          <span aria-hidden="true" className="menu-linhas" />
          Menu
        </button>
        <nav
          id="nav-principal"
          aria-label="Principal"
          className={menuAberto ? 'nav-principal aberto' : 'nav-principal'}
          onClick={() => setMenuAberto(false)}
        >
          <NavLink to="/como-funciona">Como funciona</NavLink>
          <NavLink to="/acompanhar">Acompanhar</NavLink>
          <NavLink to="/transparencia">Transparência</NavLink>
          {!denunciando && (
            <Link to="/denunciar" className="botao botao-primario botao-pequeno">
              Fazer denúncia
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
