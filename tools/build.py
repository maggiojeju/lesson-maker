"""template/ 를 고친 뒤 실행합니다. 내려받기용 압축 파일과 js/rules.js를 다시 만듭니다."""
import json, pathlib, zipfile
root = pathlib.Path(__file__).resolve().parent.parent
tpl = root / "template"
(root / "js/rules.js").write_text("// tools/build.py가 template/firestore.rules로 만든 파일입니다.\nwindow.RULES = " + json.dumps((tpl / "firestore.rules").read_text("utf-8"), ensure_ascii=False) + ";\n", "utf-8")
with zipfile.ZipFile(root / "template-live.zip", "w", zipfile.ZIP_DEFLATED) as z:
    for f in sorted(tpl.rglob("*")):
        if f.is_file():
            z.write(f, pathlib.Path("template-live") / f.relative_to(tpl))
