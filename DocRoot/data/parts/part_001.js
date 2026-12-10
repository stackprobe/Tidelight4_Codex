StoryWalkScenario.register({
  "schemaVersion": 1,
  "id": "part_001",
  "title": "鐘の鳴る街",
  "steps": [
    {
      "id": "ash_road",
      "type": "background",
      "background": "ash_road"
    },
    {
      "id": "show_morte",
      "type": "character.show",
      "character": "morte",
      "position": "center",
      "expression": "normal"
    },
    {
      "id": "former_reaper",
      "type": "dialogue",
      "speaker": "morte",
      "text": "私の名前はモルテ・メメント。メメント家といえば、死神の名門。私も一応、死神だった。"
    },
    {
      "id": "first_job",
      "type": "dialogue",
      "speaker": "morte",
      "text": "初仕事で、連れていくはずの魂を取り逃がした。聞かれるたびに言い訳を考えるのが面倒で、仕事ごと辞めた。"
    },
    {
      "id": "looking_for_supper",
      "type": "dialogue",
      "speaker": "morte",
      "text": "それからは人間の道を歩いてる。行き先は決めてない。今日は屋根と、温かいスープがあればいい。"
    },
    {
      "id": "veyre_gate",
      "type": "background",
      "background": "veyre_gate"
    },
    {
      "id": "arrive_at_veyre",
      "type": "dialogue",
      "speaker": null,
      "text": "雨に追われて街道をたどるうち、モルテは城壁都市ヴェイルに流れ着いた。城門をくぐると、鐘楼の下から焼きたてのパンの匂いがした。"
    },
    {
      "id": "lost_in_veyre",
      "type": "dialogue",
      "speaker": "morte",
      "text": "宿は……あっちかな。さっきもこの鐘の下を通った気がするけど。"
    },
    {
      "id": "hear_the_pair",
      "type": "dialogue",
      "speaker": null,
      "text": "近道に見えた路地は、屋根の落ちた回廊に続いていた。柱の陰で若い男女が手を握り合っている。聞こえたのは、今夜ここで二人とも死ぬ、という言葉だった。"
    },
    {
      "id": "veyre_cloister",
      "type": "background",
      "background": "veyre_cloister"
    },
    {
      "id": "interrupt",
      "type": "dialogue",
      "speaker": "morte",
      "text": "待って。こっちに灯りがある。二人とも、ひとまずこっちへ来て。話はそれから聞く。"
    },
    {
      "id": "hide_morte",
      "type": "character.hide",
      "character": "morte"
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
      "id": "sit_together",
      "type": "dialogue",
      "speaker": null,
      "text": "モルテがランタンのそばに座ると、先にエリーズが腰を下ろした。ルカも少し迷ってから、その隣に座った。"
    },
    {
      "id": "marriage_contract",
      "type": "dialogue",
      "speaker": "elise",
      "text": "私、エリーズ。明日の朝、工房の借金のかたに婚姻契約が発効します。ルカと逃げるつもりでした。でも門を出ようとすると、契約の印が熱を持つんです。"
    },
    {
      "id": "desperation",
      "type": "dialogue",
      "speaker": "luca",
      "text": "ルカです。朝になったら彼女が連れていかれると思って、それで僕たち……。"
    },
    {
      "id": "give_them_bread",
      "type": "dialogue",
      "speaker": null,
      "text": "モルテは旅の残りのパンを割って二人に渡した。「朝までまだある。今夜はまず、二人でここにいて。私も戻る」"
    },
    {
      "id": "hearing_clause",
      "type": "dialogue",
      "speaker": "elise",
      "text": "鐘が鳴る前に異議が届けば、契約は保留になります。原本は鐘楼。工房には、借金を返し終えたときの受取証もあります。でも、もう何を先にしたらいいのか……。"
    },
    {
      "id": "stay_with_elise",
      "type": "dialogue",
      "speaker": "luca",
      "text": "エリーズ、僕はここにいるよ。モルテさん、手がかりになりそうなら、この控えを。契約を書き写したんです。"
    },
    {
      "id": "take_the_copy",
      "type": "dialogue",
      "speaker": null,
      "text": "差し出された控えには、ルカの細い字が詰まっていた。工房の目印と鍵の場所をエリーズに聞いて、モルテは控えを外套にしまった。宿探しは後回しだ。"
    },
    {
      "id": "choose_first_stop",
      "type": "choice",
      "options": [
        {
          "text": "鐘楼へ行き、契約の原本を確かめる",
          "next": "part_002"
        },
        {
          "text": "工房へ行き、完済の受取証を探す",
          "next": "part_003"
        }
      ]
    }
  ]
});
