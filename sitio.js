// Sitio de Tesifox Games: idioma (inglés en el HTML; español y portugués aquí) y dirección del juego.
(function () {
  // Dirección del sitio de Mosaic Isles: un solo lugar para cambiarla.
  var MOSAIC_ISLES = 'https://mosaicisles.com/';

  var TEXTOS = {
    es: {
      titulo: 'Tesifox Games — Juegos hechos con cuidado',
      saltar: 'Ir al contenido',
      ceja: 'Estudio independiente de videojuegos',
      h1: 'Juegos hechos con cuidado.',
      bajada: 'Tesifox Games es un estudio pequeño que hace juegos para disfrutar a tu ritmo. El primero, Mosaic Isles, es un puzzle de bloques sin anuncios y sin registro.',
      verJuegos: 'Ver nuestros juegos',
      altTesi: 'Tesi, el zorrito de Tesifox Games',
      juegosT: 'Nuestros juegos',
      j1estado: 'Ya se puede jugar en la web',
      j1x: 'Encaja las teselas, limpia líneas y libera 20 islas con Tesi. 300 niveles de aventura, un torneo nuevo cada día, ligas semanales y 13 fiestas al año. Sin anuncios.',
      j1plat: 'Navegador · Android y Steam, próximamente',
      j1jugar: 'Jugar en el navegador',
      j1sitio: 'Sitio del juego',
      j2estado: 'En el taller',
      j2t: 'El próximo',
      j2x: 'Ya estamos bocetando lo que viene después de Mosaic Isles. Aparecerá primero aquí.',
      tesiT: '¿Quién es Tesi?',
      tesiX: 'Tesi es el zorrito de nuestro logo: hace mosaicos y protagoniza Mosaic Isles. El estudio lleva su nombre, y seguirá apareciendo en lo que hagamos.',
      contactoT: 'Contacto',
      contactoX: 'Prensa, negocios y todo lo demás:',
      contactoS: 'Ayuda con un juego:',
      contactoR: 'Síguenos:',
      pieNota: 'Este sitio no usa cookies ni analítica.',
    },
    pt: {
      titulo: 'Tesifox Games — Jogos feitos com cuidado',
      saltar: 'Ir para o conteúdo',
      ceja: 'Estúdio independente de jogos',
      h1: 'Jogos feitos com cuidado.',
      bajada: 'A Tesifox Games é um estúdio pequeno que faz jogos para curtir no seu ritmo. O primeiro, Mosaic Isles, é um quebra-cabeça de blocos sem anúncios e sem cadastro.',
      verJuegos: 'Ver nossos jogos',
      altTesi: 'Tesi, a raposa da Tesifox Games',
      juegosT: 'Nossos jogos',
      j1estado: 'Já dá para jogar na web',
      j1x: 'Encaixe os azulejos, limpe linhas e liberte 20 ilhas com Tesi. 300 níveis de aventura, um torneio novo todo dia, ligas semanais e 13 festas por ano. Sem anúncios.',
      j1plat: 'Navegador · Android e Steam em breve',
      j1jugar: 'Jogar no navegador',
      j1sitio: 'Site do jogo',
      j2estado: 'Na oficina',
      j2t: 'O próximo',
      j2x: 'Já estamos rascunhando o que vem depois de Mosaic Isles. Vai aparecer aqui primeiro.',
      tesiT: 'Quem é Tesi?',
      tesiX: 'Tesi é a raposa do nosso logo: mosaicista e protagonista de Mosaic Isles. O estúdio leva o seu nome, e Tesi vai continuar aparecendo no que fizermos.',
      contactoT: 'Contato',
      contactoX: 'Imprensa, negócios e todo o resto:',
      contactoS: 'Ajuda com um jogo:',
      contactoR: 'Siga-nos:',
      pieNota: 'Este site não usa cookies nem análise de dados.',
    },
  };
  var IDIOMAS = ['en', 'es', 'pt'];
  var CLAVE = 'tesifox-idioma';

  var ingles = { titulo: document.title };
  document.querySelectorAll('[data-t]').forEach(function (e) { ingles[e.dataset.t] = e.textContent; });
  document.querySelectorAll('[data-alt]').forEach(function (e) { ingles[e.dataset.alt] = e.alt; });
  TEXTOS.en = ingles;

  document.querySelectorAll('a[data-juego]').forEach(function (e) { e.href = MOSAIC_ISLES + e.dataset.juego; });

  function elegido() {
    var q = new URLSearchParams(location.search).get('lang');
    var guardado = null;
    try { guardado = localStorage.getItem(CLAVE); } catch (e) { /* sin almacenamiento */ }
    var deNavegador = (navigator.languages || [navigator.language || 'en']).map(function (l) { return String(l).slice(0, 2).toLowerCase(); });
    var candidatos = [q, guardado].concat(deNavegador);
    for (var i = 0; i < candidatos.length; i++) if (IDIOMAS.indexOf(candidatos[i]) >= 0) return candidatos[i];
    return 'en';
  }

  function poner(idioma) {
    var t = TEXTOS[idioma];
    document.documentElement.lang = idioma;
    document.title = t.titulo;
    document.querySelectorAll('[data-t]').forEach(function (e) { if (t[e.dataset.t]) e.textContent = t[e.dataset.t]; });
    document.querySelectorAll('[data-alt]').forEach(function (e) { if (t[e.dataset.alt]) e.alt = t[e.dataset.alt]; });
    document.querySelectorAll('[data-idioma]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.idioma === idioma)); });
  }

  document.querySelectorAll('[data-idioma]').forEach(function (b) {
    b.addEventListener('click', function () {
      try { localStorage.setItem(CLAVE, b.dataset.idioma); } catch (e) { /* sin almacenamiento */ }
      poner(b.dataset.idioma);
    });
  });
  poner(elegido());
})();
