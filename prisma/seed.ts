import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const lektionen = [
  {
    name: "L14",
    description: "Lektion 14 Vokabeln"
  },
  {
    name: "L15",
    description: "Lektion 15 Vokabeln"
  },
  {
    name: "4. Arbeit",
    description: "Vokabeln für die 4. Klassenarbeit"
  }
]

const vokabeln = [
  // L14 Vokabeln
  { latein: "mittere", deutsch: "schicken, senden", wortart: "Verb", stammformen: "misī, missum", lektionName: "L14" },
  { latein: "sustinere", deutsch: "aushalten, ertragen", wortart: "Verb", stammformen: "sustinuī, sustentum", lektionName: "L14" },
  { latein: "tangere", deutsch: "berühren", wortart: "Verb", stammformen: "tetigī, tāctum", lektionName: "L14" },
  { latein: "audēre", deutsch: "wagen, es wagen", wortart: "Verb", stammformen: "ausus sum", lektionName: "L14" },
  { latein: "cupiditās", deutsch: "Begierde, Verlangen", wortart: "Nomen", stammformen: "cupiditātis (f)", lektionName: "L14" },
  { latein: "dignitās", deutsch: "Würde, Ansehen", wortart: "Nomen", stammformen: "dignitātis (f)", lektionName: "L14" },
  { latein: "magnitūdō", deutsch: "Größe", wortart: "Nomen", stammformen: "magnitūdinis (f)", lektionName: "L14" },
  { latein: "potestās", deutsch: "Macht, Gewalt", wortart: "Nomen", stammformen: "potestātis (f)", lektionName: "L14" },
  { latein: "veritās", deutsch: "Wahrheit", wortart: "Nomen", stammformen: "veritātis (f)", lektionName: "L14" },
  { latein: "cōnstituere", deutsch: "beschließen, festsetzen", wortart: "Verb", stammformen: "cōnstituī, cōnstitūtum", lektionName: "L14" },
  { latein: "cōnsistere", deutsch: "bestehen, anhalten", wortart: "Verb", stammformen: "cōnstitī", lektionName: "L14" },
  { latein: "complēre", deutsch: "erfüllen, vollenden", wortart: "Verb", stammformen: "complēvī, complētum", lektionName: "L14" },

  // L15 Vokabeln
  { latein: "accēdere", deutsch: "sich nähern, herantreten", wortart: "Verb", stammformen: "accessī, accessum", lektionName: "L15" },
  { latein: "condōnāre", deutsch: "schenken, verzeihen", wortart: "Verb", stammformen: "condōnāvī, condōnātum", lektionName: "L15" },
  { latein: "dēserere", deutsch: "verlassen, im Stich lassen", wortart: "Verb", stammformen: "dēseruī, dēsertum", lektionName: "L15" },
  { latein: "exigere", deutsch: "anfordern, verlangen", wortart: "Verb", stammformen: "ēxēgī, ēxāctum", lektionName: "L15" },
  { latein: "īnferre", deutsch: "zufügen, antun", wortart: "Verb", stammformen: "intulī, illātum", lektionName: "L15" },
  { latein: "nōlī", deutsch: "wolle nicht!", wortart: "Verb", stammformen: "nōluisse", lektionName: "L15" },
  { latein: "remittere", deutsch: "zurückschicken, nachlassen", wortart: "Verb", stammformen: "remisī, remissum", lektionName: "L15" },
  { latein: "dignus", deutsch: "würdig", wortart: "Adjektiv", stammformen: "digna, dignum", lektionName: "L15" },
  { latein: "integer", deutsch: "unversehrt, ganz", wortart: "Adjektiv", stammformen: "integra, integrum", lektionName: "L15" },
  { latein: "proximus", deutsch: "der nächste, benachbart", wortart: "Adjektiv", stammformen: "proxima, proximum", lektionName: "L15" },
  { latein: "sollicitus", deutsch: "besorgt, unruhig", wortart: "Adjektiv", stammformen: "sollicita, sollicitum", lektionName: "L15" },
  { latein: "auxilium", deutsch: "Hilfe, Beistand", wortart: "Nomen", stammformen: "auxiliī (n)", lektionName: "L15" },

  // 4. Arbeit Vokabeln
  { latein: "amittere", deutsch: "verlieren", wortart: "Verb", stammformen: "āmisī, āmissum", lektionName: "4. Arbeit" },
  { latein: "commovere", deutsch: "bewegen, erschüttern", wortart: "Verb", stammformen: "commōvī, commōtum", lektionName: "4. Arbeit" },
  { latein: "cōnfirmāre", deutsch: "bestätigen, stärken", wortart: "Verb", stammformen: "cōnfirmāvī, cōnfirmātum", lektionName: "4. Arbeit" },
  { latein: "dēlecere", deutsch: "weglocken, abspenstig machen", wortart: "Verb", stammformen: "dēlēxit, dēlectum", lektionName: "4. Arbeit" },
  { latein: "dēsīderāre", deutsch: "vermissen, begehren", wortart: "Verb", stammformen: "dēsīderāvī, dēsīderātum", lektionName: "4. Arbeit" },
  { latein: "perīre", deutsch: "zugrunde gehen, umkommen", wortart: "Verb", stammformen: "periī, peritum", lektionName: "4. Arbeit" },
  { latein: "praestāre", deutsch: "leisten, übertreffen", wortart: "Verb", stammformen: "praestitī, praestātum", lektionName: "4. Arbeit" },
  { latein: "relinquere", deutsch: "zurücklassen", wortart: "Verb", stammformen: "reliquī, relictum", lektionName: "4. Arbeit" },
  { latein: "sistere", deutsch: "stellen, setzen", wortart: "Verb", stammformen: "stitī, statum", lektionName: "4. Arbeit" },
  { latein: "trānsferre", deutsch: "hinübertragen, versetzen", wortart: "Verb", stammformen: "transtulī, trānslātum", lektionName: "4. Arbeit" },
  { latein: "auctōritās", deutsch: "Ansehen, Einfluss", wortart: "Nomen", stammformen: "auctōritātis (f)", lektionName: "4. Arbeit" },
  { latein: "cōnsilium", deutsch: "Plan, Rat", wortart: "Nomen", stammformen: "cōnsiliī (n)", lektionName: "4. Arbeit" },
]

async function main() {
  console.log("Start seeding...")

  // Lektionen erstellen
  for (const lektion of lektionen) {
    await prisma.lektion.upsert({
      where: { name: lektion.name },
      update: {},
      create: lektion
    })
  }
  console.log("Lektionen erstellt")

  // Alle Lektionen laden
  const lektionMap = new Map<string, string>()
  const allLektionen = await prisma.lektion.findMany()
  for (const l of allLektionen) {
    lektionMap.set(l.name, l.id)
  }

  // Vokabeln erstellen
  for (const v of vokabeln) {
    const lektionId = lektionMap.get(v.lektionName)
    if (!lektionId) continue

    await prisma.vokabel.upsert({
      where: {
        latein: v.latein
      },
      update: {},
      create: {
        latein: v.latein,
        deutsch: v.deutsch,
        wortart: v.wortart,
        stammformen: v.stammformen,
        lektionId: lektionId
      }
    })
  }
  console.log("Vokabeln erstellt")

  console.log("Seeding finished!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
