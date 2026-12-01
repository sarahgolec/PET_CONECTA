
/* =====================================================
   PETCONECTA — JAVASCRIPT PRINCIPAL
   ===================================================== */

   const $ = (selector, root = document) =>
    root.querySelector(selector);
  
  const $$ = (selector, root = document) =>
    [...root.querySelectorAll(selector)];
  
  const STORAGE = {
    user: 'pc_usuario',
    pet: 'pc_pet',
    bookings: 'pc_agendamentos',
    users: 'pc_contas',
    font: 'pc_fonte',
    contrast: 'pc_contraste'
  };
  
  /* ARMAZENAMENTO */
  
  function read(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : JSON.parse(value);
    } catch {
      return fallback;
    }
  }
  
  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Não foi possível salvar os dados:', error);
    }
  }
  
  function removeStorage(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Não foi possível limpar os dados:', error);
    }
  }
  
  function getValue(form, name) {
    return form.elements.namedItem(name)?.value?.trim() ?? '';
  }
  
  /* CONFIGURAÇÃO DA PÁGINA */
  
  const page = document.body.dataset.page || 'inicio';
  
  const inPages = location.pathname.includes('/pages/');
  
  const root = inPages ? '../' : '';
  
  const pageRoot = inPages ? '' : 'pages/';
  
  /* LOGOTIPO */
  
  const pawLogo = `
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="M24 25c-5.7 0-13 7.1-13 12.1 0 4.1 4.3 5.9 8.1 4.1 3.1-1.5 6.7-1.5 9.8 0 3.8 1.8 8.1 0 8.1-4.1C37 32.1 29.7 25 24 25Z" fill="currentColor"/>
    <ellipse cx="10.5" cy="19" rx="4.7" ry="6.2" transform="rotate(-25 10.5 19)" fill="currentColor"/>
    <ellipse cx="21" cy="12" rx="4.7" ry="6.2" transform="rotate(-7 21 12)" fill="currentColor"/>
    <ellipse cx="32" cy="13" rx="4.7" ry="6.2" transform="rotate(12 32 13)" fill="currentColor"/>
    <ellipse cx="40" cy="21" rx="4.7" ry="6.2" transform="rotate(27 40 21)" fill="currentColor"/>
  </svg>
  `;
  
  const brandMarkup =
    `<span class="brand-mark">${pawLogo}</span>PetConecta`;
  
  const menuMarkup = page === 'inicio'
    ? `<svg viewBox="0 0 24 24" aria-hidden="true">
         <path d="M4 7h16M4 12h16M4 17h16"
         fill="none" stroke="currentColor"
         stroke-width="1.8" stroke-linecap="round"/>
       </svg>`
    : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
  
  /* CABEÇALHO */
  
  const header = `
  <a class="skip-link" href="#conteudo">
    Pular para o conteúdo
  </a>
  
  <header class="site-header">
    <div class="container header-inner">
  
      <a class="brand" href="${root}index.html">
        ${brandMarkup}
      </a>
  
      <button
        class="icon-btn menu-toggle"
        type="button"
        aria-label="Abrir menu"
        aria-expanded="false">
        ${menuMarkup}
      </button>
  
      <nav class="main-nav" aria-label="Navegação principal">
        <a href="${root}index.html" data-nav="inicio">Início</a>
        <a href="${pageRoot}servicos.html" data-nav="servicos">Serviços</a>
        <a href="${pageRoot}produtos.html" data-nav="produtos">Loja</a>
        <a href="${pageRoot}meus-agendamentos.html">Meus agendamentos</a>
        <a href="${pageRoot}historico-compras.html">Minhas compras</a>
        <a href="${pageRoot}meus-agendamentos.html#pagamentos">Pagamento</a>
        <a href="${root}index.html#como-funciona">Como funciona</a>
        <a href="${pageRoot}seguranca.html" data-nav="seguranca">Segurança</a>
      </nav>
  
      <div class="header-actions">
        <a class="login-link" href="${pageRoot}login.html">Entrar</a>
        <a class="btn btn-primary" href="${pageRoot}cadastro.html">
          Criar conta
        </a>
      </div>
  
    </div>
  </header>
  `;
  
  /* RODAPÉ E ACESSIBILIDADE */
  
  const footer = `
  <footer class="site-footer">
    <div class="container">
  
      <div class="footer-grid">
  
        <div class="footer-about">
          <a class="brand" href="${root}index.html">
            ${brandMarkup}
          </a>
  
          <p>
            Mais praticidade para cuidar de quem faz parte da sua família.
          </p>
        </div>
  
        <div class="footer-col">
          <strong>Explore</strong>
          <a href="${pageRoot}servicos.html">Serviços</a>
          <a href="${pageRoot}busca.html">Encontrar profissional</a>
          <a href="${pageRoot}agendamento.html">Agendar cuidado</a>
          <a href="${pageRoot}produtos.html">Comprar produtos</a>
        </div>
  
        <div class="footer-col">
          <strong>Minha conta</strong>
          <a href="${pageRoot}perfil.html">Meu perfil</a>
          <a href="${pageRoot}perfil-pet.html">Meu pet</a>
          <a href="${pageRoot}meus-agendamentos.html">Agendamentos</a>
        </div>
  
        <div class="footer-col">
          <strong>Institucional</strong>
          <a href="${pageRoot}seguranca.html">Segurança</a>
          <a href="${pageRoot}privacidade.html">Política de privacidade</a>
          <a href="${pageRoot}privacidade.html#contato">Contato</a>
        </div>
  
      </div>
  
      <div class="footer-bottom">
        <span>© 2026 PetConecta. Cuidado que conecta.</span>
        <span>Feito para aproximar você do melhor cuidado.</span>
      </div>
  
    </div>
  </footer>
  
  <div class="accessibility">
  
    <div class="accessibility-panel" id="access-panel">
  
      <strong>Recursos de acessibilidade</strong>
  
      <button type="button" data-access="increase">
        Aumentar tamanho do texto +
      </button>
  
      <button type="button" data-access="decrease">
        Diminuir tamanho do texto −
      </button>
  
      <button type="button" data-access="contrast">
        Alto contraste
      </button>
  
      <button type="button" data-access="reset">
        Restaurar aparência
      </button>
  
      <p class="muted">
        Para Libras, utilize o botão oficial do VLibras.
      </p>
  
    </div>
  
    <button
      class="accessibility-toggle"
      type="button"
      aria-expanded="false"
      aria-label="Abrir recursos de acessibilidade"
      aria-controls="access-panel">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="4" r="2.1"></circle>
        <path d="M5 8.2c2.2 1.3 4.5 2 7 2s4.8-.7 7-2M12 10.2v5.2M12 15.4l-4 4.6M12 15.4l4 4.6"></path>
      </svg>
    </button>
  
  </div>
  
  <div vw class="enabled">
    <div vw-access-button class="active"></div>
    <div vw-plugin-wrapper>
      <div class="vw-plugin-top-wrapper"></div>
    </div>
  </div>
  `;
  
  /* INSERIR CABEÇALHO E RODAPÉ */
  
  $('#site-header')?.insertAdjacentHTML('afterbegin', header);
  
  $('#site-footer')?.insertAdjacentHTML('afterbegin', footer);
  
  /* VLibras */
  
  if ($('#site-footer') && !document.querySelector('script[data-vlibras]')) {
    const vlibrasScript = document.createElement('script');
  
    vlibrasScript.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';
    vlibrasScript.async = true;
    vlibrasScript.dataset.vlibras = 'true';
  
    document.body.appendChild(vlibrasScript);
  }
  
  /* MENU ATIVO */
  
  const activeNav =
    page === 'inicio'
      ? 'inicio'
      : ['servicos', 'busca', 'detalhe', 'profissional'].includes(page)
        ? 'servicos'
        : page === 'seguranca'
          ? 'seguranca'
          : '';
  
  $$('[data-nav]').forEach(link => {
    if (link.dataset.nav === activeNav) {
      link.classList.add('active');
    }
  });

  /* ANIMAÇÃO DAS FRASES DO HERO */

  const typewriter = $('.hero-typewriter');

  if (typewriter && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const phrases = (typewriter.dataset.phrases || '')
      .split('|')
      .filter(Boolean);

    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function runTypewriter() {
      if (!phrases.length) return;

      const phrase = phrases[phraseIndex];

      if (!deleting) {
        characterIndex += 1;
        typewriter.textContent = phrase.slice(0, characterIndex);

        if (characterIndex === phrase.length) {
          deleting = true;
          window.setTimeout(runTypewriter, 1800);
          return;
        }

        window.setTimeout(runTypewriter, 70);
        return;
      }

      characterIndex -= 1;
      typewriter.textContent = phrase.slice(0, characterIndex);

      if (characterIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        window.setTimeout(runTypewriter, 300);
        return;
      }

      window.setTimeout(runTypewriter, 38);
    }

    window.setTimeout(runTypewriter, 500);
  }

  /* CABEÇALHO AO ROLAR */

  const siteHeader = $('.site-header');

  function updateHeader() {
    siteHeader?.classList.toggle('scrolled', window.scrollY > 24);
  }

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
  
  /* =====================================================
     ACESSIBILIDADE
     ===================================================== */
  
  const accessPanel = $('#access-panel');
  const accessToggle = $('.accessibility-toggle');
  
  /* Abrir e fechar painel */
  
  accessToggle?.addEventListener('click', () => {
    if (!accessPanel) return;
  
    accessPanel.classList.toggle('open');
  
    accessToggle.setAttribute(
      'aria-expanded',
      accessPanel.classList.contains('open')
    );
  });
  
  /* Fechar com ESC */
  
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && accessPanel) {
      accessPanel.classList.remove('open');
  
      accessToggle?.setAttribute('aria-expanded', 'false');
    }
  });
  
  /* Aplicar tamanho da fonte */
  
  function applyFontSize() {
    let size = Number(read(STORAGE.font, 100));
  
    if (!Number.isFinite(size)) {
      size = 100;
    }
  
    size = Math.min(140, Math.max(90, size));
  
    document.documentElement.style.fontSize = size + '%';
    const factor = size / 100;
    $$('body, body *').forEach(element => {
      if (!element.dataset.accessBaseFont) {
        const computed = Number.parseFloat(getComputedStyle(element).fontSize);
        if (Number.isFinite(computed)) element.dataset.accessBaseFont = String(computed);
      }
      const base = Number(element.dataset.accessBaseFont);
      if (Number.isFinite(base)) element.style.fontSize = `${base * factor}px`;
    });
  }
  
  /* Aplicar alto contraste */
  
  function applyContrast(enabled) {
    document.body.classList.toggle('high-contrast', enabled);
  
    write(STORAGE.contrast, enabled);
  }
  
  /*
    IMPORTANTE:
    O alto contraste começa DESLIGADO por padrão.
    Só será ativado se o usuário tiver escolhido essa opção.
  */
  
  const savedContrast = read(STORAGE.contrast, false) === true;
  
  applyContrast(savedContrast);
  
  applyFontSize();
  
  /* Botões de acessibilidade */
  
  $$('[data-access]').forEach(button => {
  
    button.addEventListener('click', () => {
  
      const action = button.dataset.access;
  
      let size = Number(read(STORAGE.font, 100));
  
      if (!Number.isFinite(size)) {
        size = 100;
      }
  
      if (action === 'increase') {
        size = Math.min(140, size + 10);
  
        write(STORAGE.font, size);
  
        applyFontSize();
      }
  
      if (action === 'decrease') {
        size = Math.max(90, size - 10);
  
        write(STORAGE.font, size);
  
        applyFontSize();
      }
  
      if (action === 'contrast') {
        const currentlyEnabled =
          document.body.classList.contains('high-contrast');
  
        applyContrast(!currentlyEnabled);
      }
  
      if (action === 'reset') {
  
        /* Voltar tamanho normal */
  
        removeStorage(STORAGE.font);
  
        document.documentElement.style.fontSize = '100%';
  
        /* Desativar alto contraste */
  
        applyContrast(false);
  
        /* Remover outras opções visuais */
  
        document.body.classList.remove(
          'large-text',
          'extra-spacing',
          'highlight-links',
          'highlight-buttons',
          'reduce-motion'
        );
  
        /* Fechar painel */
  
        accessPanel?.classList.remove('open');
  
        accessToggle?.setAttribute('aria-expanded', 'false');
      }
  
    });
  
  });
  
  /* =====================================================
     CADASTRO
     ===================================================== */
  
  $('#form-cadastro')?.addEventListener('submit', event => {
  
    event.preventDefault();
  
    const form = event.currentTarget;
  
    const data = {
      nome: getValue(form, 'nome'),
      email: getValue(form, 'email').toLowerCase(),
      telefone: getValue(form, 'telefone')
    };
  
    const senha = form.elements.namedItem('senha')?.value ?? '';
  
    const contas = read(STORAGE.users, []);
  
    if (contas.some(conta => conta.email === data.email)) {
      alert('Este e-mail já está cadastrado neste navegador.');
      return;
    }
  
    if (senha.length < 8) {
      alert('A senha deve ter pelo menos 8 caracteres.');
      return;
    }
  
    contas.push({
      ...data,
      senha
    });
  
    write(STORAGE.users, contas);
    write(STORAGE.user, data);
  
    alert('Conta criada neste navegador!');
  
    location.href = 'perfil.html';
  
  });
  
  /* =====================================================
     LOGIN
     ===================================================== */
  
  $('#form-login')?.addEventListener('submit', event => {
  
    event.preventDefault();
  
    const form = event.currentTarget;
  
    const email = getValue(form, 'email').toLowerCase();
  
    const senha = form.elements.namedItem('senha')?.value ?? '';
  
    const contas = read(STORAGE.users, []);
  
    const conta = contas.find(item =>
      item.email === email && item.senha === senha
    );
  
    if (!conta) {
      alert('E-mail ou senha não conferem. Se ainda não tem conta, faça seu cadastro.');
      return;
    }
  
    const { senha: senhaSalva, ...userData } = conta;
  
    write(STORAGE.user, userData);
  
    location.href = 'perfil.html';
  
  });

  $('.auth-google-button')?.addEventListener('click', () => {
    const notice = $('#google-login-notice');
    if (!notice) return;
    notice.textContent = 'O acesso com Google ainda não está disponível neste protótipo. Entre com e-mail ou crie uma conta.';
    notice.hidden = false;
  });
  
  /* =====================================================
     PERFIL DO USUÁRIO
     ===================================================== */
  
  const pendingPhotos = {};
  
  const user = read(STORAGE.user, {
    nome: 'Amanda Silva',
    email: 'amanda@email.com',
    telefone: '(11) 98765-4321',
    endereco: 'Rua das Flores, 120'
  });
  
  if ($('#perfil-nome')) {
    $('#perfil-nome').textContent = user.nome || 'Seu perfil';
  }
  
  if ($('#preview-perfil') && user.foto) {
    $('#preview-perfil').src = user.foto;
  }
  
  ['nome', 'email', 'telefone', 'endereco'].forEach(key => {
  
    const element = $(`[name="${key}"]`);
  
    if (element && page === 'perfil') {
      element.value = user[key] || '';
    }
  
  });
  
  /* Restaurar perfil */
  
  $('#form-perfil')?.addEventListener('reset', () => {
  
    setTimeout(() => {
  
      const saved = read(STORAGE.user, {});
  
      delete pendingPhotos[STORAGE.user];
  
      if ($('#preview-perfil')) {
        $('#preview-perfil').src =
          saved.foto ||
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&h=160&fit=crop&crop=faces';
      }
  
      ['nome', 'email', 'telefone', 'endereco'].forEach(key => {
  
        const element = $(`[name="${key}"]`);
  
        if (element) {
          element.value = saved[key] || '';
        }
  
      });
  
    }, 0);
  
  });
  
  /* Salvar perfil */
  
  $('#form-perfil')?.addEventListener('submit', event => {
  
    event.preventDefault();
  
    const form = event.currentTarget;
  
    const updated = {
      nome: getValue(form, 'nome'),
      email: getValue(form, 'email'),
      telefone: getValue(form, 'telefone'),
      endereco: getValue(form, 'endereco'),
      foto:
        pendingPhotos[STORAGE.user] ||
        read(STORAGE.user, {}).foto ||
        ''
    };
  
    if (
      !updated.nome ||
      !/^\S+@\S+\.\S+$/.test(updated.email)
    ) {
      alert('Confira o nome e o e-mail.');
      return;
    }
  
    write(STORAGE.user, updated);
  
    delete pendingPhotos[STORAGE.user];
  
    if ($('#perfil-nome')) {
      $('#perfil-nome').textContent = updated.nome;
    }
  
    alert('Alterações salvas neste navegador.');
  
  });
  
  /* Foto do perfil */
  
  $('#foto-perfil')?.addEventListener('change', event => {
    previewImage(event, '#preview-perfil', STORAGE.user);
  });
  $('#foto-pet')?.addEventListener('change', event => {
    previewImage(event, '#preview-pet', STORAGE.pet);
  });
  
  /* =====================================================
     PERFIL DO PET
     ===================================================== */
  
  const pet = read(STORAGE.pet, {
    nome: 'Thor',
    especie: 'Cachorro',
    raca: 'Golden Retriever',
    idade: '3 anos',
    porte: 'Grande',
    observacoes: 'Sociável e brincalhão',
    saude: 'Vacinas em dia'
  });
  
  [
    'nome',
    'especie',
    'raca',
    'idade',
    'porte',
    'observacoes',
    'saude'
  ].forEach(key => {
  
    const element = $(`[name="pet_${key}"]`);
  
    if (element && page === 'perfil-pet') {
      element.value = pet[key] || '';
    }
  
  });
  
  if ($('#pet-nome')) {
    $('#pet-nome').textContent = pet.nome;
  }
  
  if ($('#preview-pet') && pet.foto) {
    $('#preview-pet').src = pet.foto;
  }
  
  /* Restaurar dados do pet */
  
  $('#form-pet')?.addEventListener('reset', () => {
  
    setTimeout(() => {
  
      const saved = read(STORAGE.pet, {});
  
      delete pendingPhotos[STORAGE.pet];
  
      if ($('#preview-pet')) {
        $('#preview-pet').src =
          saved.foto ||
          'https://images.unsplash.com/photo-1552053831-71594a27632d?w=180&h=180&fit=crop&crop=faces';
      }
  
      [
        'nome',
        'especie',
        'raca',
        'idade',
        'porte',
        'observacoes',
        'saude'
      ].forEach(key => {
  
        const element = $(`[name="pet_${key}"]`);
  
        if (element) {
          element.value = saved[key] || '';
        }
  
      });
  
    }, 0);
  
  });
  
  /* Salvar dados do pet */
  
  $('#form-pet')?.addEventListener('submit', event => {
  
    event.preventDefault();
  
    const form = event.currentTarget;
  
    const updated = {
      nome: getValue(form, 'pet_nome'),
      especie: getValue(form, 'pet_especie'),
      raca: getValue(form, 'pet_raca'),
      idade: getValue(form, 'pet_idade'),
      porte: getValue(form, 'pet_porte'),
      observacoes: getValue(form, 'pet_observacoes'),
      saude: getValue(form, 'pet_saude'),
      foto:
        pendingPhotos[STORAGE.pet] ||
        read(STORAGE.pet, {}).foto ||
        ''
    };
  
    if (!updated.nome) {
      alert('Informe o nome do pet.');
      return;
    }
  
    write(STORAGE.pet, updated);
  
    delete pendingPhotos[STORAGE.pet];
  
    if ($('#pet-nome')) {
      $('#pet-nome').textContent = updated.nome;
    }
  
    alert('Dados do pet salvos neste navegador.');
  
  });
  
  /* =====================================================
     PRÉ-VISUALIZAÇÃO DE FOTOS
     ===================================================== */
  
  function previewImage(event, selector, key) {
  
    const file = event.target.files?.[0];
  
    if (!file) return;
  
    if (!file.type.startsWith('image/')) {
      alert('Selecione um arquivo de imagem.');
      return;
    }
  
    if (file.size > 2 * 1024 * 1024) {
      alert('Escolha uma imagem de até 2 MB para salvar no navegador.');
      return;
    }
  
    const reader = new FileReader();
  
    reader.onload = () => {
  
      const img = $(selector);
  
      if (img) {
        img.src = reader.result;
      }
  
      pendingPhotos[key] = reader.result;
  
    };
  
    reader.readAsDataURL(file);
  
  }
  
  /* =====================================================
     BUSCA E FILTROS
     ===================================================== */
  
  const search = $('#busca-servico');
  
  const filter = $('#filtro-categoria');
  
  function filterCards() {
  
    const term = (search?.value || '').toLowerCase();
  
    const category = filter?.value || 'todos';
  
    let visible = 0;
  
    $$('[data-category]').forEach(card => {
  
      const matchText =
        card.textContent.toLowerCase().includes(term);
  
      const matchCategory =
        category === 'todos' ||
        card.dataset.category === category;
  
      card.hidden = !(matchText && matchCategory);
  
      if (!card.hidden) {
        visible++;
      }
  
    });
  
    const count = $('#resultado-contagem');
  
    if (count) {
      count.textContent = `${visible} opção(ões) encontrada(s)`;
    }
  
    const empty = $('#sem-resultados');
  
    if (empty) {
      empty.hidden = visible > 0;
    }
  
  }
  
  search?.addEventListener('input', filterCards);
  
  filter?.addEventListener('change', filterCards);

  const serviceDetails = {
    'banho-premium': {
      title: 'Banho e Tosa Premium',
      description: 'Higienização, secagem e finalização cuidadosa.',
      price: 'A partir de R$ 80,00',
      image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=1100&h=700&fit=crop',
      alt: 'Cachorro recebendo banho em ambiente profissional',
      includes: ['Banho com produtos específicos para pets', 'Secagem cuidadosa e escovação', 'Higiene das patas e limpeza externa das orelhas', 'Finalização e orientação ao tutor']
    },
    'consulta-veterinaria': {
      title: 'Consulta veterinária',
      description: 'Acompanhamento preventivo e avaliação clínica.',
      price: 'A partir de R$ 120,00',
      image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=1100&h=700&fit=crop',
      alt: 'Veterinária examinando um cachorro',
      includes: ['Avaliação clínica geral', 'Orientação sobre cuidados preventivos', 'Recomendações para o acompanhamento do pet']
    },
    hospedagem: {
      title: 'Hospedagem acolhedora',
      description: 'Um ambiente preparado para uma estadia tranquila.',
      price: 'A partir de R$ 95,00',
      image: 'https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?w=1100&h=700&fit=crop',
      alt: 'Cachorro descansando em hospedagem',
      includes: ['Ambiente preparado para pets', 'Acompanhamento durante a estadia', 'Rotina de alimentação informada pelo tutor']
    },
    'banho-essencial': {
      title: 'Banho essencial',
      description: 'Cuidado gentil para a rotina do seu pet.',
      price: 'A partir de R$ 55,00',
      image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=1100&h=700&fit=crop',
      alt: 'Cachorro recebendo banho',
      includes: ['Banho e secagem', 'Produtos adequados para pets', 'Orientações básicas de cuidado']
    },
    'consulta-felinos': {
      title: 'Consulta para felinos',
      description: 'Atendimento pensado para o conforto dos gatos.',
      price: 'A partir de R$ 130,00',
      image: 'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?w=1100&h=700&fit=crop',
      alt: 'Gato em consulta veterinária',
      includes: ['Avaliação clínica do gato', 'Orientação sobre prevenção e bem-estar', 'Recomendações para acompanhamento']
    },
    'day-care': {
      title: 'Day care',
      description: 'Atividades e companhia durante o dia.',
      price: 'A partir de R$ 70,00',
      image: 'https://images.unsplash.com/photo-1551717743-49959800b1f6?w=1100&h=700&fit=crop',
      alt: 'Cachorro em área externa',
      includes: ['Atividades e socialização supervisionadas', 'Pausas para descanso', 'Acompanhamento durante o período']
    }
  };

  const serviceId = new URLSearchParams(location.search).get('servico');
  const selectedService = serviceDetails[serviceId] || serviceDetails['banho-premium'];
  const detailTitle = $('#detalhe-servico-titulo');
  const detailDescription = $('#detalhe-servico-descricao');
  const detailPrice = $('#detalhe-servico-preco');
  const detailImage = $('#detalhe-servico-imagem');
  const detailIncludes = $('#detalhe-servico-incluso');
  const detailBookingLink = $('#detalhe-servico-agendar');

  if (detailTitle && detailDescription && detailPrice && detailImage && detailIncludes) {
    detailTitle.textContent = selectedService.title;
    detailDescription.textContent = selectedService.description;
    detailPrice.textContent = selectedService.price;
    detailImage.src = selectedService.image;
    detailImage.alt = selectedService.alt;
    detailIncludes.replaceChildren(
      ...selectedService.includes.map(item => {
        const listItem = document.createElement('li');
        listItem.textContent = item;
        return listItem;
      })
    );
    if (detailBookingLink && serviceId && serviceDetails[serviceId]) {
      detailBookingLink.href = `agendamento.html?servico=${encodeURIComponent(serviceId)}`;
    }
  }
  
  /* =====================================================
     AGENDAMENTO
     ===================================================== */
  
  let selectedDate = '';
  
  let selectedTime = '';

  const calendar = $('.calendar');
  if (calendar) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let offset = 1; offset <= 7; offset += 1) {
      const date = new Date(today);
      date.setDate(today.getDate() + offset);

      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.date = [
        String(date.getDate()).padStart(2, '0'),
        String(date.getMonth() + 1).padStart(2, '0'),
        date.getFullYear()
      ].join('/');
      button.textContent = String(date.getDate()).padStart(2, '0');
      button.setAttribute(
        'aria-label',
        date.toLocaleDateString('pt-BR', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        })
      );
      calendar.append(button);
    }

    const requestedService = new URLSearchParams(location.search).get('servico');
    const serviceSelect = $('#servico');
    const bookingImage = $('#agendamento-service-image');
    const requestedServiceDetails = serviceDetails[requestedService];
    if (requestedServiceDetails && serviceSelect) {
      const option = [...serviceSelect.options].find(
        item => item.value === requestedServiceDetails.title
      );
      if (option) serviceSelect.value = requestedServiceDetails.title;
    }

    function updateBookingImage() {
      if (!serviceSelect || !bookingImage) return;
      const details = Object.values(serviceDetails).find(
        item => item.title === serviceSelect.value
      );
      if (!details) return;
      bookingImage.src = details.image;
      bookingImage.alt = details.alt;
    }

    updateBookingImage();
    serviceSelect?.addEventListener('change', updateBookingImage);
  }
  
  $$('[data-date]').forEach(button => {
  
    button.addEventListener('click', () => {
  
      $$('[data-date]').forEach(item => {
        item.classList.remove('selected');
      });
  
      button.classList.add('selected');
  
      selectedDate = button.dataset.date;
  
    });
  
  });
  
  $$('[data-time]').forEach(button => {
  
    button.addEventListener('click', () => {
  
      $$('[data-time]').forEach(item => {
        item.classList.remove('selected');
      });
  
      button.classList.add('selected');
  
      selectedTime = button.dataset.time;
  
    });
  
  });
  
  /* Salvar agendamento */
  
  $('#form-agendamento')?.addEventListener('submit', event => {
  
    event.preventDefault();
  
    if (!selectedDate || !selectedTime) {
      alert('Escolha uma data e um horário.');
      return;
    }
  
    const form = event.currentTarget;
  
    const list = read(STORAGE.bookings, []);
  
    list.push({
      id: Date.now(),
      servico: getValue(form, 'servico'),
      pet: getValue(form, 'pet') || pet.nome,
      data: selectedDate,
      horario: selectedTime,
      status: 'Próximo'
    });
  
    write(STORAGE.bookings, list);
  
    alert('Agendamento registrado neste navegador.');
  
    location.href = 'meus-agendamentos.html';
  
  });
  
  /* =====================================================
     LISTA DE AGENDAMENTOS
     ===================================================== */
  
  const bookingList = $('#lista-agendamentos');
  
  if (bookingList) {
  
    const list = read(STORAGE.bookings, []);
  
    if (!list.length) {
  
      bookingList.innerHTML = `
        <div class="empty-state">
          Você ainda não tem agendamentos.
          <a class="text-link" href="agendamento.html">
            Agendar um cuidado ↗
          </a>
        </div>
      `;
  
    } else {
  
      bookingList.innerHTML = list.map(booking => `
  
        <article class="booking-row">
  
          <img
            src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=160&h=160&fit=crop"
            alt="Atendimento pet">
  
          <div>
            <strong>${escapeHTML(booking.servico)}</strong>
  
            <small>
              ${escapeHTML(booking.pet)}
              ·
              ${escapeHTML(booking.data)}
              às
              ${escapeHTML(booking.horario)}
            </small>
          </div>
  
          <span class="row-spacer"></span>
  
          <span class="status">
            ${escapeHTML(booking.status)}
          </span>
  
          ${
            booking.status === 'Próximo'
              ? `<button class="btn btn-primary btn-pay" type="button" data-pay="${booking.id}">Pagar</button>`
              : ''
          }
          ${
            booking.status === 'Próximo'
              ? `<button class="btn btn-quiet" data-cancel="${booking.id}">Cancelar</button>`
              : ''
          }
          <div class="payment-area" id="payment-${booking.id}" hidden>
            <form class="payment-demo-form" data-payment-form="${booking.id}">
              <strong>Pagamento demonstrativo</strong>
              <label for="payment-method-${booking.id}">Forma de pagamento</label>
              <select id="payment-method-${booking.id}" name="metodo" required>
                <option value="">Selecione</option><option value="Pix">Pix</option><option value="Cartão de crédito (simulação)">Cartão de crédito</option><option value="Cartão de débito (simulação)">Cartão de débito</option>
              </select>
              <label for="payer-${booking.id}">Nome do responsável</label>
              <input id="payer-${booking.id}" name="responsavel" type="text" autocomplete="name" required placeholder="Nome completo">
              <div class="card-demo-fields" hidden>
                <label for="card-holder-${booking.id}">Nome impresso no cartão</label>
                <input id="card-holder-${booking.id}" name="titular" autocomplete="cc-name" placeholder="Nome do titular">
                <small>Simulação segura: não informe número, validade ou código do cartão.</small>
              </div>
              <div class="pix-demo" hidden>
                <img alt="QR Code demonstrativo para pagamento" loading="lazy">
                <small>QR Code demonstrativo — não realiza cobrança.</small>
              </div>
              <button class="btn btn-primary" type="submit">Confirmar pagamento</button>
              <small>Não haverá cobrança real. Não insira número de cartão ou dados bancários.</small>
              <p class="payment-feedback" role="status"></p>
            </form>
          </div>
  
        </article>
  
      `).join('');
  
      $$('[data-cancel]').forEach(button => {
  
        button.addEventListener('click', () => {
  
          if (!confirm('Deseja cancelar este agendamento?')) {
            return;
          }
  
          const next = read(STORAGE.bookings, []).map(booking => {
  
            return booking.id === Number(button.dataset.cancel)
              ? { ...booking, status: 'Cancelado' }
              : booking;
  
          });
  
          write(STORAGE.bookings, next);
  
          location.reload();
  
        });
  
      });
  
    }
  
  }
  
  $$('[data-pay]').forEach(button => {
    button.addEventListener('click', () => {
      const area = document.getElementById(`payment-${button.dataset.pay}`);
      if (area) area.hidden = !area.hidden;
    });
  });

  $$('[data-payment-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const method = getValue(form, 'metodo');
      const bookingId = Number(form.dataset.paymentForm);
      const bookings = read(STORAGE.bookings, []);
      const booking = bookings.find(item => item.id === bookingId);
      if (!method || !booking) return;
      if (method.startsWith('Cartão') && !getValue(form, 'titular')) {
        alert('Informe o nome do titular para continuar a simulação.');
        return;
      }
      booking.status = 'Pago';
      booking.pagamento = method;
      booking.pagoEm = new Date().toISOString();
      write(STORAGE.bookings, bookings);
      alert(`Pagamento demonstrativo concluído via ${method}. Você será redirecionado ao início.`);
      location.href = inPages ? '../index.html' : 'index.html';
    });
  });

  document.addEventListener('change', event => {
    const select = event.target.closest('.payment-demo-form select[name="metodo"]');
    if (!select) return;
    const form = select.closest('form');
    const card = $('.card-demo-fields', form);
    const pix = $('.pix-demo', form);
    if (card) card.hidden = !select.value.startsWith('Cartão');
    if (pix) {
      pix.hidden = select.value !== 'Pix';
      if (select.value === 'Pix') {
        const qr = $('img', pix);
        if (qr) qr.src = 'https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=' + encodeURIComponent('PETCONECTA-DEMO-' + form.dataset.paymentForm);
      }
    }
  });

  /* RECURSOS COMPLEMENTARES */
  const sideMenu = document.createElement('aside');
  sideMenu.className = 'pc-sidebar';
  sideMenu.setAttribute('aria-label', 'Menu lateral');
  sideMenu.innerHTML = `
    <div class="pc-sidebar-head"><strong>${brandMarkup}</strong><button type="button" class="pc-close" aria-label="Fechar menu">×</button></div>
    <nav>
      <a href="${root}index.html">Início</a><a href="${pageRoot}servicos.html">Serviços</a><a href="${pageRoot}produtos.html">Loja de produtos</a>
      <a href="${pageRoot}busca.html">Encontrar profissional</a><a href="${pageRoot}perfil.html">Minha conta</a>
      <a href="${pageRoot}perfil-pet.html">Meu Pet</a><a href="${pageRoot}meus-agendamentos.html">Agendamentos</a><a href="${pageRoot}historico-compras.html">Histórico de compras</a><a href="${pageRoot}carrinho.html">Carrinho de produtos</a>
      <a href="${pageRoot}privacidade.html">Privacidade</a>
    </nav>
    <div class="pc-sidebar-tools"><a class="pc-cart-link" href="${pageRoot}carrinho.html">Meu carrinho <span class="pc-product-count">0</span></a>
    <button type="button" data-open-tool="support">Suporte</button><button type="button" data-open-tool="complaint">Registrar reclamação</button></div>`;
  document.body.append(sideMenu);
  const menuBackdrop = document.createElement('div');
  menuBackdrop.className = 'pc-backdrop';
  document.body.append(menuBackdrop);
  function toggleSidebar(open) {
    sideMenu.classList.toggle('open', open);
    menuBackdrop.classList.toggle('open', open);
    document.body.classList.toggle('pc-menu-open', open);
    $('.menu-toggle')?.setAttribute('aria-expanded', String(open));
  }
  $('.menu-toggle')?.addEventListener('click', () => toggleSidebar(true));
  $('.pc-close')?.addEventListener('click', () => toggleSidebar(false));
  menuBackdrop.addEventListener('click', () => toggleSidebar(false));
  sideMenu.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => toggleSidebar(false)));

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (sideMenu.classList.contains('open')) toggleSidebar(false);
    if (toolsPanel.classList.contains('open')) toolsPanel.classList.remove('open');
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) {
      toggleSidebar(false);
      $('.main-nav')?.classList.remove('open');
    }
  });

  const toolsPanel = document.createElement('section');
  toolsPanel.className = 'pc-tools-panel';
  toolsPanel.setAttribute('aria-live', 'polite');
  toolsPanel.innerHTML = `<button type="button" class="pc-tools-close" aria-label="Fechar">×</button><div class="pc-tools-content"></div>`;
  document.body.append(toolsPanel);
  const cart = read('pc_cart', []);
  function refreshCart() {
    let productCount = 0;
    try { productCount = JSON.parse(localStorage.getItem('pc_product_cart') || '[]').reduce((sum, item) => sum + (Number(item.qty) || 0), 0); } catch (_) {}
    $$('.pc-product-count').forEach(el => el.textContent = productCount);
  }
  function showTool(kind) {
    const content = $('.pc-tools-content', toolsPanel);
    if (kind === 'cart') {
      content.innerHTML = `<h2>Meu carrinho</h2>${cart.length ? cart.map((item,i)=>`<p>${escapeHTML(item.name)} <strong>× ${item.qty}</strong> <button type="button" data-remove-cart="${i}">Remover</button></p>`).join('') : '<p>Seu carrinho está vazio.</p>'}<p class="muted">Os itens ficam salvos neste navegador. A contratação é finalizada pelo agendamento.</p>`;
    } else {
      content.innerHTML = `<h2>${kind === 'complaint' ? 'Registrar reclamação' : 'Suporte PetConecta'}</h2><p>Conte como podemos ajudar. Sua mensagem ficará registrada neste navegador.</p><form class="pc-help-form"><label>Seu e-mail<input type="email" name="email" required></label><label>Assunto<input name="assunto" required></label><label>Mensagem<textarea name="mensagem" rows="4" required></textarea></label><button class="btn btn-primary" type="submit">Enviar mensagem</button><p class="muted" role="status"></p></form>`;
      $('.pc-help-form', content)?.addEventListener('submit', e => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget).entries());
        const messages = read('pc_support_messages', []);
        messages.push({...data, tipo: kind, criadaEm: new Date().toISOString()});
        write('pc_support_messages', messages);
        e.currentTarget.reset();
        $('p[role="status"]', e.currentTarget).textContent = 'Mensagem registrada neste navegador.';
      });
    }
    toolsPanel.classList.add('open');
  }
  sideMenu.querySelectorAll('[data-open-tool]').forEach(btn => btn.addEventListener('click', () => { toggleSidebar(false); showTool(btn.dataset.openTool); }));
  $('.pc-tools-close', toolsPanel).addEventListener('click', () => toolsPanel.classList.remove('open'));
  toolsPanel.addEventListener('click', e => {
    const remove = e.target.closest('[data-remove-cart]');
    if (!remove) return;
    cart.splice(Number(remove.dataset.removeCart), 1);
    write('pc_cart', cart); refreshCart(); showTool('cart');
  });
  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add-cart]');
    if (!add) return;
    const name = add.dataset.addCart;
    const found = cart.find(item => item.name === name);
    if (found) found.qty++;
    else cart.push({name, qty:1});
    write('pc_cart', cart); refreshCart();
    add.textContent = 'Adicionado ✓';
    window.setTimeout(() => add.textContent = 'Adicionar ao carrinho', 1400);
  });
  refreshCart();
  $$('img').forEach(img => {
    if (!img.hasAttribute('loading') && !img.closest('.hero-pet-photo')) img.loading = 'lazy';
    img.addEventListener('error', () => img.classList.add('image-unavailable'), {once:true});
  });
  // Leitura em voz alta do conteúdo principal, respeitando a preferência do navegador.
  const accessTools = $('.accessibility-panel');
  if (accessTools && ! $('[data-access="speak"]')) {
    const speak = document.createElement('button');
    speak.type = 'button'; speak.dataset.access = 'speak'; speak.textContent = 'Ouvir conteúdo da página';
    accessTools.insertBefore(speak, accessTools.querySelector('p'));
    const stop = document.createElement('button');
    stop.type = 'button'; stop.dataset.access = 'stop-speak'; stop.textContent = 'Parar leitura';
    accessTools.insertBefore(stop, accessTools.querySelector('p'));
    speak.addEventListener('click', () => {
      if (!('speechSynthesis' in window)) { alert('A leitura em voz alta não está disponível neste navegador.'); return; }
      speechSynthesis.cancel();
      const main = $('#conteudo') || document.body;
      const text = [...main.querySelectorAll('h1,h2,h3,p,li,label,button,a')].map(el => el.innerText.trim()).filter(Boolean).join('. ');
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR'; utterance.rate = 0.95; speechSynthesis.speak(utterance);
    });
    stop.addEventListener('click', () => window.speechSynthesis?.cancel());
  }

  /* =====================================================
     PROTEÇÃO DE TEXTO DINÂMICO
     ===================================================== */
  
  function escapeHTML(value) {
  
    return String(value ?? '').replace(/[&<>"']/g, character => ({
  
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
  
    })[character]);
  
  }
  
  /* =====================================================
     NAVEGAÇÃO CONTEXTUAL
     ===================================================== */
  
  $$('[data-go]').forEach(button => {
  
    button.addEventListener('click', () => {
  
      location.href = button.dataset.go;
  
    });
  
  });
  

/* EXCLUSÃO DE CONTA — remove os dados locais deste protótipo */
document.querySelector('#delete-account')?.addEventListener('click', () => {
  const confirmed = window.confirm('Tem certeza de que deseja excluir seu perfil? Seus dados e históricos salvos neste navegador serão apagados.');
  if (!confirmed) return;
  ['pc_usuario','pc_contas','pc_pet','pc_agendamentos','pc_product_cart','pc_product_orders','pc_last_product_order','pc_fonte','pc_contraste'].forEach(key => localStorage.removeItem(key));
  window.alert('Os dados locais da sua conta foram excluídos.');
  window.location.href = '../index.html';
});
/* =====================================================
   LOJA DE PRODUTOS — PROTÓTIPO FRONT-END
   Dados e pedidos ficam somente no localStorage.
   ===================================================== */

   (() => {

    // =========================================
    // PRODUTOS DISPONÍVEIS NA LOJA
    // =========================================

    const products = [
        {
            id: 'p01',
            name: 'Ração Premium para Cães Adultos',
            brand: 'NutriPet',
            category: 'Cães',
            price: 89.90,
            stock: 18,
            image: 'https://openfarmpet.ca/cdn/shop/files/OF_PDPs_Epic_Blend_Chicken_Carousel_Img_2.png?v=1746039415',
            description: 'Alimento completo para cães adultos, com nutrientes para manutenção da saúde e energia.'
        },
        {
            id: 'p02',
            name: 'Ração para Gatos Castrados',
            brand: 'MiauVida',
            category: 'Gatos',
            price: 76.50,
            stock: 12,
            image: 'https://images.unsplash.com/photo-1582798358481-d199fb7347bb?auto=format&fit=crop&w=700&q=80',
            description: 'Fórmula balanceada para gatos castrados, com cuidado especial para o controle de peso.'
        },
        {
            id: 'p03',
            name: 'Brinquedo de Corda',
            brand: 'PetPlay',
            category: 'Brinquedos',
            price: 24.90,
            stock: 25,
            image: 'https://images.unsplash.com/photo-1535294435445-d7249524ef2e?auto=format&fit=crop&w=700&q=80',
            description: 'Brinquedo resistente para momentos de diversão e interação com seu pet.'
        },
        {
            id: 'p04',
            name: 'Cama Aconchegante',
            brand: 'ConfortPet',
            category: 'Acessórios',
            price: 119.90,
            stock: 7,
            image: 'https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?auto=format&fit=crop&w=700&q=80',
            description: 'Cama macia para oferecer conforto e um cantinho especial para descansar.'
        },
        {
            id: 'p05',
            name: 'Areia Higiênica para Gatos',
            brand: 'MiauVida',
            category: 'Gatos',
            price: 32.90,
            stock: 30,
            image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=700&q=80',
            description: 'Areia higiênica de fácil manutenção para a rotina de limpeza da caixa.'
        },
        {
            id: 'p06',
            name: 'Coleira Ajustável',
            brand: 'PetPlay',
            category: 'Acessórios',
            price: 39.90,
            stock: 15,
            image: 'https://images.unsplash.com/photo-1551717743-49959800b1f6?auto=format&fit=crop&w=700&q=80',
            description: 'Coleira ajustável e confortável para passeios seguros.'
        },
        {
            id: 'p07',
            name: 'Petisco Natural',
            brand: 'NutriPet',
            category: 'Alimentação',
            price: 19.90,
            stock: 0,
            image: 'https://images.unsplash.com/photo-1582798358481-d199fb7347bb?auto=format&fit=crop&w=700&q=80',
            description: 'Petisco para complementar momentos de carinho. Produto demonstrativo.'
        },
        {
            id: 'p08',
            name: 'Comedouro Duplo',
            brand: 'ConfortPet',
            category: 'Acessórios',
            price: 54.90,
            stock: 10,
            image: 'https://images.tcdn.com.br/img/img_prod/573283/comedouro_duplo_de_inox_suspenso_caes_e_gatos_800ml_the_pets_brasil_540261_1_fda27635d4e64e119b38ab9f6eff6a0c.jpg',
            description: 'Comedouro duplo prático para água e alimento.'
        }
    ];


    // =========================================
    // FUNÇÕES AUXILIARES
    // =========================================

    const get = (key, fallback) => {
        try {
            return JSON.parse(localStorage.getItem(key)) ?? fallback;
        } catch {
            return fallback;
        }
    };

    const set = (key, value) => {
        localStorage.setItem(key, JSON.stringify(value));
    };

    const money = value => {
        return Number(value).toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });
    };

    const safe = value => {
        return String(value ?? '').replace(/[&<>"']/g, c => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[c]));
    };

    const cart = () => get('pc_product_cart', []);
    const orders = () => get('pc_product_orders', []);

    const product = id => products.find(p => p.id === id);

    const cartTotal = items => {
        return items.reduce(
            (sum, item) => sum + (product(item.id)?.price || 0) * item.qty,
            0
        );
    };

    const count = () => {
        const total = cart().reduce(
            (n, i) => n + (Number(i.qty) || 0),
            0
        );

        document.querySelectorAll('.pc-product-count').forEach(el => {
            el.textContent = total;
        });
    };

    const page = document.body.dataset.page;


    // =========================================
    // CARTÃO DE PRODUTO
    // =========================================

    const card = p => `
        <article class="product-card">
            <a class="product-photo" href="produto.html?id=${p.id}">
                <img src="${p.image}" alt="${safe(p.name)}" loading="lazy">
            </a>

            <div class="product-card-body">
                <span class="product-category">${safe(p.category)}</span>

                <h2>
                    <a href="produto.html?id=${p.id}">
                        ${safe(p.name)}
                    </a>
                </h2>

                <p class="product-brand">${safe(p.brand)}</p>

                <strong class="product-price">
                    ${money(p.price)}
                </strong>

                <p class="product-stock ${p.stock ? '' : 'out'}">
                    ${p.stock ? `${p.stock} unidades disponíveis` : 'Indisponível no momento'}
                </p>

                <div class="product-card-actions">
                    <a class="btn btn-quiet" href="produto.html?id=${p.id}">
                        Ver detalhes
                    </a>

                    <button
                        class="btn btn-primary"
                        type="button"
                        data-product-add="${p.id}"
                        ${p.stock ? '' : 'disabled'}
                    >
                        Adicionar ao carrinho
                    </button>
                </div>
            </div>
        </article>
    `;


    // =========================================
    // CATÁLOGO DE PRODUTOS
    // =========================================

    function renderCatalog() {
        const host = document.querySelector('#product-list');

        if (!host) return;

        const input = document.querySelector('#product-search');
        const filter = document.querySelector('#product-category');

        const draw = () => {
            const q = (input?.value || '').toLocaleLowerCase('pt-BR');
            const cat = filter?.value || 'todos';

            const found = products.filter(p =>
                (cat === 'todos' || p.category === cat) &&
                [p.name, p.brand, p.category]
                    .join(' ')
                    .toLocaleLowerCase('pt-BR')
                    .includes(q)
            );

            host.innerHTML = found.length
                ? found.map(card).join('')
                : '<p class="empty-state">Nenhum produto encontrado. Tente outro termo ou categoria.</p>';

            const total = document.querySelector('#product-count');

            if (total) {
                total.textContent = `${found.length} produto(s) encontrado(s)`;
            }
        };

        input?.addEventListener('input', draw);
        filter?.addEventListener('change', draw);

        draw();
    }


    // =========================================
    // DETALHES DO PRODUTO
    // =========================================

    function renderProduct() {
        const host = document.querySelector('#product-detail');

        if (!host) return;

        const p = product(new URLSearchParams(location.search).get('id'));

        if (!p) {
            host.innerHTML = '<p class="empty-state">Produto não encontrado. <a href="produtos.html">Voltar à loja</a></p>';
            return;
        }

        host.innerHTML = `
            <div class="product-detail-grid">
                <img
                    class="product-detail-image"
                    src="${p.image}"
                    alt="${safe(p.name)}"
                >

                <div>
                    <span class="product-category">${safe(p.category)}</span>

                    <h1>${safe(p.name)}</h1>

                    <p class="product-brand">
                        Marca: ${safe(p.brand)}
                    </p>

                    <p>${safe(p.description)}</p>

                    <strong class="product-price large">
                        ${money(p.price)}
                    </strong>

                    <p class="product-stock ${p.stock ? '' : 'out'}">
                        ${p.stock ? `${p.stock} unidades disponíveis` : 'Indisponível no momento'}
                    </p>

                    <label class="quantity-label">
                        Quantidade

                        <input
                            id="detail-qty"
                            type="number"
                            min="1"
                            max="${p.stock}"
                            value="1"
                            ${p.stock ? '' : 'disabled'}
                        >
                    </label>

                    <button
                        class="btn btn-primary"
                        data-product-add="${p.id}"
                        ${p.stock ? '' : 'disabled'}
                    >
                        Adicionar ao carrinho
                    </button>

                    <p class="muted">
                        As informações e o estoque são demonstrativos neste protótipo.
                    </p>
                </div>
            </div>
        `;
    }


    // =========================================
    // ADICIONAR PRODUTO AO CARRINHO
    // =========================================

    function addProduct(id, qty = 1) {
        const p = product(id);

        if (!p || !p.stock) {
            return alert('Este produto está indisponível.');
        }

        const items = cart();
        const found = items.find(i => i.id === id);
        const next = (found?.qty || 0) + qty;

        if (next > p.stock) {
            return alert('Quantidade maior que o estoque disponível.');
        }

        if (found) {
            found.qty = next;
        } else {
            items.push({ id, qty });
        }

        set('pc_product_cart', items);

        count();

        window.location.href = 'carrinho.html';
    }


    // =========================================
    // CARRINHO DE COMPRAS
    // =========================================

    function renderCart() {
        const host = document.querySelector('#product-cart');

        if (!host) return;

        const items = cart();

        if (!items.length) {
            host.innerHTML = `
                <div class="empty-state">
                    <h2>Seu carrinho está vazio</h2>

                    <p>
                        Explore a loja e adicione produtos para continuar.
                    </p>

                    <a class="btn btn-primary" href="produtos.html">
                        Ver produtos
                    </a>
                </div>
            `;

            return;
        }

        host.innerHTML = `
            <div class="cart-layout">
                <div class="cart-items">
                    ${items.map((i, index) => {
                        const p = product(i.id);

                        if (!p) return '';

                        return `
                            <article class="cart-item">
                                <img src="${p.image}" alt="">

                                <div class="cart-item-info">
                                    <strong>${safe(p.name)}</strong>

                                    <span>${money(p.price)} cada</span>

                                    <div class="quantity-controls">
                                        <button
                                            type="button"
                                            data-qty="-1"
                                            data-index="${index}"
                                            aria-label="Diminuir"
                                        >−</button>

                                        <span>${i.qty}</span>

                                        <button
                                            type="button"
                                            data-qty="1"
                                            data-index="${index}"
                                            aria-label="Aumentar"
                                        >+</button>

                                        <button
                                            class="remove-link"
                                            type="button"
                                            data-remove-product="${index}"
                                        >
                                            Remover
                                        </button>
                                    </div>
                                </div>

                                <strong>${money(p.price * i.qty)}</strong>
                            </article>
                        `;
                    }).join('')}
                </div>

                <aside class="order-summary">
                    <h2>Resumo do carrinho</h2>

                    <p>
                        <span>Subtotal</span>
                        <strong>${money(cartTotal(items))}</strong>
                    </p>

                    <p class="muted">
                        Frete calculado na próxima etapa.
                    </p>

                    <a class="btn btn-primary full" href="checkout.html">
                        Continuar para entrega
                    </a>
                </aside>
            </div>
        `;
    }


    // =========================================
    // FINALIZAÇÃO DA COMPRA
    // =========================================

    function renderCheckout() {
        const host = document.querySelector('#checkout-content');

        if (!host) return;

        const items = cart();

        if (!items.length) {
            host.innerHTML = `
                <div class="empty-state">
                    <h2>Seu carrinho está vazio</h2>

                    <a class="btn btn-primary" href="produtos.html">
                        Voltar à loja
                    </a>
                </div>
            `;

            return;
        }

        const subtotal = cartTotal(items);

        host.innerHTML = `
            <div class="checkout-layout">
                <form id="checkout-form" class="checkout-form">

                    <section class="form-panel">
                        <h2>1. Entrega</h2>

                        <label for="checkout-cep">CEP</label>

                        <input
                            id="checkout-cep"
                            name="cep"
                            inputmode="numeric"
                            maxlength="9"
                            placeholder="00000-000"
                            required
                            pattern="[0-9]{5}-?[0-9]{3}"
                        >

                        <button
                            class="btn btn-quiet"
                            type="button"
                            id="calculate-shipping"
                        >
                            Calcular frete
                        </button>

                        <p
                            id="shipping-feedback"
                            class="form-feedback"
                            aria-live="polite"
                        >
                            Informe o CEP e calcule o frete.
                        </p>
                    </section>

                    <section class="form-panel">
                        <h2>2. Cupom de desconto</h2>

                        <div class="coupon-row">
                            <input
                                name="coupon"
                                id="coupon-code"
                                placeholder="Digite seu cupom"
                            >

                            <button
                                class="btn btn-quiet"
                                type="button"
                                id="apply-coupon"
                            >
                                Aplicar
                            </button>
                        </div>

                        <p
                            id="coupon-feedback"
                            class="form-feedback"
                            aria-live="polite"
                        >
                            PRIMEIRACOMPRA: 10% de desconto na primeira compra.
                        </p>
                    </section>

                    <section class="form-panel">
                        <h2>3. Forma de pagamento</h2>

                        <label class="payment-choice">
                            <input type="radio" name="payment" value="PIX" checked>
                            PIX
                        </label>

                        <label class="payment-choice">
                            <input type="radio" name="payment" value="Cartão de crédito">
                            Cartão de crédito (simulação)
                        </label>

                        <label class="payment-choice">
                            <input type="radio" name="payment" value="Boleto">
                            Boleto bancário (simulação)
                        </label>

                        <p class="muted">
                            Nenhuma cobrança real será realizada. Não informe dados bancários.
                        </p>
                    </section>

                    <button class="btn btn-primary" type="submit">
                        Finalizar pedido
                    </button>

                    <p class="muted" id="checkout-error" role="alert"></p>

                </form>

                <aside class="order-summary">
                    <h2>Resumo do pedido</h2>

                    ${items.map(i => {
                        const p = product(i.id);

                        return `
                            <p>
                                <span>${safe(p.name)} × ${i.qty}</span>
                                <strong>${money(p.price * i.qty)}</strong>
                            </p>
                        `;
                    }).join('')}

                    <hr>

                    <p>
                        <span>Subtotal</span>
                        <strong>${money(subtotal)}</strong>
                    </p>

                    <p>
                        <span>Desconto</span>
                        <strong id="summary-discount">${money(0)}</strong>
                    </p>

                    <p>
                        <span>Frete</span>
                        <strong id="summary-shipping">A calcular</strong>
                    </p>

                    <p class="summary-total">
                        <span>Total</span>
                        <strong id="summary-total">${money(subtotal)}</strong>
                    </p>
                </aside>
            </div>
        `;

        let shipping = null;
        let discount = 0;

        const update = () => {
            document.querySelector('#summary-discount').textContent = money(discount);

            document.querySelector('#summary-shipping').textContent =
                shipping === null
                    ? 'A calcular'
                    : shipping === 0
                        ? 'Grátis'
                        : money(shipping);

            document.querySelector('#summary-total').textContent =
                money(Math.max(0, subtotal - discount) + (shipping ?? 0));
        };


        // Calcular frete
        document.querySelector('#calculate-shipping').addEventListener('click', () => {
            const cep = document.querySelector('#checkout-cep').value.replace(/\D/g, '');
            const feedback = document.querySelector('#shipping-feedback');

            if (!/^\d{8}$/.test(cep)) {
                feedback.textContent = 'CEP inválido. Informe os 8 números.';
                shipping = null;
                update();
                return;
            }

            shipping = subtotal >= 199
                ? 0
                : (cep.startsWith('0') || cep.startsWith('1') ? 14.90 : 19.90);

            feedback.textContent = shipping === 0
                ? 'Frete grátis! Previsão demonstrativa: 3 a 7 dias úteis.'
                : `Frete demonstrativo: ${money(shipping)}. Previsão: 5 a 10 dias úteis.`;

            update();
        });


        // Aplicar cupom de desconto
        document.querySelector('#apply-coupon').addEventListener('click', () => {
            const code = document.querySelector('#coupon-code').value.trim().toUpperCase();
            const feedback = document.querySelector('#coupon-feedback');

            if (code !== 'PRIMEIRACOMPRA') {
                discount = 0;
                feedback.textContent = 'Cupom inválido.';
            } else if (orders().length) {
                discount = 0;
                feedback.textContent = 'Este cupom é válido somente na primeira compra.';
            } else {
                discount = subtotal * .10;
                feedback.textContent = `Cupom aplicado: 10% de desconto (${money(discount)}).`;
            }

            update();
        });


        // Finalizar pedido
        document.querySelector('#checkout-form').addEventListener('submit', e => {
            e.preventDefault();

            const error = document.querySelector('#checkout-error');

            if (shipping === null) {
                error.textContent = 'Calcule o frete antes de finalizar.';
                return;
            }

            const cep = document.querySelector('#checkout-cep').value.replace(/\D/g, '');

            if (!/^\d{8}$/.test(cep)) {
                error.textContent = 'Informe um CEP válido.';
                return;
            }

            const payment = new FormData(e.currentTarget).get('payment');

            const order = {
                id: 'PC-' + Date.now().toString().slice(-8),
                date: new Date().toISOString(),
                items,
                subtotal,
                discount,
                shipping,
                total: Math.max(0, subtotal - discount) + shipping,
                cep,
                payment,
                coupon: discount > 0 ? 'PRIMEIRACOMPRA' : '',
                status: 'Aguardando pagamento',
                reviews: []
            };

            const all = orders();

            all.unshift(order);

            set('pc_product_orders', all);
            set('pc_product_cart', []);

            localStorage.setItem('pc_last_product_order', order.id);

            location.href = 'pedido-confirmado.html';
        });
    }


    // =========================================
    // CONFIRMAÇÃO DO PEDIDO
    // =========================================

    function renderConfirmation() {
        const host = document.querySelector('#order-confirmation');

        if (!host) return;

        const id = localStorage.getItem('pc_last_product_order');
        const order = orders().find(o => o.id === id);

        if (!order) {
            host.innerHTML = '<p>Nenhum pedido recente foi encontrado. <a href="produtos.html">Ir à loja</a></p>';
            return;
        }

        host.innerHTML = `
            <div class="confirmation-mark" aria-hidden="true">✓</div>

            <h1>Pedido registrado!</h1>

            <p>
                Seu pedido foi criado no protótipo. O pagamento ainda não foi confirmado.
            </p>

            <div class="order-summary confirmation-summary">
                <p>
                    <span>Número do pedido</span>
                    <strong>${order.id}</strong>
                </p>

                <p>
                    <span>Data</span>
                    <strong>${new Date(order.date).toLocaleString('pt-BR')}</strong>
                </p>

                <p>
                    <span>Pagamento escolhido</span>
                    <strong>${safe(order.payment)}</strong>
                </p>

                <p>
                    <span>Status</span>
                    <strong>${safe(order.status)}</strong>
                </p>

                ${order.items.map(i => {
                    const p = product(i.id);

                    return `
                        <p>
                            <span>${safe(p?.name || 'Produto')} × ${i.qty}</span>
                            <strong>${money((p?.price || 0) * i.qty)}</strong>
                        </p>
                    `;
                }).join('')}

                <hr>

                <p>
                    <span>Subtotal</span>
                    <strong>${money(order.subtotal)}</strong>
                </p>

                <p>
                    <span>Desconto</span>
                    <strong>${money(order.discount)}</strong>
                </p>

                <p>
                    <span>Frete</span>
                    <strong>${order.shipping === 0 ? 'Grátis' : money(order.shipping)}</strong>
                </p>

                <p class="summary-total">
                    <span>Total</span>
                    <strong>${money(order.total)}</strong>
                </p>
            </div>

            ${order.payment === 'PIX' ? `
                <section class="pix-demo">
                    <h2>QR Code demonstrativo</h2>

                    <img
                        src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent('PETCONECTA-DEMO-' + order.id + '-' + order.total.toFixed(2))}"
                        alt="QR Code demonstrativo do pedido ${order.id}"
                    >

                    <p>
                        Este QR Code contém apenas dados fictícios de demonstração.
                        Não é um PIX válido e não realiza cobrança.
                    </p>
                </section>
            ` : ''}

            <a class="btn btn-primary" href="historico-compras.html">
                Ver minhas compras
            </a>

            <a class="btn btn-quiet" href="produtos.html">
                Continuar comprando
            </a>
        `;
    }


    // =========================================
    // HISTÓRICO DE COMPRAS E AVALIAÇÕES
    // =========================================

    function renderHistory() {
        const host = document.querySelector('#purchase-history');

        if (!host) return;

        const all = orders();

        if (!all.length) {
            host.innerHTML = `
                <div class="empty-state">
                    <h2>Você ainda não fez compras</h2>

                    <p>
                        Quando finalizar um pedido, ele aparecerá aqui.
                    </p>

                    <a class="btn btn-primary" href="produtos.html">
                        Explorar produtos
                    </a>
                </div>
            `;

            return;
        }

        host.innerHTML = all.map(o => `
            <article class="history-order">
                <div class="history-head">
                    <div>
                        <strong>Pedido ${o.id}</strong>

                        <p>
                            ${new Date(o.date).toLocaleDateString('pt-BR')} · ${safe(o.payment)}
                        </p>
                    </div>

                    <strong>${money(o.total)}</strong>
                </div>

                <p>
                    Status: <strong>${safe(o.status)}</strong>
                    · Frete: ${o.shipping === 0 ? 'Grátis' : money(o.shipping)}
                </p>

                <div class="history-products">
                    ${o.items.map(i => {
                        const p = product(i.id);
                        const reviewed = (o.reviews || []).some(r => r.productId === i.id);

                        return `
                            <div class="history-product">
                                <span>${safe(p?.name || 'Produto')} × ${i.qty}</span>

                                ${reviewed
                                    ? '<span class="reviewed-label">Avaliado</span>'
                                    : `
                                        <form
                                            class="review-form"
                                            data-review-order="${o.id}"
                                            data-review-product="${i.id}"
                                        >
                                            <label>
                                                Nota

                                                <select name="rating" required>
                                                    <option value="">Escolha</option>
                                                    <option>1</option>
                                                    <option>2</option>
                                                    <option>3</option>
                                                    <option>4</option>
                                                    <option>5</option>
                                                </select>
                                            </label>

                                            <label>
                                                Comentário

                                                <input
                                                    name="comment"
                                                    maxlength="240"
                                                    required
                                                    placeholder="Conte sua experiência"
                                                >
                                            </label>

                                            <button class="btn btn-quiet" type="submit">
                                                Avaliar
                                            </button>
                                        </form>
                                    `
                                }
                            </div>
                        `;
                    }).join('')}
                </div>
            </article>
        `).join('');


        // Registrar avaliações
        host.querySelectorAll('.review-form').forEach(form => {
            form.addEventListener('submit', e => {
                e.preventDefault();

                const all = orders();
                const order = all.find(o => o.id === form.dataset.reviewOrder);

                if (!order) return;

                order.reviews = order.reviews || [];

                order.reviews.push({
                    productId: form.dataset.reviewProduct,
                    rating: Number(new FormData(form).get('rating')),
                    comment: new FormData(form).get('comment'),
                    date: new Date().toISOString()
                });

                set('pc_product_orders', all);

                renderHistory();
            });
        });
    }


    // =========================================
    // EVENTOS DO CARRINHO E DOS PRODUTOS
    // =========================================

    document.addEventListener('click', e => {

        // Adicionar produto
        const add = e.target.closest('[data-product-add]');

        if (add) {
            const qty = Number(document.querySelector('#detail-qty')?.value || 1);

            if (!Number.isInteger(qty) || qty < 1) {
                return alert('Informe uma quantidade válida.');
            }

            addProduct(add.dataset.productAdd, qty);
        }


        // Alterar quantidade
        const change = e.target.closest('[data-qty]');

        if (change) {
            const items = cart();
            const i = Number(change.dataset.index);
            const p = product(items[i]?.id);

            if (!items[i]) return;

            const next = items[i].qty + Number(change.dataset.qty);

            if (next < 1) {
                items.splice(i, 1);
            } else if (next > p.stock) {
                alert('Quantidade maior que o estoque disponível.');
            } else {
                items[i].qty = next;
            }

            set('pc_product_cart', items);

            renderCart();
            count();
        }


        // Remover produto
        const remove = e.target.closest('[data-remove-product]');

        if (remove) {
            const items = cart();

            items.splice(Number(remove.dataset.removeProduct), 1);

            set('pc_product_cart', items);

            renderCart();
            count();
        }
    });


    // =========================================
    // INICIALIZAÇÃO DAS FUNÇÕES
    // =========================================

    renderCatalog();
    renderProduct();
    renderCart();
    renderCheckout();
    renderConfirmation();
    renderHistory();
    count();

})();