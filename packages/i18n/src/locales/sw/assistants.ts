import type { Translated } from "../../translation";

export const assistants: Translated = {
  title: "Wasaidizi wa akili bandia",
  intro:
    "Msaidizi wa akili bandia unayemtumia kwingine, kama ChatGPT au Claude, anaweza kufanya kazi kwenye Helpovi kwa niaba yako. Anaweza kufanya kila kitu unachoweza kufanya hapa.",
  loadFailed: "Imeshindwa kupakia wasaidizi.",
  address: {
    title: "Anwani kwa ajili ya wasaidizi",
    row: "Anwani ya Helpovi hii",
    copy: "Nakili anwani",
    copied: "Imenakiliwa",
    footer:
      "Mpe msaidizi unayemtumia wewe mwenyewe. Msaidizi atakuomba idhini hapa kabla ya kufanya lolote.",
    localOnly:
      "Anwani hii inafanya kazi tu kwa programu ya msaidizi kwenye kompyuta hii. ChatGPT na wasaidizi wengine walio mtandaoni wanahitaji anwani ya https inayofikia Helpovi hii kutoka nje.",
    setUp: "Weka ufikiaji wa mbali",
    askOwner: "Mmiliki huweka hilo kwenye Mipangilio, Ufikiaji wa mbali.",
  },
  steps: {
    title: "Jinsi ya kuunganisha",
    chatgptTitle: "ChatGPT",
    chatgpt:
      "Kwenye mipangilio ya ChatGPT, ongeza kiunganishi maalum, pia kinaitwa seva ya MCP. Bandika anwani iliyo juu na uchague OAuth kama njia ya kuingia. Kisha ChatGPT itafungua Helpovi hii, ambapo utaingia na kuchagua Ruhusu.",
    othersTitle: "Claude, Cursor, Codex na wengine",
    others:
      "Ongeza seva ya MCP ya mbali yenye anwani iliyo juu. Msaidizi atafungua Helpovi hii na kukuomba vivyo hivyo.",
  },
  connected: {
    title: "Wasaidizi waliounganishwa",
    empty: "Bado hakuna. Msaidizi ataonekana hapa ukishamruhusu.",
    lastUsed: "Mara ya mwisho: {{time}}",
    neverUsed: "Bado hajatumika",
    where: "{{host}} · {{used}}",
    disconnect: "Tenganisha",
    disconnectFailed: "Imeshindwa kumtenganisha. Jaribu tena.",
    footer: "Msaidizi aliyetenganishwa husimama papo hapo. Anaweza kukuomba tena.",
  },
  consent: {
    title: "Unganisha msaidizi",
    signInFirst: "Ingia kwanza. Kisha uamue kama msaidizi anaweza kufanya kazi hapa kama wewe.",
    body: "{{assistant}} anaomba kufanya kazi kwenye Helpovi kama {{name}}.",
    unnamed: "Msaidizi",
    can: "Ataweza kufanya kila kitu unachoweza kufanya hapa: kuzungumza na Bot wako, kutoa na kufuatilia kazi, kusoma faili na kubadilisha mipangilio.",
    returns:
      "Ukishachagua, utarudi kwenye {{host}}. Ruhusu tu ikiwa wewe mwenyewe ndiye uliyeanzisha hili huko.",
    returnsToApp:
      "Ukishachagua, utarudi kwenye programu iliyo kwenye kompyuta hii. Ruhusu tu ikiwa wewe mwenyewe ndiye uliyeanzisha hili kwenye programu hiyo.",
    undo: "Unaweza kumtenganisha wakati wowote kwenye Mipangilio, Wasaidizi wa akili bandia.",
    allow: "Ruhusu",
    deny: "Kataa",
    working: "Inaunganisha…",
    left: "Imekamilika. Unaweza kurudi kwa msaidizi wako.",
    nothing:
      "Hakuna cha kuidhinisha hapa. Anzia kwenye msaidizi wako. Atafungua ukurasa huu akikuhitaji.",
    stale: "Ombi hili halifanyi kazi tena. Anza upya kwenye msaidizi wako.",
    failed: "Imeshindwa kufikia seva. Jaribu tena.",
  },
};
