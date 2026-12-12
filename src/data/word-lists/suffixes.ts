import { parseList, type WordList } from "./types";

export const suffixLists: WordList[] = [
  {
    slug: "sufijo-y",
    number: 5,
    title: "Sufijo -Y (adjetivos)",
    category: "sufijos",
    intro: "Sustantivo o verbo + -y = adjetivo: bump → bumpy, wealth → wealthy. Reconocer la terminación te dice que la palabra es un adjetivo, y eso resuelve muchas preguntas de la Part 5.",
    tip: "Learn each adjective, repeat them as many times as needed, work on possible accents, listen to each word again, make sentences, record yourself, find synonyms & antonyms, come up with new words & new sentences in context, share them with your classmates- then record yourself once again- relisten to yourself and work on your pronunciation and fluency. Be heedful of word families...",
    words: parseList(
      `
bumpy|lleno de baches; con turbulencia|The flight was bumpy because of the storm.|rough|smooth||bump (bache)
flaky|escamoso; poco confiable (informal)|The pastry is light and flaky.|crumbly|reliable||flake (escama, copo)
cheeky|descarado, atrevido|He gave a cheeky answer to the manager.|impudent|polite||cheek (descaro; mejilla)
greedy|codicioso, glotón|Greedy landlords raised the rent again.|selfish|generous||greed (codicia)
wealthy|adinerado, rico|The resort attracts wealthy tourists.|rich|poor||wealth (riqueza)
tidy|ordenado|Keep the meeting room tidy.|neat|messy||tide (en inglés antiguo, "tiempo, orden")
steady|constante, estable|Sales have shown steady growth.|stable|unstable||stead (lugar)
shiny|brillante|The showroom was full of shiny new cars.|glossy|dull||shine (brillar)
snowy|nevado, con nieve|Flights may be delayed on snowy days.|wintry|||snow (nieve)
sticky|pegajoso; complicado|We're in a sticky situation with the client.|tacky|||stick (pegar)
chilly|frío, fresco|It's chilly in the office; turn up the heating.|cold|warm||chill (frío)
smokey|lleno de humo; ahumado|The restaurant serves smokey barbecue ribs.|smoky||La forma más común es "smoky" (sin e).|smoke (humo)
thirsty|sediento|Hikers get thirsty quickly in this heat.|parched|||thirst (sed)
smiley|sonriente|The smiley receptionist greeted every guest.|cheerful|grumpy|Informal; también es el nombre del emoji 🙂.|smile (sonrisa)
earthy|terroso; sencillo, natural|The wine has an earthy flavor.|natural|refined||earth (tierra)
`,
      "adjetivo"
    ),
  },
  {
    slug: "sufijo-ness",
    number: 6,
    title: "Sufijo -NESS (sustantivos)",
    category: "sufijos",
    intro: "Adjetivo + -ness = sustantivo: aware → awareness, fair → fairness. En la Part 5, si el espacio va después de \"the\", \"a\", \"his\" o una preposición, muchas veces la respuesta termina en -ness.",
    tip: "Memorize each noun, repeat them as many times as needed, research over the possible accents, listen to each word again, create sentences, record yourself, look for synonyms & antonyms, come up with new words & new sentences in context, share them with your classmates- then record yourself once again- relisten to yourself and work on your pronunciation and fluency. Be heedful of word families...",
    words: parseList(
      `
completeness|lo completo, integridad|Check the application for completeness before sending it.|thoroughness|incompleteness||complete (completo)
weakness|debilidad|Lack of experience is his main weakness.|flaw|strength||weak (débil)
tenderness|ternura; sensibilidad (al tacto)|She spoke about her father with great tenderness.|affection|harshness||tender (tierno)
awareness|conciencia, conocimiento|The campaign raised awareness of recycling.|consciousness|ignorance||aware (consciente)
calmness|calma|The pilot's calmness reassured the passengers.|composure|panic||calm (tranquilo)
politeness|cortesía, educación|Politeness is essential in customer service.|courtesy|rudeness||polite (cortés)
hollowness|lo hueco; falta de sinceridad|Customers noticed the hollowness of the promise.|emptiness|sincerity||hollow (hueco)
gentleness|delicadeza, suavidad|The nurse treated the patient with gentleness.|softness|roughness||gentle (suave, amable)
closeness|cercanía|The closeness of the hotel to the airport is a plus.|proximity|distance||close (cercano)
competitiveness|competitividad|New technology improved the firm's competitiveness.|edge|||competitive (competitivo)
fairness|justicia, imparcialidad|Employees value fairness in promotions.|justice|unfairness||fair (justo)
goodness|bondad|She helped us out of the goodness of her heart.|kindness|evil||good (bueno)
wickedness|maldad|The story is about greed and wickedness.|evil|goodness||wicked (malvado)
darkness|oscuridad|The building was in darkness after the power cut.|dark|light||dark (oscuro)
usefulness|utilidad|We questioned the usefulness of the weekly report.|value|uselessness||useful (útil)
`,
      "sustantivo"
    ),
  },
  {
    slug: "sufijo-ly",
    number: 10,
    title: "Sufijo -LY (adverbios)",
    category: "sufijos",
    intro: "Adjetivo + -ly = adverbio: sudden → suddenly, bold → boldly. El adverbio modifica a un verbo o a un adjetivo, y es una de las respuestas más frecuentes en la Part 5.",
    tip: "Learn each adverb, repeat them as many times as needed, work on possible accents, listen to each word again, make sentences, record yourself, find synonyms & antonyms, come up with new words & new sentences in context, share them with your classmates- then record yourself once again- relisten to yourself and work on your pronunciation and fluency. Be heedful of word families...",
    words: parseList(
      `
truly|verdaderamente, sinceramente|We are truly grateful for your support.|genuinely|falsely|Se escribe sin la "e" de true.|true (verdadero)
suddenly|de repente|The power suddenly went out during the meeting.|abruptly|gradually||sudden (repentino)
fortunately|afortunadamente|Fortunately, no data was lost.|luckily|unfortunately||fortunate (afortunado)
accidentally|accidentalmente, sin querer|I accidentally deleted the file.|by mistake|deliberately||accidental (accidental)
beautifully|maravillosamente, con belleza|The hall was beautifully decorated for the gala.|gorgeously|||beautiful (bello)
amazingly|asombrosamente|The new printer is amazingly fast.|incredibly|||amazing (asombroso)
bravely|valientemente|She bravely spoke up about the problem.|courageously|cowardly||brave (valiente)
powerfully|poderosamente, con fuerza|The ad powerfully shows the product's benefits.|forcefully|weakly||powerful (poderoso)
thoughtfully|con consideración; pensativamente|The office was thoughtfully designed for teamwork.|considerately|carelessly||thoughtful (considerado)
queerly|extrañamente|He looked at us queerly and left.|strangely|normally|Palabra anticuada; hoy se dice "strangely" o "oddly".|queer (raro, en inglés antiguo)
vastly|enormemente|The new system is vastly superior to the old one.|greatly|slightly||vast (vasto)
utterly|totalmente, completamente|The plan was utterly unrealistic.|completely|partly||utter (total)
conspicuously|llamativamente, de forma visible|The sign was conspicuously placed at the entrance.|noticeably|inconspicuously||conspicuous (llamativo)
unwillingly|de mala gana|He unwillingly agreed to work on Saturday.|reluctantly|willingly||unwilling (reacio)
boldly|audazmente, con valentía|The company boldly entered a new market.|daringly|timidly||bold (audaz)
`,
      "adverbio"
    ),
  },
];
