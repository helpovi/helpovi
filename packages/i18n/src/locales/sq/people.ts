import type { Translated } from "../../translation";

export const people: Translated = {
  title: "Njerëzit",
  intro: "Kush ka llogari, cilët Botë përdor secili dhe çfarë tjetër mund të bëjë.",
  introInviter: "Linket e ftesës që krijove. Secili lejon një person të krijojë llogari.",
  forbidden: "Këtë e hap vetëm një pronar, ose dikush që ka leje prej tij të ftojë njerëz.",
  loadError: "Njerëzit nuk u ngarkuan.",
  list: "Llogaritë",
  closed: "Llogaritë e mbyllura",
  closedSince: "E mbyllur më {{date}}",
  you: "{{name}} (ti)",
  everything: "Pronar · çdo Bot dhe çdo leje",
  role: {
    label: "Roli",
    owner: "Pronar",
    member: "Anëtar",
    ownerHint:
      "Bën gjithçka në hapësirën e punës dhe punon me çdo Bot. Bisedat private të të tjerëve i mbeten të mbyllura.",
    memberHint: "Përdor Botët që i jep dhe bën atë që aktivizon më poshtë.",
    last: "Hapësirës së punës i duhet një pronar, prandaj më parë bëj pronar dikë tjetër.",
    made: "{{name}} ka tani rolin e pronarit.",
    removed: "{{name}} ka tani rolin e anëtarit.",
    failed: "Kjo nuk u ndryshua. Provo përsëri.",
  },
  permissions: {
    title: "Në hapësirën e punës",
    makeBots: "Krijon Botë",
    files: "Dosja e punës",
    budget: "Buxheti",
    invite: "Fton njerëz",
  },
  hints: {
    makeBots:
      "Botët që krijon ekzekutojnë komanda në një kontejner, por hapat në shfletues kryhen në vetë serverin. Aktivizoje vetëm për njerëz të cilëve ua beson serverin.",
    files: "Hap, ndryshon dhe fshin çdo skedar me të cilin punojnë Botët.",
    budget: "Sheh kostot dhe ndryshon buxhetet e hapësirës së punës dhe të Botëve që përdor.",
    invite: "Nuk i jep një personi të ri më shumë se sa ka vetë.",
  },
  switch: {
    makeBots: "{{name}} mund të krijojë Botë",
    files: "{{name}} mund të përdorë dosjen e punës",
    budget: "{{name}} mund të ndryshojë buxhetet",
    invite: "{{name}} mund të ftojë njerëz",
  },
  changedMeanwhile: "Dikush e ndryshoi këtë ndërkohë. Shikoje përsëri, pastaj ndryshoje.",
  saveFailed: "Kjo nuk u ruajt. Provo përsëri.",
  close: {
    title: "Mbyll llogarinë",
    hint: "Del nga të gjitha pajisjet dhe nuk hyn dot më. Bisedat dhe Botët mbeten për kur ta hapësh përsëri.",
    own: "Llogarinë tënde nuk e mbyll dot vetë. E mbyll një pronar tjetër.",
    reopen: "Hape përsëri llogarinë",
    reopenHint: "Hyn si më parë dhe i rimerr Botët dhe bisedat e veta.",
    done: "Llogaria që ka {{name}} u mbyll.",
    undo: "Zhbëj",
    reopened: "Llogaria që ka {{name}} është përsëri e hapur.",
    failed: "Llogaria nuk u ndryshua. Provo përsëri.",
  },
};
