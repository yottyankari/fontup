(() => {
  const { appUrl, appSize, fonts } = window.FONTUP;
  const text = document.getElementById("text");
  const size = document.getElementById("size");
  const list = document.getElementById("list");
  const previews = [];

  const element = (tag, className, content) => {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (content) e.textContent = content;
    return e;
  };

  const update = () => {
    document.getElementById("sizeValue").textContent = size.value;
    for (const p of previews) {
      p.textContent = text.value || "文章を入れてみてください";
      p.style.fontSize = size.value + "px";
    }
  };

  for (const font of fonts) {
    const card = element("article", "card");
    const head = element("div", "card-head");
    head.append(element("h3", "", font.name), element("span", "tag", font.version));
    const preview = element("div", "preview waiting");

    // ダウンロードのボタン。ファイルが確認できるまでは押せない状態にしておく
    const buttons = element("div", "buttons");
    const links = font.downloads.map((d, i) => {
      const a = element("a", i === 0 ? "button" : "button sub", i === 0 ? d.label + "をダウンロード" : d.label);
      buttons.append(a);
      return { a, d };
    });

    card.append(head, element("p", "", font.description), preview,
      element("p", "note", "入っている字: " + font.includes), buttons);
    list.append(card);
    previews.push(preview);

    const enable = () => {
      for (const { a, d } of links) {
        a.href = d.file;
        a.download = d.file.split("/").pop();
      }
    };

    const face = new FontFace(font.id, `url("${encodeURI(font.preview)}")`);
    face.load().then(loaded => {
      document.fonts.add(loaded);
      preview.style.fontFamily = `"${font.id}", sans-serif`;
      preview.classList.remove("waiting");
      enable();
    }).catch(() => {
      // 試し書き用のファイルが読めなくても、ダウンロードは使えるようにしておく
      enable();
      card.insertBefore(element("p", "note warn", "試し書きの表示に失敗しました(下は仮の書体)。ダウンロードは使えます。"), preview);
    });
  }

  const appButton = document.getElementById("appButton");
  if (appUrl) {
    appButton.href = appUrl;
    appButton.download = appUrl.split("/").pop();
    document.getElementById("appNote").textContent = "Windows 10 / 11(64ビット)用・ZIP" + (appSize ? "・" + appSize : "");
  } else {
    document.getElementById("appNote").textContent = "ダウンロードは準備中です。";
  }

  text.addEventListener("input", update);
  size.addEventListener("input", update);
  update();
})();
