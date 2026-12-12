// フォントを増やすときは、このファイルだけを直します。
window.FONTUP = {
  // ふでもじ工房の ZIP のリンク。downloads フォルダに置いたファイルを指しています。
  // 大きいファイルなので、増えてきたら GitHub の Releases に移して、ここを書き換えます。
  // 例: "https://github.com/ユーザー名/リポジトリ名/releases/latest/download/fudemoji-kobo.zip"
  appUrl: "downloads/fudemoji-kobo.zip",
  appSize: "約54MB",

  // 新しいフォントは { } を1つ足します。
  // preview : 試し書きに使うファイル(fonts フォルダの .ttf か .otf)
  // downloads : ダウンロードのボタン。上から順に並びます。
  fonts: [
    {
      id: "classic-magic",
      name: "Classic Magic",
      preview: "fonts/ClassicMagic-Regular-v0.9.1.ttf",
      downloads: [
        { label: "ZIP(Light・Regular・Bold の TTF・OTF と .fude)", file: "fonts/ClassicMagic-v0.9.1.zip" },
        { label: "Light(TTF)", file: "fonts/ClassicMagic-Light-v0.9.1.ttf" },
        { label: "Regular(TTF)", file: "fonts/ClassicMagic-Regular-v0.9.1.ttf" },
        { label: "Bold(TTF)", file: "fonts/ClassicMagic-Bold-v0.9.1.ttf" },
      ],
      description: "手書きのフォント。Light・Regular・Bold の3種類があります。游ゴシックをお手本になぞり、一部を自分でアレンジしています。",
      includes: "英数字・記号・ひらがな・カタカナ・半角カナ・小1〜小3の漢字ほか(1010字)",
      version: "v0.9.1",
    },
  ],
};
