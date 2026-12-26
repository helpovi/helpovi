import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Nies",
  intro: "Min għandu kont, liema Bots tuża kull persuna u x’iktar tista’ tagħmel.",
  introInviter: "Il-links tal-istedina li għamilt. Kull wieħed iħalli persuna waħda toħloq kont.",
  forbidden: "Dan jistgħu jiftħuh biss is-sidien, jew min tħalla jistieden nies minn sid.",
  loadError: "In-nies ma llowdjawx.",
  list: "Kontijiet",
  closed: "Kontijiet magħluqa",
  closedSince: "Magħluq: {{date}}",
  you: "{{name}} (int)",
  everything: "Sid · il-Bots kollha u l-permessi kollha",
  role: {
    label: "Rwol",
    owner: "Sid",
    member: "Membru",
    ownerHint:
      "Jagħmel kollox fl-ispazju tax-xogħol u jaħdem ma’ kull Bot. Iċ-chats privati ta’ nies oħra jibqgħu magħluqa.",
    memberHint: "Juża l-Bots li tagħtih u jagħmel dak li tixgħel hawn taħt.",
    last: "L-ispazju tax-xogħol għandu bżonn sid, għalhekk l-ewwel agħmel lil xi ħadd ieħor sid.",
    made: "{{name}}: issa sid.",
    removed: "{{name}}: issa membru.",
    failed: "Il-bidla ma saritx. Erġa’ pprova.",
  },
  permissions: {
    title: "Fl-ispazju tax-xogħol",
    makeBots: "Oħloq Bots",
    files: "Folder tax-xogħol",
    budget: "Baġit",
    invite: "Stieden nies",
  },
  hints: {
    makeBots:
      "Il-Bots tal-persuna jħaddmu l-kmandi f’container, imma l-passi fil-browser isiru fuq is-server innifsu. Ixgħel dan biss għal nies li tafdahom bis-server.",
    files: "Iftaħ, ibdel u ħassar kull fajl li jaħdmu bih il-Bots.",
    budget:
      "Ara l-ispejjeż, u ibdel il-baġits tal-ispazju tax-xogħol u tal-Bots li tuża l-persuna.",
    invite: "Agħti lil persuna ġdida mhux iktar milli għandu min jistedinha.",
  },
  switch: {
    makeBots: "{{name}}: permess biex jinħolqu Bots",
    files: "{{name}}: permess biex jintuża l-folder tax-xogħol",
    budget: "{{name}}: permess biex jinbidlu l-baġits",
    invite: "{{name}}: permess biex jiġu mistiedna n-nies",
  },
  changedMeanwhile: "Xi ħadd bidel dan sadanittant. Erġa’ arah, imbagħad ibdlu.",
  saveFailed: "Il-bidla ma ġietx issejvjata. Erġa’ pprova.",
  close: {
    title: "Agħlaq il-kont",
    hint: "Il-persuna toħroġ minn kullimkien u ma tkunx tista’ tidħol. Iċ-chats u l-Bots tagħha jibqgħu għal meta terġa’ tiftħu.",
    own: "Ma tistax tagħlaq il-kont tiegħek stess. Jista’ jagħmel dan sid ieħor.",
    reopen: "Erġa’ iftaħ il-kont",
    reopenHint: "Il-persuna tidħol bħal qabel u terġa’ ssib il-Bots u ċ-chats tagħha.",
    done: "Il-kont ta’ {{name}} ingħalaq.",
    undo: "Reġġa’ lura",
    reopened: "Il-kont ta’ {{name}} reġa’ nfetaħ.",
    failed: "Il-kont ma nbidilx. Erġa’ pprova.",
  },
};
