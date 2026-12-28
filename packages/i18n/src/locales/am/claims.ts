import type { Translated } from "../../translation";

export const claims: Translated = {
  proven: "ተረጋግጧል",
  script: "በስክሪፕት ተሠርቷል፣ አገልግሎቱ አላረጋገጠም",
  unconfirmed: "አልተረጋገጠም",
  title: {
    proven: "መዝገቡ መሠራቱን ያሳያል",
    script: "አገልግሎቱ አላረጋገጠውም",
    unconfirmed: "መዝገቡ አያሳየውም",
  },
  explain: {
    proven: "{{name}} እነዚህን ጥሪዎች አድርጓል፤ ሁሉም ተሳክተዋል።",
    script: "{{name}} ስክሪፕት ወይም ድረ-ገጽ ተጠቅሟል። ተፈጽሟል፤ አገልግሎቱ ራሱ ግን ተሠርቷል አላለም።",
    unconfirmed: "{{name}} ተሠርቷል ይላል፤ ከጀርባው ግን ምንም የተሳካ ጥሪ የለም።",
  },
  said: "{{name}} ምን አለ",
  open: "በ{{site}} ላይ ክፈት",
  number: "ቁጥር፦ {{number}}",
  check: "ፈትሽ",
  ask: "ይህ በእውነት መሠራቱን በአገልግሎቱ ራሱ ተመልክተህ ያገኘኸውን ንገረኝ። ከማወቅህ በፊት እንደገና አትሥራው፦\n\n{{words}}",
  nobodyChecked: "ማንም አልፈተሸውም።",
};
