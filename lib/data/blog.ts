export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readMinutes: number;
  /** Simple paragraph blocks – production would use MDX/CMS. */
  sections: { heading?: string; body: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "hogyan-valassz-kezdokent",
    title: "Hogyan válassz kezdőként?",
    excerpt: "Az első vásárlás izgalmas, de nem kell hozzá bátorság – csak néhány jó szempont. Ebben az útmutatóban végigvesszük, mire figyelj.",
    category: "Kezdőknek",
    readMinutes: 5,
    sections: [
      { body: "Az első intim termék kiválasztása sokaknak tűnik nagy lépésnek, pedig igazából csak néhány praktikus szempontot érdemes végiggondolni. A legfontosabb: nincs jó vagy rossz választás – csak az számít, hogy te kényelmesen érezd magad." },
      { heading: "Kezdj kicsiben", body: "A kompakt, egyszerűen kezelhető termékek ideális belépőt jelentenek. A kevesebb funkció eleinte előny: könnyebb megismerni, mi esik jól. A mi kínálatunkban a „Kezdőbarát” címke jelzi ezeket a termékeket." },
      { heading: "Az anyag a legfontosabb", body: "Válassz mindig testbarát, pórusmentes anyagot – orvosi szilikont, üveget vagy ABS műanyagot. Ezek higiénikusak, tartósak és nem tartalmaznak káros lágyítószereket." },
      { heading: "A síkosító nem extra, hanem alap", body: "Egy jó vízbázisú síkosító minden élményt kényelmesebbé tesz, és minden termékkel biztonságosan használható. Ha egyetlen kiegészítőt veszel, ez legyen az." },
      { heading: "Bízd magad az ajánlónkra", body: "Ha bizonytalan vagy, töltsd ki a termékajánló kvízünket – hat rövid kérdés alapján személyre szabott, kezdőbarát válogatást kapsz." },
    ],
  },
  {
    slug: "miert-fontos-a-testbarat-anyag",
    title: "Miért fontos a testbarát anyag?",
    excerpt: "Nem minden anyag egyenlő. Elmagyarázzuk, mit jelent a testbarát jelölés, és miért éri meg odafigyelni rá.",
    category: "Biztonság",
    readMinutes: 4,
    sections: [
      { body: "A „testbarát” (body-safe) jelölés azt jelenti, hogy a termék anyaga pórusmentes, nem tartalmaz ftalátokat vagy más aggályos lágyítószereket, és biztonságosan érintkezhet a bőrrel és a nyálkahártyával." },
      { heading: "Melyik anyagok testbarátok?", body: "Az orvosi (platina) szilikon, a boroszilikát üveg, a rozsdamentes acél és az ABS műanyag a legmegbízhatóbb választások. Ezek nem szívják be a szennyeződést, így alaposan tisztíthatók." },
      { heading: "Mire figyelj vásárláskor?", body: "Kerüld a nagyon olcsó, jelöletlen anyagú termékeket és az erős vegyszerszagot. Nálunk minden termékleírásban feltüntetjük az anyagot és a testbarát minősítést." },
      { heading: "A tisztítás is hozzátartozik", body: "A testbarát anyag csak megfelelő tisztítással marad higiénikus: használat előtt és után tisztítsd meg a terméket, és tárold pormentes tasakban." },
    ],
  },
  {
    slug: "hogyan-valassz-sikositot",
    title: "Hogyan válassz síkosítót?",
    excerpt: "Vízbázisú, szilikonos vagy hibrid? Gyors útmutató, hogy elsőre a legjobbat válaszd.",
    category: "Útmutató",
    readMinutes: 4,
    sections: [
      { body: "A síkosító a legegyszerűbb módja annak, hogy minden intim élmény kényelmesebb legyen. A választásnál két dolog számít: mivel használod, és milyen érzetet szeretnél." },
      { heading: "Vízbázisú: az univerzális", body: "Minden játékszerrel és óvszerrel kompatibilis, könnyen lemosható, nem hagy foltot. Ha egyet kell választani, ez az. Hátránya, hogy időnként újra kell adagolni." },
      { heading: "Szilikon alapú: a tartós", body: "Selymes, hosszan kitartó érzet, vízben is működik. Latex óvszerrel biztonságos, de szilikon játékokkal nem ajánlott, mert károsíthatja a felületüket." },
      { heading: "Hibrid: a kettő között", body: "A hibrid formulák a vízbázis könnyű tisztíthatóságát és a szilikon tartósságát ötvözik – jó kompromisszum, ha nem akarsz dönteni." },
      { heading: "Érzékeny bőrre", body: "Válassz illatmentes, aloe verás vagy kifejezetten érzékeny bőrre szánt formulát, és kerüld a színezékeket." },
    ],
  },
  {
    slug: "vizbazisu-vs-szilikon-sikosito",
    title: "Vízbázisú vs. szilikon alapú síkosító",
    excerpt: "A két legnépszerűbb típus részletes összehasonlítása – mikor melyiket érdemes választani?",
    category: "Útmutató",
    readMinutes: 3,
    sections: [
      { body: "A leggyakoribb kérdés, amit kapunk: vízbázisú vagy szilikonos síkosítót vegyek? A rövid válasz: ha játékszerrel használod, vízbázisút. A hosszabb válasz árnyaltabb." },
      { heading: "Kompatibilitás", body: "A vízbázisú síkosító mindennel biztonságos: latex óvszerrel, szilikon, üveg és fém játékokkal is. A szilikon alapú síkosító szilikon játékszerekkel nem használható, mert idővel mattá, ragacsossá teheti a felületet." },
      { heading: "Tartósság és érzet", body: "A szilikonos tovább kitart és selymesebb érzetű – zuhany alatt is működik. A vízbázisú könnyebb, természetesebb érzetet ad, de előfordulhat, hogy újra kell adagolni." },
      { heading: "Tisztítás", body: "A vízbázisú vízzel leöblíthető, a szilikonos szappanos lemosást igényel, textílián foltot hagyhat." },
      { heading: "A mi ajánlásunk", body: "Kezdőknek: vízbázisú. Gyakorlott felhasználóknak érdemes mindkettőt tartani – más-más alkalomra." },
    ],
  },
  {
    slug: "hogyan-tisztitsd-az-intim-termekeket",
    title: "Hogyan tisztítsd az intim termékeket?",
    excerpt: "A megfelelő tisztítás higiénikus, meghosszabbítja a termék élettartamát, és mindössze egy percet vesz igénybe.",
    category: "Ápolás",
    readMinutes: 4,
    sections: [
      { body: "Az intim termékek tisztítása nem bonyolult, de kihagyhatatlan: használat előtt és után is érdemes megtenni." },
      { heading: "Az alapok", body: "Langyos víz és illatmentes, kímélő szappan vagy játéktisztító spray a legtöbb termékhez tökéletes. A tisztító spray-t fújd a felületre, hagyd hatni fél percig, majd töröld át." },
      { heading: "Elektromos termékek", body: "A vízálló termékek folyó víz alatt tisztíthatók; a nem vízállóknál nedves ruhával töröld át a felületet, ügyelve a töltőcsatlakozóra." },
      { heading: "Szárítás és tárolás", body: "Hagyd teljesen megszáradni levegőn, majd tárold pormentes szatén- vagy pamuttasakban, külön a többi terméktől. A szilikon termékek felületét ápolópúderrel tarthatod selymesen." },
      { heading: "Mit kerülj?", body: "Alkoholos, agresszív tisztítószerek, forró víz a nem hőálló anyagoknál, és a közös tárolás – egyes anyagok reakcióba léphetnek egymással." },
    ],
  },
  {
    slug: "diszkret-ajandekotletek-paroknak",
    title: "Diszkrét ajándékötletek pároknak",
    excerpt: "Évforduló, Valentin-nap vagy csak úgy? Ízléses ötletek, amelyekkel biztosan nem lősz mellé.",
    category: "Ajándék",
    readMinutes: 5,
    sections: [
      { body: "Egy jól kiválasztott intim ajándék nem kínos – figyelmes. A kulcs az ízléses csomagolás, a kezdőbarát választás és a közös élmény ígérete." },
      { heading: "A biztonságos befutók", body: "Masszázsolaj, masszázsgyertya vagy egy elegáns fürdőrituálé-szett: olyan ajándékok, amelyek minden párnak működnek, és a lassú, közös estékről szólnak." },
      { heading: "Egy fokkal merészebb", body: "A páros játékkocka vagy egy randevú-doboz játékos módon hoz új színt a kapcsolatba, anélkül hogy bárkit kényelmetlen helyzetbe hozna." },
      { heading: "A közös felfedezőknek", body: "A kezdőbarát páros szettek – vibrációs gyűrű, selyem szemmaszk, síkosító – mindent tartalmaznak az első közös kalandhoz." },
      { heading: "A csomagolás nálunk alapból diszkrét", body: "Minden rendelést semleges dobozban, feltűnésmentes feladóval küldünk – az ajándék meglepetés marad." },
    ],
  },
  {
    slug: "kezdobarat-bdsm-biztonsag-kommunikacio-beleegyezes",
    title: "Kezdőbarát BDSM: biztonság, kommunikáció, beleegyezés",
    excerpt: "A BDSM alapja nem az eszköz, hanem a bizalom. Útmutató az első lépésekhez – felelősen.",
    category: "Kezdőknek",
    readMinutes: 6,
    sections: [
      { body: "A BDSM iránti érdeklődés teljesen természetes, és a belépéshez nem kell más, mint nyitott kommunikáció, kölcsönös bizalom és néhány alapszabály." },
      { heading: "A beleegyezés mindenek előtt", body: "Minden közös játék alapja az előzetes, egyértelmű és bármikor visszavonható beleegyezés. Beszéljétek át előre, mi fér bele és mi nem – és ezt mindkét fél bármikor módosíthatja." },
      { heading: "Biztonsági szó", body: "Válasszatok egy hétköznapi szót (pl. „piros”), ami azonnal megállítja a játékot. A biztonsági szó nem hangulatrontás – épp ez teszi lehetővé az elengedést." },
      { heading: "Kezdjetek puhán", body: "Az első eszközök legyenek puhák és könnyen oldhatók: szatén szemmaszk, plüss bilincs, selyemszalag. Kerüljétek a merev rögzítést és a nyakra gyakorolt nyomást." },
      { heading: "Utógondoskodás", body: "A játék után szánjatok időt egymásra: egy takaró, egy pohár víz, egy beszélgetés. Az utógondoskodás (aftercare) ugyanúgy a BDSM része, mint maga a játék." },
      { heading: "Honnan indulj?", body: "A kezdőbarát BDSM szettjeink beleegyezés-kártyákat és biztonsági útmutatót is tartalmaznak – nem véletlenül: a tudás az igazi belépő." },
    ],
  },
  {
    slug: "hogyan-allits-ossze-paros-ajandekcsomagot",
    title: "Hogyan állíts össze páros ajándékcsomagot?",
    excerpt: "Saját kezűleg összeállított csomag? A csomagépítőnkkel percek alatt megvan – kedvezménnyel.",
    category: "Ajándék",
    readMinutes: 4,
    sections: [
      { body: "A legjobb ajándékcsomag személyre szabott. Íme egy egyszerű recept, amivel nem lehet mellényúlni – és a csomagépítőnkben kedvezményt is kapsz rá." },
      { heading: "1. Az alap: egy közös élmény", body: "Válassz egy páros terméket – vibrációs gyűrű vagy távirányítós játék –, ami mindkét félnek élmény." },
      { heading: "2. A hangulat: masszázs", body: "Egy masszázsolaj vagy -gyertya lelassítja az estét, és a legtermészetesebb ráhangolódás." },
      { heading: "3. A praktikum: síkosító és tisztító", body: "A vízbázisú síkosító és egy játéktisztító nem látványos, de nélkülözhetetlen – ettől lesz teljes a csomag." },
      { heading: "4. A csomagolás", body: "Nálunk minden csomag elegáns, semleges dobozban érkezik. A csomagépítőben 2 termék felett 5%, 3 felett 8%, 4 felett 12% kedvezmény jár." },
    ],
  },
  {
    slug: "mit-jelent-a-halk-mukodes",
    title: "Mit jelent a halk működés?",
    excerpt: "Decibelek, motorok és diszkréció – mitől halk egy termék, és miért fontos ez sokaknak?",
    category: "Útmutató",
    readMinutes: 3,
    sections: [
      { body: "A halk működés az egyik leggyakoribb szempont vásárlóinknál – érthető okokból: a diszkréció a nyugodt élmény alapja." },
      { heading: "Mitől halk egy motor?", body: "A minőségi termékek körbezárt, rezgéscsillapított motort használnak, és a szilikon bevonat tovább tompítja a hangot. A „suttogóhalk” termékek jellemzően 40 dB alatt maradnak – ez halk beszélgetés hangereje." },
      { heading: "Mire figyelj?", body: "A termékleírásainkban külön jelöljük a halk működésű termékeket. A léghullámos technológiájú stimulálók és a prémium motoros vibrátorok általában a leghalkabbak." },
      { heading: "Extra diszkréció", body: "Egy ajtó, egy takaró vagy háttérzene tovább csökkenti a hallható hangot – de egy jó minőségű, halk termékkel erre ritkán van szükség." },
    ],
  },
  {
    slug: "milyen-termek-illik-hozzad",
    title: "Milyen termék illik hozzád?",
    excerpt: "Típusok, élmények, preferenciák – és egy kvíz, ami 2 perc alatt személyre szabott választ ad.",
    category: "Kezdőknek",
    readMinutes: 4,
    sections: [
      { body: "A kínálat elsőre hatalmasnak tűnhet, pedig néhány egyszerű kérdéssel gyorsan leszűkíthető, mi való neked." },
      { heading: "Külső, belső vagy mindkettő?", body: "A külső stimulálók (minivibrátorok, léghullámos termékek) kezdőknek is ideálisak. A belső használatra szánt termékeknél a méret és az ív számít. A dupla stimulálók a kettőt kombinálják – ezek jellemzően haladóbb választások." },
      { heading: "Egyedül vagy párban?", body: "A páros termékek – gyűrűk, viselhető vibrátorok, távirányítós játékok – kifejezetten közös élményre készültek, de sok szóló termék is működik párban." },
      { heading: "Az életstílusod is számít", body: "Sokat utazol? Válassz kompakt, utazózáras terméket. Fontos a környezettudatosság? Az újratölthető modellek hosszú távon gazdaságosabbak és fenntarthatóbbak." },
      { heading: "A leggyorsabb út", body: "Töltsd ki a „Segítünk megtalálni, ami hozzád illik” kvízünket: hat kérdés, két perc, és személyre szabott ajánlást kapsz egyezési pontszámmal." },
    ],
  },
];

export const blogMap = new Map(blogPosts.map((post) => [post.slug, post]));
