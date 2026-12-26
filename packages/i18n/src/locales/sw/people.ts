import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Watu",
  intro: "Nani ana akaunti, kila mtu anatumia Bot wapi na nini kingine anaruhusiwa kufanya.",
  introInviter:
    "Viungo vya mwaliko ulivyotengeneza. Kila kimoja humruhusu mtu mmoja kufungua akaunti.",
  forbidden: "Ni mmiliki tu, au mtu aliyeruhusiwa na mmiliki kualika watu, anayeweza kufungua hii.",
  loadError: "Imeshindwa kupakia watu.",
  list: "Akaunti",
  closed: "Akaunti zilizofungwa",
  closedSince: "Ilifungwa tarehe {{date}}",
  you: "{{name}} (wewe)",
  everything: "Mmiliki · kila Bot na kila ruhusa",
  role: {
    label: "Jukumu",
    owner: "Mmiliki",
    member: "Mwanachama",
    ownerHint:
      "Hufanya kila kitu kwenye eneo la kazi na hufanya kazi na kila Bot. Magumzo ya faragha ya watu wengine hubaki yamefungwa kwake.",
    memberHint: "Hutumia Bot unaompa na hufanya unachowasha hapa chini.",
    last: "Eneo la kazi linahitaji mmiliki mmoja, kwa hiyo mfanye mtu mwingine kuwa mmiliki kwanza.",
    made: "{{name}} sasa ni mmiliki.",
    removed: "{{name}} sasa ni mwanachama.",
    failed: "Imeshindwa kubadilisha hilo. Jaribu tena.",
  },
  permissions: {
    title: "Kwenye eneo la kazi",
    makeBots: "Kuunda Bot",
    files: "Folda ya kazi",
    budget: "Bajeti",
    invite: "Kualika watu",
  },
  hints: {
    makeBots:
      "Bot wake huendesha amri ndani ya container, lakini hatua za kwenye kivinjari hufanyika kwenye seva yenyewe. Washa hii tu kwa watu unaowaamini na seva.",
    files: "Kufungua, kubadilisha na kufuta kila faili wanayofanyia kazi Bot.",
    budget: "Kuona gharama, na kubadilisha bajeti za eneo la kazi na za Bot anaowatumia.",
    invite: "Kumpa mtu mpya ruhusa zisizozidi alizonazo mwenyewe.",
  },
  switch: {
    makeBots: "{{name}} anaweza kuunda Bot",
    files: "{{name}} anaweza kutumia folda ya kazi",
    budget: "{{name}} anaweza kubadilisha bajeti",
    invite: "{{name}} anaweza kualika watu",
  },
  changedMeanwhile: "Mtu amebadilisha hii wakati huohuo. Iangalie tena, kisha uibadilishe.",
  saveFailed: "Imeshindwa kuhifadhi hilo. Jaribu tena.",
  close: {
    title: "Funga akaunti",
    hint: "Ataondolewa kwenye akaunti kila mahali na hataweza kuingia. Magumzo na Bot wake hubaki kwa wakati utakapoifungua tena.",
    own: "Huwezi kufunga akaunti yako mwenyewe. Mmiliki mwingine anaweza.",
    reopen: "Fungua akaunti tena",
    reopenHint: "Ataingia kama awali na kupata tena Bot na magumzo yake.",
    done: "Akaunti ya {{name}} imefungwa.",
    undo: "Tendua",
    reopened: "Akaunti ya {{name}} imefunguliwa tena.",
    failed: "Imeshindwa kubadilisha akaunti. Jaribu tena.",
  },
};
