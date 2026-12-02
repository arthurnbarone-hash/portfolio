"""Gera as páginas de projeto a partir de projetos.json.

Uso: python3 projetos/_gerar.py
Cada projeto lista em "slides" as imagens de assets/projetos/<slug>/
(páginas da apresentação). Sem slides, a página mostra só a capa.
"""
import json, re, html, pathlib

raiz = pathlib.Path(__file__).resolve().parent.parent
index = (raiz / "index.html").read_text(encoding="utf-8")
sprite = re.search(r'<svg width="0" height="0".*?</svg>', index, re.S).group(0)
projetos = json.loads((raiz / "projetos" / "projetos.json").read_text(encoding="utf-8"))

def pagina(i, p):
    ant = projetos[i - 1]
    prox = projetos[(i + 1) % len(projetos)]
    meta = "".join(
        f'<li><span>{html.escape(k)}</span><strong>{html.escape(v)}</strong></li>'
        for k, v in p["meta"].items()
    )
    nome = html.escape(p["nome"])
    if p.get("slides"):
        midia = "\n".join(
            f'<figure class="slide"><img src="../assets/projetos/{p["slug"]}/{f}" '
            f'alt="{nome}: página {n} da apresentação" width="1600" height="900"'
            f'{"" if n == 1 else " loading=\"lazy\""}></figure>'
            for n, f in enumerate(p["slides"], 1)
        )
    else:
        midia = f'<figure class="slide"><img src="../assets/projetos/{p["slug"]}.jpg" alt="Capa do projeto {nome}"></figure>'
    conceito = ""
    if p.get("conceito"):
        paras = "".join(f"<p>{html.escape(t)}</p>" for t in p["conceito"])
        cores = "".join(
            f'<li><span style="background:{c}"></span>{c.upper()}</li>' for c in p.get("paleta", [])
        )
        paleta = f'<div><h2>Paleta</h2><ul class="paleta">{cores}</ul></div>' if cores else ""
        conceito = f'<div class="projeto-conceito"><div><h2>Conceito</h2>{paras}</div>{paleta}</div>'
    return f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{html.escape(p["nome"])} · Identidade visual · artbrn</title>
  <meta name="description" content="{html.escape(p["descricao"])}">
  <meta name="theme-color" content="{p["cor_fundo"]}">
  <link rel="icon" type="image/svg+xml" href="../assets/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../style.css">
</head>
<body class="projeto-page" style="--proj-bg: {p["cor_fundo"]}; --proj-accent: {p["cor_destaque"]};">
  {sprite}

  <header class="site-header">
    <div class="header-inner">
      <a href="../index.html" class="brand" aria-label="artbrn — página inicial">
        <svg class="brand-logo" aria-hidden="true"><use href="#logo-full"/></svg>
      </a>
      <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Abrir menu">
        <span></span><span></span>
      </button>
      <nav class="site-nav" id="site-nav">
        <a href="../index.html#sobre">Sobre mim</a>
        <a href="../index.html#identidades-visuais" class="active">Identidades visuais</a>
        <a href="../index.html#social">Social Media</a>
        <a href="../index.html#audiovisual">Audio Visual</a>
        <a href="../index.html#atuacao" class="nav-cta">Serviços</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="projeto-hero">
      <div class="section-content">
        <a href="../index.html#identidades-visuais" class="voltar">← Identidades visuais</a>
        <p class="eyebrow">Portfólio · Identidade visual</p>
        <h1>{html.escape(p["nome"])}</h1>
        <p class="lead">{html.escape(p["descricao"])}</p>
        <ul class="projeto-meta">{meta}</ul>
      </div>
    </section>

    <section class="projeto-corpo">
      <div class="section-content">
        {conceito}
        <div class="slides">{midia}</div>
        <nav class="projeto-nav" aria-label="Outros projetos">
          <a href="{ant["slug"]}.html" class="prev"><span>← Anterior</span><strong>{html.escape(ant["nome"])}</strong></a>
          <a href="{prox["slug"]}.html" class="next"><span>Próximo →</span><strong>{html.escape(prox["nome"])}</strong></a>
        </nav>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="footer-inner">
      <svg class="footer-logo" aria-label="artbrn" role="img"><use href="#logo-full"/></svg>
      <p class="footer-tag">Estratégia, conteúdo e história bem contada.</p>
      <div class="footer-bottom">
        <p>&copy; 2026 Arthur Barone</p>
        <a href="../index.html" class="to-top">Voltar ao início ↑</a>
      </div>
    </div>
  </footer>

  <script src="../script.js"></script>
</body>
</html>
'''

for i, p in enumerate(projetos):
    (raiz / "projetos" / f'{p["slug"]}.html').write_text(pagina(i, p), encoding="utf-8")
    print("ok", p["slug"])

import runpy
runpy.run_path(str(raiz / "projetos" / "_versao.py"))
