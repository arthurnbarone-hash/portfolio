"""Atualiza ?v=<hash> nos links de style.css e script.js de todas as páginas.

Assim o navegador baixa os arquivos novos a cada publicação, em vez de
usar a cópia antiga em cache. Rode depois de alterar o CSS ou o JS:
    python3 projetos/_versao.py
"""
import hashlib, pathlib, re

raiz = pathlib.Path(__file__).resolve().parent.parent
versoes = {
    nome: hashlib.sha1((raiz / nome).read_bytes()).hexdigest()[:8]
    for nome in ("style.css", "script.js")
}
paginas = [raiz / "index.html", *sorted((raiz / "projetos").glob("*.html"))]
for pagina in paginas:
    texto = pagina.read_text(encoding="utf-8")
    for nome, v in versoes.items():
        texto = re.sub(rf'({re.escape(nome)})(\?v=[0-9a-f]+)?"', rf'\1?v={v}"', texto)
    pagina.write_text(texto, encoding="utf-8")
print(versoes)
