StoryWalkScenario.register({
  "schemaVersion": 1,
  "id": "part_002",
  "title": "空白の署名欄",
  "steps": [
    {
      "id": "veyre_gate",
      "type": "background",
      "background": "veyre_gate"
    },
    {
      "id": "show_morte",
      "type": "character.show",
      "character": "morte",
      "position": "center",
      "expression": "normal"
    },
    {
      "id": "bell_tower",
      "type": "dialogue",
      "speaker": null,
      "text": "モルテは鐘楼へ駆け戻った。階段を上りきってから、夜間の異議箱が一階にあると知った。ついでに靴底の泥を三階分、きれいに配ってしまった。"
    },
    {
      "id": "read_the_original",
      "type": "dialogue",
      "speaker": null,
      "text": "一階の閲覧室には、翌朝発効する契約の原本が綴じてあった。エリーズの署名欄は空白だった。借金の届出印だけで婚姻契約が預けられている。"
    },
    {
      "id": "find_the_rule",
      "type": "dialogue",
      "speaker": "morte",
      "text": "『本人の署名を欠くときは、異議をもって審理まで保留する』。なら、本人に書いてもらえば間に合う。"
    },
    {
      "id": "hide_morte",
      "type": "character.hide",
      "character": "morte"
    },
    {
      "id": "veyre_cloister",
      "type": "background",
      "background": "veyre_cloister"
    },
    {
      "id": "show_elise",
      "type": "character.show",
      "character": "elise",
      "position": "left",
      "expression": "normal"
    },
    {
      "id": "show_luca",
      "type": "character.show",
      "character": "luca",
      "position": "right",
      "expression": "normal"
    },
    {
      "id": "return_with_form",
      "type": "dialogue",
      "speaker": null,
      "text": "回廊へ戻ると、二人はまだランタンのそばにいた。モルテが持ち帰った異議申立書を、エリーズは膝に広げた。"
    },
    {
      "id": "sign_objection",
      "type": "dialogue",
      "speaker": "elise",
      "text": "これが私の名前を書く最初の欄なんですね。自分で書きます。"
    },
    {
      "id": "wait_with_lantern",
      "type": "dialogue",
      "speaker": "luca",
      "text": "僕は灯りを持つよ。急がなくていい。手が震えるなら、膝の代わりに僕の帳面の上で。"
    },
    {
      "id": "hide_elise",
      "type": "character.hide",
      "character": "elise"
    },
    {
      "id": "hide_luca",
      "type": "character.hide",
      "character": "luca"
    },
    {
      "id": "return_to_bell_tower",
      "type": "background",
      "background": "veyre_gate"
    },
    {
      "id": "file_objection",
      "type": "dialogue",
      "speaker": null,
      "text": "モルテはもう一度、街を横切った。夜明けの鐘が鳴る前に書面を異議箱へ入れると、投函口の小窓に青く『審理まで保留』の文字が浮かんだ。控えを持って二人のもとへ戻る頃には、パン屋の窯に火が入っていた。"
    },
    {
      "id": "objection_ending",
      "type": "dialogue",
      "speaker": null,
      "text": "結末・審理までの朝\n契約は保留になった。エリーズとルカは、温かい朝食をとってから一緒に審理へ行く。モルテの分の椅子も、二人は空けておいた。"
    },
    {
      "id": "choose_hearing_preparation",
      "type": "choice",
      "options": [
        {
          "text": "審理に付き添い、原本で見た空欄を伝える",
          "next": "part_004"
        },
        {
          "text": "審理までに工房へ行き、完済の受取証を探す",
          "next": "part_005"
        }
      ]
    }
  ]
});
