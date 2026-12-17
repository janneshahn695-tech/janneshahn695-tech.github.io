export const wordsInfo = Object.freeze({
  source: 'Eigene, für Mein Alltag verfasste Erklärungen und Beispiele. Kein Wörterbuchimport.',
  rights: 'Eigene Inhalte; Nutzung, Änderung und Weitergabe für dieses Projekt gestattet. Keine übernommenen Duden-Texte.',
  quality: 'Redaktioneller Eigencheck auf verständliche Bedeutung, Formen, Beispiele und Dubletten; keine unabhängige linguistische Fachprüfung.',
  scope: 'Kleines Offline-Kernlexikon. Keine vollständige Rechtschreibprüfung und kein vollständiger Wortschatz.',
  version: '2026-10-26'
});
// Wort | Artikel | Plural | Trennung | eigene Bedeutung | ähnliche Wörter | Beispiel | Verwechslung
const nouns = [
['Apotheke','die','Apotheken','Apo·the·ke','Geschäft, in dem Arzneimittel abgegeben und Fragen dazu beantwortet werden.','','Die Apotheke ist gleich um die Ecke.',''],
['Adresse','die','Adressen','Ad·res·se','Angabe, unter der eine Person oder eine Einrichtung erreichbar ist.','Anschrift','Schreibe deine Adresse auf den Umschlag.','Adresse schreibt man mit einem d und zwei s.'],
['Allergie','die','Allergien','Al·ler·gie','Überempfindliche Reaktion des Körpers auf bestimmte Stoffe.','','Auf dem Zettel steht ihre bekannte Allergie.','Nicht jede Unverträglichkeit ist eine Allergie.'],
['Antrag','der','Anträge','An·trag','Förmliche Bitte an eine zuständige Stelle, etwas zu entscheiden oder zu gewähren.','Gesuch','Wir geben den Antrag morgen ab.','Ein Antrag ist noch keine Zusage.'],
['Auskunft','die','Auskünfte','Aus·kunft','Antwort oder Information zu einer Frage.','Information','Am Empfang bekomme ich eine Auskunft.',''],
['Beleg','der','Belege','Be·leg','Unterlage oder Zeichen, das eine Angabe oder einen Vorgang nachweist.','Nachweis','Ich hebe den Beleg für den Einkauf auf.',''],
['Bescheid','der','Bescheide','Be·scheid','Schriftliche Entscheidung einer Behörde; auch eine Nachricht über etwas.','Mitteilung','Der Bescheid kommt mit der Post.','In „Bescheid sagen“ wird Bescheid großgeschrieben.'],
['Bibliothek','die','Bibliotheken','Bi·blio·thek','Einrichtung, die Bücher und andere Medien zum Lesen oder Ausleihen bereitstellt.','Bücherei','In der Bibliothek leihe ich einen Roman aus.',''],
['Biografie','die','Biografien','Bio·gra·fie','Darstellung des Lebens eines Menschen.','Lebensbeschreibung','Sie liest eine Biografie ihrer Lieblingsmalerin.','Auch Biographie ist eine korrekte Schreibweise.'],
['Budget','das','Budgets','Bud·get','Geldbetrag, der für einen bestimmten Zweck zur Verfügung steht.','Geldrahmen','Unser Budget reicht für den Ausflug.',''],
['Chance','die','Chancen','Chan·ce','Günstige Möglichkeit, dass etwas gelingt.','Gelegenheit','Das ist eine Chance für einen Neuanfang.',''],
['Diagnose','die','Diagnosen','Dia·gno·se','Feststellung und Benennung einer Krankheit nach einer Untersuchung.','','Die Ärztin erklärt die Diagnose.','Eine Vermutung ist noch keine gesicherte Diagnose.'],
['Dialog','der','Dialoge','Dia·log','Gespräch, bei dem Menschen aufeinander eingehen.','Gespräch','Der Dialog hilft uns, die andere Sicht zu verstehen.',''],
['Ehrenamt','das','Ehrenämter','Eh·ren·amt','Aufgabe für andere oder die Gemeinschaft, die freiwillig und meist unbezahlt übernommen wird.','','Sie übernimmt ein Ehrenamt im Verein.',''],
['Empathie','die',null,'Em·pa·thie','Fähigkeit, sich in die Gefühle und die Sicht eines anderen Menschen hineinzuversetzen.','Einfühlungsvermögen','Mit Empathie hört er seiner Nachbarin zu.','Im allgemeinen Gebrauch ohne Plural.'],
['Enkel','der','Enkel','En·kel','Sohn eines eigenen Kindes.','','Mein Enkel kommt am Sonntag.','Die weibliche Form heißt Enkelin.'],
['Erinnerung','die','Erinnerungen','Er·in·ne·rung','Gedanke an Vergangenes; auch ein Hinweis, etwas nicht zu vergessen.','Andenken','Diese Karte weckt eine schöne Erinnerung.',''],
['Frist','die','Fristen','Frist','Festgelegter Zeitraum oder Endtermin, bis zu dem etwas erledigt sein soll.','','Wir reichen das Formular innerhalb der Frist ein.',''],
['Garantie','die','Garantien','Ga·ran·tie','Zusätzliche Zusage, für eine bestimmte Eigenschaft oder Leistung einzustehen.','Zusicherung','Auf der Verpackung steht eine Garantie des Herstellers.','Garantie und gesetzliche Gewährleistung sind nicht dasselbe.'],
['Geduld','die',null,'Ge·duld','Fähigkeit, auf etwas zu warten oder Schwierigkeiten ruhig auszuhalten.','Ausdauer','Beim Üben brauche ich etwas Geduld.','Im allgemeinen Gebrauch ohne Plural.'],
['Geste','die','Gesten','Ges·te','Bewegung oder Handlung, die eine Haltung oder Absicht ausdrückt.','Gebärde','Die Blumen sind eine freundliche Geste.',''],
['Gewissen','das',null,'Ge·wis·sen','Inneres Urteil darüber, ob das eigene Handeln richtig oder falsch ist.','','Ich entscheide nach meinem Gewissen.','Gewissen bezeichnet nicht dasselbe wie Wissen.'],
['Horizont','der','Horizonte','Ho·ri·zont','Scheinbare Grenze zwischen Erde und Himmel; übertragen der Bereich des eigenen Wissens und Denkens.','','Am Horizont sehen wir einen Hügel.',''],
['Humor','der',null,'Hu·mor','Fähigkeit, Heiteres zu erkennen und mit manchen Schwierigkeiten gelassen umzugehen.','Witz','Ihr Humor tut der Runde gut.','Im allgemeinen Gebrauch ohne Plural.'],
['Information','die','Informationen','In·for·ma·ti·on','Mitteilung oder Wissen über einen Sachverhalt.','Auskunft','Diese Information hilft bei der Planung.',''],
['Initiative','die','Initiativen','Ini·ti·a·ti·ve','Erster eigener Schritt, um etwas anzustoßen; auch eine Gruppe mit gemeinsamem Anliegen.','Anstoß','Sie ergreift die Initiative und lädt alle ein.',''],
['Interesse','das','Interessen','In·te·res·se','Aufmerksamkeit für etwas; auch ein persönliches Anliegen.','Anteilnahme','Er zeigt Interesse an der Ausstellung.','Interesse hat ein r und zwei s.'],
['Jubiläum','das','Jubiläen','Ju·bi·lä·um','Feierliche Erinnerung an ein Ereignis nach einer bestimmten Zahl von Jahren.','Jahrestag','Der Verein feiert sein Jubiläum.','Der Plural lautet Jubiläen, nicht Jubiläums.'],
['Kalender','der','Kalender','Ka·len·der','Übersicht über Tage, Wochen und Monate, oft mit Platz für Termine.','','Ich trage den Geburtstag in den Kalender ein.',''],
['Kompliment','das','Komplimente','Kom·pli·ment','Freundliche Äußerung, die jemandem Anerkennung zeigt.','Lob','Das Kompliment hat sie gefreut.','Kompliment ist nicht dasselbe wie Komplement, also Ergänzung.'],
['Kompromiss','der','Kompromisse','Kom·pro·miss','Einigung, bei der beide Seiten einen Teil ihrer Wünsche zurückstellen.','Einigung','Wir finden einen Kompromiss für den Ausflug.',''],
['Konkurrenz','die',null,'Kon·kur·renz','Wettbewerb zwischen Menschen oder Unternehmen mit ähnlichen Zielen.','Wettbewerb','Die beiden Geschäfte stehen in Konkurrenz.','Im allgemeinen Gebrauch ohne Plural.'],
['Kontakt','der','Kontakte','Kon·takt','Verbindung oder Austausch mit einem Menschen oder einer Stelle.','Verbindung','Wir bleiben nach dem Umzug in Kontakt.',''],
['Kopie','die','Kopien','Ko·pie','Nachbildung oder weitere Ausfertigung eines Originals.','Abschrift','Ich mache eine Kopie des Briefs.',''],
['Medikament','das','Medikamente','Me·di·ka·ment','Mittel, das zur Behandlung oder Vorbeugung von Krankheiten eingesetzt wird.','Arzneimittel','Der Name des Medikaments steht auf der Packung.','Keine Einnahmeempfehlung: Fragen dazu gehören in Apotheke oder Arztpraxis.'],
['Nachricht','die','Nachrichten','Nach·richt','Mitteilung über etwas, das jemand erfahren soll.','Mitteilung','Ich habe deine Nachricht gelesen.',''],
['Optimismus','der',null,'Op·ti·mis·mus','Zuversichtliche Haltung, bei der man gute Entwicklungen für möglich hält.','Zuversicht','Mit etwas Optimismus beginnt sie die Aufgabe.','Im allgemeinen Gebrauch ohne Plural.'],
['Original','das','Originale','Ori·gi·nal','Ursprüngliche Ausführung, von der eine Kopie gemacht werden kann.','Urschrift','Das Original bleibt in meinem Ordner.',''],
['Patient','der','Patienten','Pa·ti·ent','Mensch, der medizinisch untersucht oder behandelt wird.','','Der Patient wartet im Wartezimmer.','Es heißt: mit dem Patienten. Die weibliche Form heißt Patientin.'],
['Perspektive','die','Perspektiven','Per·spek·ti·ve','Blickwinkel auf etwas; auch eine Aussicht auf eine künftige Entwicklung.','Blickwinkel','Aus ihrer Perspektive ist der Vorschlag sinnvoll.',''],
['Phänomen','das','Phänomene','Phä·no·men','Bemerkenswerte Erscheinung oder beobachtbarer Vorgang.','Erscheinung','Der Regenbogen ist ein schönes Phänomen.',''],
['Priorität','die','Prioritäten','Pri·o·ri·tät','Vorrang, den etwas gegenüber anderen Aufgaben oder Zielen erhält.','Vorrang','Die Reparatur hat heute Priorität.',''],
['Quittung','die','Quittungen','Quit·tung','Bestätigung darüber, dass eine Zahlung oder Leistung empfangen wurde.','Beleg','Für die Zahlung bekomme ich eine Quittung.','Quittung schreibt man mit zwei t.'],
['Rezept','das','Rezepte','Re·zept','Anleitung zum Zubereiten eines Gerichts; auch ärztliche Verordnung eines Arzneimittels.','Kochanleitung','Das Rezept für die Suppe liegt auf dem Tisch.','Die Bedeutung hängt vom Zusammenhang ab.'],
['Rhythmus','der','Rhythmen','Rhyth·mus','Regelmäßige oder gegliederte Folge von Bewegungen, Tönen oder Ereignissen.','Takt','Wir klatschen im Rhythmus der Musik.','Rhythmus beginnt mit Rh und enthält th.'],
['Routine','die','Routinen','Rou·ti·ne','Durch Wiederholung vertrauter Ablauf oder gewonnene Sicherheit bei einer Aufgabe.','Gewohnheit','Der Spaziergang gehört zu ihrer Routine.',''],
['Sympathie','die','Sympathien','Sym·pa·thie','Gefühl der Zuneigung oder des Wohlwollens gegenüber jemandem.','Zuneigung','Zwischen den Nachbarn entsteht Sympathie.','Sympathie ist Zuneigung; Empathie ist Einfühlungsvermögen.'],
['Termin','der','Termine','Ter·min','Vereinbarter oder festgelegter Zeitpunkt für etwas.','Verabredung','Unser Termin beginnt um zehn Uhr.',''],
['Toleranz','die',null,'To·le·ranz','Bereitschaft, andere Überzeugungen oder Lebensweisen gelten zu lassen.','','Toleranz hilft uns beim Zusammenleben.','Im allgemeinen Gebrauch ohne Plural.'],
['Tradition','die','Traditionen','Tra·di·ti·on','Über längere Zeit weitergegebene Gewohnheit oder Vorstellung.','Brauch','Das gemeinsame Backen ist bei uns Tradition.',''],
['Überweisung','die','Überweisungen','Über·wei·sung','Auftrag, Geld von einem Konto auf ein anderes zu zahlen; auch Verweis in eine andere Arztpraxis.','','Ich prüfe vor der Überweisung die Kontonummer.','Die Bedeutung hängt vom Zusammenhang ab.'],
['Verständnis','das',null,'Ver·ständ·nis','Fähigkeit, etwas zu begreifen; auch einfühlendes Anerkennen einer Lage.','Einsicht','Danke für dein Verständnis.','Im allgemeinen Gebrauch ohne Plural.'],
['Voraussetzung','die','Voraussetzungen','Vo·raus·set·zung','Bedingung, die erfüllt sein muss, damit etwas möglich wird.','Bedingung','Gutes Licht ist eine Voraussetzung für das Lesen.','Voraussetzung schreibt man mit einem r.'],
['Widerspruch','der','Widersprüche','Wi·der·spruch','Äußerung gegen eine Behauptung oder Entscheidung; auch ein Gegensatz.','Einwand','Ihr Widerspruch bringt uns zum Nachdenken.','Wider bedeutet gegen; wieder bedeutet erneut.'],
['Zuversicht','die',null,'Zu·ver·sicht','Vertrauen darauf, dass sich etwas gut entwickeln kann.','Hoffnung','Das Gespräch gibt mir Zuversicht.','Im allgemeinen Gebrauch ohne Plural.']
];
export const words = nouns.map(([word, article, plural, hyphenation, definition, related, example, confusion]) => ({
  id:word.toLocaleLowerCase('de'), word, wordClass:'Substantiv (Nomen)', article, plural, hyphenation, definition,
  synonyms:related ? related.split(', ') : [], examples:[example], confusions:confusion ? [confusion] : []
}));
words.push(
{id:'seit',word:'seit',wordClass:'Präposition / Konjunktion',article:null,plural:null,hyphenation:'seit',definition:'Bezeichnet einen Zeitraum, der in der Vergangenheit beginnt und bis zu einem Bezugspunkt reicht.',synonyms:[],examples:['Seit Montag regnet es.','Seit ich hier wohne, fahre ich oft Bus.'],confusions:['Seit hat mit Zeit zu tun. Seid ist eine Form von sein: Ihr seid freundlich.']},
{id:'seid',word:'seid',wordClass:'Verbform von sein',article:null,plural:null,hyphenation:'seid',definition:'Form von sein für ihr in der Gegenwart; auch als Aufforderung gebraucht.',synonyms:[],examples:['Ihr seid willkommen.','Seid bitte vorsichtig.'],confusions:['Seid gehört zu ihr. Seit bezeichnet einen Zeitraum.']},
{id:'wieder',word:'wieder',wordClass:'Adverb',article:null,plural:null,hyphenation:'wie·der',definition:'Drückt aus, dass etwas erneut geschieht oder in einen früheren Zustand zurückkehrt.',synonyms:['erneut','noch einmal'],examples:['Wir sehen uns morgen wieder.'],confusions:['Wieder bedeutet erneut. Wider bedeutet gegen, etwa in Widerspruch.']},
{id:'wider',word:'wider',wordClass:'Präposition',article:null,plural:null,hyphenation:'wi·der',definition:'Bedeutet gegen und wird heute vor allem in festen Wendungen gebraucht.',synonyms:['gegen'],examples:['Das geschah wider Erwarten.'],confusions:['Wider steht ohne ie, wenn gegen gemeint ist.']},
{id:'dass',word:'dass',wordClass:'Konjunktion',article:null,plural:null,hyphenation:'dass',definition:'Leitet einen Nebensatz ein, der zum Beispiel den Inhalt eines Gedankens nennt.',synonyms:[],examples:['Ich hoffe, dass du kommst.'],confusions:['Dass lässt sich nicht durch dieses, jenes oder welches ersetzen.']},
{id:'das',word:'das',wordClass:'Artikel / Pronomen',article:null,plural:null,hyphenation:'das',definition:'Steht als Artikel bei sächlichen Nomen oder verweist als Pronomen auf etwas.',synonyms:[],examples:['Das Buch ist neu.','Das Buch, das ich lese, ist spannend.'],confusions:['Als Probe passt oft dieses oder welches: das Buch → dieses Buch.']},
{id:'effektiv',word:'effektiv',wordClass:'Adjektiv',article:null,plural:null,hyphenation:'ef·fek·tiv',definition:'So, dass eine gewünschte Wirkung oder ein Ziel erreicht wird.',synonyms:['wirksam'],examples:['Die neue Ordnung ist effektiv: Ich finde alles.'],confusions:['Effizient betont zusätzlich einen sparsamen Einsatz von Zeit oder Mitteln.']},
{id:'effizient',word:'effizient',wordClass:'Adjektiv',article:null,plural:null,hyphenation:'ef·fi·zi·ent',definition:'So, dass ein Ziel mit vergleichsweise geringem Aufwand erreicht wird.',synonyms:[],examples:['Mit der Liste erledige ich den Einkauf effizient.'],confusions:['Effektiv heißt wirksam; effizient betont das Verhältnis von Ergebnis und Aufwand.']},
{id:'tolerieren',word:'tolerieren',wordClass:'Verb',article:null,plural:null,hyphenation:'to·le·rie·ren',definition:'Etwas dulden oder gelten lassen, auch wenn es nicht der eigenen Vorliebe entspricht.',synonyms:['dulden'],examples:['Wir tolerieren unterschiedliche Meinungen.'],confusions:[]},
{id:'individuell',word:'individuell',wordClass:'Adjektiv',article:null,plural:null,hyphenation:'in·di·vi·du·ell',definition:'Auf einen einzelnen Menschen oder einen besonderen Fall bezogen.',synonyms:['persönlich'],examples:['Jeder bekommt eine individuelle Erklärung.'],confusions:[]}
);
export const grammarLessons = [
{id:'dem-den',title:'Dem oder den?',rule:'Dem steht beim männlichen und sächlichen Nomen im Dativ (Wem?). Den steht beim männlichen Nomen im Akkusativ (Wen oder was?). Im Dativ Plural heißt es ebenfalls den.',examples:['Ich helfe dem Nachbarn. → Wem helfe ich?','Ich sehe den Nachbarn. → Wen sehe ich?','Ich helfe den Kindern. → Wem helfe ich? Den Kindern (Mehrzahl).'],exercise:'Ich gebe ___ Mann das Buch.',answer:'dem',explanation:'Wem gebe ich das Buch? Dem Mann. Das Buch ist hier das Akkusativobjekt.'},
{id:'faelle',title:'Die vier Fälle',rule:'Frage nach der Rolle im Satz: Wer oder was? Wessen? Wem? Wen oder was? Das hilft oft, aber nicht jede Frageprobe passt ohne Zusammenhang.',examples:['Der Hund schläft. → Wer? Nominativ.','Das Halsband des Hundes ist rot. → Wessen? Genitiv.','Ich helfe dem Hund. → Wem? Dativ.','Ich sehe den Hund. → Wen? Akkusativ.'],exercise:'Ich helfe der Frau. Welcher Fall ist „der Frau“?',answer:'Dativ',explanation:'Das Verb helfen verlangt den Dativ. Die Frage lautet: Wem helfe ich?'},
{id:'gross',title:'Groß oder klein?',rule:'Satzanfänge und Nomen schreibt man groß. Als Nomen verwendete Verben und Adjektive können ebenfalls großgeschrieben werden.',examples:['Wir gehen heute spazieren.','Das Spazieren tut mir gut.','Ich wünsche dir alles Gute.'],exercise:'Zum ___ nehme ich mir Zeit: lesen oder Lesen?',answer:'Lesen',explanation:'Zum bedeutet zu dem. Lesen wird hier als Nomen verwendet.'},
{id:'komma',title:'Komma zwischen Haupt- und Nebensatz',rule:'Ein Nebensatz wird vom Hauptsatz durch ein Komma getrennt. Wörter wie weil, dass und wenn können einen Nebensatz einleiten.',examples:['Ich bleibe zu Hause, weil es regnet.','Wenn du magst, trinken wir Tee.','Ich glaube, dass der Bus gleich kommt.'],exercise:'Wo fehlt das Komma? Ich freue mich weil du kommst.',answer:'Ich freue mich, weil du kommst.',explanation:'Weil leitet den Nebensatz ein. Davor steht hier ein Komma.'},
{id:'aufzaehlung',title:'Kommas in einer Aufzählung',rule:'Gleichrangige Teile einer Aufzählung trennt man mit Kommas. Vor dem abschließenden und oder oder steht in einer einfachen Aufzählung kein Komma.',examples:['Wir kaufen Brot, Milch und Äpfel.','Möchtest du Tee, Wasser oder Saft?'],exercise:'Ergänze: Im Garten wachsen Rosen Tulpen und Nelken.',answer:'Im Garten wachsen Rosen, Tulpen und Nelken.',explanation:'Zwischen Rosen und Tulpen steht ein Komma, vor und in dieser einfachen Aufzählung nicht.'},
{id:'das-dass',title:'Das oder dass?',rule:'Das kann ein Artikel oder Pronomen sein. Dass verbindet einen Nebensatz. Die Ersatzprobe mit dieses, jenes oder welches hilft häufig.',examples:['Das Haus ist klein. → Dieses Haus.','Das Haus, das dort steht, ist alt. → welches dort steht.','Ich weiß, dass du müde bist. → Hier passt kein welches.'],exercise:'Ich hoffe, ___ du Zeit hast.',answer:'dass',explanation:'Der Nebensatz nennt, was ich hoffe. Dieses, jenes oder welches passt nicht.'},
{id:'seit-seid',title:'Seit oder seid?',rule:'Mit seit sagst du, wann etwas begonnen hat oder wie lange es schon dauert. Seid ist eine Form von sein: ihr seid. In einer Aufforderung an mehrere Personen kann ihr fehlen.',examples:['Seit gestern ist es kalt.','Ihr seid heute früh da.','Seit Montag seid ihr wieder zu Hause. → Seit Montag nennt den Beginn. Seid gehört zu ihr.','Seid bitte pünktlich! → Eine Aufforderung an mehrere Personen. Ihr steht hier nicht im Satz.'],exercise:'Ihr ___ herzlich eingeladen.',answer:'seid',explanation:'Hier geht es um ihr seid, nicht um einen Zeitraum.'},
{id:'sie',title:'Sie oder sie im Brief?',rule:'Die höfliche Anrede Sie, Ihnen und Ihr schreibt man groß. Sie als Bezeichnung für andere Personen schreibt man im Satz klein. Du und ihr dürfen in Briefen auch großgeschrieben werden.',examples:['Vielen Dank für Ihre Nachricht.','Die Nachbarn sagen, sie kommen morgen.','Liebe Anna, ich wünsche dir alles Gute.'],exercise:'Höfliche Anrede: Vielen Dank für ___ Hilfe. ihre oder Ihre?',answer:'Ihre',explanation:'Ihre gehört hier zur förmlichen Anrede und wird großgeschrieben.'}
];

// Additive original editorial intake: data-intake/language-expansion. Existing records stay untouched.
words.push(...[
  {
    "id": "blutdruck",
    "word": "Blutdruck",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": null,
    "hyphenation": "Blut·druck",
    "definition": "Druck, mit dem das Blut gegen die Wände der Blutgefäße wirkt.",
    "synonyms": [],
    "examples": [
      "Die Ärztin misst meinen Blutdruck."
    ],
    "confusions": []
  },
  {
    "id": "puls",
    "word": "Puls",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Pulse",
    "hyphenation": "Puls",
    "definition": "Spürbarer Schlag einer Arterie, der durch den Herzschlag entsteht.",
    "synonyms": [],
    "examples": [
      "Die Pflegekraft zählt den Puls."
    ],
    "confusions": []
  },
  {
    "id": "fieber",
    "word": "Fieber",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": null,
    "hyphenation": "Fie·ber",
    "definition": "Erhöhte Körpertemperatur als Zeichen einer Reaktion des Körpers.",
    "synonyms": [],
    "examples": [
      "Wegen des Fiebers sage ich den Besuch ab."
    ],
    "confusions": [
      "Das Wort erklärt einen Zustand und ersetzt keine Untersuchung."
    ]
  },
  {
    "id": "schmerz",
    "word": "Schmerz",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Schmerzen",
    "hyphenation": "Schmerz",
    "definition": "Unangenehme körperliche oder seelische Empfindung.",
    "synonyms": [
      "Weh"
    ],
    "examples": [
      "Ich beschreibe der Ärztin den Schmerz im Knie."
    ],
    "confusions": []
  },
  {
    "id": "schwindel",
    "word": "Schwindel",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": null,
    "hyphenation": "Schwin·del",
    "definition": "Empfindung, dass man selbst oder die Umgebung sich dreht oder schwankt.",
    "synonyms": [],
    "examples": [
      "Beim Gespräch erwähne ich meinen Schwindel."
    ],
    "confusions": [
      "Hier ist eine Körperempfindung gemeint, nicht ein Betrug."
    ]
  },
  {
    "id": "übelkeit",
    "word": "Übelkeit",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": null,
    "hyphenation": "Übel·keit",
    "definition": "Unangenehmes Gefühl, sich möglicherweise übergeben zu müssen.",
    "synonyms": [],
    "examples": [
      "Ich erzähle der Ärztin von meiner Übelkeit."
    ],
    "confusions": []
  },
  {
    "id": "sprechstunde",
    "word": "Sprechstunde",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Sprechstunden",
    "hyphenation": "Sprech·stun·de",
    "definition": "Zeit, in der eine Praxis oder Beratungsstelle Menschen empfängt.",
    "synonyms": [
      "Beratungszeit"
    ],
    "examples": [
      "Ich frage nach der nächsten Sprechstunde."
    ],
    "confusions": []
  },
  {
    "id": "wartezimmer",
    "word": "Wartezimmer",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Wartezimmer",
    "hyphenation": "War·te·zim·mer",
    "definition": "Raum, in dem Menschen vor einer Untersuchung oder Beratung warten.",
    "synonyms": [],
    "examples": [
      "Im Wartezimmer liegt eine Zeitung."
    ],
    "confusions": []
  },
  {
    "id": "befund",
    "word": "Befund",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Befunde",
    "hyphenation": "Be·fund",
    "definition": "Festgehaltenes Ergebnis einer Untersuchung.",
    "synonyms": [
      "Untersuchungsergebnis"
    ],
    "examples": [
      "Die Ärztin erklärt mir den Befund."
    ],
    "confusions": [
      "Ein Befund ist nicht dasselbe wie eine Diagnose."
    ]
  },
  {
    "id": "untersuchung",
    "word": "Untersuchung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Untersuchungen",
    "hyphenation": "Un·ter·su·chung",
    "definition": "Gezielte Prüfung, um einen Zustand oder eine Ursache festzustellen.",
    "synonyms": [],
    "examples": [
      "Für die Untersuchung nehme ich meine Unterlagen mit."
    ],
    "confusions": []
  },
  {
    "id": "impfung",
    "word": "Impfung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Impfungen",
    "hyphenation": "Imp·fung",
    "definition": "Verabreichung eines Impfstoffs, der eine Abwehr gegen bestimmte Krankheitserreger anregen soll.",
    "synonyms": [],
    "examples": [
      "Den Termin für die Impfung bespreche ich in der Praxis."
    ],
    "confusions": []
  },
  {
    "id": "verband",
    "word": "Verband",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Verbände",
    "hyphenation": "Ver·band",
    "definition": "Material, das eine Körperstelle bedeckt, schützt oder stützt.",
    "synonyms": [],
    "examples": [
      "Die Pflegekraft wechselt den Verband."
    ],
    "confusions": [
      "Verband kann auch einen Zusammenschluss von Organisationen bezeichnen."
    ]
  },
  {
    "id": "pflaster",
    "word": "Pflaster",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Pflaster",
    "hyphenation": "Pflas·ter",
    "definition": "Klebender kleiner Wundschutz.",
    "synonyms": [],
    "examples": [
      "In der Schublade liegt eine Packung Pflaster."
    ],
    "confusions": [
      "Auch eine befestigte Straßenfläche heißt Pflaster."
    ]
  },
  {
    "id": "salbe",
    "word": "Salbe",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Salben",
    "hyphenation": "Sal·be",
    "definition": "Streichfähiges Mittel zur Anwendung auf der Haut.",
    "synonyms": [],
    "examples": [
      "Der Name der Salbe steht auf der Tube."
    ],
    "confusions": []
  },
  {
    "id": "tropfen",
    "word": "Tropfen",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Tropfen",
    "hyphenation": "Trop·fen",
    "definition": "Kleine, meist rundliche Menge einer Flüssigkeit.",
    "synonyms": [],
    "examples": [
      "Ein Tropfen Wasser fällt auf den Tisch."
    ],
    "confusions": [
      "Bei Arzneimitteln bezeichnet Tropfen auch eine flüssige Darreichungsform; keine Dosierungsangabe."
    ]
  },
  {
    "id": "beipackzettel",
    "word": "Beipackzettel",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Beipackzettel",
    "hyphenation": "Bei·pack·zet·tel",
    "definition": "Beigelegte schriftliche Informationen zu einem Produkt, besonders zu einem Arzneimittel.",
    "synonyms": [],
    "examples": [
      "Den Beipackzettel bewahre ich in der Schachtel auf."
    ],
    "confusions": []
  },
  {
    "id": "wirkstoff",
    "word": "Wirkstoff",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Wirkstoffe",
    "hyphenation": "Wirk·stoff",
    "definition": "Bestandteil eines Mittels, der die beabsichtigte Wirkung hervorruft.",
    "synonyms": [],
    "examples": [
      "Ich frage in der Apotheke nach dem Wirkstoff."
    ],
    "confusions": []
  },
  {
    "id": "nebenwirkung",
    "word": "Nebenwirkung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Nebenwirkungen",
    "hyphenation": "Ne·ben·wir·kung",
    "definition": "Zusätzliche, nicht hauptsächlich beabsichtigte Wirkung einer Behandlung oder eines Mittels.",
    "synonyms": [],
    "examples": [
      "Meine Frage zur Nebenwirkung notiere ich für das Gespräch."
    ],
    "confusions": []
  },
  {
    "id": "dosierung",
    "word": "Dosierung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Dosierungen",
    "hyphenation": "Do·sie·rung",
    "definition": "Festlegung der Menge und Anwendungshäufigkeit eines Mittels.",
    "synonyms": [],
    "examples": [
      "Die Dosierung lasse ich mir in der Praxis erklären."
    ],
    "confusions": [
      "Dieser Eintrag gibt keine Einnahmeempfehlung."
    ]
  },
  {
    "id": "therapie",
    "word": "Therapie",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Therapien",
    "hyphenation": "The·ra·pie",
    "definition": "Geplante Behandlung einer Krankheit oder gesundheitlichen Störung.",
    "synonyms": [],
    "examples": [
      "Wir sprechen über den Ablauf der Therapie."
    ],
    "confusions": []
  },
  {
    "id": "rehabilitation",
    "word": "Rehabilitation",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Rehabilitationen",
    "hyphenation": "Re·ha·bi·li·ta·ti·on",
    "definition": "Maßnahmen, die Fähigkeiten und Teilhabe nach gesundheitlichen Einschränkungen unterstützen sollen.",
    "synonyms": [
      "Reha"
    ],
    "examples": [
      "Nach der Behandlung beginnt ihre Rehabilitation."
    ],
    "confusions": [
      "Im Alltag oft zu Reha verkürzt."
    ]
  },
  {
    "id": "pflege",
    "word": "Pflege",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": null,
    "hyphenation": "Pfle·ge",
    "definition": "Unterstützung und Versorgung eines Menschen; auch sorgsame Erhaltung einer Sache.",
    "synonyms": [],
    "examples": [
      "Wir besprechen, welche Hilfe bei der Pflege nötig ist."
    ],
    "confusions": []
  },
  {
    "id": "hilfsmittel",
    "word": "Hilfsmittel",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Hilfsmittel",
    "hyphenation": "Hilfs·mit·tel",
    "definition": "Gegenstand, der eine Tätigkeit erleichtert oder eine Einschränkung ausgleicht.",
    "synonyms": [],
    "examples": [
      "Die Leselupe ist ein nützliches Hilfsmittel."
    ],
    "confusions": []
  },
  {
    "id": "rollator",
    "word": "Rollator",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Rollatoren",
    "hyphenation": "Rol·la·tor",
    "definition": "Gehhilfe mit Rädern und Griffen zum Abstützen.",
    "synonyms": [],
    "examples": [
      "Vor der Tür ist genug Platz für den Rollator."
    ],
    "confusions": []
  },
  {
    "id": "hörgerät",
    "word": "Hörgerät",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Hörgeräte",
    "hyphenation": "Hör·ge·rät",
    "definition": "Gerät, das Schall für Menschen mit eingeschränktem Hören aufbereitet.",
    "synonyms": [],
    "examples": [
      "Das Hörgerät liegt in seiner Schachtel."
    ],
    "confusions": []
  },
  {
    "id": "brille",
    "word": "Brille",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Brillen",
    "hyphenation": "Bril·le",
    "definition": "Gestell mit Gläsern vor den Augen, etwa zum besseren Sehen.",
    "synonyms": [],
    "examples": [
      "Zum Lesen setze ich meine Brille auf."
    ],
    "confusions": []
  },
  {
    "id": "notfall",
    "word": "Notfall",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Notfälle",
    "hyphenation": "Not·fall",
    "definition": "Akute gefährliche Lage, in der rasche Hilfe nötig ist.",
    "synonyms": [],
    "examples": [
      "Für einen Notfall liegt die Kontaktliste griffbereit."
    ],
    "confusions": []
  },
  {
    "id": "krankenversicherung",
    "word": "Krankenversicherung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Krankenversicherungen",
    "hyphenation": "Kran·ken·ver·si·che·rung",
    "definition": "Versicherung für Kosten und Leistungen im Zusammenhang mit Krankheit.",
    "synonyms": [],
    "examples": [
      "Den Brief meiner Krankenversicherung hefte ich ab."
    ],
    "confusions": []
  },
  {
    "id": "vollmacht",
    "word": "Vollmacht",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Vollmachten",
    "hyphenation": "Voll·macht",
    "definition": "Erlaubnis, für eine andere Person in einem festgelegten Umfang zu handeln.",
    "synonyms": [],
    "examples": [
      "Für die Abholung bringe ich die Vollmacht mit."
    ],
    "confusions": [
      "Der genaue Umfang ergibt sich aus der jeweiligen Vollmacht."
    ]
  },
  {
    "id": "einwilligung",
    "word": "Einwilligung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Einwilligungen",
    "hyphenation": "Ein·wil·li·gung",
    "definition": "Zustimmung zu einer bestimmten Handlung oder Verwendung.",
    "synonyms": [
      "Zustimmung"
    ],
    "examples": [
      "Vor der Aufnahme werde ich um meine Einwilligung gebeten."
    ],
    "confusions": []
  },
  {
    "id": "steckdose",
    "word": "Steckdose",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Steckdosen",
    "hyphenation": "Steck·do·se",
    "definition": "Anschluss, in den ein passender Stecker zur Stromversorgung gesteckt wird.",
    "synonyms": [],
    "examples": [
      "Die Steckdose befindet sich neben dem Schreibtisch."
    ],
    "confusions": []
  },
  {
    "id": "stecker",
    "word": "Stecker",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Stecker",
    "hyphenation": "Ste·cker",
    "definition": "Teil eines Kabels, der in eine passende Buchse oder Steckdose gesteckt wird.",
    "synonyms": [],
    "examples": [
      "Dieser Stecker passt zum Ladekabel."
    ],
    "confusions": []
  },
  {
    "id": "schalter",
    "word": "Schalter",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Schalter",
    "hyphenation": "Schal·ter",
    "definition": "Bedienteil zum Ein-, Aus- oder Umschalten.",
    "synonyms": [],
    "examples": [
      "Der Schalter für die Lampe ist an der Wand."
    ],
    "confusions": [
      "Auch eine Bedienungsstelle, etwa bei der Post, heißt Schalter."
    ]
  },
  {
    "id": "sicherung",
    "word": "Sicherung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Sicherungen",
    "hyphenation": "Si·che·rung",
    "definition": "Einrichtung oder Maßnahme, die vor Schaden oder Verlust schützen soll.",
    "synonyms": [],
    "examples": [
      "Im Sicherungskasten ist jede Sicherung beschriftet."
    ],
    "confusions": [
      "Das Wort kann auch eine gespeicherte Datenkopie meinen."
    ]
  },
  {
    "id": "stromausfall",
    "word": "Stromausfall",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Stromausfälle",
    "hyphenation": "Strom·aus·fall",
    "definition": "Unterbrechung der Versorgung mit elektrischem Strom.",
    "synonyms": [],
    "examples": [
      "Beim Stromausfall bleibt die Deckenlampe dunkel."
    ],
    "confusions": []
  },
  {
    "id": "verlängerungskabel",
    "word": "Verlängerungskabel",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Verlängerungskabel",
    "hyphenation": "Ver·län·ge·rungs·ka·bel",
    "definition": "Kabel, das die Entfernung zwischen Stromanschluss und Gerät überbrückt.",
    "synonyms": [],
    "examples": [
      "Das Verlängerungskabel liegt im Schrank."
    ],
    "confusions": []
  },
  {
    "id": "rauchmelder",
    "word": "Rauchmelder",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Rauchmelder",
    "hyphenation": "Rauch·mel·der",
    "definition": "Gerät, das Rauch erkennt und ein Warnsignal ausgibt.",
    "synonyms": [],
    "examples": [
      "Der Rauchmelder hängt an der Zimmerdecke."
    ],
    "confusions": []
  },
  {
    "id": "heizung",
    "word": "Heizung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Heizungen",
    "hyphenation": "Hei·zung",
    "definition": "Anlage zum Erwärmen von Räumen.",
    "synonyms": [],
    "examples": [
      "Die Heizung im Flur bleibt heute kalt."
    ],
    "confusions": []
  },
  {
    "id": "thermostat",
    "word": "Thermostat",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Thermostate",
    "hyphenation": "Ther·mo·stat",
    "definition": "Regler, der eine gewünschte Temperatur hält oder begrenzt.",
    "synonyms": [],
    "examples": [
      "Am Thermostat stelle ich die Temperatur ein."
    ],
    "confusions": []
  },
  {
    "id": "wasserhahn",
    "word": "Wasserhahn",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Wasserhähne",
    "hyphenation": "Was·ser·hahn",
    "definition": "Vorrichtung zum Öffnen und Schließen eines Wasserzulaufs.",
    "synonyms": [],
    "examples": [
      "Ich drehe den Wasserhahn zu."
    ],
    "confusions": []
  },
  {
    "id": "abfluss",
    "word": "Abfluss",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Abflüsse",
    "hyphenation": "Ab·fluss",
    "definition": "Öffnung oder Leitung, durch die Flüssigkeit abläuft.",
    "synonyms": [],
    "examples": [
      "Im Abfluss sammelt sich Wasser."
    ],
    "confusions": []
  },
  {
    "id": "dichtung",
    "word": "Dichtung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Dichtungen",
    "hyphenation": "Dich·tung",
    "definition": "Teil, das eine Fuge gegen austretende Flüssigkeit oder Luft abschließt.",
    "synonyms": [],
    "examples": [
      "Am Fenster wird die Dichtung erneuert."
    ],
    "confusions": [
      "Dichtung kann auch literarisches Schaffen bezeichnen."
    ]
  },
  {
    "id": "feuchtigkeit",
    "word": "Feuchtigkeit",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": null,
    "hyphenation": "Feuch·tig·keit",
    "definition": "Gehalt an Wasser oder Nässe in Luft oder Material.",
    "synonyms": [],
    "examples": [
      "An der Wand ist Feuchtigkeit zu erkennen."
    ],
    "confusions": []
  },
  {
    "id": "schimmel",
    "word": "Schimmel",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": null,
    "hyphenation": "Schim·mel",
    "definition": "Pilzbewuchs, der etwa auf Lebensmitteln oder feuchten Flächen entstehen kann.",
    "synonyms": [],
    "examples": [
      "An der feuchten Wand ist Schimmel zu sehen."
    ],
    "confusions": [
      "Ein weißes oder fast weißes Pferd heißt ebenfalls Schimmel, dann mit Plural Schimmel."
    ]
  },
  {
    "id": "reinigung",
    "word": "Reinigung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Reinigungen",
    "hyphenation": "Rei·ni·gung",
    "definition": "Entfernen von Schmutz; auch ein Betrieb für Textilpflege.",
    "synonyms": [],
    "examples": [
      "Die Reinigung des Fensters dauert nicht lange."
    ],
    "confusions": []
  },
  {
    "id": "waschmittel",
    "word": "Waschmittel",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Waschmittel",
    "hyphenation": "Wasch·mit·tel",
    "definition": "Mittel zum Reinigen von Wäsche.",
    "synonyms": [],
    "examples": [
      "Das Waschmittel steht neben der Maschine."
    ],
    "confusions": []
  },
  {
    "id": "spülmittel",
    "word": "Spülmittel",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Spülmittel",
    "hyphenation": "Spül·mit·tel",
    "definition": "Mittel zum Reinigen von Geschirr.",
    "synonyms": [],
    "examples": [
      "Ein wenig Spülmittel steht am Waschbecken."
    ],
    "confusions": []
  },
  {
    "id": "mülltrennung",
    "word": "Mülltrennung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": null,
    "hyphenation": "Müll·tren·nung",
    "definition": "Getrenntes Sammeln verschiedener Abfallarten.",
    "synonyms": [],
    "examples": [
      "Die Hinweise zur Mülltrennung hängen im Hausflur."
    ],
    "confusions": []
  },
  {
    "id": "sperrmüll",
    "word": "Sperrmüll",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": null,
    "hyphenation": "Sperr·müll",
    "definition": "Große ausrangierte Gegenstände, die nicht in die üblichen Abfallbehälter passen.",
    "synonyms": [],
    "examples": [
      "Für den alten Sessel erkundige ich mich nach der Sperrmüllabholung."
    ],
    "confusions": []
  },
  {
    "id": "werkzeug",
    "word": "Werkzeug",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Werkzeuge",
    "hyphenation": "Werk·zeug",
    "definition": "Gegenstand, mit dem eine handwerkliche Arbeit ausgeführt wird.",
    "synonyms": [],
    "examples": [
      "Das passende Werkzeug liegt im Kasten."
    ],
    "confusions": []
  },
  {
    "id": "schraubendreher",
    "word": "Schraubendreher",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Schraubendreher",
    "hyphenation": "Schrau·ben·dre·her",
    "definition": "Werkzeug zum Drehen von Schrauben.",
    "synonyms": [],
    "examples": [
      "Für die Schraube brauche ich einen kleinen Schraubendreher."
    ],
    "confusions": []
  },
  {
    "id": "bedienungsanleitung",
    "word": "Bedienungsanleitung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Bedienungsanleitungen",
    "hyphenation": "Be·die·nungs·an·lei·tung",
    "definition": "Erklärung, wie ein Gerät benutzt und gepflegt wird.",
    "synonyms": [],
    "examples": [
      "In der Bedienungsanleitung suche ich die Taste zum Einschalten."
    ],
    "confusions": []
  },
  {
    "id": "reparatur",
    "word": "Reparatur",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Reparaturen",
    "hyphenation": "Re·pa·ra·tur",
    "definition": "Arbeit, durch die ein beschädigter Gegenstand wieder nutzbar wird.",
    "synonyms": [
      "Instandsetzung"
    ],
    "examples": [
      "Vor der Reparatur frage ich nach den Kosten."
    ],
    "confusions": []
  },
  {
    "id": "ersatzteil",
    "word": "Ersatzteil",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Ersatzteile",
    "hyphenation": "Er·satz·teil",
    "definition": "Bauteil, das ein beschädigtes oder verbrauchtes Teil ersetzt.",
    "synonyms": [],
    "examples": [
      "Für die Maschine wird ein Ersatzteil bestellt."
    ],
    "confusions": []
  },
  {
    "id": "haushalt",
    "word": "Haushalt",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Haushalte",
    "hyphenation": "Haus·halt",
    "definition": "Gemeinsame Versorgung und Organisation des Wohnens; auch die dazugehörigen Personen.",
    "synonyms": [],
    "examples": [
      "Wir teilen die Aufgaben im Haushalt auf."
    ],
    "confusions": [
      "Ein öffentlicher Finanzplan heißt ebenfalls Haushalt."
    ]
  },
  {
    "id": "vorrat",
    "word": "Vorrat",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Vorräte",
    "hyphenation": "Vor·rat",
    "definition": "Menge von Dingen, die für später bereitgehalten wird.",
    "synonyms": [
      "Reserve"
    ],
    "examples": [
      "Im Schrank liegt ein kleiner Vorrat an Nudeln."
    ],
    "confusions": []
  },
  {
    "id": "schlüssel",
    "word": "Schlüssel",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Schlüssel",
    "hyphenation": "Schlüs·sel",
    "definition": "Gegenstand zum Öffnen oder Schließen eines passenden Schlosses.",
    "synonyms": [],
    "examples": [
      "Den Schlüssel lege ich in die Schale."
    ],
    "confusions": []
  },
  {
    "id": "türschloss",
    "word": "Türschloss",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Türschlösser",
    "hyphenation": "Tür·schloss",
    "definition": "Vorrichtung, mit der eine Tür verschlossen wird.",
    "synonyms": [],
    "examples": [
      "Der Schlüssel steckt im Türschloss."
    ],
    "confusions": []
  },
  {
    "id": "hausordnung",
    "word": "Hausordnung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Hausordnungen",
    "hyphenation": "Haus·ord·nung",
    "definition": "Regeln für die Nutzung eines Hauses und seiner gemeinsamen Bereiche.",
    "synonyms": [],
    "examples": [
      "Die Ruhezeiten stehen in der Hausordnung."
    ],
    "confusions": []
  },
  {
    "id": "nebenkosten",
    "word": "Nebenkosten",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Nebenkosten",
    "hyphenation": "Ne·ben·kos·ten",
    "definition": "Zusätzliche Kosten neben einem Hauptbetrag, etwa bestimmte Wohnkosten neben der Miete.",
    "synonyms": [],
    "examples": [
      "Ich prüfe die Aufstellung der Nebenkosten."
    ],
    "confusions": [
      "Dieses Wort wird hier nur in der Mehrzahl verwendet."
    ]
  },
  {
    "id": "abrechnung",
    "word": "Abrechnung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Abrechnungen",
    "hyphenation": "Ab·rech·nung",
    "definition": "Aufstellung und Berechnung von Kosten oder Leistungen.",
    "synonyms": [],
    "examples": [
      "Die Abrechnung enthält die geleisteten Vorauszahlungen."
    ],
    "confusions": []
  },
  {
    "id": "smartphone",
    "word": "Smartphone",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Smartphones",
    "hyphenation": "Smart·phone",
    "definition": "Mobiltelefon, auf dem auch Programme und Internetdienste genutzt werden können.",
    "synonyms": [],
    "examples": [
      "Auf dem Smartphone öffne ich den Kalender."
    ],
    "confusions": []
  },
  {
    "id": "tablet",
    "word": "Tablet",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Tablets",
    "hyphenation": "Tab·let",
    "definition": "Flacher tragbarer Computer, der meist über den Bildschirm bedient wird.",
    "synonyms": [],
    "examples": [
      "Zum Lesen stelle ich das Tablet auf den Tisch."
    ],
    "confusions": []
  },
  {
    "id": "bildschirm",
    "word": "Bildschirm",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Bildschirme",
    "hyphenation": "Bild·schirm",
    "definition": "Fläche eines Geräts, auf der Texte und Bilder angezeigt werden.",
    "synonyms": [],
    "examples": [
      "Auf dem Bildschirm erscheint die Uhrzeit."
    ],
    "confusions": []
  },
  {
    "id": "tastatur",
    "word": "Tastatur",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Tastaturen",
    "hyphenation": "Tas·ta·tur",
    "definition": "Anordnung von Tasten zur Eingabe von Zeichen oder Befehlen.",
    "synonyms": [],
    "examples": [
      "Mit der Tastatur schreibe ich den Brief."
    ],
    "confusions": []
  },
  {
    "id": "ladekabel",
    "word": "Ladekabel",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Ladekabel",
    "hyphenation": "La·de·ka·bel",
    "definition": "Kabel zum Aufladen eines passenden Geräts.",
    "synonyms": [],
    "examples": [
      "Das Ladekabel liegt neben dem Telefon."
    ],
    "confusions": []
  },
  {
    "id": "akku",
    "word": "Akku",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Akkus",
    "hyphenation": "Ak·ku",
    "definition": "Wiederaufladbarer Speicher für elektrische Energie.",
    "synonyms": [],
    "examples": [
      "Der Akku ist fast leer."
    ],
    "confusions": [
      "Kurzform von Akkumulator; der Plural lautet Akkus."
    ]
  },
  {
    "id": "batterie",
    "word": "Batterie",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Batterien",
    "hyphenation": "Bat·te·rie",
    "definition": "Bauteil, das gespeicherte chemische Energie als elektrischen Strom bereitstellt.",
    "synonyms": [],
    "examples": [
      "Für die Uhr brauche ich eine neue Batterie."
    ],
    "confusions": []
  },
  {
    "id": "passwort",
    "word": "Passwort",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Passwörter",
    "hyphenation": "Pass·wort",
    "definition": "Geheime Zeichenfolge zum Nachweis einer Zugangsberechtigung.",
    "synonyms": [],
    "examples": [
      "Mein Passwort gebe ich nicht weiter."
    ],
    "confusions": [
      "Ein Passwort ist nicht dasselbe wie der öffentlich sichtbare Benutzername."
    ]
  },
  {
    "id": "benutzername",
    "word": "Benutzername",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Benutzernamen",
    "hyphenation": "Be·nut·zer·na·me",
    "definition": "Name, mit dem ein Zugang oder eine Person in einem System bezeichnet wird.",
    "synonyms": [],
    "examples": [
      "Bei der Anmeldung trage ich meinen Benutzernamen ein."
    ],
    "confusions": []
  },
  {
    "id": "anmeldung",
    "word": "Anmeldung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Anmeldungen",
    "hyphenation": "An·mel·dung",
    "definition": "Registrierung einer Teilnahme oder Öffnen eines persönlichen Zugangs.",
    "synonyms": [],
    "examples": [
      "Die Anmeldung zum Kurs ist angekommen."
    ],
    "confusions": []
  },
  {
    "id": "abmeldung",
    "word": "Abmeldung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Abmeldungen",
    "hyphenation": "Ab·mel·dung",
    "definition": "Mitteilung, nicht mehr teilzunehmen, oder Beenden eines persönlichen Zugangs.",
    "synonyms": [],
    "examples": [
      "Nach der Nutzung des fremden Computers wähle ich die Abmeldung."
    ],
    "confusions": []
  },
  {
    "id": "datei",
    "word": "Datei",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Dateien",
    "hyphenation": "Da·tei",
    "definition": "Zusammengehörige digitale Daten, die unter einem Namen gespeichert sind.",
    "synonyms": [],
    "examples": [
      "Den Brief speichere ich als Datei."
    ],
    "confusions": []
  },
  {
    "id": "ordner",
    "word": "Ordner",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Ordner",
    "hyphenation": "Ord·ner",
    "definition": "Behälter für Unterlagen; am Computer ein Bereich zum Zusammenfassen von Dateien.",
    "synonyms": [],
    "examples": [
      "Für die Fotos lege ich einen neuen Ordner an."
    ],
    "confusions": []
  },
  {
    "id": "speicher",
    "word": "Speicher",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Speicher",
    "hyphenation": "Spei·cher",
    "definition": "Ort oder Bauteil zum Aufbewahren von Vorräten, Daten oder Energie.",
    "synonyms": [],
    "examples": [
      "Der Speicher des Telefons ist fast voll."
    ],
    "confusions": []
  },
  {
    "id": "sicherungskopie",
    "word": "Sicherungskopie",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Sicherungskopien",
    "hyphenation": "Si·che·rungs·ko·pie",
    "definition": "Zusätzliche Kopie von Daten für den Fall eines Verlusts.",
    "synonyms": [],
    "examples": [
      "Die Sicherungskopie liegt auf einem anderen Datenträger."
    ],
    "confusions": []
  },
  {
    "id": "datenschutz",
    "word": "Datenschutz",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": null,
    "hyphenation": "Da·ten·schutz",
    "definition": "Schutz von Menschen beim Umgang mit ihren personenbezogenen Daten.",
    "synonyms": [],
    "examples": [
      "Vor dem Teilen der Liste denke ich an den Datenschutz."
    ],
    "confusions": []
  },
  {
    "id": "aktualisierung",
    "word": "Aktualisierung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Aktualisierungen",
    "hyphenation": "Ak·tu·a·li·sie·rung",
    "definition": "Erneuerung von Informationen oder Software auf einen neueren Stand.",
    "synonyms": [
      "Erneuerung"
    ],
    "examples": [
      "Nach der Aktualisierung starte ich das Programm neu."
    ],
    "confusions": []
  },
  {
    "id": "installation",
    "word": "Installation",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Installationen",
    "hyphenation": "In·stal·la·ti·on",
    "definition": "Einrichtung eines Programms oder einer technischen Anlage zur Nutzung.",
    "synonyms": [],
    "examples": [
      "Die Installation des Programms ist abgeschlossen."
    ],
    "confusions": []
  },
  {
    "id": "app",
    "word": "App",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Apps",
    "hyphenation": "App",
    "definition": "Programm, besonders auf einem Smartphone oder Tablet.",
    "synonyms": [],
    "examples": [
      "Die App zeigt meine Einkaufsliste."
    ],
    "confusions": []
  },
  {
    "id": "browser",
    "word": "Browser",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Browser",
    "hyphenation": "Brow·ser",
    "definition": "Programm zum Öffnen und Anzeigen von Internetseiten.",
    "synonyms": [],
    "examples": [
      "Im Browser öffne ich die Seite des Vereins."
    ],
    "confusions": []
  },
  {
    "id": "link",
    "word": "Link",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Links",
    "hyphenation": "Link",
    "definition": "Anklickbarer Verweis auf eine andere Seite oder Stelle.",
    "synonyms": [],
    "examples": [
      "Der Link führt zum Programm des Museums."
    ],
    "confusions": []
  },
  {
    "id": "download",
    "word": "Download",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Downloads",
    "hyphenation": "Down·load",
    "definition": "Übertragung von Daten aus einem anderen System auf das eigene Gerät.",
    "synonyms": [],
    "examples": [
      "Nach dem Download liegt die Datei im Ordner."
    ],
    "confusions": []
  },
  {
    "id": "upload",
    "word": "Upload",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Uploads",
    "hyphenation": "Up·load",
    "definition": "Übertragung von Daten vom eigenen Gerät an ein anderes System.",
    "synonyms": [],
    "examples": [
      "Vor dem Upload prüfe ich, welches Foto ausgewählt ist."
    ],
    "confusions": []
  },
  {
    "id": "wlan",
    "word": "WLAN",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "WLANs",
    "hyphenation": "WLAN",
    "definition": "Drahtloses lokales Netzwerk, über das Geräte miteinander und oft mit dem Internet verbunden sind.",
    "synonyms": [],
    "examples": [
      "Zu Hause verbinde ich das Tablet mit dem WLAN."
    ],
    "confusions": [
      "Ein verbundenes WLAN garantiert noch keinen Internetzugang."
    ]
  },
  {
    "id": "router",
    "word": "Router",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Router",
    "hyphenation": "Rou·ter",
    "definition": "Gerät, das Daten zwischen Netzwerken weiterleitet.",
    "synonyms": [],
    "examples": [
      "Der Router steht im Flur."
    ],
    "confusions": []
  },
  {
    "id": "flugmodus",
    "word": "Flugmodus",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": null,
    "hyphenation": "Flug·mo·dus",
    "definition": "Geräteeinstellung, die Funkverbindungen abschaltet; einzelne Verbindungen lassen sich je nach Gerät wieder einschalten.",
    "synonyms": [],
    "examples": [
      "Vor der Reise suche ich den Flugmodus in den Einstellungen."
    ],
    "confusions": []
  },
  {
    "id": "benachrichtigung",
    "word": "Benachrichtigung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Benachrichtigungen",
    "hyphenation": "Be·nach·rich·ti·gung",
    "definition": "Hinweis, mit dem ein Gerät oder eine Person etwas mitteilt.",
    "synonyms": [
      "Mitteilung"
    ],
    "examples": [
      "Eine Benachrichtigung erinnert mich an den Termin."
    ],
    "confusions": []
  },
  {
    "id": "lautstärke",
    "word": "Lautstärke",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Lautstärken",
    "hyphenation": "Laut·stär·ke",
    "definition": "Maß dafür, wie laut ein Ton wahrgenommen oder wiedergegeben wird.",
    "synonyms": [],
    "examples": [
      "Mit der Taste ändere ich die Lautstärke."
    ],
    "confusions": []
  },
  {
    "id": "helligkeit",
    "word": "Helligkeit",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Helligkeiten",
    "hyphenation": "Hel·lig·keit",
    "definition": "Maß dafür, wie hell eine Fläche oder Umgebung erscheint.",
    "synonyms": [],
    "examples": [
      "Ich passe die Helligkeit des Bildschirms an."
    ],
    "confusions": []
  },
  {
    "id": "symbol",
    "word": "Symbol",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Symbole",
    "hyphenation": "Sym·bol",
    "definition": "Zeichen oder Bild, das für etwas steht.",
    "synonyms": [],
    "examples": [
      "Das Symbol einer Lupe steht hier für die Suche."
    ],
    "confusions": []
  },
  {
    "id": "menü",
    "word": "Menü",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Menüs",
    "hyphenation": "Me·nü",
    "definition": "Auswahl von Funktionen in einem Programm; auch eine Folge von Speisen.",
    "synonyms": [],
    "examples": [
      "Im Menü finde ich die Einstellungen."
    ],
    "confusions": []
  },
  {
    "id": "einstellung",
    "word": "Einstellung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Einstellungen",
    "hyphenation": "Ein·stel·lung",
    "definition": "Gewählte Vorgabe für eine Funktion oder ein Verhalten.",
    "synonyms": [],
    "examples": [
      "Die Einstellung für die Schriftgröße bleibt gespeichert."
    ],
    "confusions": []
  },
  {
    "id": "datum",
    "word": "Datum",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Daten",
    "hyphenation": "Da·tum",
    "definition": "Angabe eines bestimmten Tages mit Tag, Monat und Jahr.",
    "synonyms": [],
    "examples": [
      "Auf dem Brief steht das heutige Datum."
    ],
    "confusions": [
      "Der Plural Daten kann auch gespeicherte Informationen bezeichnen."
    ]
  },
  {
    "id": "wochentag",
    "word": "Wochentag",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Wochentage",
    "hyphenation": "Wo·chen·tag",
    "definition": "Einer der sieben benannten Tage einer Woche.",
    "synonyms": [],
    "examples": [
      "Welcher Wochentag ist der erste Mai?"
    ],
    "confusions": []
  },
  {
    "id": "feiertag",
    "word": "Feiertag",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Feiertage",
    "hyphenation": "Fei·er·tag",
    "definition": "Besonderer, meist gesetzlich oder religiös bestimmter Fest- oder Ruhetag.",
    "synonyms": [],
    "examples": [
      "Am Feiertag bleibt das Büro geschlossen."
    ],
    "confusions": []
  },
  {
    "id": "werktag",
    "word": "Werktag",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Werktage",
    "hyphenation": "Werk·tag",
    "definition": "Tag, der kein Sonntag oder gesetzlicher Feiertag ist.",
    "synonyms": [],
    "examples": [
      "Auf dem Schild steht eine Lieferzeit in Werktagen."
    ],
    "confusions": [
      "Samstag zählt häufig als Werktag; der konkrete Zusammenhang ist wichtig."
    ]
  },
  {
    "id": "wochenende",
    "word": "Wochenende",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Wochenenden",
    "hyphenation": "Wo·chen·en·de",
    "definition": "Ende der Woche, meist Samstag und Sonntag zusammen.",
    "synonyms": [],
    "examples": [
      "Am Wochenende besuchen wir Freunde."
    ],
    "confusions": []
  },
  {
    "id": "vormittag",
    "word": "Vormittag",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Vormittage",
    "hyphenation": "Vor·mit·tag",
    "definition": "Tagesabschnitt zwischen Morgen und Mittag.",
    "synonyms": [],
    "examples": [
      "Den Vormittag halte ich für den Besuch frei."
    ],
    "confusions": []
  },
  {
    "id": "nachmittag",
    "word": "Nachmittag",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Nachmittage",
    "hyphenation": "Nach·mit·tag",
    "definition": "Tagesabschnitt zwischen Mittag und Abend.",
    "synonyms": [],
    "examples": [
      "Am Nachmittag trinken wir Tee."
    ],
    "confusions": []
  },
  {
    "id": "mitternacht",
    "word": "Mitternacht",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": null,
    "hyphenation": "Mit·ter·nacht",
    "definition": "Zeitpunkt um null Uhr zwischen zwei Kalendertagen.",
    "synonyms": [],
    "examples": [
      "Der Zug kommt kurz nach Mitternacht an."
    ],
    "confusions": []
  },
  {
    "id": "zeitraum",
    "word": "Zeitraum",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Zeiträume",
    "hyphenation": "Zeit·raum",
    "definition": "Spanne zwischen einem Anfang und einem Ende.",
    "synonyms": [
      "Zeitspanne"
    ],
    "examples": [
      "Für welchen Zeitraum gilt die Reservierung?"
    ],
    "confusions": []
  },
  {
    "id": "dauer",
    "word": "Dauer",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": null,
    "hyphenation": "Dau·er",
    "definition": "Zeitliche Länge eines Vorgangs oder Zustands.",
    "synonyms": [],
    "examples": [
      "Die Dauer des Gesprächs ist noch offen."
    ],
    "confusions": []
  },
  {
    "id": "beginn",
    "word": "Beginn",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": null,
    "hyphenation": "Be·ginn",
    "definition": "Zeitpunkt, an dem etwas anfängt.",
    "synonyms": [
      "Anfang"
    ],
    "examples": [
      "Der Beginn der Veranstaltung steht auf der Karte."
    ],
    "confusions": []
  },
  {
    "id": "absage",
    "word": "Absage",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Absagen",
    "hyphenation": "Ab·sa·ge",
    "definition": "Mitteilung, dass etwas nicht stattfindet oder eine Teilnahme nicht möglich ist.",
    "synonyms": [
      "Ablehnung"
    ],
    "examples": [
      "Die Absage des Treffens kommt rechtzeitig."
    ],
    "confusions": []
  },
  {
    "id": "zusage",
    "word": "Zusage",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Zusagen",
    "hyphenation": "Zu·sa·ge",
    "definition": "Bestätigung, dass etwas gewährt wird oder jemand teilnehmen wird.",
    "synonyms": [
      "Bestätigung"
    ],
    "examples": [
      "Über deine Zusage freue ich mich."
    ],
    "confusions": []
  },
  {
    "id": "verschiebung",
    "word": "Verschiebung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Verschiebungen",
    "hyphenation": "Ver·schie·bung",
    "definition": "Verlegung auf einen anderen Zeitpunkt oder an einen anderen Ort.",
    "synonyms": [
      "Verlegung"
    ],
    "examples": [
      "Wegen der Verschiebung ändere ich den Kalendereintrag."
    ],
    "confusions": []
  },
  {
    "id": "wiederholung",
    "word": "Wiederholung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Wiederholungen",
    "hyphenation": "Wie·der·ho·lung",
    "definition": "Erneutes Geschehen oder Ausführen von etwas.",
    "synonyms": [],
    "examples": [
      "Die monatliche Wiederholung ist im Kalender eingetragen."
    ],
    "confusions": []
  },
  {
    "id": "jahrestag",
    "word": "Jahrestag",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Jahrestage",
    "hyphenation": "Jah·res·tag",
    "definition": "Tag, an dem sich ein Ereignis nach einem oder mehreren Jahren erneut jährt.",
    "synonyms": [],
    "examples": [
      "An diesem Jahrestag denken wir an unseren ersten Ausflug."
    ],
    "confusions": []
  },
  {
    "id": "geburtstag",
    "word": "Geburtstag",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Geburtstage",
    "hyphenation": "Ge·burts·tag",
    "definition": "Jährlicher Tag zur Erinnerung an die Geburt eines Menschen.",
    "synonyms": [],
    "examples": [
      "Zum Geburtstag schreibe ich eine Karte."
    ],
    "confusions": []
  },
  {
    "id": "schaltjahr",
    "word": "Schaltjahr",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Schaltjahre",
    "hyphenation": "Schalt·jahr",
    "definition": "Jahr, das im üblichen Kalender mit dem 29. Februar einen zusätzlichen Tag enthält.",
    "synonyms": [],
    "examples": [
      "Im Schaltjahr hat der Februar neunundzwanzig Tage."
    ],
    "confusions": []
  },
  {
    "id": "reservierung",
    "word": "Reservierung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Reservierungen",
    "hyphenation": "Re·ser·vie·rung",
    "definition": "Vormerkung, durch die ein Platz oder eine Sache für jemanden freigehalten wird.",
    "synonyms": [],
    "examples": [
      "Für den Tisch bitte ich um eine Reservierung."
    ],
    "confusions": []
  },
  {
    "id": "öffnungszeit",
    "word": "Öffnungszeit",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Öffnungszeiten",
    "hyphenation": "Öff·nungs·zeit",
    "definition": "Zeitspanne, in der eine Einrichtung zugänglich ist.",
    "synonyms": [],
    "examples": [
      "Ich prüfe die Öffnungszeiten der Bücherei."
    ],
    "confusions": []
  },
  {
    "id": "saison",
    "word": "Saison",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Saisons",
    "hyphenation": "Sai·son",
    "definition": "Jahresabschnitt, in dem etwas besonders häufig stattfindet oder angeboten wird.",
    "synonyms": [],
    "examples": [
      "Die Saison für frische Erdbeeren beginnt."
    ],
    "confusions": []
  },
  {
    "id": "zutat",
    "word": "Zutat",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Zutaten",
    "hyphenation": "Zu·tat",
    "definition": "Einzelner Bestandteil bei der Zubereitung einer Speise.",
    "synonyms": [
      "Bestandteil"
    ],
    "examples": [
      "Für die Suppe fehlt noch eine Zutat."
    ],
    "confusions": []
  },
  {
    "id": "portion",
    "word": "Portion",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Portionen",
    "hyphenation": "Por·ti·on",
    "definition": "Abgemessene Menge einer Speise für eine Person oder einen Zweck.",
    "synonyms": [],
    "examples": [
      "Ich friere eine Portion Suppe ein."
    ],
    "confusions": []
  },
  {
    "id": "menge",
    "word": "Menge",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Mengen",
    "hyphenation": "Men·ge",
    "definition": "Angabe, wie viel von etwas vorhanden ist oder gebraucht wird.",
    "synonyms": [],
    "examples": [
      "Die Menge an Mehl steht im Rezept."
    ],
    "confusions": []
  },
  {
    "id": "packung",
    "word": "Packung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Packungen",
    "hyphenation": "Pa·ckung",
    "definition": "Verpackte Einheit einer Ware.",
    "synonyms": [],
    "examples": [
      "Auf der Packung steht das Gewicht."
    ],
    "confusions": []
  },
  {
    "id": "verpackung",
    "word": "Verpackung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Verpackungen",
    "hyphenation": "Ver·pa·ckung",
    "definition": "Hülle oder Behälter zum Schützen und Transportieren einer Ware.",
    "synonyms": [
      "Hülle"
    ],
    "examples": [
      "Die Verpackung kommt in den passenden Sammelbehälter."
    ],
    "confusions": []
  },
  {
    "id": "mindesthaltbarkeitsdatum",
    "word": "Mindesthaltbarkeitsdatum",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Mindesthaltbarkeitsdaten",
    "hyphenation": "Min·dest·halt·bar·keits·da·tum",
    "definition": "Datumsangabe, bis zu der ein ungeöffnetes Lebensmittel bei richtiger Lagerung seine typischen Eigenschaften behalten soll.",
    "synonyms": [],
    "examples": [
      "Das Mindesthaltbarkeitsdatum steht auf dem Deckel."
    ],
    "confusions": [
      "Nicht mit dem Verbrauchsdatum gleichsetzen."
    ]
  },
  {
    "id": "verbrauchsdatum",
    "word": "Verbrauchsdatum",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Verbrauchsdaten",
    "hyphenation": "Ver·brauchs·da·tum",
    "definition": "Kennzeichnung der zeitlichen Verbrauchsgrenze eines leicht verderblichen Lebensmittels.",
    "synonyms": [],
    "examples": [
      "Ich lese das Verbrauchsdatum auf der Packung."
    ],
    "confusions": [
      "Die Kennzeichnung lautet „zu verbrauchen bis“; nicht mit „mindestens haltbar bis“ verwechseln."
    ]
  },
  {
    "id": "kühlung",
    "word": "Kühlung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Kühlungen",
    "hyphenation": "Küh·lung",
    "definition": "Absenken oder Niedrighalten einer Temperatur.",
    "synonyms": [],
    "examples": [
      "Für den Transport braucht die Ware Kühlung."
    ],
    "confusions": []
  },
  {
    "id": "gefrierfach",
    "word": "Gefrierfach",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Gefrierfächer",
    "hyphenation": "Ge·frier·fach",
    "definition": "Sehr kaltes Fach zur Aufbewahrung gefrorener Lebensmittel.",
    "synonyms": [],
    "examples": [
      "Die Erbsen liegen im Gefrierfach."
    ],
    "confusions": []
  },
  {
    "id": "kühlschrank",
    "word": "Kühlschrank",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Kühlschränke",
    "hyphenation": "Kühl·schrank",
    "definition": "Gerät zum kühlen Aufbewahren von Lebensmitteln.",
    "synonyms": [],
    "examples": [
      "Die Milch stelle ich in den Kühlschrank."
    ],
    "confusions": []
  },
  {
    "id": "backofen",
    "word": "Backofen",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Backöfen",
    "hyphenation": "Back·ofen",
    "definition": "Geschlossener beheizbarer Raum zum Backen und Garen.",
    "synonyms": [],
    "examples": [
      "Das Brot liegt im Backofen."
    ],
    "confusions": []
  },
  {
    "id": "umluft",
    "word": "Umluft",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": null,
    "hyphenation": "Um·luft",
    "definition": "Betriebsart, bei der Luft in einem Gerät umgewälzt wird.",
    "synonyms": [],
    "examples": [
      "Für dieses Rezept wähle ich am Ofen Umluft."
    ],
    "confusions": []
  },
  {
    "id": "kochfeld",
    "word": "Kochfeld",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Kochfelder",
    "hyphenation": "Koch·feld",
    "definition": "Fläche eines Herds mit Kochstellen.",
    "synonyms": [],
    "examples": [
      "Der Topf steht auf dem Kochfeld."
    ],
    "confusions": []
  },
  {
    "id": "schneebesen",
    "word": "Schneebesen",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Schneebesen",
    "hyphenation": "Schnee·be·sen",
    "definition": "Küchengerät aus gebogenen Drähten zum Verrühren und Aufschlagen.",
    "synonyms": [],
    "examples": [
      "Mit dem Schneebesen verrühre ich die Soße."
    ],
    "confusions": []
  },
  {
    "id": "sieb",
    "word": "Sieb",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Siebe",
    "hyphenation": "Sieb",
    "definition": "Gerät mit vielen Öffnungen zum Trennen oder Abgießen.",
    "synonyms": [],
    "examples": [
      "Ich gieße die Nudeln durch ein Sieb ab."
    ],
    "confusions": []
  },
  {
    "id": "schneidebrett",
    "word": "Schneidebrett",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Schneidebretter",
    "hyphenation": "Schnei·de·brett",
    "definition": "Feste Unterlage zum Schneiden von Lebensmitteln.",
    "synonyms": [],
    "examples": [
      "Die Gurke liegt auf dem Schneidebrett."
    ],
    "confusions": []
  },
  {
    "id": "esslöffel",
    "word": "Esslöffel",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Esslöffel",
    "hyphenation": "Ess·löf·fel",
    "definition": "Großer Löffel zum Essen; in Rezepten auch eine Mengenangabe.",
    "synonyms": [],
    "examples": [
      "Neben dem Teller liegt ein Esslöffel."
    ],
    "confusions": []
  },
  {
    "id": "teelöffel",
    "word": "Teelöffel",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Teelöffel",
    "hyphenation": "Tee·löf·fel",
    "definition": "Kleiner Löffel; in Rezepten auch eine Mengenangabe.",
    "synonyms": [],
    "examples": [
      "Ich rühre den Tee mit einem Teelöffel um."
    ],
    "confusions": []
  },
  {
    "id": "messbecher",
    "word": "Messbecher",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Messbecher",
    "hyphenation": "Mess·be·cher",
    "definition": "Gefäß mit Skala zum Abmessen von Mengen.",
    "synonyms": [],
    "examples": [
      "Im Messbecher messe ich das Wasser ab."
    ],
    "confusions": []
  },
  {
    "id": "waage",
    "word": "Waage",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Waagen",
    "hyphenation": "Waa·ge",
    "definition": "Gerät zum Bestimmen eines Gewichts.",
    "synonyms": [],
    "examples": [
      "Die Waage zeigt zweihundert Gramm an."
    ],
    "confusions": [
      "Waage mit aa ist das Messgerät; vage bedeutet ungenau."
    ]
  },
  {
    "id": "getreide",
    "word": "Getreide",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": null,
    "hyphenation": "Ge·trei·de",
    "definition": "Pflanzen wie Weizen oder Roggen und deren als Nahrung genutzte Körner.",
    "synonyms": [],
    "examples": [
      "Aus Getreide wird Mehl gemahlen."
    ],
    "confusions": []
  },
  {
    "id": "vollkorn",
    "word": "Vollkorn",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": null,
    "hyphenation": "Voll·korn",
    "definition": "Getreidekorn mit seinen wesentlichen Bestandteilen einschließlich Randschichten und Keim.",
    "synonyms": [],
    "examples": [
      "Für das Brot verwende ich Mehl aus Vollkorn."
    ],
    "confusions": []
  },
  {
    "id": "hülsenfrucht",
    "word": "Hülsenfrucht",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Hülsenfrüchte",
    "hyphenation": "Hül·sen·frucht",
    "definition": "Pflanzenfrucht in einer Hülse; als Lebensmittel besonders deren Samen, etwa Linsen oder Bohnen.",
    "synonyms": [],
    "examples": [
      "Die Linse ist eine Hülsenfrucht."
    ],
    "confusions": []
  },
  {
    "id": "ballaststoff",
    "word": "Ballaststoff",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Ballaststoffe",
    "hyphenation": "Bal·last·stoff",
    "definition": "Weitgehend unverdaulicher Bestandteil pflanzlicher Nahrung.",
    "synonyms": [],
    "examples": [
      "Auf der Packung ist der Gehalt an Ballaststoffen angegeben."
    ],
    "confusions": []
  },
  {
    "id": "eiweiß",
    "word": "Eiweiß",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Eiweiße",
    "hyphenation": "Ei·weiß",
    "definition": "Nährstoff aus Aminosäuren; auch der helle Teil eines Hühnereis.",
    "synonyms": [],
    "examples": [
      "Für den Teig trenne ich Eiweiß und Eigelb."
    ],
    "confusions": []
  },
  {
    "id": "kohlenhydrat",
    "word": "Kohlenhydrat",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Kohlenhydrate",
    "hyphenation": "Koh·len·hy·drat",
    "definition": "Stoff aus einer Gruppe, zu der Zucker und Stärke gehören.",
    "synonyms": [],
    "examples": [
      "Stärke ist ein Kohlenhydrat."
    ],
    "confusions": []
  },
  {
    "id": "fett",
    "word": "Fett",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Fette",
    "hyphenation": "Fett",
    "definition": "Nährstoff und energiereicher Bestandteil vieler Lebensmittel.",
    "synonyms": [],
    "examples": [
      "Zum Braten steht etwas Fett bereit."
    ],
    "confusions": []
  },
  {
    "id": "unverträglichkeit",
    "word": "Unverträglichkeit",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Unverträglichkeiten",
    "hyphenation": "Un·ver·träg·lich·keit",
    "definition": "Beschwerden auslösende Reaktion auf einen Stoff oder ein Lebensmittel.",
    "synonyms": [],
    "examples": [
      "Vor dem Essen frage ich nach bekannten Unverträglichkeiten."
    ],
    "confusions": [
      "Nicht jede Unverträglichkeit ist eine Allergie."
    ]
  },
  {
    "id": "laktose",
    "word": "Laktose",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": null,
    "hyphenation": "Lak·to·se",
    "definition": "Zucker, der natürlicherweise in Milch vorkommt.",
    "synonyms": [],
    "examples": [
      "Auf der Verpackung steht „ohne Laktose“."
    ],
    "confusions": []
  },
  {
    "id": "gluten",
    "word": "Gluten",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": null,
    "hyphenation": "Glu·ten",
    "definition": "Gemisch bestimmter Eiweiße in Getreidearten wie Weizen.",
    "synonyms": [],
    "examples": [
      "Für den Gast suche ich ein Brot ohne Gluten."
    ],
    "confusions": []
  },
  {
    "id": "marinade",
    "word": "Marinade",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Marinaden",
    "hyphenation": "Ma·ri·na·de",
    "definition": "Gewürzte Flüssigkeit zum Einlegen oder Bestreichen von Lebensmitteln.",
    "synonyms": [],
    "examples": [
      "Das Gemüse zieht in einer Marinade."
    ],
    "confusions": []
  },
  {
    "id": "püree",
    "word": "Püree",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Pürees",
    "hyphenation": "Pü·ree",
    "definition": "Speise aus fein zerdrückten oder zerkleinerten Zutaten.",
    "synonyms": [],
    "examples": [
      "Zum Mittag gibt es Kartoffelpüree."
    ],
    "confusions": []
  },
  {
    "id": "bouillon",
    "word": "Bouillon",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Bouillons",
    "hyphenation": "Bouil·lon",
    "definition": "Klare Brühe, die beim Auskochen von Zutaten entsteht oder daraus zubereitet wird.",
    "synonyms": [
      "Brühe"
    ],
    "examples": [
      "Ich gieße etwas Bouillon in den Topf."
    ],
    "confusions": []
  },
  {
    "id": "dessert",
    "word": "Dessert",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Desserts",
    "hyphenation": "Des·sert",
    "definition": "Süße Speise am Ende einer Mahlzeit.",
    "synonyms": [
      "Nachspeise"
    ],
    "examples": [
      "Als Dessert gibt es Obstquark."
    ],
    "confusions": [
      "Dessert ist die Nachspeise; nicht mit englisch desert für Wüste verwechseln."
    ]
  },
  {
    "id": "karamell",
    "word": "Karamell",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": null,
    "hyphenation": "Ka·ra·mell",
    "definition": "Durch Erhitzen gebräunter Zucker mit charakteristischem Geschmack.",
    "synonyms": [],
    "examples": [
      "Der Pudding schmeckt nach Karamell."
    ],
    "confusions": []
  },
  {
    "id": "vanille",
    "word": "Vanille",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": null,
    "hyphenation": "Va·nil·le",
    "definition": "Gewürz aus den fermentierten Früchten bestimmter Orchideen.",
    "synonyms": [],
    "examples": [
      "Die Creme duftet nach Vanille."
    ],
    "confusions": []
  },
  {
    "id": "quark",
    "word": "Quark",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": null,
    "hyphenation": "Quark",
    "definition": "Frisches Milcherzeugnis mit weicher bis cremiger Beschaffenheit.",
    "synonyms": [],
    "examples": [
      "Ich rühre Kräuter unter den Quark."
    ],
    "confusions": []
  },
  {
    "id": "kassenbon",
    "word": "Kassenbon",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Kassenbons",
    "hyphenation": "Kas·sen·bon",
    "definition": "An der Kasse ausgegebener Beleg über einen Einkauf.",
    "synonyms": [],
    "examples": [
      "Den Kassenbon lege ich in die Tasche."
    ],
    "confusions": []
  },
  {
    "id": "pfand",
    "word": "Pfand",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Pfänder",
    "hyphenation": "Pfand",
    "definition": "Geld oder Gegenstand, das beziehungsweise der als Sicherheit hinterlegt wird.",
    "synonyms": [],
    "examples": [
      "Für die Flasche bezahle ich Pfand."
    ],
    "confusions": [
      "Bei Flaschen sagt man meist Pfand ohne Mehrzahl; einzelne Sicherheiten heißen Pfänder."
    ]
  },
  {
    "id": "rabatt",
    "word": "Rabatt",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Rabatte",
    "hyphenation": "Ra·batt",
    "definition": "Nachlass auf einen Preis.",
    "synonyms": [
      "Preisnachlass"
    ],
    "examples": [
      "Der Rabatt ist auf dem Beleg aufgeführt."
    ],
    "confusions": []
  },
  {
    "id": "rechnung",
    "word": "Rechnung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Rechnungen",
    "hyphenation": "Rech·nung",
    "definition": "Aufstellung einer zu zahlenden Summe und der dazugehörigen Leistungen oder Waren.",
    "synonyms": [],
    "examples": [
      "Auf der Rechnung prüfe ich die einzelnen Beträge."
    ],
    "confusions": []
  },
  {
    "id": "betrag",
    "word": "Betrag",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Beträge",
    "hyphenation": "Be·trag",
    "definition": "Bestimmte Geldsumme oder zahlenmäßige Größe.",
    "synonyms": [
      "Summe"
    ],
    "examples": [
      "Der Betrag steht unten auf der Rechnung."
    ],
    "confusions": []
  },
  {
    "id": "guthaben",
    "word": "Guthaben",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Guthaben",
    "hyphenation": "Gut·ha·ben",
    "definition": "Verfügbarer positiver Geldbetrag auf einem Konto oder einer Karte.",
    "synonyms": [],
    "examples": [
      "Auf der Karte ist noch Guthaben."
    ],
    "confusions": []
  },
  {
    "id": "dauerauftrag",
    "word": "Dauerauftrag",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Daueraufträge",
    "hyphenation": "Dau·er·auf·trag",
    "definition": "Auftrag an eine Bank, eine Zahlung regelmäßig auszuführen.",
    "synonyms": [],
    "examples": [
      "Für die monatliche Zahlung besteht ein Dauerauftrag."
    ],
    "confusions": []
  },
  {
    "id": "lastschrift",
    "word": "Lastschrift",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Lastschriften",
    "hyphenation": "Last·schrift",
    "definition": "Zahlungsvorgang, bei dem ein Zahlungsempfänger Geld vom Konto einziehen lässt.",
    "synonyms": [],
    "examples": [
      "Die Lastschrift erscheint auf dem Kontoauszug."
    ],
    "confusions": []
  },
  {
    "id": "kontoauszug",
    "word": "Kontoauszug",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Kontoauszüge",
    "hyphenation": "Kon·to·aus·zug",
    "definition": "Übersicht über Buchungen und Stand eines Kontos.",
    "synonyms": [],
    "examples": [
      "Den Kontoauszug hefte ich in den Ordner."
    ],
    "confusions": []
  },
  {
    "id": "empfänger",
    "word": "Empfänger",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Empfänger",
    "hyphenation": "Emp·fän·ger",
    "definition": "Person oder Stelle, an die etwas geschickt oder gezahlt wird.",
    "synonyms": [
      "Adressat"
    ],
    "examples": [
      "Auf dem Umschlag steht der Empfänger."
    ],
    "confusions": [
      "Die weibliche Form lautet Empfängerin."
    ]
  },
  {
    "id": "absender",
    "word": "Absender",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Absender",
    "hyphenation": "Ab·sen·der",
    "definition": "Person oder Stelle, die etwas verschickt.",
    "synonyms": [],
    "examples": [
      "Der Absender steht auf der Rückseite."
    ],
    "confusions": [
      "Die weibliche Form lautet Absenderin."
    ]
  },
  {
    "id": "betreff",
    "word": "Betreff",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Betreffe",
    "hyphenation": "Be·treff",
    "definition": "Kurze Angabe zum Thema eines Briefs oder einer Nachricht.",
    "synonyms": [
      "Thema"
    ],
    "examples": [
      "Im Betreff nenne ich meine Kundennummer."
    ],
    "confusions": []
  },
  {
    "id": "anlage",
    "word": "Anlage",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Anlagen",
    "hyphenation": "An·la·ge",
    "definition": "Einem Schreiben beigefügte Unterlage oder Datei.",
    "synonyms": [
      "Beilage"
    ],
    "examples": [
      "Als Anlage sende ich eine Kopie des Belegs."
    ],
    "confusions": [
      "Anlage kann auch eine technische Einrichtung oder eine Geldanlage meinen."
    ]
  },
  {
    "id": "formular",
    "word": "Formular",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Formulare",
    "hyphenation": "For·mu·lar",
    "definition": "Vordruck mit Feldern für festgelegte Angaben.",
    "synonyms": [],
    "examples": [
      "Das Formular unterschreibe ich am Ende."
    ],
    "confusions": []
  },
  {
    "id": "unterschrift",
    "word": "Unterschrift",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Unterschriften",
    "hyphenation": "Un·ter·schrift",
    "definition": "Eigenhändig geschriebener Namenszug als Bestätigung eines Schriftstücks.",
    "synonyms": [],
    "examples": [
      "Unter dem Brief fehlt noch meine Unterschrift."
    ],
    "confusions": []
  },
  {
    "id": "kundennummer",
    "word": "Kundennummer",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Kundennummern",
    "hyphenation": "Kun·den·num·mer",
    "definition": "Kennung, unter der ein Unternehmen einen Kunden führt.",
    "synonyms": [],
    "examples": [
      "Bei der Rückfrage halte ich meine Kundennummer bereit."
    ],
    "confusions": []
  },
  {
    "id": "vertrag",
    "word": "Vertrag",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Verträge",
    "hyphenation": "Ver·trag",
    "definition": "Vereinbarung, aus der Rechte und Pflichten entstehen.",
    "synonyms": [],
    "examples": [
      "Ich lese den Vertrag vor der Unterschrift."
    ],
    "confusions": []
  },
  {
    "id": "kündigung",
    "word": "Kündigung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Kündigungen",
    "hyphenation": "Kün·di·gung",
    "definition": "Erklärung, mit der ein bestehendes Vertragsverhältnis beendet werden soll.",
    "synonyms": [],
    "examples": [
      "Ich bewahre eine Kopie meiner Kündigung auf."
    ],
    "confusions": [
      "Ob Form und Zeitpunkt ausreichen, hängt vom jeweiligen Vertrag und den geltenden Regeln ab."
    ]
  },
  {
    "id": "bestätigung",
    "word": "Bestätigung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Bestätigungen",
    "hyphenation": "Be·stä·ti·gung",
    "definition": "Mitteilung, dass eine Angabe zutrifft oder ein Vorgang eingegangen ist.",
    "synonyms": [],
    "examples": [
      "Für die Buchung erhalte ich eine Bestätigung."
    ],
    "confusions": []
  },
  {
    "id": "beschwerde",
    "word": "Beschwerde",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Beschwerden",
    "hyphenation": "Be·schwer·de",
    "definition": "Mitteilung, dass man mit etwas nicht einverstanden oder unzufrieden ist.",
    "synonyms": [],
    "examples": [
      "Meine Beschwerde beschreibt den ausgefallenen Termin."
    ],
    "confusions": [
      "Im Plural können Beschwerden auch gesundheitliche Probleme meinen."
    ]
  },
  {
    "id": "erstattung",
    "word": "Erstattung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Erstattungen",
    "hyphenation": "Er·stat·tung",
    "definition": "Rückzahlung oder Ausgleich eines bereits gezahlten Betrags.",
    "synonyms": [
      "Rückzahlung"
    ],
    "examples": [
      "Ich bitte um Erstattung der doppelt berechneten Kosten."
    ],
    "confusions": []
  },
  {
    "id": "kulanz",
    "word": "Kulanz",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": null,
    "hyphenation": "Ku·lanz",
    "definition": "Entgegenkommen, ohne dass damit eine entsprechende Verpflichtung anerkannt wird.",
    "synonyms": [],
    "examples": [
      "Das Geschäft bietet mir aus Kulanz einen Umtausch an."
    ],
    "confusions": []
  },
  {
    "id": "service",
    "word": "Service",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Services",
    "hyphenation": "Ser·vice",
    "definition": "Dienstleistung oder Unterstützung für Kunden und Nutzer.",
    "synonyms": [],
    "examples": [
      "Der Service hilft bei der Einrichtung des Geräts."
    ],
    "confusions": []
  },
  {
    "id": "hotline",
    "word": "Hotline",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Hotlines",
    "hyphenation": "Hot·line",
    "definition": "Telefonischer Zugang zu Auskunft oder Unterstützung.",
    "synonyms": [],
    "examples": [
      "Die Nummer der Hotline steht im Brief."
    ],
    "confusions": []
  },
  {
    "id": "feedback",
    "word": "Feedback",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Feedbacks",
    "hyphenation": "Feed·back",
    "definition": "Rückmeldung dazu, wie etwas angekommen ist oder verbessert werden kann.",
    "synonyms": [
      "Rückmeldung"
    ],
    "examples": [
      "Nach dem Kurs gebe ich ein kurzes Feedback."
    ],
    "confusions": []
  },
  {
    "id": "alternative",
    "word": "Alternative",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Alternativen",
    "hyphenation": "Al·ter·na·ti·ve",
    "definition": "Andere Möglichkeit, zwischen der und einer weiteren gewählt werden kann.",
    "synonyms": [
      "Wahlmöglichkeit"
    ],
    "examples": [
      "Bei Regen suchen wir eine Alternative zum Spaziergang."
    ],
    "confusions": []
  },
  {
    "id": "option",
    "word": "Option",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Optionen",
    "hyphenation": "Op·ti·on",
    "definition": "Wählbare Möglichkeit.",
    "synonyms": [
      "Möglichkeit"
    ],
    "examples": [
      "Im Menü gibt es eine Option für größere Schrift."
    ],
    "confusions": []
  },
  {
    "id": "detail",
    "word": "Detail",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Details",
    "hyphenation": "De·tail",
    "definition": "Einzelheit innerhalb eines größeren Ganzen.",
    "synonyms": [
      "Einzelheit"
    ],
    "examples": [
      "Ein wichtiges Detail fehlt noch in der Beschreibung."
    ],
    "confusions": []
  },
  {
    "id": "konzept",
    "word": "Konzept",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Konzepte",
    "hyphenation": "Kon·zept",
    "definition": "Grundidee oder geordneter Plan für ein Vorhaben.",
    "synonyms": [
      "Grundplan"
    ],
    "examples": [
      "Für das Fest entwickeln wir ein einfaches Konzept."
    ],
    "confusions": []
  },
  {
    "id": "kriterium",
    "word": "Kriterium",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Kriterien",
    "hyphenation": "Kri·te·ri·um",
    "definition": "Merkmal, nach dem etwas beurteilt oder ausgewählt wird.",
    "synonyms": [
      "Beurteilungsmerkmal"
    ],
    "examples": [
      "Die Erreichbarkeit ist ein wichtiges Kriterium."
    ],
    "confusions": []
  },
  {
    "id": "standard",
    "word": "Standard",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Standards",
    "hyphenation": "Stan·dard",
    "definition": "Üblicher oder festgelegter Maßstab für Qualität oder Ausführung.",
    "synonyms": [],
    "examples": [
      "Dieses Format ist im Büro der Standard."
    ],
    "confusions": [
      "Am Ende steht d, nicht t."
    ]
  },
  {
    "id": "niveau",
    "word": "Niveau",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Niveaus",
    "hyphenation": "Ni·veau",
    "definition": "Stand oder Grad einer Fähigkeit, Leistung oder Qualität.",
    "synonyms": [],
    "examples": [
      "Der Kurs passt zu meinem sprachlichen Niveau."
    ],
    "confusions": []
  },
  {
    "id": "kompetenz",
    "word": "Kompetenz",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Kompetenzen",
    "hyphenation": "Kom·pe·tenz",
    "definition": "Fähigkeit und Wissen für eine Aufgabe; auch Zuständigkeit.",
    "synonyms": [],
    "examples": [
      "Für diese Aufgabe bringt sie viel Kompetenz mit."
    ],
    "confusions": []
  },
  {
    "id": "kommunikation",
    "word": "Kommunikation",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": null,
    "hyphenation": "Kom·mu·ni·ka·ti·on",
    "definition": "Austausch von Informationen, Gedanken oder Signalen.",
    "synonyms": [
      "Austausch"
    ],
    "examples": [
      "Eine klare Kommunikation erleichtert die Zusammenarbeit."
    ],
    "confusions": []
  },
  {
    "id": "diskussion",
    "word": "Diskussion",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Diskussionen",
    "hyphenation": "Dis·kus·si·on",
    "definition": "Gespräch, in dem unterschiedliche Ansichten zu einem Thema erörtert werden.",
    "synonyms": [],
    "examples": [
      "Nach der Diskussion einigen wir uns auf einen Treffpunkt."
    ],
    "confusions": []
  },
  {
    "id": "organisation",
    "word": "Organisation",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Organisationen",
    "hyphenation": "Or·ga·ni·sa·ti·on",
    "definition": "Planung und Abstimmung von Abläufen; auch eine dafür gebildete Einrichtung.",
    "synonyms": [],
    "examples": [
      "Die Organisation des Ausflugs übernimmt der Verein."
    ],
    "confusions": []
  },
  {
    "id": "kooperation",
    "word": "Kooperation",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Kooperationen",
    "hyphenation": "Ko·ope·ra·ti·on",
    "definition": "Zusammenarbeit für eine gemeinsame Aufgabe.",
    "synonyms": [
      "Zusammenarbeit"
    ],
    "examples": [
      "Die Kooperation der beiden Vereine gelingt gut."
    ],
    "confusions": []
  },
  {
    "id": "engagement",
    "word": "Engagement",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Engagements",
    "hyphenation": "En·ga·ge·ment",
    "definition": "Persönlicher Einsatz für eine Sache oder Aufgabe.",
    "synonyms": [
      "Einsatz"
    ],
    "examples": [
      "Für ihr Engagement im Nachbarschaftstreff bedanken wir uns."
    ],
    "confusions": []
  },
  {
    "id": "respekt",
    "word": "Respekt",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": null,
    "hyphenation": "Re·spekt",
    "definition": "Achtung gegenüber Menschen, Leistungen oder Grenzen.",
    "synonyms": [
      "Achtung"
    ],
    "examples": [
      "Ich begegne ihrer Entscheidung mit Respekt."
    ],
    "confusions": []
  },
  {
    "id": "diskretion",
    "word": "Diskretion",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": null,
    "hyphenation": "Dis·kre·ti·on",
    "definition": "Zurückhaltung beim Umgang mit vertraulichen Angelegenheiten.",
    "synonyms": [],
    "examples": [
      "Bei diesem Gespräch ist mir Diskretion wichtig."
    ],
    "confusions": []
  },
  {
    "id": "missverständnis",
    "word": "Missverständnis",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Missverständnisse",
    "hyphenation": "Miss·ver·ständ·nis",
    "definition": "Falsches Verstehen einer Aussage oder Situation.",
    "synonyms": [],
    "examples": [
      "Ein kurzer Anruf klärt das Missverständnis."
    ],
    "confusions": [
      "Missverständnis beginnt mit Miss- und enthält kein ß."
    ]
  },
  {
    "id": "verwechslung",
    "word": "Verwechslung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Verwechslungen",
    "hyphenation": "Ver·wechs·lung",
    "definition": "Irrtum, bei dem man eine Person oder Sache für eine andere hält.",
    "synonyms": [],
    "examples": [
      "Die ähnlichen Namen führen zu einer Verwechslung."
    ],
    "confusions": []
  },
  {
    "id": "ausnahme",
    "word": "Ausnahme",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Ausnahmen",
    "hyphenation": "Aus·nah·me",
    "definition": "Fall, der von einer Regel oder dem Üblichen abweicht.",
    "synonyms": [],
    "examples": [
      "Heute machen wir wegen des Besuchs eine Ausnahme."
    ],
    "confusions": []
  },
  {
    "id": "vermutung",
    "word": "Vermutung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Vermutungen",
    "hyphenation": "Ver·mu·tung",
    "definition": "Annahme, die noch nicht sicher bestätigt ist.",
    "synonyms": [
      "Annahme"
    ],
    "examples": [
      "Meine Vermutung möchte ich erst überprüfen."
    ],
    "confusions": []
  },
  {
    "id": "nachweis",
    "word": "Nachweis",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Nachweise",
    "hyphenation": "Nach·weis",
    "definition": "Beleg, mit dem eine Angabe oder ein Anspruch gestützt wird.",
    "synonyms": [
      "Beleg"
    ],
    "examples": [
      "Als Nachweis lege ich die Quittung bei."
    ],
    "confusions": []
  },
  {
    "id": "barrierefrei",
    "word": "barrierefrei",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "bar·ri·e·re·frei",
    "definition": "So gestaltet, dass Menschen mit unterschiedlichen Einschränkungen etwas möglichst ohne zusätzliche Hilfe nutzen können.",
    "synonyms": [],
    "examples": [
      "Der Eingang ist barrierefrei erreichbar."
    ],
    "confusions": [
      "Adjektiv; keine Garantie, dass jede Nutzung für jeden Menschen ohne Hindernis ist."
    ]
  },
  {
    "id": "analog",
    "word": "analog",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "ana·log",
    "definition": "In der Alltagstechnik: nicht digital dargestellt oder verarbeitet.",
    "synonyms": [],
    "examples": [
      "Die analoge Uhr hat Zeiger."
    ],
    "confusions": [
      "Analog kann auch entsprechend oder vergleichbar bedeuten."
    ]
  },
  {
    "id": "digital",
    "word": "digital",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "di·gi·tal",
    "definition": "Mit Daten arbeitend, die in einzelnen Zeichen oder Zahlenwerten dargestellt sind.",
    "synonyms": [],
    "examples": [
      "Ich bewahre eine digitale Kopie des Briefs auf."
    ],
    "confusions": []
  },
  {
    "id": "optional",
    "word": "optional",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "op·ti·o·nal",
    "definition": "Frei wählbar und nicht verpflichtend.",
    "synonyms": [
      "wahlweise"
    ],
    "examples": [
      "Die Telefonnummer ist in diesem Formular optional."
    ],
    "confusions": []
  },
  {
    "id": "konkret",
    "word": "konkret",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "kon·kret",
    "definition": "Genau benannt und auf einen bestimmten Fall bezogen.",
    "synonyms": [
      "bestimmt"
    ],
    "examples": [
      "Ich brauche eine konkrete Uhrzeit für den Besuch."
    ],
    "confusions": []
  },
  {
    "id": "pauschal",
    "word": "pauschal",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "pau·schal",
    "definition": "Zusammenfassend, ohne einzelne Teile gesondert zu betrachten.",
    "synonyms": [],
    "examples": [
      "Für die Lieferung wird ein pauschaler Betrag berechnet."
    ],
    "confusions": []
  },
  {
    "id": "provisorisch",
    "word": "provisorisch",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "pro·vi·so·risch",
    "definition": "Vorläufig eingerichtet, bis eine dauerhafte Lösung vorhanden ist.",
    "synonyms": [
      "vorläufig"
    ],
    "examples": [
      "Das Schild ist nur provisorisch befestigt."
    ],
    "confusions": []
  },
  {
    "id": "transparent",
    "word": "transparent",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "trans·pa·rent",
    "definition": "Durchsichtig; übertragen offen und nachvollziehbar.",
    "synonyms": [],
    "examples": [
      "Die Kosten werden transparent aufgeschlüsselt."
    ],
    "confusions": []
  },
  {
    "id": "aktuell",
    "word": "aktuell",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "ak·tu·ell",
    "definition": "Zur gegenwärtigen Zeit gültig oder von Bedeutung.",
    "synonyms": [
      "gegenwärtig"
    ],
    "examples": [
      "Die aktuellen Öffnungszeiten stehen an der Tür."
    ],
    "confusions": []
  },
  {
    "id": "seriös",
    "word": "seriös",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "se·ri·ös",
    "definition": "Ernsthaft und vertrauenswürdig auftretend oder arbeitend.",
    "synonyms": [],
    "examples": [
      "Ich suche eine seriöse Auskunftsstelle."
    ],
    "confusions": []
  },
  {
    "id": "separat",
    "word": "separat",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "se·pa·rat",
    "definition": "Getrennt von etwas anderem.",
    "synonyms": [
      "getrennt"
    ],
    "examples": [
      "Die Rechnung kommt in einem separaten Umschlag."
    ],
    "confusions": [
      "Separat schreibt man in der Mitte mit a."
    ]
  },
  {
    "id": "flexibel",
    "word": "flexibel",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "fle·xi·bel",
    "definition": "An veränderte Bedingungen anpassbar; auch biegsam.",
    "synonyms": [],
    "examples": [
      "Bei der Uhrzeit bin ich flexibel."
    ],
    "confusions": []
  },
  {
    "id": "reduzieren",
    "word": "reduzieren",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "re·du·zie·ren",
    "definition": "Eine Menge oder einen Umfang verringern.",
    "synonyms": [
      "verringern"
    ],
    "examples": [
      "Ich reduziere die Zahl der Termine in dieser Woche."
    ],
    "confusions": []
  },
  {
    "id": "reservieren",
    "word": "reservieren",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "re·ser·vie·ren",
    "definition": "Etwas für eine spätere Nutzung freihalten lassen.",
    "synonyms": [],
    "examples": [
      "Für den Abend reserviere ich einen Tisch."
    ],
    "confusions": []
  },
  {
    "id": "stornieren",
    "word": "stornieren",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "stor·nie·ren",
    "definition": "Eine Buchung oder Bestellung rückgängig machen.",
    "synonyms": [],
    "examples": [
      "Ich möchte die doppelte Bestellung stornieren."
    ],
    "confusions": [
      "Ob Kosten entstehen, hängt von den jeweiligen Bedingungen ab."
    ]
  },
  {
    "id": "installieren",
    "word": "installieren",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "in·stal·lie·ren",
    "definition": "Ein Programm oder eine Anlage betriebsbereit einrichten.",
    "synonyms": [],
    "examples": [
      "Mit Unterstützung installiere ich das neue Programm."
    ],
    "confusions": []
  },
  {
    "id": "aktualisieren",
    "word": "aktualisieren",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "ak·tu·a·li·sie·ren",
    "definition": "Etwas auf einen neueren Stand bringen.",
    "synonyms": [],
    "examples": [
      "Ich aktualisiere die Adresse in meiner Liste."
    ],
    "confusions": []
  },
  {
    "id": "reparieren",
    "word": "reparieren",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "re·pa·rie·ren",
    "definition": "Einen Schaden beheben, damit etwas wieder nutzbar wird.",
    "synonyms": [
      "instand setzen"
    ],
    "examples": [
      "Die Werkstatt repariert mein Fahrrad."
    ],
    "confusions": []
  },
  {
    "id": "quittieren",
    "word": "quittieren",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "quit·tie·ren",
    "definition": "Den Empfang oder die Kenntnisnahme ausdrücklich bestätigen.",
    "synonyms": [],
    "examples": [
      "Den Erhalt des Pakets quittiere ich mit meiner Unterschrift."
    ],
    "confusions": []
  },
  {
    "id": "nahezu",
    "word": "nahezu",
    "wordClass": "Adverb",
    "article": null,
    "plural": null,
    "hyphenation": "na·he·zu",
    "definition": "Fast, aber nicht unbedingt vollständig.",
    "synonyms": [
      "fast"
    ],
    "examples": [
      "Der Vorrat ist nahezu aufgebraucht."
    ],
    "confusions": []
  },
  {
    "id": "allmählich",
    "word": "allmählich",
    "wordClass": "Adverb",
    "article": null,
    "plural": null,
    "hyphenation": "all·mäh·lich",
    "definition": "Nach und nach, nicht auf einmal.",
    "synonyms": [
      "nach und nach"
    ],
    "examples": [
      "Allmählich wird es draußen heller."
    ],
    "confusions": [
      "Allmählich hat zwei l und ein h nach dem ä."
    ]
  },
  {
    "id": "nämlich",
    "word": "nämlich",
    "wordClass": "Adverb",
    "article": null,
    "plural": null,
    "hyphenation": "näm·lich",
    "definition": "Leitet eine Erklärung oder genauere Angabe ein.",
    "synonyms": [],
    "examples": [
      "Ich bleibe zu Hause, ich erwarte nämlich Besuch."
    ],
    "confusions": [
      "Nämlich schreibt man ohne h nach dem ä."
    ]
  },
  {
    "id": "vielleicht",
    "word": "vielleicht",
    "wordClass": "Adverb",
    "article": null,
    "plural": null,
    "hyphenation": "viel·leicht",
    "definition": "Drückt aus, dass etwas möglich, aber nicht sicher ist.",
    "synonyms": [],
    "examples": [
      "Vielleicht komme ich am Nachmittag vorbei."
    ],
    "confusions": [
      "Vielleicht hat zwei l."
    ]
  },
  {
    "id": "wahrscheinlich",
    "word": "wahrscheinlich",
    "wordClass": "Adjektiv / Adverb",
    "article": null,
    "plural": null,
    "hyphenation": "wahr·schein·lich",
    "definition": "Mit guten Gründen zu erwarten, aber nicht sicher.",
    "synonyms": [],
    "examples": [
      "Der Brief kommt wahrscheinlich morgen."
    ],
    "confusions": []
  },
  {
    "id": "endgültig",
    "word": "endgültig",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "end·gül·tig",
    "definition": "Abschließend und nicht mehr als vorläufig gedacht.",
    "synonyms": [
      "abschließend"
    ],
    "examples": [
      "Die endgültige Uhrzeit teile ich dir morgen mit."
    ],
    "confusions": [
      "Endgültig gehört zu Ende und enthält d vor g."
    ]
  },
  {
    "id": "einzeln",
    "word": "einzeln",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "ein·zeln",
    "definition": "Für sich allein oder nacheinander statt als Gruppe.",
    "synonyms": [],
    "examples": [
      "Bitte lege die Belege einzeln auf den Tisch."
    ],
    "confusions": []
  },
  {
    "id": "rechtzeitig",
    "word": "rechtzeitig",
    "wordClass": "Adjektiv / Adverb",
    "article": null,
    "plural": null,
    "hyphenation": "recht·zei·tig",
    "definition": "Früh genug für einen bestimmten Zweck.",
    "synonyms": [],
    "examples": [
      "Ich melde mich rechtzeitig vor dem Termin."
    ],
    "confusions": []
  },
  {
    "id": "selbstständig",
    "word": "selbstständig",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "selbst·stän·dig",
    "definition": "Ohne unmittelbare Hilfe anderer handelnd oder arbeitend.",
    "synonyms": [],
    "examples": [
      "Nach der Erklärung bediene ich das Gerät selbstständig."
    ],
    "confusions": [
      "Auch selbständig ist eine korrekte Schreibweise."
    ]
  }
]);

// Additive original intake: words-expansion-02. Existing exports preserved.
words.push(...[
  {
    "id": "bahnhof",
    "word": "Bahnhof",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Bahnhöfe",
    "hyphenation": "Bahn·hof",
    "definition": "Ort mit Gleisen und Einrichtungen, an dem Züge halten und Reisende ein- oder aussteigen.",
    "synonyms": [],
    "examples": [
      "Am Bahnhof treffen wir uns vor der großen Uhr."
    ],
    "confusions": []
  },
  {
    "id": "haltestelle",
    "word": "Haltestelle",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Haltestellen",
    "hyphenation": "Hal·te·stel·le",
    "definition": "Gekennzeichneter Ort, an dem etwa ein Bus oder eine Straßenbahn zum Ein- und Aussteigen hält.",
    "synonyms": [],
    "examples": [
      "Die Haltestelle liegt vor der Schule."
    ],
    "confusions": []
  },
  {
    "id": "bahnsteig",
    "word": "Bahnsteig",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Bahnsteige",
    "hyphenation": "Bahn·steig",
    "definition": "Fläche neben einem Gleis, von der aus Reisende in einen Zug einsteigen.",
    "synonyms": [],
    "examples": [
      "Auf dem Bahnsteig steht eine Bank."
    ],
    "confusions": [
      "Der Bahnsteig ist die Fläche zum Warten und Einsteigen; das Gleis ist der Fahrweg des Zuges."
    ]
  },
  {
    "id": "fahrkarte",
    "word": "Fahrkarte",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Fahrkarten",
    "hyphenation": "Fahr·kar·te",
    "definition": "Papier oder digitaler Nachweis für die Berechtigung zu einer Fahrt mit einem Verkehrsmittel.",
    "synonyms": [
      "Fahrschein"
    ],
    "examples": [
      "Ich zeige meine Fahrkarte auf dem Telefon."
    ],
    "confusions": [
      "Hier ist die Berechtigung zur Fahrt gemeint, nicht ein Fahrplan."
    ]
  },
  {
    "id": "fahrplan",
    "word": "Fahrplan",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Fahrpläne",
    "hyphenation": "Fahr·plan",
    "definition": "Übersicht über geplante Fahrten mit ihren Haltestellen und Zeiten.",
    "synonyms": [],
    "examples": [
      "Im Fahrplan suche ich die nächste Verbindung."
    ],
    "confusions": []
  },
  {
    "id": "abfahrt",
    "word": "Abfahrt",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Abfahrten",
    "hyphenation": "Ab·fahrt",
    "definition": "Beginn einer Fahrt von einem bestimmten Ort aus.",
    "synonyms": [],
    "examples": [
      "Bis zur Abfahrt des Busses bleiben zehn Minuten."
    ],
    "confusions": [
      "Hier ist der Beginn einer Fahrt gemeint, nicht eine Abzweigung von einer Straße."
    ]
  },
  {
    "id": "ankunft",
    "word": "Ankunft",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Ankünfte",
    "hyphenation": "An·kunft",
    "definition": "Eintreffen an einem Ziel oder einem anderen Ort.",
    "synonyms": [],
    "examples": [
      "Nach unserer Ankunft stellen wir die Taschen ab."
    ],
    "confusions": []
  },
  {
    "id": "verspätung",
    "word": "Verspätung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Verspätungen",
    "hyphenation": "Ver·spä·tung",
    "definition": "Abweichung von einer geplanten Zeit, bei der etwas später geschieht.",
    "synonyms": [],
    "examples": [
      "Der Zug hat heute fünf Minuten Verspätung."
    ],
    "confusions": []
  },
  {
    "id": "umstieg",
    "word": "Umstieg",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Umstiege",
    "hyphenation": "Um·stieg",
    "definition": "Wechsel von einem Verkehrsmittel in ein anderes auf einer Reise.",
    "synonyms": [],
    "examples": [
      "Für den Umstieg haben wir genug Zeit."
    ],
    "confusions": []
  },
  {
    "id": "richtung",
    "word": "Richtung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Richtungen",
    "hyphenation": "Rich·tung",
    "definition": "Angabe, wohin etwas zeigt oder wohin sich jemand bewegt.",
    "synonyms": [],
    "examples": [
      "Der Pfeil zeigt in Richtung Ausgang."
    ],
    "confusions": []
  },
  {
    "id": "entfernung",
    "word": "Entfernung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Entfernungen",
    "hyphenation": "Ent·fer·nung",
    "definition": "Abstand zwischen zwei Orten oder Dingen.",
    "synonyms": [],
    "examples": [
      "Die Entfernung zum Markt beträgt einen Kilometer."
    ],
    "confusions": []
  },
  {
    "id": "eingang",
    "word": "Eingang",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Eingänge",
    "hyphenation": "Ein·gang",
    "definition": "Stelle, durch die man ein Gebäude oder einen abgegrenzten Bereich betritt.",
    "synonyms": [],
    "examples": [
      "Am Eingang des Museums wartet meine Freundin."
    ],
    "confusions": [
      "Hier ist der Zugang gemeint; Eingang kann auch das Eintreffen einer Nachricht oder Zahlung bezeichnen."
    ]
  },
  {
    "id": "ausgang",
    "word": "Ausgang",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Ausgänge",
    "hyphenation": "Aus·gang",
    "definition": "Stelle, durch die man ein Gebäude oder einen abgegrenzten Bereich verlässt.",
    "synonyms": [],
    "examples": [
      "Der Ausgang liegt auf der anderen Seite des Saals."
    ],
    "confusions": [
      "Hier ist die Stelle zum Hinausgehen gemeint; Ausgang kann auch das Ergebnis eines Vorgangs bedeuten."
    ]
  },
  {
    "id": "aufzug",
    "word": "Aufzug",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Aufzüge",
    "hyphenation": "Auf·zug",
    "definition": "Anlage mit einer beweglichen Kabine, die Menschen oder Dinge zwischen Stockwerken befördert.",
    "synonyms": [
      "Lift"
    ],
    "examples": [
      "Mit dem Aufzug fahren wir in den dritten Stock."
    ],
    "confusions": []
  },
  {
    "id": "treppe",
    "word": "Treppe",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Treppen",
    "hyphenation": "Trep·pe",
    "definition": "Folge von Stufen, über die man eine andere Höhe erreicht.",
    "synonyms": [],
    "examples": [
      "Die Treppe führt in den Garten."
    ],
    "confusions": []
  },
  {
    "id": "gehweg",
    "word": "Gehweg",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Gehwege",
    "hyphenation": "Geh·weg",
    "definition": "Weg oder Teil einer Straße, der für Menschen zu Fuß vorgesehen ist.",
    "synonyms": [
      "Bürgersteig"
    ],
    "examples": [
      "Wir gehen auf dem Gehweg bis zur nächsten Ecke."
    ],
    "confusions": []
  },
  {
    "id": "kreuzung",
    "word": "Kreuzung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Kreuzungen",
    "hyphenation": "Kreu·zung",
    "definition": "Stelle, an der Straßen oder Wege aufeinandertreffen und sich kreuzen.",
    "synonyms": [],
    "examples": [
      "An der Kreuzung steht ein Wegweiser."
    ],
    "confusions": []
  },
  {
    "id": "ampel",
    "word": "Ampel",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Ampeln",
    "hyphenation": "Am·pel",
    "definition": "Anlage mit Lichtsignalen, die den Verkehr regelt.",
    "synonyms": [],
    "examples": [
      "Die Ampel für die Fußgänger zeigt Grün."
    ],
    "confusions": []
  },
  {
    "id": "fahrrad",
    "word": "Fahrrad",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Fahrräder",
    "hyphenation": "Fahr·rad",
    "definition": "Fahrzeug mit zwei hintereinander angeordneten Rädern, das gewöhnlich mit Pedalen angetrieben wird.",
    "synonyms": [],
    "examples": [
      "Mein Fahrrad steht im Hof."
    ],
    "confusions": []
  },
  {
    "id": "helm",
    "word": "Helm",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Helme",
    "hyphenation": "Helm",
    "definition": "Feste schützende Kopfbedeckung für bestimmte Tätigkeiten.",
    "synonyms": [],
    "examples": [
      "Den Helm lege ich neben das Fahrrad."
    ],
    "confusions": []
  },
  {
    "id": "bremse",
    "word": "Bremse",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Bremsen",
    "hyphenation": "Brem·se",
    "definition": "Vorrichtung, mit der eine Bewegung verlangsamt oder angehalten wird.",
    "synonyms": [],
    "examples": [
      "Die Werkstatt prüft die Bremse am Fahrrad."
    ],
    "confusions": [
      "Hier ist ein Teil eines Fahrzeugs gemeint; eine Bremse ist auch ein stechendes Insekt."
    ]
  },
  {
    "id": "reifen",
    "word": "Reifen",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Reifen",
    "hyphenation": "Rei·fen",
    "definition": "Äußere ringförmige Umhüllung eines Fahrzeugrades, die den Boden berührt.",
    "synonyms": [],
    "examples": [
      "Am Fahrrad ist der hintere Reifen platt."
    ],
    "confusions": [
      "Der Reifen ist ein Teil des Rades, nicht das ganze Rad."
    ]
  },
  {
    "id": "klingel",
    "word": "Klingel",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Klingeln",
    "hyphenation": "Klin·gel",
    "definition": "Vorrichtung, die durch einen Ton auf etwas aufmerksam macht.",
    "synonyms": [],
    "examples": [
      "Neben der Haustür befindet sich die Klingel."
    ],
    "confusions": []
  },
  {
    "id": "regenschirm",
    "word": "Regenschirm",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Regenschirme",
    "hyphenation": "Re·gen·schirm",
    "definition": "Tragbarer, aufspannbarer Schutz, der Regen vom Körper abhält.",
    "synonyms": [],
    "examples": [
      "Bei Regen nehme ich meinen Regenschirm mit."
    ],
    "confusions": []
  },
  {
    "id": "mantel",
    "word": "Mantel",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Mäntel",
    "hyphenation": "Man·tel",
    "definition": "Längeres Kleidungsstück, das draußen über anderer Kleidung getragen wird.",
    "synonyms": [],
    "examples": [
      "Meinen Mantel hänge ich an die Garderobe."
    ],
    "confusions": []
  },
  {
    "id": "jacke",
    "word": "Jacke",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Jacken",
    "hyphenation": "Ja·cke",
    "definition": "Kleidungsstück für den Oberkörper, das sich meist vorn öffnen lässt.",
    "synonyms": [],
    "examples": [
      "In der Tasche meiner Jacke liegt ein Schlüssel."
    ],
    "confusions": []
  },
  {
    "id": "tasche",
    "word": "Tasche",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Taschen",
    "hyphenation": "Ta·sche",
    "definition": "Behälter zum Tragen von Dingen; auch ein eingenähter Aufbewahrungsraum in Kleidung.",
    "synonyms": [],
    "examples": [
      "Das Buch passt noch in meine Tasche."
    ],
    "confusions": []
  },
  {
    "id": "rucksack",
    "word": "Rucksack",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Rucksäcke",
    "hyphenation": "Ruck·sack",
    "definition": "Tasche mit Trägern, die auf dem Rücken getragen wird.",
    "synonyms": [],
    "examples": [
      "Für den Ausflug packe ich meinen Rucksack."
    ],
    "confusions": []
  },
  {
    "id": "handschuh",
    "word": "Handschuh",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Handschuhe",
    "hyphenation": "Hand·schuh",
    "definition": "Kleidungsstück, das eine Hand und ihre Finger bedeckt.",
    "synonyms": [],
    "examples": [
      "Ein Handschuh liegt noch auf der Bank."
    ],
    "confusions": []
  },
  {
    "id": "schal",
    "word": "Schal",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Schals",
    "hyphenation": "Schal",
    "definition": "Längliches Stück Stoff, das um den Hals oder über die Schultern gelegt wird.",
    "synonyms": [],
    "examples": [
      "Draußen trage ich einen warmen Schal."
    ],
    "confusions": []
  },
  {
    "id": "mütze",
    "word": "Mütze",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Mützen",
    "hyphenation": "Müt·ze",
    "definition": "Weiche Kopfbedeckung, oft zum Schutz vor Kälte.",
    "synonyms": [],
    "examples": [
      "Die rote Mütze liegt im Flur."
    ],
    "confusions": []
  },
  {
    "id": "schuh",
    "word": "Schuh",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Schuhe",
    "hyphenation": "Schuh",
    "definition": "Kleidungsstück mit einer Sohle, das einen Fuß umschließt und schützt.",
    "synonyms": [],
    "examples": [
      "Im linken Schuh liegt ein kleiner Stein."
    ],
    "confusions": []
  },
  {
    "id": "socke",
    "word": "Socke",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Socken",
    "hyphenation": "So·cke",
    "definition": "Kurzes Kleidungsstück für den Fuß, das meist über den Knöchel reicht.",
    "synonyms": [],
    "examples": [
      "Nach dem Waschen fehlt eine Socke."
    ],
    "confusions": []
  },
  {
    "id": "handtuch",
    "word": "Handtuch",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Handtücher",
    "hyphenation": "Hand·tuch",
    "definition": "Tuch zum Abtrocknen des Körpers oder einzelner Körperteile.",
    "synonyms": [],
    "examples": [
      "Ein frisches Handtuch hängt neben dem Waschbecken."
    ],
    "confusions": []
  },
  {
    "id": "seife",
    "word": "Seife",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Seifen",
    "hyphenation": "Sei·fe",
    "definition": "Reinigungsmittel, das zusammen mit Wasser etwa zum Waschen der Hände verwendet wird.",
    "synonyms": [],
    "examples": [
      "Auf der Ablage liegt ein Stück Seife."
    ],
    "confusions": []
  },
  {
    "id": "besen",
    "word": "Besen",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Besen",
    "hyphenation": "Be·sen",
    "definition": "Gerät mit Borsten und meist einem langen Stiel zum Zusammenkehren von Schmutz.",
    "synonyms": [],
    "examples": [
      "Mit dem Besen kehre ich die Krümel zusammen."
    ],
    "confusions": []
  },
  {
    "id": "eimer",
    "word": "Eimer",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Eimer",
    "hyphenation": "Ei·mer",
    "definition": "Offener Behälter mit einem Tragebügel, etwa für Wasser.",
    "synonyms": [],
    "examples": [
      "Der Eimer steht neben dem Putztuch."
    ],
    "confusions": []
  },
  {
    "id": "bürste",
    "word": "Bürste",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Bürsten",
    "hyphenation": "Bürs·te",
    "definition": "Gerät mit dicht angeordneten Borsten, etwa zum Reinigen oder Kämmen.",
    "synonyms": [],
    "examples": [
      "Mit der Bürste entferne ich Staub vom Schuh."
    ],
    "confusions": []
  },
  {
    "id": "schwamm",
    "word": "Schwamm",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Schwämme",
    "hyphenation": "Schwamm",
    "definition": "Weiches Material mit vielen kleinen Hohlräumen, das Flüssigkeit aufnehmen kann.",
    "synonyms": [],
    "examples": [
      "Den Tisch wische ich mit einem feuchten Schwamm ab."
    ],
    "confusions": [
      "Hier ist ein Material zum Reinigen gemeint; Schwamm bezeichnet auch bestimmte Pilze oder Wassertiere."
    ]
  },
  {
    "id": "wäsche",
    "word": "Wäsche",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": null,
    "hyphenation": "Wä·sche",
    "definition": "Kleidung und andere Textilien, die gewaschen werden oder gewaschen worden sind.",
    "synonyms": [],
    "examples": [
      "Die frische Wäsche hängt auf der Leine."
    ],
    "confusions": [
      "In dieser Bedeutung ohne üblichen Plural."
    ]
  },
  {
    "id": "ausfüllen",
    "word": "ausfüllen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "aus·fül·len",
    "definition": "Die vorgesehenen Angaben in freie Felder eines Vordrucks eintragen.",
    "synonyms": [],
    "examples": [
      "Ich fülle das Formular am Tisch aus."
    ],
    "confusions": []
  },
  {
    "id": "abholen",
    "word": "abholen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "ab·ho·len",
    "definition": "Zu einem Ort gehen oder fahren und jemanden oder etwas von dort mitnehmen.",
    "synonyms": [],
    "examples": [
      "Am Samstag hole ich das Paket ab."
    ],
    "confusions": []
  },
  {
    "id": "aufbewahren",
    "word": "aufbewahren",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "auf·be·wah·ren",
    "definition": "Etwas an einem Ort behalten, damit es später noch vorhanden ist.",
    "synonyms": [],
    "examples": [
      "Ich bewahre die Belege in einem Ordner auf."
    ],
    "confusions": []
  },
  {
    "id": "ausleihen",
    "word": "ausleihen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "aus·lei·hen",
    "definition": "Etwas für eine begrenzte Zeit erhalten oder einer anderen Person überlassen, mit der Erwartung einer Rückgabe.",
    "synonyms": [],
    "examples": [
      "Ich leihe mir in der Bücherei ein Buch aus."
    ],
    "confusions": [
      "Der Zusammenhang zeigt, wer etwas bekommt und wer es überlässt."
    ]
  },
  {
    "id": "zurückgeben",
    "word": "zurückgeben",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "zu·rück·ge·ben",
    "definition": "Etwas wieder an die Person oder Stelle geben, von der man es erhalten hat.",
    "synonyms": [],
    "examples": [
      "Morgen gebe ich das geliehene Buch zurück."
    ],
    "confusions": []
  },
  {
    "id": "umsteigen",
    "word": "umsteigen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "um·stei·gen",
    "definition": "Auf einer Fahrt ein Verkehrsmittel verlassen und mit einem anderen weiterfahren.",
    "synonyms": [],
    "examples": [
      "Am Bahnhof steigen wir in den Bus um."
    ],
    "confusions": []
  },
  {
    "id": "einsteigen",
    "word": "einsteigen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "ein·stei·gen",
    "definition": "In ein Verkehrsmittel hineingehen, um damit zu fahren.",
    "synonyms": [],
    "examples": [
      "An der nächsten Haltestelle steigen wir ein."
    ],
    "confusions": []
  },
  {
    "id": "aussteigen",
    "word": "aussteigen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "aus·stei·gen",
    "definition": "Ein Verkehrsmittel verlassen.",
    "synonyms": [],
    "examples": [
      "Vor dem Museum steigen wir aus."
    ],
    "confusions": []
  },
  {
    "id": "vergleichen",
    "word": "vergleichen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "ver·glei·chen",
    "definition": "Dinge nebeneinander betrachten, um Gemeinsamkeiten und Unterschiede festzustellen.",
    "synonyms": [],
    "examples": [
      "Vor dem Einkauf vergleiche ich die Preise."
    ],
    "confusions": []
  },
  {
    "id": "sortieren",
    "word": "sortieren",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "sor·tie·ren",
    "definition": "Dinge nach bestimmten Merkmalen ordnen oder in Gruppen einteilen.",
    "synonyms": [],
    "examples": [
      "Ich sortiere die Briefe nach dem Datum."
    ],
    "confusions": []
  },
  {
    "id": "beschriften",
    "word": "beschriften",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "be·schrif·ten",
    "definition": "Schrift auf etwas anbringen, um es zu kennzeichnen oder seinen Inhalt zu benennen.",
    "synonyms": [],
    "examples": [
      "Wir beschriften die Kisten für den Umzug."
    ],
    "confusions": []
  },
  {
    "id": "vereinbaren",
    "word": "vereinbaren",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "ver·ein·ba·ren",
    "definition": "Gemeinsam festlegen, was gelten oder stattfinden soll.",
    "synonyms": [],
    "examples": [
      "Wir vereinbaren einen Treffpunkt vor dem Eingang."
    ],
    "confusions": []
  },
  {
    "id": "geöffnet",
    "word": "geöffnet",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "ge·öff·net",
    "definition": "Nicht geschlossen; bei einem Geschäft auch für Besucher zugänglich.",
    "synonyms": [],
    "examples": [
      "Die Bücherei ist am Nachmittag geöffnet."
    ],
    "confusions": [
      "Hier als Eigenschaft verwendet; geöffnet ist auch das Partizip von öffnen."
    ]
  },
  {
    "id": "geschlossen",
    "word": "geschlossen",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "ge·schlos·sen",
    "definition": "Nicht offen; bei einem Geschäft auch nicht für Besucher zugänglich.",
    "synonyms": [],
    "examples": [
      "Am Montag bleibt das Museum geschlossen."
    ],
    "confusions": [
      "Hier als Eigenschaft verwendet; geschlossen ist auch das Partizip von schließen."
    ]
  },
  {
    "id": "erhältlich",
    "word": "erhältlich",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "er·hält·lich",
    "definition": "So angeboten, dass man es kaufen oder auf andere Weise bekommen kann.",
    "synonyms": [],
    "examples": [
      "Die Fahrkarte ist auch am Automaten erhältlich."
    ],
    "confusions": []
  },
  {
    "id": "passend",
    "word": "passend",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "pas·send",
    "definition": "In Größe, Form oder Zweck für etwas geeignet.",
    "synonyms": [],
    "examples": [
      "Für den Deckel suche ich eine passende Dose."
    ],
    "confusions": []
  },
  {
    "id": "rutschig",
    "word": "rutschig",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "rut·schig",
    "definition": "So glatt, dass man darauf leicht den Halt verlieren kann.",
    "synonyms": [],
    "examples": [
      "Nach dem Regen ist der Weg rutschig."
    ],
    "confusions": []
  },
  {
    "id": "trocken",
    "word": "trocken",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "tro·cken",
    "definition": "In der gemeinten Situation ohne Nässe oder weitgehend frei von Feuchtigkeit.",
    "synonyms": [],
    "examples": [
      "Die Wäsche auf der Leine ist schon trocken."
    ],
    "confusions": []
  },
  {
    "id": "feucht",
    "word": "feucht",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "feucht",
    "definition": "Leicht nass oder mit etwas Feuchtigkeit versehen.",
    "synonyms": [],
    "examples": [
      "Das Handtuch ist noch feucht."
    ],
    "confusions": [
      "Feucht bedeutet leicht nass; es ist nicht dasselbe wie völlig durchnässt."
    ]
  },
  {
    "id": "leer",
    "word": "leer",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "leer",
    "definition": "Ohne den Inhalt, der darin sein könnte oder erwartet wird.",
    "synonyms": [],
    "examples": [
      "Nach dem Auspacken ist die Tasche leer."
    ],
    "confusions": []
  }
]);

words.push(...[
  {
    "id": "adapter",
    "word": "Adapter",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Adapter",
    "hyphenation": "Adap·ter",
    "definition": "Verbindungsstück, mit dem unterschiedliche Anschlüsse oder Geräte zusammenpassen.",
    "synonyms": [],
    "examples": [
      "Mit dem Adapter passt der Stecker an den Anschluss."
    ],
    "confusions": []
  },
  {
    "id": "display",
    "word": "Display",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Displays",
    "hyphenation": "Dis·play",
    "definition": "Anzeigefläche eines Geräts für Schrift, Zahlen oder Bilder.",
    "synonyms": [],
    "examples": [
      "Auf dem Display der Waschmaschine steht die Restzeit."
    ],
    "confusions": []
  },
  {
    "id": "monitor",
    "word": "Monitor",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Monitore",
    "hyphenation": "Mo·ni·tor",
    "definition": "Bildschirm, auf dem Bilder oder Informationen angezeigt werden.",
    "synonyms": [],
    "examples": [
      "Auf dem Monitor sehe ich das Foto größer."
    ],
    "confusions": []
  },
  {
    "id": "scanner",
    "word": "Scanner",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Scanner",
    "hyphenation": "Scan·ner",
    "definition": "Gerät, das Bilder, Schrift oder Zeichen erfasst und als Daten weitergibt.",
    "synonyms": [],
    "examples": [
      "Der Scanner liest den Strichcode auf der Packung."
    ],
    "confusions": []
  },
  {
    "id": "computer",
    "word": "Computer",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Computer",
    "hyphenation": "Com·pu·ter",
    "definition": "Elektronisches Gerät, das Daten nach Anweisungen verarbeitet.",
    "synonyms": [],
    "examples": [
      "Ich schreibe den Brief am Computer."
    ],
    "confusions": []
  },
  {
    "id": "laptop",
    "word": "Laptop",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Laptops",
    "hyphenation": "Lap·top",
    "definition": "Tragbarer Computer mit aufklappbarem Bildschirm und eingebauter Tastatur.",
    "synonyms": [],
    "examples": [
      "Für den Besuch packe ich meinen Laptop ein."
    ],
    "confusions": []
  },
  {
    "id": "software",
    "word": "Software",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": null,
    "hyphenation": "Soft·ware",
    "definition": "Programme, mit denen ein Computer oder ein anderes digitales Gerät arbeitet.",
    "synonyms": [],
    "examples": [
      "Die neue Software hilft mir beim Ordnen der Fotos."
    ],
    "confusions": [
      "Für einzelne Angebote sagt man zum Beispiel Softwareprogramme."
    ]
  },
  {
    "id": "hardware",
    "word": "Hardware",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": null,
    "hyphenation": "Hard·ware",
    "definition": "Die anfassbaren technischen Teile eines Computers oder eines anderen digitalen Systems.",
    "synonyms": [],
    "examples": [
      "Zur Hardware des Computers gehört auch die Tastatur."
    ],
    "confusions": []
  },
  {
    "id": "internet",
    "word": "Internet",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": null,
    "hyphenation": "In·ter·net",
    "definition": "Weltweites Netz, das Computer und andere Geräte zum Datenaustausch verbindet.",
    "synonyms": [],
    "examples": [
      "Über das Internet schicke ich meiner Freundin ein Foto."
    ],
    "confusions": []
  },
  {
    "id": "modem",
    "word": "Modem",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Modems",
    "hyphenation": "Mo·dem",
    "definition": "Geräteteil oder Gerät, das Daten in Signale für eine Übertragungsleitung umwandelt und zurück.",
    "synonyms": [],
    "examples": [
      "Das Modem stellt die Verbindung über die Telefonleitung her."
    ],
    "confusions": []
  },
  {
    "id": "mikrofon",
    "word": "Mikrofon",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Mikrofone",
    "hyphenation": "Mi·kro·fon",
    "definition": "Geräteteil oder Gerät, das Schall aufnimmt und in elektrische Signale umwandelt.",
    "synonyms": [],
    "examples": [
      "Beim Gespräch spreche ich in das Mikrofon."
    ],
    "confusions": [
      "Auch Mikrophon ist eine mögliche Schreibweise."
    ]
  },
  {
    "id": "kamera",
    "word": "Kamera",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Kameras",
    "hyphenation": "Ka·me·ra",
    "definition": "Gerät zum Aufnehmen von Fotos oder bewegten Bildern.",
    "synonyms": [],
    "examples": [
      "Mit der Kamera fotografiere ich die Blumen."
    ],
    "confusions": []
  },
  {
    "id": "video",
    "word": "Video",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Videos",
    "hyphenation": "Vi·deo",
    "definition": "Aufnahme oder Darstellung von bewegten Bildern, oft mit Ton.",
    "synonyms": [],
    "examples": [
      "Das Video zeigt den Aufbau des Regals."
    ],
    "confusions": []
  },
  {
    "id": "dokument",
    "word": "Dokument",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Dokumente",
    "hyphenation": "Do·ku·ment",
    "definition": "Schriftstück oder Datei mit festgehaltenen Informationen.",
    "synonyms": [],
    "examples": [
      "Ich lege das Dokument in den Ordner."
    ],
    "confusions": []
  },
  {
    "id": "format",
    "word": "Format",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Formate",
    "hyphenation": "For·mat",
    "definition": "Festgelegte Größe, Form oder Art der Speicherung von etwas.",
    "synonyms": [],
    "examples": [
      "Für den Ausdruck wähle ich das Format A4."
    ],
    "confusions": []
  },
  {
    "id": "code",
    "word": "Code",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Codes",
    "hyphenation": "Code",
    "definition": "Folge von Zeichen mit einer bestimmten Bedeutung oder Aufgabe.",
    "synonyms": [],
    "examples": [
      "Ich tippe den Code von der Einladung ein."
    ],
    "confusions": []
  },
  {
    "id": "login",
    "word": "Login",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Logins",
    "hyphenation": "Log·in",
    "definition": "Anmeldung bei einem digitalen Dienst oder einem geschützten Bereich.",
    "synonyms": [],
    "examples": [
      "Nach dem Login sehe ich meine gespeicherten Bilder."
    ],
    "confusions": [
      "Login ist ein Nomen; einloggen ist ein Verb."
    ]
  },
  {
    "id": "update",
    "word": "Update",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Updates",
    "hyphenation": "Up·date",
    "definition": "Neuere Fassung oder Aktualisierung, besonders bei Programmen und Gerätedaten.",
    "synonyms": [],
    "examples": [
      "Das Update ergänzt eine neue Funktion."
    ],
    "confusions": []
  },
  {
    "id": "backup",
    "word": "Backup",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Backups",
    "hyphenation": "Back·up",
    "definition": "Zusätzliche Kopie von Daten, die bei Verlust oder Beschädigung helfen kann.",
    "synonyms": [],
    "examples": [
      "Das Backup meiner Fotos liegt auf einer zweiten Festplatte."
    ],
    "confusions": [
      "Ein Backup ist eine Sicherungskopie."
    ]
  },
  {
    "id": "newsletter",
    "word": "Newsletter",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Newsletter",
    "hyphenation": "News·let·ter",
    "definition": "Regelmäßig verschickte Nachricht mit Neuigkeiten zu einem Thema oder Angebot.",
    "synonyms": [],
    "examples": [
      "Im Newsletter des Vereins steht der nächste Ausflug."
    ],
    "confusions": []
  },
  {
    "id": "spam",
    "word": "Spam",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": null,
    "hyphenation": "Spam",
    "definition": "Unerwünschte Nachrichten, die oft in großer Zahl verschickt werden.",
    "synonyms": [],
    "examples": [
      "Im Spam finde ich viele unerwünschte Werbenachrichten."
    ],
    "confusions": []
  },
  {
    "id": "filter",
    "word": "Filter",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Filter",
    "hyphenation": "Fil·ter",
    "definition": "Teil oder Einrichtung, die bestimmte Stoffe, Signale oder Informationen zurückhält oder auswählt.",
    "synonyms": [],
    "examples": [
      "Im Filter der Kanne bleibt der Kaffeesatz zurück."
    ],
    "confusions": [
      "Auch das Filter kommt vor; hier wird der gebräuchliche Artikel der verwendet."
    ]
  },
  {
    "id": "funktion",
    "word": "Funktion",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Funktionen",
    "hyphenation": "Funk·ti·on",
    "definition": "Aufgabe, die etwas erfüllt, oder Wirkung, die etwas hat.",
    "synonyms": [],
    "examples": [
      "Die Funktion zum Vergrößern macht den Text besser lesbar."
    ],
    "confusions": []
  },
  {
    "id": "signal",
    "word": "Signal",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Signale",
    "hyphenation": "Sig·nal",
    "definition": "Wahrnehmbares Zeichen, das etwas anzeigt oder eine Nachricht übermittelt.",
    "synonyms": [],
    "examples": [
      "Ein Signal zeigt das Ende des Waschprogramms an."
    ],
    "confusions": []
  },
  {
    "id": "automatik",
    "word": "Automatik",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": null,
    "hyphenation": "Au·to·ma·tik",
    "definition": "Steuerung, bei der ein Vorgang ohne einzelne Handgriffe selbsttätig abläuft.",
    "synonyms": [],
    "examples": [
      "Die Automatik schaltet das Licht bei Dunkelheit ein."
    ],
    "confusions": [
      "Gemeint ist hier die selbsttätige Steuerung, nicht eine bestimmte Baugruppe."
    ]
  },
  {
    "id": "sensor",
    "word": "Sensor",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Sensoren",
    "hyphenation": "Sen·sor",
    "definition": "Technisches Teil, das zum Beispiel Temperatur, Helligkeit oder Bewegung erfasst.",
    "synonyms": [],
    "examples": [
      "Der Sensor erkennt die Bewegung vor der Tür."
    ],
    "confusions": []
  },
  {
    "id": "timer",
    "word": "Timer",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Timer",
    "hyphenation": "Ti·mer",
    "definition": "Einrichtung, mit der eine Zeitspanne oder ein Schaltzeitpunkt eingestellt wird.",
    "synonyms": [],
    "examples": [
      "Ich stelle den Timer auf zehn Minuten."
    ],
    "confusions": []
  },
  {
    "id": "ventil",
    "word": "Ventil",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Ventile",
    "hyphenation": "Ven·til",
    "definition": "Vorrichtung, die den Durchfluss von Flüssigkeit oder Gas regelt oder sperrt.",
    "synonyms": [],
    "examples": [
      "Am Fahrradreifen sitzt ein Ventil."
    ],
    "confusions": []
  },
  {
    "id": "programm",
    "word": "Programm",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Programme",
    "hyphenation": "Pro·gramm",
    "definition": "Festgelegter Ablauf von Schritten; auch eine Übersicht geplanter Angebote.",
    "synonyms": [],
    "examples": [
      "Das Programm der Waschmaschine dauert eine Stunde."
    ],
    "confusions": []
  },
  {
    "id": "kanal",
    "word": "Kanal",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Kanäle",
    "hyphenation": "Ka·nal",
    "definition": "Künstlicher Wasserweg; auch ein Weg zur Übertragung von Signalen oder Nachrichten.",
    "synonyms": [],
    "examples": [
      "Am Radio stelle ich einen anderen Kanal ein."
    ],
    "confusions": []
  },
  {
    "id": "paket",
    "word": "Paket",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Pakete",
    "hyphenation": "Pa·ket",
    "definition": "Verpackte Einheit von Gegenständen, besonders für den Versand.",
    "synonyms": [],
    "examples": [
      "Das Paket mit den Büchern ist angekommen."
    ],
    "confusions": []
  },
  {
    "id": "porto",
    "word": "Porto",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": null,
    "hyphenation": "Por·to",
    "definition": "Preis für die Beförderung einer Postsendung.",
    "synonyms": [],
    "examples": [
      "Für den schweren Brief bezahle ich mehr Porto."
    ],
    "confusions": [
      "Hier ist der Geldbetrag gemeint, nicht eine einzelne Gebühr in einer Fachaufstellung."
    ]
  },
  {
    "id": "kuvert",
    "word": "Kuvert",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Kuverts",
    "hyphenation": "Ku·vert",
    "definition": "Papierhülle für einen Brief oder eine Karte.",
    "synonyms": [],
    "examples": [
      "Ich stecke die Karte in ein Kuvert."
    ],
    "confusions": [
      "Briefumschlag ist ein anderes Wort dafür."
    ]
  },
  {
    "id": "broschüre",
    "word": "Broschüre",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Broschüren",
    "hyphenation": "Bro·schü·re",
    "definition": "Dünnes Heft mit Informationen zu einem Thema.",
    "synonyms": [],
    "examples": [
      "In der Broschüre stehen die Kurse der Bücherei."
    ],
    "confusions": []
  },
  {
    "id": "prospekt",
    "word": "Prospekt",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Prospekte",
    "hyphenation": "Pro·spekt",
    "definition": "Gedruckte Übersicht mit Informationen, oft über Angebote oder Produkte.",
    "synonyms": [],
    "examples": [
      "Im Prospekt sehe ich die neuen Gartenmöbel."
    ],
    "confusions": []
  },
  {
    "id": "etikett",
    "word": "Etikett",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Etiketten",
    "hyphenation": "Eti·kett",
    "definition": "Schild oder Aufkleber mit Angaben zu einem Gegenstand oder Produkt.",
    "synonyms": [],
    "examples": [
      "Auf dem Etikett steht die Größe der Tischdecke."
    ],
    "confusions": [
      "Der Plural lautet Etiketten."
    ]
  },
  {
    "id": "notiz",
    "word": "Notiz",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Notizen",
    "hyphenation": "No·tiz",
    "definition": "Kurze schriftliche Aufzeichnung, mit der man etwas festhält.",
    "synonyms": [],
    "examples": [
      "Ich mache mir eine Notiz zum Treffpunkt."
    ],
    "confusions": []
  },
  {
    "id": "protokoll",
    "word": "Protokoll",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Protokolle",
    "hyphenation": "Pro·to·koll",
    "definition": "Aufzeichnung über einen Ablauf, ein Gespräch oder Ergebnisse.",
    "synonyms": [],
    "examples": [
      "Im Protokoll steht, was der Verein beschlossen hat."
    ],
    "confusions": [
      "Protokoll endet mit zwei l."
    ]
  },
  {
    "id": "tarif",
    "word": "Tarif",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Tarife",
    "hyphenation": "Ta·rif",
    "definition": "Festgelegte Preise oder Bedingungen für bestimmte Leistungen.",
    "synonyms": [],
    "examples": [
      "Im Prospekt vergleiche ich die Tarife für Telefonanschlüsse."
    ],
    "confusions": []
  },
  {
    "id": "ticket",
    "word": "Ticket",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Tickets",
    "hyphenation": "Ti·cket",
    "definition": "Nachweis, der zur Teilnahme, zum Eintritt oder zur Nutzung einer Leistung berechtigt.",
    "synonyms": [],
    "examples": [
      "Für das Konzert kaufe ich ein Ticket."
    ],
    "confusions": []
  },
  {
    "id": "schublade",
    "word": "Schublade",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Schubladen",
    "hyphenation": "Schub·la·de",
    "definition": "Herausziehbares Fach in einem Möbelstück.",
    "synonyms": [],
    "examples": [
      "Die Schere liegt in der Schublade."
    ],
    "confusions": []
  },
  {
    "id": "schrank",
    "word": "Schrank",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Schränke",
    "hyphenation": "Schrank",
    "definition": "Möbelstück mit Türen und Platz zum Aufbewahren von Dingen.",
    "synonyms": [],
    "examples": [
      "Im Schrank hängen meine Jacken."
    ],
    "confusions": []
  },
  {
    "id": "regal",
    "word": "Regal",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Regale",
    "hyphenation": "Re·gal",
    "definition": "Möbelstück mit offenen Fächern oder Ablageböden.",
    "synonyms": [],
    "examples": [
      "Die Bücher stehen im Regal."
    ],
    "confusions": []
  },
  {
    "id": "kissen",
    "word": "Kissen",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Kissen",
    "hyphenation": "Kis·sen",
    "definition": "Kleine gefüllte Hülle, auf der man etwas weich ablegen oder sich abstützen kann.",
    "synonyms": [],
    "examples": [
      "Ich lege ein Kissen hinter meinen Rücken."
    ],
    "confusions": []
  },
  {
    "id": "decke",
    "word": "Decke",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Decken",
    "hyphenation": "De·cke",
    "definition": "Großes Tuch zum Zudecken; auch der obere Abschluss eines Raums.",
    "synonyms": [],
    "examples": [
      "Auf dem Sofa decke ich mich mit einer Decke zu."
    ],
    "confusions": [
      "Die Bedeutung ergibt sich aus dem Satz."
    ]
  },
  {
    "id": "vorhang",
    "word": "Vorhang",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Vorhänge",
    "hyphenation": "Vor·hang",
    "definition": "Hängender Stoff, der etwas verdeckt oder einen Bereich abtrennt.",
    "synonyms": [],
    "examples": [
      "Abends ziehe ich den Vorhang vor das Fenster."
    ],
    "confusions": []
  },
  {
    "id": "teppich",
    "word": "Teppich",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Teppiche",
    "hyphenation": "Tep·pich",
    "definition": "Textiler Belag für einen Boden oder eine Wand.",
    "synonyms": [],
    "examples": [
      "Unter dem Tisch liegt ein bunter Teppich."
    ],
    "confusions": []
  },
  {
    "id": "spiegel",
    "word": "Spiegel",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Spiegel",
    "hyphenation": "Spie·gel",
    "definition": "Glatte Fläche, die Licht so zurückwirft, dass ein Abbild sichtbar wird.",
    "synonyms": [],
    "examples": [
      "Im Spiegel sehe ich, ob der Schal richtig sitzt."
    ],
    "confusions": []
  },
  {
    "id": "kerze",
    "word": "Kerze",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Kerzen",
    "hyphenation": "Ker·ze",
    "definition": "Wachs oder ähnlicher Stoff mit einem Docht, der beim Brennen Licht gibt.",
    "synonyms": [],
    "examples": [
      "Auf dem Geburtstagstisch steht eine Kerze."
    ],
    "confusions": []
  },
  {
    "id": "streichholz",
    "word": "Streichholz",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Streichhölzer",
    "hyphenation": "Streich·holz",
    "definition": "Kleines Stäbchen mit einem Kopf, der sich durch Reiben an einer passenden Fläche entzündet.",
    "synonyms": [],
    "examples": [
      "Neben der Kerze liegt ein Streichholz."
    ],
    "confusions": []
  },
  {
    "id": "schere",
    "word": "Schere",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Scheren",
    "hyphenation": "Sche·re",
    "definition": "Werkzeug mit zwei beweglichen Schneiden zum Zerteilen von Material.",
    "synonyms": [],
    "examples": [
      "Mit der Schere schneide ich das Papier."
    ],
    "confusions": []
  },
  {
    "id": "klebstoff",
    "word": "Klebstoff",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Klebstoffe",
    "hyphenation": "Kleb·stoff",
    "definition": "Stoff, der Oberflächen miteinander verbindet.",
    "synonyms": [],
    "examples": [
      "Für das Papier nehme ich einen geeigneten Klebstoff."
    ],
    "confusions": []
  },
  {
    "id": "nagel",
    "word": "Nagel",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Nägel",
    "hyphenation": "Na·gel",
    "definition": "Stift zum Befestigen; auch die feste Platte auf einem Finger oder einer Zehe.",
    "synonyms": [],
    "examples": [
      "An dem Nagel hängt ein kleines Bild."
    ],
    "confusions": [
      "Nagel kann einen Gegenstand oder einen Körperteil bezeichnen."
    ]
  },
  {
    "id": "hammer",
    "word": "Hammer",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Hämmer",
    "hyphenation": "Ham·mer",
    "definition": "Werkzeug mit einem festen Kopf und einem Stiel zum Schlagen.",
    "synonyms": [],
    "examples": [
      "Der Hammer liegt im Werkzeugkasten."
    ],
    "confusions": []
  },
  {
    "id": "zange",
    "word": "Zange",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Zangen",
    "hyphenation": "Zan·ge",
    "definition": "Werkzeug mit zwei beweglichen Backen zum Greifen, Halten oder Trennen.",
    "synonyms": [],
    "examples": [
      "Mit der Zange halte ich den Draht fest."
    ],
    "confusions": []
  },
  {
    "id": "leiter",
    "word": "Leiter",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Leitern",
    "hyphenation": "Lei·ter",
    "definition": "Gerät mit Stufen oder Sprossen, auf dem man hinaufsteigen kann.",
    "synonyms": [],
    "examples": [
      "Die Leiter steht im Geräteschuppen."
    ],
    "confusions": [
      "Die Leiter mit Sprossen ist weiblich. Der Leiter einer Gruppe ist männlich und hat den Plural Leiter."
    ]
  },
  {
    "id": "wäscheklammer",
    "word": "Wäscheklammer",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Wäscheklammern",
    "hyphenation": "Wä·sche·klam·mer",
    "definition": "Kleine Klemme, mit der Wäsche an einer Leine befestigt wird.",
    "synonyms": [],
    "examples": [
      "Ich befestige das Handtuch mit einer Wäscheklammer."
    ],
    "confusions": []
  },
  {
    "id": "topflappen",
    "word": "Topflappen",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Topflappen",
    "hyphenation": "Topf·lap·pen",
    "definition": "Dicker kleiner Lappen, der beim Anfassen heißen Kochgeschirrs die Hände schützt.",
    "synonyms": [],
    "examples": [
      "Der Topflappen hängt neben dem Herd."
    ],
    "confusions": []
  },
  {
    "id": "deckel",
    "word": "Deckel",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Deckel",
    "hyphenation": "De·ckel",
    "definition": "Teil, mit dem eine Öffnung oder ein Behälter zugedeckt wird.",
    "synonyms": [],
    "examples": [
      "Der Deckel passt auf den Topf."
    ],
    "confusions": []
  },
  {
    "id": "schüssel",
    "word": "Schüssel",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Schüsseln",
    "hyphenation": "Schüs·sel",
    "definition": "Offenes, meist rundes Gefäß zum Aufbewahren, Mischen oder Servieren.",
    "synonyms": [],
    "examples": [
      "Ich mische den Salat in einer großen Schüssel."
    ],
    "confusions": []
  },
  {
    "id": "pfanne",
    "word": "Pfanne",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Pfannen",
    "hyphenation": "Pfan·ne",
    "definition": "Flaches Kochgefäß, oft mit einem langen Griff.",
    "synonyms": [],
    "examples": [
      "Das Gemüse brät in der Pfanne."
    ],
    "confusions": []
  },
  {
    "id": "kanne",
    "word": "Kanne",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Kannen",
    "hyphenation": "Kan·ne",
    "definition": "Gefäß mit Griff und Ausguss zum Einschenken.",
    "synonyms": [],
    "examples": [
      "Ich gieße Tee aus der Kanne ein."
    ],
    "confusions": []
  },
  {
    "id": "tasse",
    "word": "Tasse",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Tassen",
    "hyphenation": "Tas·se",
    "definition": "Kleines Trinkgefäß, meist mit einem Henkel.",
    "synonyms": [],
    "examples": [
      "Meine Tasse steht neben dem Teller."
    ],
    "confusions": []
  },
  {
    "id": "untertasse",
    "word": "Untertasse",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Untertassen",
    "hyphenation": "Un·ter·tas·se",
    "definition": "Kleiner Teller, auf den eine Tasse gestellt wird.",
    "synonyms": [],
    "examples": [
      "Ich lege den Löffel auf die Untertasse."
    ],
    "confusions": []
  },
  {
    "id": "gabel",
    "word": "Gabel",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Gabeln",
    "hyphenation": "Ga·bel",
    "definition": "Essgerät mit Zinken; auch ein ähnlich geformtes Werkzeug oder Bauteil.",
    "synonyms": [],
    "examples": [
      "Neben dem Teller liegt eine Gabel."
    ],
    "confusions": []
  },
  {
    "id": "löffel",
    "word": "Löffel",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Löffel",
    "hyphenation": "Löf·fel",
    "definition": "Essgerät oder Küchenwerkzeug mit einem Stiel und einer gewölbten Schale.",
    "synonyms": [],
    "examples": [
      "Ich rühre den Tee mit einem Löffel um."
    ],
    "confusions": []
  },
  {
    "id": "messer",
    "word": "Messer",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Messer",
    "hyphenation": "Mes·ser",
    "definition": "Werkzeug mit einer scharfen Klinge und einem Griff zum Schneiden.",
    "synonyms": [],
    "examples": [
      "Das Messer liegt auf dem Schneidebrett."
    ],
    "confusions": []
  },
  {
    "id": "tablett",
    "word": "Tablett",
    "wordClass": "Substantiv (Nomen)",
    "article": "das",
    "plural": "Tabletts",
    "hyphenation": "Ta·blett",
    "definition": "Flache Unterlage zum Tragen oder Abstellen mehrerer Gegenstände.",
    "synonyms": [],
    "examples": [
      "Ich bringe die Tassen auf einem Tablett ins Zimmer."
    ],
    "confusions": [
      "Tablett mit zwei t am Ende ist eine Trageunterlage. Tablet bezeichnet einen flachen Computer."
    ]
  },
  {
    "id": "umschlag",
    "word": "Umschlag",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Umschläge",
    "hyphenation": "Um·schlag",
    "definition": "Hülle für einen Brief oder ein Buch; auch ein deutlicher Wechsel eines Zustands.",
    "synonyms": [],
    "examples": [
      "Auf dem Umschlag steht die Anschrift."
    ],
    "confusions": []
  },
  {
    "id": "briefmarke",
    "word": "Briefmarke",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Briefmarken",
    "hyphenation": "Brief·mar·ke",
    "definition": "Kleine Marke als Nachweis für bezahltes Porto.",
    "synonyms": [],
    "examples": [
      "Ich klebe eine Briefmarke auf den Umschlag."
    ],
    "confusions": []
  },
  {
    "id": "postkarte",
    "word": "Postkarte",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Postkarten",
    "hyphenation": "Post·kar·te",
    "definition": "Karte, die als kurze Nachricht meist ohne Umschlag verschickt wird.",
    "synonyms": [],
    "examples": [
      "Aus dem Urlaub schicke ich eine Postkarte."
    ],
    "confusions": []
  },
  {
    "id": "einladung",
    "word": "Einladung",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Einladungen",
    "hyphenation": "Ein·la·dung",
    "definition": "Bitte oder Angebot, an etwas teilzunehmen oder jemanden zu besuchen.",
    "synonyms": [],
    "examples": [
      "Ich freue mich über die Einladung zum Sommerfest."
    ],
    "confusions": []
  },
  {
    "id": "gruß",
    "word": "Gruß",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Grüße",
    "hyphenation": "Gruß",
    "definition": "Zeichen der Freundlichkeit bei einer Begegnung oder in einer Nachricht.",
    "synonyms": [],
    "examples": [
      "Am Ende des Briefs steht ein herzlicher Gruß."
    ],
    "confusions": [
      "Gruß schreibt man mit ß, der Plural lautet Grüße."
    ]
  },
  {
    "id": "rückfrage",
    "word": "Rückfrage",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Rückfragen",
    "hyphenation": "Rück·fra·ge",
    "definition": "Weitere Frage, mit der man etwas klären oder ergänzen möchte.",
    "synonyms": [],
    "examples": [
      "Zum Treffpunkt habe ich noch eine Rückfrage."
    ],
    "confusions": []
  },
  {
    "id": "vorschlag",
    "word": "Vorschlag",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Vorschläge",
    "hyphenation": "Vor·schlag",
    "definition": "Idee, wie etwas gemacht oder entschieden werden könnte.",
    "synonyms": [],
    "examples": [
      "Dein Vorschlag für den Ausflug gefällt mir."
    ],
    "confusions": []
  },
  {
    "id": "absprache",
    "word": "Absprache",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Absprachen",
    "hyphenation": "Ab·spra·che",
    "definition": "Gemeinsame Verständigung darüber, wie etwas gehandhabt werden soll.",
    "synonyms": [],
    "examples": [
      "Nach unserer Absprache bringt jeder etwas zum Fest mit."
    ],
    "confusions": []
  },
  {
    "id": "verein",
    "word": "Verein",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Vereine",
    "hyphenation": "Ver·ein",
    "definition": "Gruppe von Menschen, die sich dauerhaft für gemeinsame Interessen oder Ziele zusammenschließen.",
    "synonyms": [],
    "examples": [
      "Unser Verein lädt zum Spieleabend ein."
    ],
    "confusions": []
  },
  {
    "id": "nachbarschaft",
    "word": "Nachbarschaft",
    "wordClass": "Substantiv (Nomen)",
    "article": "die",
    "plural": "Nachbarschaften",
    "hyphenation": "Nach·bar·schaft",
    "definition": "Menschen oder Häuser in der näheren Umgebung; auch das Verhältnis zwischen Nachbarn.",
    "synonyms": [],
    "examples": [
      "In unserer Nachbarschaft helfen wir einander beim Einkauf."
    ],
    "confusions": []
  },
  {
    "id": "spaziergang",
    "word": "Spaziergang",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Spaziergänge",
    "hyphenation": "Spa·zier·gang",
    "definition": "Gang zu Fuß, bei dem man sich ohne große Eile bewegt, oft zur Erholung.",
    "synonyms": [],
    "examples": [
      "Nach dem Essen machen wir einen Spaziergang."
    ],
    "confusions": []
  },
  {
    "id": "ausflug",
    "word": "Ausflug",
    "wordClass": "Substantiv (Nomen)",
    "article": "der",
    "plural": "Ausflüge",
    "hyphenation": "Aus·flug",
    "definition": "Zeitlich begrenzter Besuch eines anderen Orts, meist zur Erholung oder Unterhaltung.",
    "synonyms": [],
    "examples": [
      "Am Sonntag machen wir einen Ausflug an den See."
    ],
    "confusions": []
  },
  {
    "id": "einschalten",
    "word": "einschalten",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "ein·schal·ten",
    "definition": "Ein Gerät oder eine Funktion in Betrieb setzen; auch jemanden an einer Sache beteiligen.",
    "synonyms": [],
    "examples": [
      "Ich schalte das Radio ein."
    ],
    "confusions": [
      "Das Verb ist trennbar: einschalten, ich schalte ein."
    ]
  },
  {
    "id": "ausschalten",
    "word": "ausschalten",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "aus·schal·ten",
    "definition": "Ein Gerät oder eine Funktion außer Betrieb setzen; auch etwas als Einfluss beseitigen.",
    "synonyms": [],
    "examples": [
      "Vor dem Weggehen schalte ich das Licht aus."
    ],
    "confusions": [
      "Das Verb ist trennbar: ausschalten, ich schalte aus."
    ]
  },
  {
    "id": "anschließen",
    "word": "anschließen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "an·schlie·ßen",
    "definition": "Etwas mit etwas anderem verbinden; auch an etwas unmittelbar folgen.",
    "synonyms": [],
    "examples": [
      "Ich schließe den Drucker an den Computer an."
    ],
    "confusions": [
      "Das Verb ist trennbar: anschließen, ich schließe an."
    ]
  },
  {
    "id": "aufladen",
    "word": "aufladen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "auf·la·den",
    "definition": "Einen Akku mit elektrischer Energie versorgen; auch etwas auf ein Fahrzeug laden.",
    "synonyms": [],
    "examples": [
      "Ich lade den Akku der Kamera auf."
    ],
    "confusions": [
      "Das Verb ist trennbar: aufladen, ich lade auf."
    ]
  },
  {
    "id": "speichern",
    "word": "speichern",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "spei·chern",
    "definition": "Etwas so aufbewahren, dass es später wieder genutzt werden kann, etwa Daten oder Energie.",
    "synonyms": [],
    "examples": [
      "Ich speichere den Brief unter einem neuen Namen."
    ],
    "confusions": []
  },
  {
    "id": "löschen",
    "word": "löschen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "lö·schen",
    "definition": "Etwas zum Verschwinden oder Erlöschen bringen, etwa Daten oder ein Feuer.",
    "synonyms": [],
    "examples": [
      "Ich lösche die doppelte Datei."
    ],
    "confusions": []
  },
  {
    "id": "drucken",
    "word": "drucken",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "dru·cken",
    "definition": "Schrift oder Bilder auf Papier oder ein anderes Material übertragen.",
    "synonyms": [],
    "examples": [
      "Ich drucke die Einladung auf gelbem Papier."
    ],
    "confusions": [
      "Drucken und drücken sind unterschiedliche Verben."
    ]
  },
  {
    "id": "falten",
    "word": "falten",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "fal·ten",
    "definition": "Material so umlegen, dass Teile aufeinanderliegen oder Knicke entstehen.",
    "synonyms": [],
    "examples": [
      "Ich falte das Blatt in der Mitte."
    ],
    "confusions": []
  },
  {
    "id": "kleben",
    "word": "kleben",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "kle·ben",
    "definition": "An etwas haften oder etwas mit einem haftenden Stoff befestigen.",
    "synonyms": [],
    "examples": [
      "Ich klebe das Foto auf die Karte."
    ],
    "confusions": []
  },
  {
    "id": "messen",
    "word": "messen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "mes·sen",
    "definition": "Eine Größe mithilfe einer Einheit oder eines Vergleichs bestimmen.",
    "synonyms": [],
    "examples": [
      "Ich messe die Breite des Regals."
    ],
    "confusions": [
      "Es heißt: ich messe, ich maß, ich habe gemessen."
    ]
  },
  {
    "id": "wiegen",
    "word": "wiegen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "wie·gen",
    "definition": "Ein Gewicht haben oder bestimmen; auch sanft hin und her bewegen.",
    "synonyms": [],
    "examples": [
      "Ich wiege das Mehl auf der Küchenwaage."
    ],
    "confusions": [
      "Beim Bestimmen des Gewichts heißt es: ich wog, ich habe gewogen."
    ]
  },
  {
    "id": "umrühren",
    "word": "umrühren",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "um·rüh·ren",
    "definition": "Eine Flüssigkeit oder Mischung durch kreisende Bewegungen vermengen.",
    "synonyms": [],
    "examples": [
      "Ich rühre die Suppe mit dem Löffel um."
    ],
    "confusions": [
      "Das Verb ist trennbar: umrühren, ich rühre um."
    ]
  },
  {
    "id": "abspülen",
    "word": "abspülen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "ab·spü·len",
    "definition": "Etwas mit Wasser von anhaftenden Resten reinigen.",
    "synonyms": [],
    "examples": [
      "Nach dem Essen spüle ich die Teller ab."
    ],
    "confusions": [
      "Das Verb ist trennbar: abspülen, ich spüle ab."
    ]
  },
  {
    "id": "abtrocknen",
    "word": "abtrocknen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "ab·trock·nen",
    "definition": "Feuchtigkeit von etwas entfernen oder durch Trocknen verlieren.",
    "synonyms": [],
    "examples": [
      "Ich trockne die Tasse mit einem Tuch ab."
    ],
    "confusions": [
      "Das Verb ist trennbar: abtrocknen, ich trockne ab."
    ]
  },
  {
    "id": "aufräumen",
    "word": "aufräumen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "auf·räu·men",
    "definition": "Dinge ordnen und an einen passenden Platz bringen.",
    "synonyms": [],
    "examples": [
      "Nach dem Basteln räume ich den Tisch auf."
    ],
    "confusions": [
      "Das Verb ist trennbar: aufräumen, ich räume auf."
    ]
  },
  {
    "id": "zuhören",
    "word": "zuhören",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "zu·hö·ren",
    "definition": "Die Aufmerksamkeit auf das richten, was jemand sagt oder was zu hören ist.",
    "synonyms": [],
    "examples": [
      "Ich höre meiner Nachbarin aufmerksam zu."
    ],
    "confusions": [
      "Das Verb ist trennbar: zuhören, ich höre zu. Es heißt: jemandem zuhören."
    ]
  },
  {
    "id": "nachfragen",
    "word": "nachfragen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "nach·fra·gen",
    "definition": "Mit einer weiteren Frage etwas genauer erfahren wollen.",
    "synonyms": [],
    "examples": [
      "Ich frage nach, wann der Kurs beginnt."
    ],
    "confusions": [
      "Das Verb ist trennbar: nachfragen, ich frage nach."
    ]
  },
  {
    "id": "vorlesen",
    "word": "vorlesen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "vor·le·sen",
    "definition": "Einen geschriebenen Text laut für andere lesen.",
    "synonyms": [],
    "examples": [
      "Ich lese meinem Enkel eine Geschichte vor."
    ],
    "confusions": [
      "Das Verb ist trennbar: vorlesen, ich lese vor."
    ]
  },
  {
    "id": "basteln",
    "word": "basteln",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "bas·teln",
    "definition": "Mit einfachen Mitteln etwas herstellen, gestalten oder ausbessern.",
    "synonyms": [],
    "examples": [
      "Wir basteln eine Karte aus buntem Papier."
    ],
    "confusions": []
  },
  {
    "id": "erzählen",
    "word": "erzählen",
    "wordClass": "Verb",
    "article": null,
    "plural": null,
    "hyphenation": "er·zäh·len",
    "definition": "Etwas in Worten wiedergeben, etwa ein Erlebnis oder eine Geschichte.",
    "synonyms": [],
    "examples": [
      "Beim Tee erzählt sie von ihrem Urlaub."
    ],
    "confusions": []
  },
  {
    "id": "zuverlässig",
    "word": "zuverlässig",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "zu·ver·läs·sig",
    "definition": "So, dass man sich auf jemanden oder etwas verlassen kann.",
    "synonyms": [],
    "examples": [
      "Unsere Nachbarin gießt die Blumen zuverlässig."
    ],
    "confusions": []
  },
  {
    "id": "sorgfältig",
    "word": "sorgfältig",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "sorg·fäl·tig",
    "definition": "Mit Aufmerksamkeit und ohne vermeidbare Nachlässigkeit ausgeführt.",
    "synonyms": [],
    "examples": [
      "Ich prüfe die Maße sorgfältig."
    ],
    "confusions": []
  },
  {
    "id": "höflich",
    "word": "höflich",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "höf·lich",
    "definition": "Anderen mit Rücksicht und guten Umgangsformen begegnend.",
    "synonyms": [],
    "examples": [
      "Im Brief bittet er höflich um eine Antwort."
    ],
    "confusions": []
  },
  {
    "id": "deutlich",
    "word": "deutlich",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "deut·lich",
    "definition": "Gut wahrnehmbar oder klar zu erkennen und zu verstehen.",
    "synonyms": [],
    "examples": [
      "Die Ansage ist deutlich zu hören."
    ],
    "confusions": []
  },
  {
    "id": "lesbar",
    "word": "lesbar",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "les·bar",
    "definition": "So geschrieben oder dargestellt, dass man die Zeichen erkennen und lesen kann.",
    "synonyms": [],
    "examples": [
      "Die große Schrift ist gut lesbar."
    ],
    "confusions": []
  },
  {
    "id": "unleserlich",
    "word": "unleserlich",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "un·le·ser·lich",
    "definition": "So geschrieben oder dargestellt, dass die Schrift kaum oder nicht zu entziffern ist.",
    "synonyms": [],
    "examples": [
      "Die verwischte Notiz ist unleserlich."
    ],
    "confusions": []
  },
  {
    "id": "ausführlich",
    "word": "ausführlich",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "aus·führ·lich",
    "definition": "Mit vielen Einzelheiten und genügend Raum für Erklärungen.",
    "synonyms": [],
    "examples": [
      "In ihrem Brief beschreibt sie den Ausflug ausführlich."
    ],
    "confusions": []
  },
  {
    "id": "knapp",
    "word": "knapp",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "knapp",
    "definition": "Nur in geringer Menge oder mit wenig Abstand vorhanden; auch kurz gefasst.",
    "synonyms": [],
    "examples": [
      "Die Antwort auf der Karte ist knapp."
    ],
    "confusions": []
  },
  {
    "id": "dringend",
    "word": "dringend",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "drin·gend",
    "definition": "So wichtig oder eilig, dass es möglichst bald geschehen soll.",
    "synonyms": [],
    "examples": [
      "Für die Planung brauchen wir dringend eine Antwort."
    ],
    "confusions": []
  },
  {
    "id": "freiwillig",
    "word": "freiwillig",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "frei·wil·lig",
    "definition": "Aus eigenem Entschluss und nicht durch Zwang getan.",
    "synonyms": [],
    "examples": [
      "Sie hilft freiwillig beim Vereinsfest."
    ],
    "confusions": []
  },
  {
    "id": "gemeinsam",
    "word": "gemeinsam",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "ge·mein·sam",
    "definition": "Mit anderen zusammen oder mehreren zugehörig.",
    "synonyms": [],
    "examples": [
      "Wir planen gemeinsam den Ausflug."
    ],
    "confusions": []
  },
  {
    "id": "pünktlich",
    "word": "pünktlich",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "pünkt·lich",
    "definition": "Zur vereinbarten oder vorgesehenen Zeit da oder fertig.",
    "synonyms": [],
    "examples": [
      "Zum Spieleabend komme ich pünktlich."
    ],
    "confusions": []
  },
  {
    "id": "geeignet",
    "word": "geeignet",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "ge·eig·net",
    "definition": "Für einen bestimmten Zweck passend oder brauchbar.",
    "synonyms": [],
    "examples": [
      "Diese Schere ist für dünnes Papier geeignet."
    ],
    "confusions": []
  },
  {
    "id": "beschädigt",
    "word": "beschädigt",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "be·schä·digt",
    "definition": "Durch einen Schaden nicht mehr ganz heil oder unversehrt.",
    "synonyms": [],
    "examples": [
      "Der beschädigte Karton hat ein Loch."
    ],
    "confusions": []
  },
  {
    "id": "voll",
    "word": "voll",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "voll",
    "definition": "Bis zu einer Grenze gefüllt; auch in großer Menge vorhanden.",
    "synonyms": [],
    "examples": [
      "Die Kanne ist voll."
    ],
    "confusions": []
  },
  {
    "id": "sauber",
    "word": "sauber",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "sau·ber",
    "definition": "Ohne Schmutz; auch ordentlich und genau ausgeführt.",
    "synonyms": [],
    "examples": [
      "Das frisch gewaschene Handtuch ist sauber."
    ],
    "confusions": []
  },
  {
    "id": "schmutzig",
    "word": "schmutzig",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "schmut·zig",
    "definition": "Mit Schmutz bedeckt oder verunreinigt.",
    "synonyms": [],
    "examples": [
      "Nach der Gartenarbeit sind meine Schuhe schmutzig."
    ],
    "confusions": []
  },
  {
    "id": "weich",
    "word": "weich",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "weich",
    "definition": "Bei Druck leicht nachgebend oder nicht hart; auch sanft in der Wirkung.",
    "synonyms": [],
    "examples": [
      "Das Kissen fühlt sich weich an."
    ],
    "confusions": []
  },
  {
    "id": "hart",
    "word": "hart",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "hart",
    "definition": "Bei Druck wenig nachgebend; auch streng oder schwer zu ertragen.",
    "synonyms": [],
    "examples": [
      "Die Sitzfläche der Bank ist hart."
    ],
    "confusions": []
  },
  {
    "id": "gemütlich",
    "word": "gemütlich",
    "wordClass": "Adjektiv",
    "article": null,
    "plural": null,
    "hyphenation": "ge·müt·lich",
    "definition": "So, dass man sich wohl und entspannt fühlen kann; auch ohne Eile.",
    "synonyms": [],
    "examples": [
      "Wir sitzen gemütlich bei einer Tasse Tee."
    ],
    "confusions": []
  }
]);

words.push(...[{"id":"garten","word":"Garten","wordClass":"Substantiv (Nomen)","article":"der","plural":"Gärten","hyphenation":"Gar·ten","definition":"Stück Land am Haus oder in einer Anlage, auf dem Pflanzen wachsen und Menschen sich aufhalten.","synonyms":[],"examples":["Im Garten blühen die ersten Blumen."],"confusions":[]},{"id":"balkon","word":"Balkon","wordClass":"Substantiv (Nomen)","article":"der","plural":"Balkone","hyphenation":"Bal·kon","definition":"Erhöhte, nach außen offene Fläche an einem Gebäude, die man von innen betreten kann.","synonyms":[],"examples":["Auf dem Balkon stehen zwei Stühle."],"confusions":[]},{"id":"terrasse","word":"Terrasse","wordClass":"Substantiv (Nomen)","article":"die","plural":"Terrassen","hyphenation":"Ter·ras·se","definition":"Befestigte Fläche im Freien neben einem Haus, oft zum Sitzen und Essen.","synonyms":[],"examples":["Wir frühstücken auf der Terrasse."],"confusions":[]},{"id":"erde","word":"Erde","wordClass":"Substantiv (Nomen)","article":"die","plural":null,"hyphenation":"Er·de","definition":"Lockeres Material des Bodens, in dem Pflanzen Wurzeln bilden können.","synonyms":[],"examples":["Ich fülle frische Erde in den Blumentopf."],"confusions":["In dieser Bedeutung kein üblicher Plural."]},{"id":"samen","word":"Samen","wordClass":"Substantiv (Nomen)","article":"der","plural":"Samen","hyphenation":"Sa·men","definition":"Teil einer Pflanze, aus dem unter passenden Bedingungen eine neue Pflanze wachsen kann.","synonyms":[],"examples":["Wir legen die Samen in die Erde."],"confusions":[]},{"id":"wurzel","word":"Wurzel","wordClass":"Substantiv (Nomen)","article":"die","plural":"Wurzeln","hyphenation":"Wur·zel","definition":"Meist unterirdischer Pflanzenteil, der Wasser aufnimmt und die Pflanze im Boden hält.","synonyms":[],"examples":["Beim Umtopfen ist eine Wurzel sichtbar."],"confusions":[]},{"id":"blatt","word":"Blatt","wordClass":"Substantiv (Nomen)","article":"das","plural":"Blätter","hyphenation":"Blatt","definition":"Meist flacher Pflanzenteil an einem Stängel oder Zweig.","synonyms":[],"examples":["Auf dem Weg liegt ein gelbes Blatt."],"confusions":[]},{"id":"blüte","word":"Blüte","wordClass":"Substantiv (Nomen)","article":"die","plural":"Blüten","hyphenation":"Blü·te","definition":"Teil einer Pflanze, aus dem sich nach der Bestäubung eine Frucht entwickeln kann.","synonyms":[],"examples":["Eine Biene sitzt auf der Blüte."],"confusions":[]},{"id":"ast","word":"Ast","wordClass":"Substantiv (Nomen)","article":"der","plural":"Äste","hyphenation":"Ast","definition":"Kräftiger seitlicher Teil eines Baumes, an dem kleinere Zweige wachsen können.","synonyms":[],"examples":["Der Vogel sitzt auf einem Ast."],"confusions":[]},{"id":"hecke","word":"Hecke","wordClass":"Substantiv (Nomen)","article":"die","plural":"Hecken","hyphenation":"He·cke","definition":"Reihe dicht wachsender Sträucher, die oft eine Grenze bildet.","synonyms":[],"examples":["Hinter der Hecke beginnt der Nachbargarten."],"confusions":[]},{"id":"rasen","word":"Rasen","wordClass":"Substantiv (Nomen)","article":"der","plural":null,"hyphenation":"Ra·sen","definition":"Dichte, meist kurz gehaltene Grasfläche.","synonyms":[],"examples":["Auf dem Rasen steht ein Liegestuhl."],"confusions":["In dieser Bedeutung kein üblicher Plural."]},{"id":"gießkanne","word":"Gießkanne","wordClass":"Substantiv (Nomen)","article":"die","plural":"Gießkannen","hyphenation":"Gieß·kan·ne","definition":"Gefäß mit Griff und Ausguss zum Bewässern von Pflanzen.","synonyms":[],"examples":["Die Gießkanne steht neben dem Beet."],"confusions":[]},{"id":"schlauch","word":"Schlauch","wordClass":"Substantiv (Nomen)","article":"der","plural":"Schläuche","hyphenation":"Schlauch","definition":"Biegsames Rohr, durch das zum Beispiel Wasser fließen kann.","synonyms":[],"examples":["Der Schlauch reicht bis zum Gartenzaun."],"confusions":[]},{"id":"schatten","word":"Schatten","wordClass":"Substantiv (Nomen)","article":"der","plural":"Schatten","hyphenation":"Schat·ten","definition":"Dunklerer Bereich, in den Licht wegen eines Hindernisses nicht direkt fällt.","synonyms":[],"examples":["Unter dem Baum finden wir Schatten."],"confusions":[]},{"id":"wolke","word":"Wolke","wordClass":"Substantiv (Nomen)","article":"die","plural":"Wolken","hyphenation":"Wol·ke","definition":"Sichtbare Ansammlung sehr kleiner Wassertröpfchen oder Eisteilchen am Himmel.","synonyms":[],"examples":["Eine dunkle Wolke zieht vor die Sonne."],"confusions":[]},{"id":"nebel","word":"Nebel","wordClass":"Substantiv (Nomen)","article":"der","plural":null,"hyphenation":"Ne·bel","definition":"Viele winzige Wassertröpfchen in der Luft nahe dem Boden, die die Sicht einschränken.","synonyms":[],"examples":["Im Nebel ist der Kirchturm kaum zu sehen."],"confusions":["In dieser Bedeutung kein üblicher Plural."]},{"id":"gewitter","word":"Gewitter","wordClass":"Substantiv (Nomen)","article":"das","plural":"Gewitter","hyphenation":"Ge·wit·ter","definition":"Wetterereignis mit Blitz und Donner, oft auch mit Regen.","synonyms":[],"examples":["Das Gewitter zieht am Abend weiter."],"confusions":[]},{"id":"frost","word":"Frost","wordClass":"Substantiv (Nomen)","article":"der","plural":null,"hyphenation":"Frost","definition":"Kälte mit Temperaturen unter dem Gefrierpunkt von Wasser.","synonyms":[],"examples":["Nach dem Frost ist die Wiese weiß."],"confusions":["In dieser Bedeutung kein üblicher Plural."]},{"id":"pfütze","word":"Pfütze","wordClass":"Substantiv (Nomen)","article":"die","plural":"Pfützen","hyphenation":"Pfüt·ze","definition":"Kleine Ansammlung von Wasser in einer Vertiefung des Bodens.","synonyms":[],"examples":["Nach dem Regen springen die Kinder über eine Pfütze."],"confusions":[]},{"id":"laub","word":"Laub","wordClass":"Substantiv (Nomen)","article":"das","plural":null,"hyphenation":"Laub","definition":"Blätter von Bäumen und Sträuchern als Gesamtmenge.","synonyms":[],"examples":["Im Herbst liegt viel Laub auf dem Weg."],"confusions":["In dieser Bedeutung kein üblicher Plural."]},{"id":"fenster","word":"Fenster","wordClass":"Substantiv (Nomen)","article":"das","plural":"Fenster","hyphenation":"Fens·ter","definition":"Öffnung mit meist durchsichtigem Abschluss in einer Wand, die Licht hereinlässt.","synonyms":[],"examples":["Durch das Fenster sehe ich den Hof."],"confusions":[]},{"id":"dach","word":"Dach","wordClass":"Substantiv (Nomen)","article":"das","plural":"Dächer","hyphenation":"Dach","definition":"Oberer Abschluss eines Gebäudes, der es vor Wetter schützt.","synonyms":[],"examples":["Auf dem Dach sitzen zwei Tauben."],"confusions":[]},{"id":"keller","word":"Keller","wordClass":"Substantiv (Nomen)","article":"der","plural":"Keller","hyphenation":"Kel·ler","definition":"Raum oder Geschoss, das ganz oder teilweise unter der Erdoberfläche liegt.","synonyms":[],"examples":["Die leeren Kisten stehen im Keller."],"confusions":[]},{"id":"flur","word":"Flur","wordClass":"Substantiv (Nomen)","article":"der","plural":"Flure","hyphenation":"Flur","definition":"Gang im Gebäude, von dem aus man andere Räume erreicht.","synonyms":[],"examples":["Im Flur hängt unsere Garderobe."],"confusions":[]},{"id":"sofa","word":"Sofa","wordClass":"Substantiv (Nomen)","article":"das","plural":"Sofas","hyphenation":"So·fa","definition":"Gepolstertes Sitzmöbel für mehrere Personen.","synonyms":[],"examples":["Wir sitzen zusammen auf dem Sofa."],"confusions":[]},{"id":"matratze","word":"Matratze","wordClass":"Substantiv (Nomen)","article":"die","plural":"Matratzen","hyphenation":"Ma·trat·ze","definition":"Gepolsterte Unterlage im Bett, auf der man liegt.","synonyms":[],"examples":["Die neue Matratze passt genau ins Bett."],"confusions":[]},{"id":"laken","word":"Laken","wordClass":"Substantiv (Nomen)","article":"das","plural":"Laken","hyphenation":"La·ken","definition":"Großes Stofftuch, das meist als Bezug auf einer Matratze liegt.","synonyms":[],"examples":["Ich ziehe ein frisches Laken auf."],"confusions":[]},{"id":"dusche","word":"Dusche","wordClass":"Substantiv (Nomen)","article":"die","plural":"Duschen","hyphenation":"Du·sche","definition":"Vorrichtung, aus der Wasser in vielen kleinen Strahlen zum Waschen fließt; auch der Platz dafür.","synonyms":[],"examples":["Neben der Dusche hängt ein Handtuch."],"confusions":[]},{"id":"toilette","word":"Toilette","wordClass":"Substantiv (Nomen)","article":"die","plural":"Toiletten","hyphenation":"Toi·let·te","definition":"Sanitäre Einrichtung zum Ausscheiden von Urin und Kot; auch der Raum dafür.","synonyms":[],"examples":["Die Toilette befindet sich am Ende des Flurs."],"confusions":[]},{"id":"garage","word":"Garage","wordClass":"Substantiv (Nomen)","article":"die","plural":"Garagen","hyphenation":"Ga·ra·ge","definition":"Überdachter, abschließbarer Raum zum Abstellen eines Fahrzeugs.","synonyms":[],"examples":["Das Fahrrad steht in der Garage."],"confusions":[]},{"id":"knopf","word":"Knopf","wordClass":"Substantiv (Nomen)","article":"der","plural":"Knöpfe","hyphenation":"Knopf","definition":"Kleines festes Teil, das durch ein Loch gesteckt etwa Kleidung zusammenhält.","synonyms":[],"examples":["An meiner Jacke fehlt ein Knopf."],"confusions":[]},{"id":"reißverschluss","word":"Reißverschluss","wordClass":"Substantiv (Nomen)","article":"der","plural":"Reißverschlüsse","hyphenation":"Reiß·ver·schluss","definition":"Verschluss mit zwei Zahnreihen, die ein Schieber verbindet oder trennt.","synonyms":[],"examples":["Der Reißverschluss meiner Tasche klemmt."],"confusions":[]},{"id":"naht","word":"Naht","wordClass":"Substantiv (Nomen)","article":"die","plural":"Nähte","hyphenation":"Naht","definition":"Linie, an der Stoffteile mit Stichen verbunden sind.","synonyms":[],"examples":["An der Hose hat sich eine Naht gelöst."],"confusions":[]},{"id":"ärmel","word":"Ärmel","wordClass":"Substantiv (Nomen)","article":"der","plural":"Ärmel","hyphenation":"Är·mel","definition":"Teil eines Kleidungsstücks, der einen Arm ganz oder teilweise bedeckt.","synonyms":[],"examples":["Ich kremple die Ärmel meines Hemdes hoch."],"confusions":[]},{"id":"kragen","word":"Kragen","wordClass":"Substantiv (Nomen)","article":"der","plural":"Kragen","hyphenation":"Kra·gen","definition":"Oberer Rand eines Kleidungsstücks um den Hals.","synonyms":[],"examples":["Der Kragen des Hemdes ist blau."],"confusions":[]},{"id":"gürtel","word":"Gürtel","wordClass":"Substantiv (Nomen)","article":"der","plural":"Gürtel","hyphenation":"Gür·tel","definition":"Band, das um die Taille getragen wird und zum Beispiel eine Hose hält.","synonyms":[],"examples":["Mein Gürtel hat eine silberne Schnalle."],"confusions":[]},{"id":"stiefel","word":"Stiefel","wordClass":"Substantiv (Nomen)","article":"der","plural":"Stiefel","hyphenation":"Stie·fel","definition":"Schuh, dessen oberer Teil über den Knöchel reicht.","synonyms":[],"examples":["Vor der Tür stehen meine nassen Stiefel."],"confusions":[]},{"id":"hausschuh","word":"Hausschuh","wordClass":"Substantiv (Nomen)","article":"der","plural":"Hausschuhe","hyphenation":"Haus·schuh","definition":"Bequemer Schuh, der vor allem innerhalb der Wohnung getragen wird.","synonyms":[],"examples":["Im Flur wechsle ich in meine Hausschuhe."],"confusions":[]},{"id":"baumwolle","word":"Baumwolle","wordClass":"Substantiv (Nomen)","article":"die","plural":null,"hyphenation":"Baum·wol·le","definition":"Weiche Pflanzenfaser, aus der unter anderem Stoff für Kleidung hergestellt wird.","synonyms":[],"examples":["Das Tuch besteht aus Baumwolle."],"confusions":["In dieser Bedeutung kein üblicher Plural."]},{"id":"wolle","word":"Wolle","wordClass":"Substantiv (Nomen)","article":"die","plural":null,"hyphenation":"Wol·le","definition":"Weiches Tierhaar, vor allem vom Schaf, das zu Garn verarbeitet werden kann.","synonyms":[],"examples":["Sie strickt eine Mütze aus Wolle."],"confusions":["In dieser Bedeutung kein üblicher Plural."]},{"id":"brot","word":"Brot","wordClass":"Substantiv (Nomen)","article":"das","plural":"Brote","hyphenation":"Brot","definition":"Gebackenes Lebensmittel aus einem Teig, der meist Mehl und Wasser enthält.","synonyms":[],"examples":["Ich schneide eine Scheibe Brot ab."],"confusions":[]},{"id":"kruste","word":"Kruste","wordClass":"Substantiv (Nomen)","article":"die","plural":"Krusten","hyphenation":"Krus·te","definition":"Festere äußere Schicht eines gebackenen oder gebratenen Lebensmittels.","synonyms":[],"examples":["Das Brot hat eine knusprige Kruste."],"confusions":[]},{"id":"scheibe","word":"Scheibe","wordClass":"Substantiv (Nomen)","article":"die","plural":"Scheiben","hyphenation":"Schei·be","definition":"Flaches, meist durch Abschneiden entstandenes Stück eines Lebensmittels.","synonyms":[],"examples":["Eine Scheibe Käse liegt auf dem Brot."],"confusions":[]},{"id":"kern","word":"Kern","wordClass":"Substantiv (Nomen)","article":"der","plural":"Kerne","hyphenation":"Kern","definition":"Fester innerer Teil mancher Früchte, der einen Samen enthält oder selbst ein Samen ist.","synonyms":[],"examples":["Ich entferne den Kern aus dem Pfirsich."],"confusions":[]},{"id":"schale","word":"Schale","wordClass":"Substantiv (Nomen)","article":"die","plural":"Schalen","hyphenation":"Scha·le","definition":"Äußere Hülle vieler Früchte, Nüsse oder Eier.","synonyms":[],"examples":["Die Schale der Orange lässt sich leicht ablösen."],"confusions":[]},{"id":"teig","word":"Teig","wordClass":"Substantiv (Nomen)","article":"der","plural":"Teige","hyphenation":"Teig","definition":"Knetbare oder zähflüssige Mischung, aus der zum Beispiel Brot oder Kuchen gebacken wird.","synonyms":[],"examples":["Der Teig ruht in einer Schüssel."],"confusions":[]},{"id":"hefe","word":"Hefe","wordClass":"Substantiv (Nomen)","article":"die","plural":null,"hyphenation":"He·fe","definition":"Backzutat aus winzigen Pilzen, die einen Teig aufgehen lassen kann.","synonyms":[],"examples":["Für den Teig wiege ich frische Hefe ab."],"confusions":["In dieser Bedeutung kein üblicher Plural."]},{"id":"gewürz","word":"Gewürz","wordClass":"Substantiv (Nomen)","article":"das","plural":"Gewürze","hyphenation":"Ge·würz","definition":"Pflanzlicher Bestandteil, der Speisen Geschmack oder Geruch gibt.","synonyms":[],"examples":["Dieses Gewürz riecht nach Zimt."],"confusions":[]},{"id":"kraut","word":"Kraut","wordClass":"Substantiv (Nomen)","article":"das","plural":"Kräuter","hyphenation":"Kraut","definition":"Pflanze mit eher weichen Stängeln, deren Blätter zum Beispiel zum Würzen verwendet werden.","synonyms":[],"examples":["Auf dem Fensterbrett wächst ein duftendes Kraut."],"confusions":[]},{"id":"salat","word":"Salat","wordClass":"Substantiv (Nomen)","article":"der","plural":"Salate","hyphenation":"Sa·lat","definition":"Speise aus klein geschnittenen Zutaten, die oft kalt mit einer Würzsoße gegessen wird.","synonyms":[],"examples":["Zum Abendessen gibt es einen Salat aus Gurken und Tomaten."],"confusions":[]},{"id":"joghurt","word":"Joghurt","wordClass":"Substantiv (Nomen)","article":"der","plural":"Joghurts","hyphenation":"Jo·ghurt","definition":"Milcherzeugnis, das durch bestimmte Bakterien säuerlich und dickflüssig wird.","synonyms":[],"examples":["Ich rühre Beeren in meinen Joghurt."],"confusions":["Regional wird auch das Joghurt gesagt."]},{"id":"marmelade","word":"Marmelade","wordClass":"Substantiv (Nomen)","article":"die","plural":"Marmeladen","hyphenation":"Mar·me·la·de","definition":"Süßer, streichfähiger Fruchtaufstrich, der durch Kochen mit Zucker entsteht.","synonyms":[],"examples":["Auf meinem Brötchen ist Marmelade."],"confusions":[]},{"id":"durst","word":"Durst","wordClass":"Substantiv (Nomen)","article":"der","plural":null,"hyphenation":"Durst","definition":"Körperliches Bedürfnis, etwas zu trinken.","synonyms":[],"examples":["Nach dem Spaziergang habe ich Durst."],"confusions":["In dieser Bedeutung kein üblicher Plural."]},{"id":"hunger","word":"Hunger","wordClass":"Substantiv (Nomen)","article":"der","plural":null,"hyphenation":"Hun·ger","definition":"Körperliches Bedürfnis, etwas zu essen.","synonyms":[],"examples":["Am Mittag meldet sich mein Hunger."],"confusions":["In dieser Bedeutung kein üblicher Plural."]},{"id":"appetit","word":"Appetit","wordClass":"Substantiv (Nomen)","article":"der","plural":null,"hyphenation":"Ap·pe·tit","definition":"Lust darauf, etwas zu essen, oft auch auf eine bestimmte Speise.","synonyms":[],"examples":["Der Duft der Suppe macht Appetit."],"confusions":["In dieser Bedeutung kein üblicher Plural."]},{"id":"theater","word":"Theater","wordClass":"Substantiv (Nomen)","article":"das","plural":"Theater","hyphenation":"The·a·ter","definition":"Ort oder Einrichtung für die Aufführung von Stücken vor Publikum.","synonyms":[],"examples":["Am Samstag gehen wir ins Theater."],"confusions":[]},{"id":"museum","word":"Museum","wordClass":"Substantiv (Nomen)","article":"das","plural":"Museen","hyphenation":"Mu·se·um","definition":"Einrichtung, die Gegenstände sammelt, bewahrt und in Ausstellungen zeigt.","synonyms":[],"examples":["Im Museum sehen wir alte Werkzeuge."],"confusions":[]},{"id":"konzert","word":"Konzert","wordClass":"Substantiv (Nomen)","article":"das","plural":"Konzerte","hyphenation":"Kon·zert","definition":"Veranstaltung, bei der Musik vor Publikum gespielt oder gesungen wird.","synonyms":[],"examples":["Das Konzert findet im Park statt."],"confusions":[]},{"id":"hobby","word":"Hobby","wordClass":"Substantiv (Nomen)","article":"das","plural":"Hobbys","hyphenation":"Hob·by","definition":"Beschäftigung, der man in seiner freien Zeit aus Interesse nachgeht.","synonyms":[],"examples":["Ihr Hobby ist das Fotografieren."],"confusions":[]},{"id":"puzzle","word":"Puzzle","wordClass":"Substantiv (Nomen)","article":"das","plural":"Puzzles","hyphenation":"Puz·zle","definition":"Spiel, bei dem einzelne Teile zu einem vollständigen Bild zusammengesetzt werden.","synonyms":[],"examples":["Auf dem Tisch liegt ein Puzzle mit vielen Teilen."],"confusions":[]},{"id":"picknick","word":"Picknick","wordClass":"Substantiv (Nomen)","article":"das","plural":"Picknicks","hyphenation":"Pick·nick","definition":"Mitgebrachtes Essen, das man gemeinsam oder allein im Freien verzehrt.","synonyms":[],"examples":["Für das Picknick packen wir Brot und Obst ein."],"confusions":[]},{"id":"würfel","word":"Würfel","wordClass":"Substantiv (Nomen)","article":"der","plural":"Würfel","hyphenation":"Wür·fel","definition":"Körper mit sechs gleich großen quadratischen Flächen, als Spielgerät meist mit Augen oder Zeichen.","synonyms":[],"examples":["Beim Spiel zeigt mein Würfel eine Sechs."],"confusions":[]},{"id":"geschenk","word":"Geschenk","wordClass":"Substantiv (Nomen)","article":"das","plural":"Geschenke","hyphenation":"Ge·schenk","definition":"Etwas, das man jemandem gibt, ohne dafür eine Gegenleistung zu verlangen.","synonyms":[],"examples":["Das Geschenk ist in buntes Papier gewickelt."],"confusions":[]},{"id":"besuch","word":"Besuch","wordClass":"Substantiv (Nomen)","article":"der","plural":"Besuche","hyphenation":"Be·such","definition":"Zeitweiliges Aufsuchen einer Person oder eines Ortes; auch die Menschen, die zu Gast kommen.","synonyms":[],"examples":["Am Nachmittag bekommen wir Besuch."],"confusions":[]},{"id":"erlaubnis","word":"Erlaubnis","wordClass":"Substantiv (Nomen)","article":"die","plural":"Erlaubnisse","hyphenation":"Er·laub·nis","definition":"Zustimmung dazu, dass jemand etwas tun darf.","synonyms":[],"examples":["Ich frage um Erlaubnis, bevor ich das Foto aufhänge."],"confusions":[]},{"id":"streit","word":"Streit","wordClass":"Substantiv (Nomen)","article":"der","plural":null,"hyphenation":"Streit","definition":"Auseinandersetzung, bei der Menschen ihre unterschiedlichen Ansichten oder Wünsche gegeneinander vertreten.","synonyms":[],"examples":["Nach dem Streit reden wir in Ruhe miteinander."],"confusions":["In dieser allgemeinen Bedeutung meist ohne Plural."]},{"id":"entschuldigung","word":"Entschuldigung","wordClass":"Substantiv (Nomen)","article":"die","plural":"Entschuldigungen","hyphenation":"Ent·schul·di·gung","definition":"Äußerung, mit der man um Verzeihung für einen Fehler oder eine Störung bittet.","synonyms":[],"examples":["Ich nehme ihre Entschuldigung an."],"confusions":[]},{"id":"versprechen","word":"Versprechen","wordClass":"Substantiv (Nomen)","article":"das","plural":"Versprechen","hyphenation":"Ver·spre·chen","definition":"Feste Zusage, etwas zu tun oder zu lassen.","synonyms":[],"examples":["Er hält sein Versprechen und kommt am Sonntag."],"confusions":[]},{"id":"geheimnis","word":"Geheimnis","wordClass":"Substantiv (Nomen)","article":"das","plural":"Geheimnisse","hyphenation":"Ge·heim·nis","definition":"Information, die nicht allgemein bekannt ist und verborgen bleiben soll.","synonyms":[],"examples":["Sie vertraut mir ein Geheimnis an."],"confusions":[]},{"id":"erfahrung","word":"Erfahrung","wordClass":"Substantiv (Nomen)","article":"die","plural":"Erfahrungen","hyphenation":"Er·fah·rung","definition":"Wissen oder Eindruck, den man durch eigenes Erleben und Handeln gewinnt.","synonyms":[],"examples":["Beim gemeinsamen Kochen sammle ich neue Erfahrungen."],"confusions":[]},{"id":"gießen","word":"gießen","wordClass":"Verb","article":null,"plural":null,"hyphenation":"gie·ßen","definition":"Wasser oder eine andere Flüssigkeit aus einem Gefäß fließen lassen, etwa auf Pflanzen.","synonyms":[],"examples":["Am Abend gieße ich die Blumen."],"confusions":[]},{"id":"pflanzen","word":"pflanzen","wordClass":"Verb","article":null,"plural":null,"hyphenation":"pflan·zen","definition":"Eine junge Pflanze oder einen Pflanzenteil in die Erde setzen, damit er weiterwächst.","synonyms":[],"examples":["Wir pflanzen einen Apfelbaum."],"confusions":[]},{"id":"ernten","word":"ernten","wordClass":"Verb","article":null,"plural":null,"hyphenation":"ern·ten","definition":"Reife Früchte oder andere nutzbare Pflanzenteile einsammeln.","synonyms":[],"examples":["Im Sommer ernten wir Tomaten."],"confusions":[]},{"id":"blühen","word":"blühen","wordClass":"Verb","article":null,"plural":null,"hyphenation":"blü·hen","definition":"Blüten haben oder hervorbringen.","synonyms":[],"examples":["Im April blühen die Kirschbäume."],"confusions":[]},{"id":"lüften","word":"lüften","wordClass":"Verb","article":null,"plural":null,"hyphenation":"lüf·ten","definition":"Frische Luft in einen Raum oder an etwas lassen.","synonyms":[],"examples":["Nach dem Kochen lüfte ich die Küche."],"confusions":[]},{"id":"fegen","word":"fegen","wordClass":"Verb","article":null,"plural":null,"hyphenation":"fe·gen","definition":"Mit einem Besen Staub oder lose Teile von einer Fläche entfernen.","synonyms":[],"examples":["Ich fege die Krümel vom Boden."],"confusions":[]},{"id":"bügeln","word":"bügeln","wordClass":"Verb","article":null,"plural":null,"hyphenation":"bü·geln","definition":"Stoff mit einem heißen Bügeleisen glätten.","synonyms":[],"examples":["Am Sonntag bügle ich meine Hemden."],"confusions":[]},{"id":"nähen","word":"nähen","wordClass":"Verb","article":null,"plural":null,"hyphenation":"nä·hen","definition":"Mit Nadel und Faden Stoff verbinden oder bearbeiten.","synonyms":[],"examples":["Ich nähe den losen Knopf wieder an."],"confusions":[]},{"id":"anziehen","word":"anziehen","wordClass":"Verb","article":null,"plural":null,"hyphenation":"an·zie·hen","definition":"Ein Kleidungsstück am eigenen Körper oder am Körper einer anderen Person anlegen.","synonyms":[],"examples":["Vor dem Spaziergang ziehe ich eine Jacke an."],"confusions":["Das Verb ist trennbar: ich ziehe an."]},{"id":"ausziehen","word":"ausziehen","wordClass":"Verb","article":null,"plural":null,"hyphenation":"aus·zie·hen","definition":"Ein getragenes Kleidungsstück vom Körper nehmen.","synonyms":[],"examples":["Im Flur ziehe ich die nassen Schuhe aus."],"confusions":["Das Verb ist trennbar: ich ziehe aus."]},{"id":"tragen","word":"tragen","wordClass":"Verb","article":null,"plural":null,"hyphenation":"tra·gen","definition":"Etwas halten und mit sich bewegen oder am Körper haben.","synonyms":[],"examples":["Ich trage den Korb in die Küche."],"confusions":[]},{"id":"schälen","word":"schälen","wordClass":"Verb","article":null,"plural":null,"hyphenation":"schä·len","definition":"Die äußere Hülle einer Frucht oder eines Gemüses entfernen.","synonyms":[],"examples":["Für die Suppe schäle ich Kartoffeln."],"confusions":[]},{"id":"kneten","word":"kneten","wordClass":"Verb","article":null,"plural":null,"hyphenation":"kne·ten","definition":"Eine weiche Masse wiederholt drücken und falten, um sie zu vermischen oder zu formen.","synonyms":[],"examples":["Ich knete den Teig mit beiden Händen."],"confusions":[]},{"id":"schneiden","word":"schneiden","wordClass":"Verb","article":null,"plural":null,"hyphenation":"schnei·den","definition":"Mit einer scharfen Kante etwas teilen oder ein Stück davon abtrennen.","synonyms":[],"examples":["Ich schneide die Gurke in Scheiben."],"confusions":[]},{"id":"braten","word":"braten","wordClass":"Verb","article":null,"plural":null,"hyphenation":"bra·ten","definition":"Lebensmittel in heißem Fett oder durch starke trockene Hitze garen.","synonyms":[],"examples":["Wir braten die Pilze in einer Pfanne."],"confusions":[]},{"id":"schmecken","word":"schmecken","wordClass":"Verb","article":null,"plural":null,"hyphenation":"schme·cken","definition":"Einen Geschmack mit der Zunge wahrnehmen; auch einen bestimmten Geschmack haben.","synonyms":[],"examples":["Die Suppe schmeckt nach frischen Kräutern."],"confusions":[]},{"id":"einladen","word":"einladen","wordClass":"Verb","article":null,"plural":null,"hyphenation":"ein·la·den","definition":"Jemanden bitten oder auffordern, als Gast zu kommen oder an etwas teilzunehmen.","synonyms":[],"examples":["Wir laden unsere Nachbarn zum Essen ein."],"confusions":["Das Verb ist trennbar: ich lade ein."]},{"id":"schenken","word":"schenken","wordClass":"Verb","article":null,"plural":null,"hyphenation":"schen·ken","definition":"Jemandem etwas geben, ohne dafür eine Gegenleistung zu verlangen.","synonyms":[],"examples":["Ich schenke dir dieses Buch."],"confusions":[]},{"id":"teilen","word":"teilen","wordClass":"Verb","article":null,"plural":null,"hyphenation":"tei·len","definition":"Etwas in Teile zerlegen oder gemeinsam mit anderen nutzen.","synonyms":[],"examples":["Wir teilen den Kuchen in acht Stücke."],"confusions":[]},{"id":"helfen","word":"helfen","wordClass":"Verb","article":null,"plural":null,"hyphenation":"hel·fen","definition":"Jemanden bei einer Aufgabe oder in einer schwierigen Lage unterstützen.","synonyms":[],"examples":["Ich helfe meiner Nachbarin beim Tragen."],"confusions":[]},{"id":"verzeihen","word":"verzeihen","wordClass":"Verb","article":null,"plural":null,"hyphenation":"ver·zei·hen","definition":"Jemandem einen Fehler nicht weiter übel nehmen.","synonyms":[],"examples":["Sie verzeiht mir meine ungeduldige Antwort."],"confusions":[]},{"id":"vertrauen","word":"vertrauen","wordClass":"Verb","article":null,"plural":null,"hyphenation":"ver·trau·en","definition":"Sich darauf verlassen, dass jemand oder etwas verlässlich ist.","synonyms":[],"examples":["Ich vertraue meiner Freundin."],"confusions":[]},{"id":"vermissen","word":"vermissen","wordClass":"Verb","article":null,"plural":null,"hyphenation":"ver·mis·sen","definition":"Traurig oder sehnsüchtig bemerken, dass jemand oder etwas fehlt.","synonyms":[],"examples":["Seit dem Umzug vermisse ich meine Nachbarn."],"confusions":[]},{"id":"lachen","word":"lachen","wordClass":"Verb","article":null,"plural":null,"hyphenation":"la·chen","definition":"Mit Gesicht und Stimme Heiterkeit ausdrücken.","synonyms":[],"examples":["Über die lustige Geschichte müssen wir lachen."],"confusions":[]},{"id":"üben","word":"üben","wordClass":"Verb","article":null,"plural":null,"hyphenation":"üben","definition":"Eine Tätigkeit wiederholen, um darin sicherer oder besser zu werden.","synonyms":[],"examples":["Wir üben das neue Lied zusammen."],"confusions":[]},{"id":"sonnig","word":"sonnig","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"son·nig","definition":"So, dass die Sonne viel scheint oder ein Ort viel Sonnenlicht bekommt.","synonyms":[],"examples":["Heute ist es sonnig."],"confusions":[]},{"id":"bewölkt","word":"bewölkt","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"be·wölkt","definition":"Mit Wolken am Himmel bedeckt.","synonyms":[],"examples":["Am Morgen ist es stark bewölkt."],"confusions":[]},{"id":"windig","word":"windig","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"win·dig","definition":"So, dass sich die Luft deutlich spürbar bewegt.","synonyms":[],"examples":["Auf dem Hügel ist es windig."],"confusions":[]},{"id":"schattig","word":"schattig","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"schat·tig","definition":"Überwiegend im Schatten liegend.","synonyms":[],"examples":["Wir wählen einen schattigen Platz unter dem Baum."],"confusions":[]},{"id":"reif","word":"reif","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"reif","definition":"Bei Früchten so weit entwickelt, dass sie geerntet oder gegessen werden können.","synonyms":[],"examples":["Die Birne ist reif."],"confusions":[]},{"id":"eng","word":"eng","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"eng","definition":"Mit wenig freiem Raum oder geringem Abstand zwischen Begrenzungen.","synonyms":[],"examples":["Der Ärmel ist mir zu eng."],"confusions":[]},{"id":"breit","word":"breit","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"breit","definition":"Von einer Seite zur anderen viel Platz einnehmend.","synonyms":[],"examples":["Der Tisch ist breit genug für vier Plätze."],"confusions":[]},{"id":"schwer","word":"schwer","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"schwer","definition":"Viel wiegend; übertragen auch schwierig zu bewältigen.","synonyms":[],"examples":["Der volle Koffer ist schwer."],"confusions":[]},{"id":"leicht","word":"leicht","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"leicht","definition":"Wenig wiegend; übertragen auch ohne große Mühe zu bewältigen.","synonyms":[],"examples":["Die leere Tasche ist leicht."],"confusions":[]},{"id":"glatt","word":"glatt","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"glatt","definition":"Ohne deutlich fühlbare Unebenheiten; bei Flächen mitunter auch rutschig.","synonyms":[],"examples":["Das Papier fühlt sich glatt an."],"confusions":[]},{"id":"rau","word":"rau","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"rau","definition":"Mit kleinen Unebenheiten, die man beim Berühren spürt; auch herb im Klang.","synonyms":[],"examples":["Das unbehandelte Holz fühlt sich rau an."],"confusions":[]},{"id":"süß","word":"süß","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"süß","definition":"Im Geschmack an Zucker erinnernd.","synonyms":[],"examples":["Die reifen Erdbeeren schmecken süß."],"confusions":[]},{"id":"sauer","word":"sauer","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"sau·er","definition":"Im Geschmack etwa an Zitronensaft oder Essig erinnernd.","synonyms":[],"examples":["Die Zitrone schmeckt sauer."],"confusions":[]},{"id":"salzig","word":"salzig","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"sal·zig","definition":"Deutlich nach Salz schmeckend.","synonyms":[],"examples":["Die Suppe ist mir zu salzig."],"confusions":[]},{"id":"bitter","word":"bitter","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"bit·ter","definition":"Im Geschmack herb, etwa wie ungesüßter starker Kaffee.","synonyms":[],"examples":["Der Kaffee schmeckt bitter."],"confusions":[]},{"id":"knusprig","word":"knusprig","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"knusp·rig","definition":"Beim Kauen leicht knackend, mit einer trockenen, festen Oberfläche.","synonyms":[],"examples":["Die Brötchen sind außen knusprig."],"confusions":[]},{"id":"roh","word":"roh","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"roh","definition":"Bei Lebensmitteln noch nicht durch Erhitzen gegart.","synonyms":[],"examples":["Die Kartoffeln auf dem Brett sind noch roh."],"confusions":[]},{"id":"neugierig","word":"neugierig","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"neu·gie·rig","definition":"Mit dem Wunsch, etwas Neues zu erfahren oder kennenzulernen.","synonyms":[],"examples":["Die Kinder sind neugierig auf die Ausstellung."],"confusions":[]},{"id":"stolz","word":"stolz","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"stolz","definition":"Zufrieden und erfreut über eine eigene Leistung oder etwas, mit dem man sich verbunden fühlt.","synonyms":[],"examples":["Sie ist stolz auf ihr selbst genähtes Kleid."],"confusions":[]},{"id":"enttäuscht","word":"enttäuscht","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"ent·täuscht","definition":"Traurig oder unzufrieden, weil eine Hoffnung oder Erwartung nicht erfüllt wurde.","synonyms":[],"examples":["Nach der Absage bin ich enttäuscht."],"confusions":[]},{"id":"nervös","word":"nervös","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"ner·vös","definition":"Innerlich unruhig und angespannt, etwa vor einer ungewohnten Situation.","synonyms":[],"examples":["Vor meinem Auftritt bin ich nervös."],"confusions":[]},{"id":"erleichtert","word":"erleichtert","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"er·leich·tert","definition":"Von einer Sorge oder Anspannung befreit.","synonyms":[],"examples":["Als der verlorene Schlüssel auftaucht, bin ich erleichtert."],"confusions":[]},{"id":"einsam","word":"einsam","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"ein·sam","definition":"Mit dem Gefühl, dass vertraute Menschen oder Gemeinschaft fehlen; auch abgelegen.","synonyms":[],"examples":["Ohne ihre Freunde fühlt sie sich einsam."],"confusions":[]},{"id":"ehrlich","word":"ehrlich","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"ehr·lich","definition":"Ohne bewusste Täuschung und bereit, die Wahrheit zu sagen.","synonyms":[],"examples":["Danke für deine ehrliche Antwort."],"confusions":[]},{"id":"fair","word":"fair","wordClass":"Adjektiv","article":null,"plural":null,"hyphenation":"fair","definition":"So, dass andere anständig und gerecht behandelt werden.","synonyms":[],"examples":["Wir finden eine faire Aufteilung der Aufgaben."],"confusions":[]}]);
