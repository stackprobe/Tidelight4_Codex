StoryWalkScenario.register({
  "schemaVersion": 1,
  "id": "part_003",
  "title": "返し終えた借り",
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
      "id": "reach_workshop",
      "type": "dialogue",
      "speaker": null,
      "text": "エリーズに教わった青い窓を探して、モルテは石畳を二度往復した。細い横丁を抜けた先に、明かりを落としたガラス工房があった。"
    },
    {
      "id": "find_receipt",
      "type": "dialogue",
      "speaker": null,
      "text": "軒下に預けてある鍵で戸を開け、炉の脇の帳面をめくる。最後の頁に挟まれていた受取証には、完済の日付と債権者の封蝋が残っていた。"
    },
    {
      "id": "match_the_seals",
      "type": "dialogue",
      "speaker": "morte",
      "text": "控えの封印番号と同じ。借りが済んでるなら、この借金に結びつけた条項も外せる。"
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
      "id": "check_receipt_together",
      "type": "dialogue",
      "speaker": null,
      "text": "モルテは回廊まで戻り、受取証をエリーズの膝に置いた。ルカは書き写しと照らし合わせ、完済の条項を探した。"
    },
    {
      "id": "request_release",
      "type": "dialogue",
      "speaker": "elise",
      "text": "完済の証を登記に届ければ、担保の条項は失効する。……私が届けたいです。ルカ、一緒に来て。"
    },
    {
      "id": "go_together",
      "type": "dialogue",
      "speaker": "luca",
      "text": "うん。まだ歩幅が合わないかもしれないから、ゆっくり行こう。"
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
      "id": "record_release",
      "type": "dialogue",
      "speaker": null,
      "text": "三人で鐘楼の登記窓口へ向かった。エリーズが受取証を照合台に置くと、控えの封印がほどけ、婚姻条項の文字が消えた。ルカは、さっきまで震えていた手で控えをそっと閉じた。"
    },
    {
      "id": "release_ending",
      "type": "dialogue",
      "speaker": null,
      "text": "結末・門の先へ\n契約の印が消えたエリーズは、ルカと並んで城門をくぐる。モルテは見送りのあと、夕べから探していたスープにようやくありつく。"
    },
    {
      "id": "choose_after_the_gate",
      "type": "choice",
      "options": [
        {
          "text": "街道で二人に追いつき、次の宿場まで同行する",
          "next": "part_006"
        },
        {
          "text": "鐘楼へ戻り、完済後も契約が残った経緯を調べる",
          "next": "part_007"
        }
      ]
    }
  ]
});
