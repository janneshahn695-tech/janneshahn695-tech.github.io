export const textsInfo = Object.freeze({source:'Alle Vorlagen wurden eigens für Mein Alltag formuliert, ohne Übernahme fremder Gedichte, Zitate oder Kartentexte.',rights:'Eigene Texte; persönliche und projektbezogene Nutzung, Änderung und Weitergabe gestattet. Keine fremden Autoren zugeschrieben.',quality:'Redaktioneller Eigencheck auf Anlass, verständlichen Ton, Platzhalter und Dubletten. Keine unabhängige Fachredaktion.',version:'2026-11-12'});
export const occasions = [
['geburtstag','Geburtstag'],['trauer','Trauer'],['genesung','Genesung'],['hochzeit','Hochzeit'],['jubilaeum','Jubiläum'],['dank','Dank'],['weihnachten','Weihnachten'],['ostern','Ostern'],['einladung','Einladung'],['mutmachen','Mutmachen'],['trost','Trost'],['glueckwuensche','Glückwünsche']
].map(([id,label]) => ({id,label}));
// Anlass, Ton, Form, Titel, vollständig eigener Text. „Kurz“ wird aus der echten Textlänge abgeleitet.
const rows = [
['geburtstag','herzlich','Spruch','Zeit zum Freuen','Für {name}: Ein neues Lebensjahr darf mit einem kleinen Wunsch beginnen und mit einem großen Lächeln weitergehen.'],
['geburtstag','herzlich','Karte','Dein eigener Rhythmus','Zum Geburtstag wünsche ich dir, {name}, Tage in deinem eigenen Rhythmus: Zeit für Besuch, Zeit für Ruhe und ab und zu eine schöne Überraschung. Lass dich heute feiern, so wie es dir gefällt.'],
['geburtstag','foermlich','Brief','Mit guten Wünschen','Guten Tag {name},\n\nzu Ihrem Geburtstag gratuliere ich Ihnen herzlich. Ich wünsche Ihnen für das neue Lebensjahr Gesundheit, erfüllende Begegnungen und viele Gelegenheiten, Ihren Interessen nachzugehen.\n\nMit freundlichen Grüßen'],
['geburtstag','persoenlich','Brief','Unser nächster Ausflug','Hallo {name},\n\nheute denke ich an die Zeit, die wir miteinander verbringen. Ich mag es, dass wir sowohl lachen als auch still nebeneinander sitzen können. Zum Geburtstag schenke ich dir gern gemeinsame Zeit. Welchen kleinen Ausflug möchtest du mit mir machen?\n\nAlles Liebe'],
['geburtstag','persoenlich','Kleiner Aufsatz','Was ein Geburtstag bewahren kann','Ein Geburtstag zählt nicht nur Jahre. Er bietet auch eine Pause, in der Erinnerungen Platz bekommen. Manche erzählen von großen Veränderungen, andere von einem gewöhnlichen Nachmittag mit einem lieben Menschen. Für {name} wünsche ich mir ein neues Lebensjahr, das beides zulässt: Neues entdecken und Vertrautes bewahren. Nicht jeder Tag muss besonders sein, um wertvoll zu werden.'],
['trauer','herzlich','Spruch','Ein stiller Gruß','Für {name}: Heute müssen keine passenden Worte gefunden werden. Ich denke an dich und bin da, wenn du Gesellschaft möchtest.'],
['trauer','herzlich','Karte','Ohne Eile','Dein Verlust tut mir sehr leid, {name}. Ich wünsche dir Menschen, bei denen du nichts erklären musst. Es gibt keinen Zeitplan für deine Trauer. Wenn es dir hilft, höre ich zu oder sitze einfach eine Weile bei dir.'],
['trauer','foermlich','Brief','Aufrichtige Anteilnahme','Guten Tag {name},\n\nmit Bedauern habe ich von Ihrem Verlust erfahren. Ich möchte Ihnen meine aufrichtige Anteilnahme aussprechen. Für die kommende Zeit wünsche ich Ihnen verlässliche Unterstützung und Menschen, denen Sie sich anvertrauen können. Eine Antwort auf diesen Brief ist nicht nötig.\n\nIn stillem Mitgefühl'],
['trauer','persoenlich','Brief','Ein konkretes Angebot','Hallo {name},\n\nich denke an dich. Ich kann nicht wissen, wie sich diese Tage für dich anfühlen, und möchte dir keine Ratschläge geben. Wenn du magst, übernehme ich einen Einkauf oder begleite dich bei einem Spaziergang. Du darfst auch Nein sagen. Du musst dich um meine Erwartungen nicht kümmern.\n\nIn Verbundenheit'],
['trauer','herzlich','Formulierungsidee','Eine Erinnerung einfügen','Für {name}: Ich erinnere mich besonders an einen gemeinsamen Augenblick, den ich gern mit dir teilen möchte. Er nimmt den Schmerz nicht fort, aber er zeigt, was bleibt.\n\nHier kannst du vor dem Versenden eine echte, persönliche Erinnerung ergänzen.'],
['genesung','herzlich','Spruch','Ohne Leistungsdruck','Für {name}: Für heute wünsche ich dir Entlastung, ein freundliches Gesicht und alles, was dir ein wenig guttut.'],
['genesung','herzlich','Karte','Kleine Erleichterungen','Liebe Grüße an dich, {name}. Ich wünsche dir eine gute Genesung und Menschen, die auf deine Bedürfnisse achten. Du musst jetzt weder tapfer wirken noch schnell wieder funktionieren. Lass mich wissen, wenn ich dir etwas abnehmen kann.'],
['genesung','foermlich','Brief','Ruhe für die Erholung','Guten Tag {name},\n\nich wünsche Ihnen eine gute und möglichst unbeschwerte Genesung. Bitte nehmen Sie sich die Zeit, die Sie zur Erholung benötigen. Mit diesem Gruß möchte ich Ihnen zeigen, dass wir an Sie denken. Eine Rückmeldung erwarten wir nicht.\n\nMit herzlichen Genesungswünschen'],
['genesung','persoenlich','Brief','Besuch nur wenn du magst','Hallo {name},\n\nich würde dir gern eine Freude machen. Wenn Besuch gerade zu anstrengend ist, ist das völlig in Ordnung. Ich kann dir auch etwas vor die Tür stellen oder einen kurzen Gruß schicken. Sag mir nur, was für dich passt, sobald du dafür Kraft hast.\n\nIch denke an dich'],
['genesung','persoenlich','Formulierungsidee','Praktisch helfen','Für {name}: Brauchst du diese Woche etwas aus dem Laden? Ich kann einen Einkauf mitbringen und ihn nach Absprache abstellen. Wenn du lieber Ruhe möchtest, respektiere ich das selbstverständlich.'],
['hochzeit','herzlich','Spruch','Platz füreinander','Für {name}: Möge euer gemeinsames Zuhause Platz für zwei Meinungen, viele Gespräche und immer wieder ein Lachen haben.'],
['hochzeit','herzlich','Karte','Ein gemeinsamer Alltag','Zu eurer Hochzeit wünschen wir euch Freude am gemeinsamen Weg. Neben den festlichen Tagen gehören auch die unscheinbaren dazu: zusammen kochen, zuhören, sich versöhnen. Mögt ihr, {name}, darin immer wieder entdecken, warum ihr euch füreinander entschieden habt.'],
['hochzeit','foermlich','Brief','Herzliche Gratulation zur Hochzeit','Guten Tag {name},\n\nzu Ihrer Hochzeit gratulieren wir Ihnen herzlich. Wir wünschen Ihnen für Ihr gemeinsames Leben Vertrauen, gegenseitige Achtung und viele glückliche Erlebnisse. Für die Feier wünschen wir Ihnen einen schönen Tag im Kreis der Menschen, die Ihnen wichtig sind.\n\nMit den besten Wünschen'],
['hochzeit','persoenlich','Brief','Wir feiern mit euch','Hallo {name},\n\nwie schön, dass ihr diesen Schritt gemeinsam geht. Wir freuen uns darauf, mit euch zu feiern, und wünschen euch auch danach viel Zeit füreinander. Wenn die Vorbereitungen vorbei sind, laden wir euch gern zu einem ruhigen Abendessen ein. Dann könnt ihr uns eure liebsten Erinnerungen an den Tag erzählen.\n\nAlles Liebe für euch'],
['hochzeit','persoenlich','Kleiner Aufsatz','Gemeinsam und eigenständig','Zusammenleben bedeutet nicht, in allem gleich zu werden. Zwei Menschen bringen eigene Gewohnheiten, Wünsche und Geschichten mit. Ein gemeinsamer Weg kann gerade dann lebendig bleiben, wenn beide einander Raum geben. Für {name} wünschen wir uns eine Ehe mit offenen Fragen, ehrlichen Antworten und der Bereitschaft, den anderen immer wieder neu kennenzulernen.'],
['jubilaeum','herzlich','Spruch','Gewachsene Verbindung','Für {name}: Ein Jubiläum macht sichtbar, wie aus vielen einzelnen Tagen eine gemeinsame Geschichte gewachsen ist.'],
['jubilaeum','herzlich','Karte','Zeit zum Zurückblicken','Herzlichen Glückwunsch zum Jubiläum, {name}! Heute darf der Blick zurückgehen: auf gelungene Schritte, überwundene Schwierigkeiten und Menschen, die mitgetragen haben. Für alles, was noch kommt, wünschen wir neue Ideen und gute Begleitung.'],
['jubilaeum','foermlich','Brief','Anerkennung zum Jubiläum','Guten Tag {name},\n\nzu Ihrem Jubiläum sprechen wir Ihnen unsere herzlichen Glückwünsche aus. Es ist ein schöner Anlass, Ihr langjähriges Engagement zu würdigen. Wir wünschen Ihnen weiterhin Freude an Ihren Aufgaben und danken Ihnen für die verlässliche Zusammenarbeit.\n\nMit freundlichen Grüßen'],
['jubilaeum','persoenlich','Brief','Was wir zusammen erlebt haben','Hallo {name},\n\nbei deinem Jubiläum denke ich nicht nur an eine Jahreszahl. Mir fallen die Gespräche zwischendurch ein und die Male, in denen du mit angepackt hast. Das hat einen Unterschied gemacht. Ich freue mich, heute mit dir zurückzublicken, und bin neugierig auf das nächste Kapitel.\n\nHerzliche Grüße'],
['jubilaeum','persoenlich','Formulierungsidee','Eine echte Geschichte ergänzen','Für {name}: Zum Jubiläum möchte ich dir nicht nur gratulieren, sondern auch von einer Begebenheit erzählen, an die ich gern zurückdenke.\n\nErgänze hier ein tatsächliches gemeinsames Erlebnis und schreibe dazu, warum es dir wichtig geblieben ist.'],
['dank','herzlich','Spruch','Bemerkt und geschätzt','Danke, {name}. Was du für mich getan hast, war für dich vielleicht eine Kleinigkeit. Für mich war es eine echte Erleichterung.'],
['dank','herzlich','Karte','Nicht selbstverständlich','Deine Hilfe hat mir gutgetan, {name}. Besonders schön war, dass ich mich mit meiner Bitte willkommen fühlen durfte. Das ist nicht selbstverständlich. Ich danke dir von Herzen und freue mich, wenn ich dir bei Gelegenheit ebenfalls etwas abnehmen kann.'],
['dank','foermlich','Brief','Danke für Ihre Unterstützung','Guten Tag {name},\n\nfür Ihre Unterstützung möchte ich mich ausdrücklich bedanken. Ihre Zeit und Ihre sorgfältige Hilfe haben die Aufgabe spürbar erleichtert. Ich schätze Ihre Verlässlichkeit und die angenehme Zusammenarbeit sehr.\n\nMit freundlichen Grüßen'],
['dank','persoenlich','Brief','Du hast zugehört','Hallo {name},\n\ndanke für unser Gespräch. Du hast nicht gleich nach einer Lösung gesucht, sondern mir erst einmal zugehört. Danach konnte ich meine Gedanken besser ordnen. Das hat mir mehr geholfen, als ich in dem Moment sagen konnte. Ich wollte, dass du das weißt.\n\nEin lieber Gruß'],
['dank','persoenlich','Kleiner Aufsatz','Hilfe darf klein sein','Nicht jede Hilfe fällt auf. Jemand hält eine Tür auf, erklärt etwas noch einmal oder nimmt sich nach einem langen Tag Zeit zum Zuhören. Solche Gesten können einen gewöhnlichen Tag verändern. Ein Dank muss deshalb nicht feierlich sein. Er darf genau benennen, was geholfen hat. Für {name} soll dieser Text sagen: Deine Aufmerksamkeit ist bei mir angekommen.'],
['weihnachten','herzlich','Spruch','Ein ruhiger Augenblick','Für {name}: Zwischen allen Vorbereitungen wünsche ich dir einen Weihnachtsmoment, in dem nichts mehr erledigt werden muss.'],
['weihnachten','herzlich','Karte','Weihnachten nach deinem Maß','Zu Weihnachten wünsche ich dir, {name}, Wärme, Ruhe und Begegnungen, die dir guttun. Ob du in großer Runde feierst oder einen stillen Tag verbringst: Es darf ein Fest nach deinem eigenen Maß sein. Ein lieber Gruß soll dich dabei begleiten.'],
['weihnachten','foermlich','Brief','Zum Jahresausklang','Guten Tag {name},\n\nzum Weihnachtsfest senden wir Ihnen unsere herzlichen Grüße. Wir danken Ihnen für die angenehmen Begegnungen in diesem Jahr und wünschen Ihnen erholsame Feiertage sowie einen guten Start in das kommende Jahr.\n\nMit freundlichen Grüßen'],
['weihnachten','persoenlich','Brief','Unser kleiner Weihnachtsgruß','Hallo {name},\n\nin diesem Jahr möchte ich dir vor allem Zeit wünschen, die sich nicht nach einer Aufgabenliste anfühlt. Vielleicht finden wir zwischen den Jahren einen Nachmittag für Tee und ein langes Gespräch. Ich würde mich freuen. Bis dahin schicke ich dir einen warmen Weihnachtsgruß.\n\nAlles Liebe'],
['weihnachten','persoenlich','Kleiner Aufsatz','Nicht alles muss glänzen','Weihnachten kann schön sein und trotzdem anstrengend. Erinnerungen, Erwartungen und der Wunsch nach Harmonie treffen aufeinander. Vielleicht hilft es, eine Sache weniger vorzunehmen und eine Begegnung bewusster zu erleben. Für {name} wünsche ich ein Fest, an dem auch Unfertiges bleiben darf. Ein freundliches Wort am Tisch ist oft wichtiger als ein vollkommen gedeckter Tisch.'],
['ostern','herzlich','Spruch','Etwas Neues entdecken','Frohe Ostern, {name}! Ich wünsche dir einen hellen Blick für die kleinen Veränderungen, die der Frühling mitbringt.'],
['ostern','herzlich','Karte','Frühlingsgrüße','Zu Ostern schicke ich dir, {name}, einen bunten Gruß. Vielleicht blüht vor deinem Fenster schon etwas, vielleicht steht ein Spaziergang an. Ich wünsche dir angenehme Feiertage und Zeit für das, worauf du dich gerade freust.'],
['ostern','foermlich','Brief','Wünsche zu den Osterfeiertagen','Guten Tag {name},\n\nwir wünschen Ihnen angenehme Osterfeiertage und eine erholsame Frühlingszeit. Mögen die freien Tage Gelegenheit für schöne Begegnungen und etwas Ruhe bieten.\n\nMit herzlichen Grüßen'],
['ostern','persoenlich','Brief','Ein Platz beim Osterfrühstück','Hallo {name},\n\nzu Ostern denke ich an unsere gemeinsamen Frühstücke und daran, wie lange wir am Tisch sitzen bleiben können. Wenn du magst, setzen wir diese kleine Gewohnheit bald fort. Für die Feiertage wünsche ich dir erst einmal viel Gemütlichkeit und einen sonnigen Platz am Fenster.\n\nLiebe Ostergrüße'],
['ostern','persoenlich','Formulierungsidee','Religiöser Ostergruß','Für {name}: Zum Osterfest wünsche ich dir Hoffnung, die auch in unsicheren Tagen trägt, und Menschen, mit denen du deinen Glauben teilen kannst. Frohe und gesegnete Ostern.'],
['einladung','herzlich','Spruch','Ein Platz für dich','Für {name}: Ein freier Stuhl, etwas Zeit und ein gutes Gespräch – mehr braucht unser nächstes Treffen nicht. Hast du Lust?'],
['einladung','herzlich','Karte','Einladung mit offenen Angaben','Hallo {name}, ich lade dich herzlich zu {anlass} ein. Wir möchten gemütlich zusammensitzen und freuen uns, wenn du dabei bist.\n\nBitte ergänze vor dem Versenden Datum, Uhrzeit, Ort und eine Möglichkeit zur Rückmeldung.'],
['einladung','foermlich','Brief','Förmliche Einladung','Guten Tag {name},\n\nwir laden Sie herzlich zu {anlass} ein. Über Ihre Teilnahme würden wir uns freuen. Bitte teilen Sie uns mit, ob Sie kommen können und ob wir bei der Planung etwas berücksichtigen dürfen.\n\nDatum, Uhrzeit, Veranstaltungsort und Rückmeldefrist bitte vor dem Versenden ergänzen.\n\nMit freundlichen Grüßen'],
['einladung','persoenlich','Brief','Ein unkomplizierter Nachmittag','Hallo {name},\n\nich würde dich gern zu {anlass} einladen. Du musst nichts mitbringen. Mir geht es vor allem darum, wieder in Ruhe mit dir zu reden. Wenn der Termin nicht passt, suchen wir einfach einen anderen.\n\nTrage hier noch Tag, Uhrzeit und Treffpunkt ein.\n\nIch freue mich auf dich'],
['einladung','persoenlich','Formulierungsidee','Ohne Verpflichtung','Für {name}: Am liebsten wäre mir ein Treffen ohne großen Aufwand. Magst du zu {anlass} dazukommen? Sag gern ehrlich, wenn du keine Zeit oder gerade keine Kraft dafür hast.\n\nDen geplanten Zeitpunkt und Ort bitte ergänzen.'],
['mutmachen','herzlich','Spruch','Ein machbarer Schritt','Für {name}: Du musst heute nicht den ganzen Weg überblicken. Vielleicht reicht es, den nächsten machbaren Schritt zu finden.'],
['mutmachen','herzlich','Karte','Pausen gehören dazu','Ich wünsche dir Mut, {name}, aber keinen Druck, immer stark zu sein. Eine Pause kann zu einem Vorhaben dazugehören. Wenn du neu ansetzt, muss das nicht mit einem großen Sprung sein. Ein kleiner Versuch zählt auch.'],
['mutmachen','foermlich','Brief','Für die neue Aufgabe','Guten Tag {name},\n\nfür Ihre neue Aufgabe wünschen wir Ihnen Zuversicht und gute Unterstützung. Niemand muss zu Beginn schon jede Antwort kennen. Wir hoffen, dass Sie Raum zum Fragen und Zeit zum Einarbeiten finden.\n\nMit den besten Wünschen'],
['mutmachen','persoenlich','Brief','Gemeinsam sortieren','Hallo {name},\n\ndu hast gerade viel vor dir. Wenn du möchtest, setzen wir uns zusammen und sortieren, was zuerst dran ist und was warten kann. Ich kann dir die Entscheidungen nicht abnehmen, aber du musst sie nicht alle allein durchdenken. Wir fangen dort an, wo es für dich passt.\n\nIch bin an deiner Seite'],
['mutmachen','persoenlich','Kleiner Aufsatz','Mut kann leise aussehen','Mut wird oft als großer Aufbruch beschrieben. Manchmal ist er leiser: eine Frage stellen, eine Grenze aussprechen oder nach einem misslungenen Versuch neu beginnen. Dazu gehört nicht die Gewissheit, dass alles gelingt. Für {name} wünsche ich Menschen, die solche Schritte bemerken, ohne sofort mehr zu verlangen. Auch Zögern und Entschlossenheit können am selben Tag vorkommen.'],
['trost','herzlich','Spruch','Nicht gleich lösen','Für {name}: Du musst das Schwere gerade nicht schönreden. Ich bleibe gern eine Weile bei dir, auch wenn wir keine Lösung finden.'],
['trost','herzlich','Karte','Raum für deinen Tag','Es tut mir leid, dass dieser Tag so schwer für dich ist, {name}. Du darfst enttäuscht, traurig oder einfach müde sein. Ich wünsche dir einen Ort, an dem du nichts vorspielen musst, und jemanden, der gut auf deine Wünsche hört.'],
['trost','foermlich','Brief','Ein Zeichen der Verbundenheit','Guten Tag {name},\n\nmit diesem Brief möchte ich Ihnen in einer schwierigen Zeit meine Verbundenheit zeigen. Ich wünsche Ihnen Entlastung und verlässliche Menschen an Ihrer Seite. Bitte fühlen Sie sich zu keiner Antwort verpflichtet.\n\nMit herzlichen Grüßen'],
['trost','persoenlich','Brief','Wir müssen nicht reden','Hallo {name},\n\nich kann dir nicht versprechen, dass morgen alles leichter ist. Aber ich kann dir anbieten, heute mit dir einen Tee zu trinken oder eine kleine Runde zu gehen. Wir müssen dabei nicht über das reden, was passiert ist. Sag mir, was dir lieber wäre.\n\nEin stiller Gruß von mir'],
['trost','persoenlich','Kleiner Aufsatz','Trost ohne Erklärung','Manches lässt sich nicht mit einem guten Grund erklären. Dann kann Trost bedeuten, nicht nach einer schnellen Deutung zu suchen. Ein Glas Wasser hinstellen, einen Termin mitorganisieren oder einfach erreichbar sein: Das verändert die Ursache nicht, kann aber den nächsten Moment leichter machen. Für {name} wünsche ich Unterstützung, die fragt statt bestimmt und auch ein Nein gelten lässt.'],
['glueckwuensche','herzlich','Spruch','Dein Erfolg','Herzlichen Glückwunsch, {name}! Heute darfst du dich über das freuen, was du geschafft hast, ohne sofort an die nächste Aufgabe zu denken.'],
['glueckwuensche','herzlich','Karte','Das Erreichte feiern','Zu {anlass} gratuliere ich dir von Herzen, {name}. Hinter einem schönen Ergebnis steckt oft Arbeit, die andere nicht sehen. Ich hoffe, du findest heute einen Moment, um deinen eigenen Weg dorthin zu würdigen und die Freude mit jemandem zu teilen.'],
['glueckwuensche','foermlich','Brief','Gratulation zum Erfolg','Guten Tag {name},\n\nzu {anlass} gratulieren wir Ihnen herzlich. Wir freuen uns mit Ihnen über diesen Erfolg und wünschen Ihnen für Ihre weiteren Vorhaben gute Bedingungen, anregende Ideen und die nötige Zeit zur Umsetzung.\n\nMit freundlichen Grüßen'],
['glueckwuensche','persoenlich','Brief','Ich freue mich mit dir','Hallo {name},\n\ndeine Nachricht hat mich sehr gefreut. Zu {anlass} möchte ich dir sagen: Ich habe gesehen, wie viel Geduld du aufgebracht hast. Nun wünsche ich dir Zeit, das Ergebnis wirklich zu genießen. Wenn du magst, stoßen wir bei unserem nächsten Treffen darauf an.\n\nEine herzliche Umarmung, wenn du möchtest'],
['glueckwuensche','persoenlich','Formulierungsidee','Den Anlass konkret machen','Für {name}: Zu {anlass} gratuliere ich dir ganz besonders. Was mich daran freut, möchte ich dir mit eigenen Worten sagen.\n\nErgänze hier einen konkreten Satz über die Leistung oder den neuen Lebensabschnitt. So wird aus einem allgemeinen Glückwunsch ein persönlicher Gruß.']
];
export const templates = rows.map(([occasion,tone,format,title,text],index) => ({id:`text-${String(index+1).padStart(3,'0')}`,occasion,tone,format,title,text,short:text.length<=180}));

// Additive original editorial intake: data-intake/language-expansion. Existing records stay untouched.
templates.push(...[
  {
    "id": "text-expansion-001",
    "occasion": "geburtstag",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Geburtstag auf Abstand",
    "text": "Alles Liebe zum Geburtstag, {name}! Heute kann ich nicht bei dir sein. Ich würde mich freuen, wenn wir in den nächsten Tagen telefonieren und du mir erzählst, wie du deinen Tag verbracht hast. Bis dahin schicke ich dir einen herzlichen Gruß.",
    "short": false
  },
  {
    "id": "text-expansion-002",
    "occasion": "geburtstag",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Ein stiller Geburtstag",
    "text": "Zum Geburtstag wünsche ich dir, {name}, einen Tag ohne Pflichten für andere. Du darfst ihn ruhig verbringen, Besuch empfangen oder ganz anders gestalten. Mein guter Wunsch begleitet dich auch dann, wenn du heute nicht feiern möchtest.",
    "short": false
  },
  {
    "id": "text-expansion-003",
    "occasion": "geburtstag",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Ein Frühstück als Geschenk",
    "text": "Hallo {name},\n\nzu deinem Geburtstag möchte ich dich zum Frühstück einladen. Du suchst den Tag aus, ich kümmere mich um den Tisch und das Essen. Es soll kein Termin sein, den du zwischen andere Verpflichtungen schieben musst. Wir finden in Ruhe etwas Passendes.\n\nIch freue mich auf unsere gemeinsame Zeit!",
    "short": false
  },
  {
    "id": "text-expansion-004",
    "occasion": "geburtstag",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Für den Nachbarn zum Geburtstag",
    "text": "Herzlichen Glückwunsch zum Geburtstag, {name}! Es ist schön, jemanden im Haus zu haben, mit dem ein freundliches Wort im Treppenhaus möglich ist. Ich wünsche dir ein angenehmes neues Lebensjahr und weiterhin viele gute Begegnungen in unserer Nachbarschaft.",
    "short": false
  },
  {
    "id": "text-expansion-005",
    "occasion": "geburtstag",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Nachträglich von Herzen",
    "text": "Dein Geburtstag ist schon vorbei, {name}, mein Glückwunsch kommt leider erst jetzt. Ich habe den Tag verpasst und möchte mich dafür entschuldigen. Meine guten Wünsche sind nicht weniger herzlich: Ich wünsche dir ein Jahr mit Freude, guter Gesellschaft und Zeit für dich.",
    "short": false
  },
  {
    "id": "text-expansion-006",
    "occasion": "geburtstag",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Geburtstagsgruß aus dem Verein",
    "text": "Guten Tag {name},\n\nzu Ihrem Geburtstag senden wir Ihnen herzliche Grüße aus dem Verein. Wir freuen uns über Ihre Verbundenheit mit unserer Gemeinschaft. Für das kommende Lebensjahr wünschen wir Ihnen Wohlergehen und viele schöne Stunden bei den Dingen, die Ihnen wichtig sind.\n\nMit herzlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion-007",
    "occasion": "geburtstag",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Erster Geburtstag im neuen Zuhause",
    "text": "Alles Gute zum Geburtstag, {name}! Zum ersten Mal feierst du ihn in deinem neuen Zuhause. Ich wünsche dir, dass hier vertraute Gewohnheiten und schöne neue Erinnerungen Platz finden. Wenn du magst, komme ich an einem passenden Tag mit Kuchen vorbei.",
    "short": false
  },
  {
    "id": "text-expansion-008",
    "occasion": "geburtstag",
    "tone": "herzlich",
    "format": "Spruch",
    "title": "Ein Geburtstagswunsch ohne Zahl",
    "text": "Alles Gute, {name}! Für dein neues Lebensjahr wünsche ich dir nicht mehr Aufgaben, sondern mehr von den Augenblicken, die du gern noch einmal erleben würdest.",
    "short": true
  },
  {
    "id": "text-expansion-009",
    "occasion": "geburtstag",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Zum Geburtstag bei Krankheit",
    "text": "Hallo {name},\n\ndein Geburtstag fällt in eine anstrengende Zeit. Ich möchte dir gratulieren, ohne zu erwarten, dass du dich nach Feiern fühlst. Wenn du Gesellschaft möchtest, bin ich gern für eine kurze Weile da. Falls nicht, bleibt es heute bei diesem lieben Gruß.\n\nAlles Gute für dich",
    "short": false
  },
  {
    "id": "text-expansion-010",
    "occasion": "geburtstag",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Runder Geburtstag ohne Bilanz",
    "text": "Herzlichen Glückwunsch zu deinem runden Geburtstag, {name}! Heute musst du keine Bilanz vorlegen und keine Pläne für die nächsten Jahre verkünden. Ich wünsche dir Freude an dem Menschen, der du heute bist, und ein Fest, das zu dir passt.",
    "short": false
  },
  {
    "id": "text-expansion-011",
    "occasion": "geburtstag",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Wieder Kontakt zum Geburtstag",
    "text": "Hallo {name},\n\ndein Geburtstag ist ein guter Anlass, mich nach langer Zeit zu melden. Ich wünsche dir von Herzen alles Gute. Unsere letzte Begegnung liegt schon eine Weile zurück. Wenn du Lust hast, würde ich gern hören, wie es dir inzwischen geht. Eine Antwort hat keine Eile.\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion-012",
    "occasion": "geburtstag",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Ein Gruß für die Gastgeberin oder den Gastgeber",
    "text": "Alles Liebe zum Geburtstag, {name}! Danke, dass du uns heute zusammenbringst. Ich hoffe, du musst dich nicht den ganzen Tag um alle anderen kümmern. Sag gern, was wir übernehmen können, damit auch du in Ruhe mit am Tisch sitzen kannst.",
    "short": false
  },
  {
    "id": "text-expansion-013",
    "occasion": "trauer",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Nach der Beerdigung erreichbar bleiben",
    "text": "Hallo {name},\n\ndie Beerdigung ist vorbei, und viele Menschen kehren zu ihrem Alltag zurück. Ich möchte mich auch jetzt noch bei dir melden. Wenn die Tage still werden und du Gesellschaft möchtest, ruf mich gern an. Wir können ebenso über etwas Alltägliches sprechen wie über deinen Verlust.\n\nIn herzlicher Verbundenheit",
    "short": false
  },
  {
    "id": "text-expansion-014",
    "occasion": "trauer",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Zum ersten Jahrestag eines Verlusts",
    "text": "Ich denke heute an dich, {name}. Der Jahrestag kann vieles wieder nah heranholen. Du musst ihn weder auf eine bestimmte Weise begehen noch jemandem erklären, wie es dir geht. Wenn du einen Spaziergang oder ein Gespräch möchtest, bin ich gern erreichbar.",
    "short": false
  },
  {
    "id": "text-expansion-015",
    "occasion": "trauer",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Einen Einkauf übernehmen",
    "text": "Hallo {name},\n\nfür deine Trauer habe ich keine Lösung. Ich kann aber etwas Alltägliches übernehmen: Wenn du möchtest, erledige ich einen Einkauf und stelle ihn dir nach Absprache vor die Tür. Dann musst du keinen Besuch empfangen. Du kannst das Angebot annehmen oder ablehnen, wie es für dich passt.\n\nIch denke an dich",
    "short": false
  },
  {
    "id": "text-expansion-016",
    "occasion": "trauer",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Anteilnahme aus der Nachbarschaft",
    "text": "Guten Tag {name},\n\nvom Tod eines Ihnen nahestehenden Menschen zu hören, hat uns betroffen gemacht. Wir möchten Ihnen unser Mitgefühl aussprechen. Wenn wir Ihnen in der Nachbarschaft eine praktische Aufgabe abnehmen können, sprechen Sie uns bitte an. Eine Antwort auf diesen Gruß ist nicht erforderlich.\n\nIn stillem Gedenken",
    "short": false
  },
  {
    "id": "text-expansion-017",
    "occasion": "trauer",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Wenn keine Worte passen",
    "text": "Liebe Grüße an dich, {name}. Ich habe lange nach einem Satz gesucht, der dir helfen könnte. Vielleicht reicht es heute zu sagen: Dein Verlust berührt mich, und ich höre dir zu. Du musst für ein Gespräch weder gefasst sein noch die richtigen Worte finden.",
    "short": false
  },
  {
    "id": "text-expansion-018",
    "occasion": "trauer",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Eine Einladung mit Rückzugsmöglichkeit",
    "text": "Ich möchte dich gern zum Tee einladen, {name}, wenn dir nach Gesellschaft ist. Du kannst kurzfristig absagen oder nur kurz bleiben. Auch stilles Zusammensitzen ist willkommen. Mir ist wichtig, dass du dich nicht zu einem fröhlichen Nachmittag verpflichtet fühlst.",
    "short": false
  },
  {
    "id": "text-expansion-019",
    "occasion": "trauer",
    "tone": "herzlich",
    "format": "Spruch",
    "title": "Trauer darf verschieden sein",
    "text": "Für {name}: Du musst deine Trauer nicht mit der anderer Menschen vergleichen. Auch ein stiller Tag, ein Lachen oder ein neuer schwerer Moment dürfen dazugehören.",
    "short": true
  },
  {
    "id": "text-expansion-020",
    "occasion": "trauer",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Zu weit weg für einen Besuch",
    "text": "Hallo {name},\n\nich kann gerade nicht zu dir kommen und bedaure das sehr. Mein Mitgefühl möchte ich dir trotzdem sagen. Wenn ein Anruf dir guttäte, richte ich mich gern nach deiner Zeit. Du brauchst mir dabei nichts zusammenzufassen und nichts zu beschönigen.\n\nEin stiller Gruß aus der Ferne",
    "short": false
  },
  {
    "id": "text-expansion-021",
    "occasion": "trauer",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Verspätete Anteilnahme",
    "text": "Guten Tag {name},\n\nerst jetzt habe ich von Ihrem Verlust erfahren. Bitte nehmen Sie auch nachträglich meine aufrichtige Anteilnahme entgegen. Ich möchte Ihnen nicht durch eine Nachfrage zusätzliche Arbeit machen, sondern Ihnen mit diesem Brief meine Verbundenheit zeigen.\n\nMit stillem Mitgefühl",
    "short": false
  },
  {
    "id": "text-expansion-022",
    "occasion": "trauer",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Feiertage nach einem Verlust",
    "text": "In diesen Feiertagen denke ich besonders an dich, {name}. Vielleicht fehlt ein vertrauter Mensch am Tisch, vielleicht möchtest du den Tag ganz anders verbringen. Ich wünsche dir Gesellschaft, wenn du sie suchst, und Verständnis, wenn du Ruhe brauchst.",
    "short": false
  },
  {
    "id": "text-expansion-023",
    "occasion": "trauer",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Nach dem Tod eines Haustiers",
    "text": "Hallo {name},\n\nes tut mir leid, dass du dich von deinem Tier verabschieden musstest. Eure gemeinsame Zeit war ein wichtiger Teil deines Alltags. Ich möchte diesen Verlust nicht kleinreden. Wenn du erzählen möchtest, höre ich dir gern zu.\n\nEin herzlicher Gruß",
    "short": false
  },
  {
    "id": "text-expansion-024",
    "occasion": "trauer",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Dank für eine Trauerkarte",
    "text": "Guten Tag {name},\n\nfür Ihre Anteilnahme und die freundlichen Worte in Ihrer Karte danke ich Ihnen. In diesen Tagen fehlt mir oft die Kraft für eine persönliche Antwort. Bitte verstehen Sie diesen kurzen Brief als Zeichen, dass Ihr Gruß bei mir angekommen ist.\n\nMit herzlichem Dank",
    "short": false
  },
  {
    "id": "text-expansion-025",
    "occasion": "genesung",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Ein Gruß ins Krankenhaus",
    "text": "Liebe Grüße ins Krankenhaus, {name}. Ich hoffe, dass du dich gut begleitet fühlst und deine Fragen in Ruhe stellen kannst. Du musst mich nicht über alles auf dem Laufenden halten. Ich wollte dir nur zeigen, dass ich an dich denke.",
    "short": false
  },
  {
    "id": "text-expansion-026",
    "occasion": "genesung",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Nach der Rückkehr nach Hause",
    "text": "Willkommen wieder zu Hause, {name}. Ich wünsche dir, dass du dort Ruhe findest und notwendige Hilfe nicht allein organisieren musst. Wenn du möchtest, können wir besprechen, welche kleine Aufgabe ich dir diese Woche abnehmen kann.",
    "short": false
  },
  {
    "id": "text-expansion-027",
    "occasion": "genesung",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Essen nur nach Absprache",
    "text": "Hallo {name},\n\nich würde dir gern etwas zu essen mitbringen. Bevor ich etwas vorbereite, frage ich lieber, was du gerade magst und was für dich geeignet ist. Wenn du schon versorgt bist, ist das ebenso gut. Ich möchte dich entlasten und nicht vor zusätzliche Entscheidungen stellen.\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion-028",
    "occasion": "genesung",
    "tone": "herzlich",
    "format": "Spruch",
    "title": "Auch ein langsamer Tag zählt",
    "text": "Für {name}: Heute wünsche ich dir keine neuen Fortschritte auf Bestellung, sondern Geduld mit dir selbst und eine kleine Erleichterung im Alltag.",
    "short": true
  },
  {
    "id": "text-expansion-029",
    "occasion": "genesung",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Genesungsgruß ohne Terminfrage",
    "text": "Guten Tag {name},\n\nwir senden Ihnen herzliche Genesungswünsche. Bitte verstehen Sie diesen Brief nicht als Nachfrage nach einem Rückkehrtermin. Wir möchten Ihnen einfach einen freundlichen Gruß schicken und Ihnen für die kommende Zeit alles Gute wünschen.\n\nMit herzlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion-030",
    "occasion": "genesung",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Einen Besuch vorher absprechen",
    "text": "Hallo {name},\n\nich würde dich gern besuchen und möchte vorher fragen, ob dir das recht ist. Ein kurzer Besuch wäre für mich genauso schön wie ein längeres Gespräch. Wenn du im Moment keine Gäste möchtest, verschieben wir es ohne Weiteres.\n\nIch wünsche dir einen möglichst angenehmen Tag",
    "short": false
  },
  {
    "id": "text-expansion-031",
    "occasion": "genesung",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Wenn eine Erkrankung länger dauert",
    "text": "Ich denke an dich, {name}, auch wenn deine Erkrankung schon länger dauert. Mein Gruß ist keine Frage danach, wann es endlich besser wird. Ich wünsche dir verständnisvolle Menschen und Hilfe, die sich an deinem tatsächlichen Bedarf orientiert.",
    "short": false
  },
  {
    "id": "text-expansion-032",
    "occasion": "genesung",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Eine Besorgung aus der Apotheke",
    "text": "Hallo {name}, ich gehe morgen ohnehin zur Apotheke. Wenn du dort etwas nach Absprache abholen lassen möchtest, kann ich den Weg übernehmen. Bitte kläre vorher mit der Apotheke, was dafür nötig ist. Auch ohne Auftrag schicke ich dir einen lieben Gruß.",
    "short": false
  },
  {
    "id": "text-expansion-033",
    "occasion": "genesung",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Erholung nach einer Operation",
    "text": "Für die Zeit nach deiner Operation wünsche ich dir, {name}, gute Begleitung und möglichst viel Entlastung. Du musst mir keine Einzelheiten erzählen. Wenn du irgendwann Ablenkung möchtest, bringe ich gern eine leichte Geschichte oder einfach ein wenig Zeit mit.",
    "short": false
  },
  {
    "id": "text-expansion-034",
    "occasion": "genesung",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Ein Telefonat darf kurz sein",
    "text": "Hallo {name},\n\nwenn dir nach einem Gespräch ist, rufe ich dich gern an. Es darf auch nur fünf Minuten dauern. Du musst nicht unterhaltsam sein und kannst jederzeit sagen, dass du wieder Ruhe brauchst. Wir richten uns danach, was dir an diesem Tag möglich ist.\n\nHerzliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion-035",
    "occasion": "genesung",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Hilfe beim Versorgen der Pflanzen",
    "text": "Liebe Grüße, {name}. Während du dich erholst, kann ich nach Absprache deine Pflanzen versorgen. Sag mir gern, ob das eine Hilfe wäre und worauf ich achten soll. Wenn du das schon anders geregelt hast, freue ich mich einfach, dass du Unterstützung hast.",
    "short": false
  },
  {
    "id": "text-expansion-036",
    "occasion": "genesung",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Danke für die Genesungswünsche",
    "text": "Guten Tag {name},\n\nfür Ihre Genesungswünsche danke ich Ihnen herzlich. Ihr Gruß hat mich gefreut. Ich brauche noch etwas Ruhe und melde mich wieder, sobald es für mich passt. Bitte haben Sie Verständnis, dass ich derzeit nicht jede Nachricht einzeln beantworten kann.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion-037",
    "occasion": "einladung",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Um einen Gesprächstermin bitten",
    "text": "Guten Tag {name},\n\nich möchte mit Ihnen über {anlass} sprechen und bitte um einen Termin. Bitte teilen Sie mir mit, welche Zeiten Sie anbieten können und ob ich Unterlagen mitbringen soll. Sie können mir zunächst schriftlich antworten.\n\nVielen Dank und freundliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion-038",
    "occasion": "einladung",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Einen vereinbarten Termin absagen",
    "text": "Guten Tag {name},\n\nleider kann ich den vereinbarten Termin zu {anlass} nicht wahrnehmen. Ich bitte Sie, ihn abzusagen und mir den Eingang dieser Nachricht kurz zu bestätigen. Wegen eines neuen Termins melde ich mich gesondert.\n\nVielen Dank für Ihr Verständnis.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion-039",
    "occasion": "einladung",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Um einen Ersatztermin bitten",
    "text": "Guten Tag {name},\n\nder bisherige Termin zu {anlass} passt mir leider nicht mehr. Ich bitte um einen anderen Termin. Bitte nennen Sie mir nach Möglichkeit zwei Vorschläge. Sobald wir uns geeinigt haben, bestätige ich Ihnen den neuen Zeitpunkt.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion-040",
    "occasion": "einladung",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Teilnahme verbindlich bestätigen",
    "text": "Guten Tag {name},\n\nvielen Dank für Ihre Einladung zu {anlass}. Ich nehme gern teil und bestätige hiermit meine Teilnahme. Bitte informieren Sie mich, falls sich Zeit oder Ort ändern. Ich freue mich auf die Begegnung.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion-041",
    "occasion": "einladung",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Eine Einladung freundlich ablehnen",
    "text": "Guten Tag {name},\n\nherzlichen Dank für die Einladung zu {anlass}. Leider kann ich diesmal nicht teilnehmen. Ich wünsche Ihnen und allen Gästen eine gelungene Veranstaltung und freue mich, wenn sich bei anderer Gelegenheit ein Treffen ergibt.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion-042",
    "occasion": "einladung",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Zugänglichkeit vor einem Besuch erfragen",
    "text": "Guten Tag {name},\n\nich würde gern an {anlass} teilnehmen. Vor meiner Zusage möchte ich klären, ob der Zugang ohne Stufen möglich ist und ob vor Ort eine geeignete Toilette vorhanden ist. Über eine kurze Beschreibung würde ich mich freuen.\n\nVielen Dank und freundliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion-043",
    "occasion": "einladung",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Kaffee ohne Bewirtungsaufwand",
    "text": "Hallo {name},\n\nmagst du zu einem Kaffee vorbeikommen? Du musst weder Kuchen mitbringen noch dich besonders vorbereiten. Ich möchte einfach hören, wie es dir geht. Den genauen Tag und die Uhrzeit stimmen wir noch miteinander ab.\n\nEin lieber Gruß",
    "short": false
  },
  {
    "id": "text-expansion-044",
    "occasion": "einladung",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Treffen mit einer Begleitperson",
    "text": "Hallo {name}, zu {anlass} bist du herzlich eingeladen. Wenn du dich mit einer Begleitperson wohler fühlst, bring sie gern mit. Bitte gib mir vorab kurz Bescheid, damit ich einen weiteren Platz einplanen kann. Zeitpunkt und Treffpunkt vereinbaren wir noch.",
    "short": false
  },
  {
    "id": "text-expansion-045",
    "occasion": "dank",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Den Erhalt von Unterlagen bestätigen",
    "text": "Guten Tag {name},\n\nvielen Dank für die zugesandten Unterlagen. Ich bestätige Ihnen, dass sie bei mir eingegangen sind. Ich werde sie in Ruhe durchsehen und melde mich, falls dazu noch Fragen entstehen. Diese Nachricht bestätigt nur den Empfang, nicht meine Zustimmung zum Inhalt.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion-046",
    "occasion": "dank",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Fehlende Anlage nachfragen",
    "text": "Guten Tag {name},\n\nvielen Dank für Ihr Schreiben. Die darin angekündigte Anlage lag mir leider nicht bei. Bitte senden Sie mir die fehlende Unterlage noch zu. Falls sie getrennt verschickt wurde, genügt mir ein kurzer Hinweis.\n\nVielen Dank für Ihre Unterstützung.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion-047",
    "occasion": "dank",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Eine unklare Angabe erläutern lassen",
    "text": "Guten Tag {name},\n\nvielen Dank für Ihre Nachricht zu {anlass}. Eine Angabe darin habe ich noch nicht verstanden. Bitte erklären Sie mir den betreffenden Punkt noch einmal in einfachen Worten. Gern möchte ich erst nach dieser Klärung über das weitere Vorgehen entscheiden.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion-048",
    "occasion": "dank",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Neue Anschrift mitteilen",
    "text": "Guten Tag {name},\n\nbitte verwenden Sie für künftige Schreiben meine neue Anschrift. Ich ergänze sie unter diesem Absatz, bevor ich den Brief absende. Bitte bestätigen Sie mir kurz, dass die Änderung übernommen wurde.\n\nVielen Dank für Ihre Unterstützung.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion-049",
    "occasion": "dank",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Eine schriftliche Antwort erbitten",
    "text": "Guten Tag {name},\n\nvielen Dank für das Gespräch über {anlass}. Damit ich die besprochenen Punkte in Ruhe nachlesen kann, bitte ich Sie um eine kurze schriftliche Zusammenfassung. Bitte nennen Sie auch die nächsten Schritte und gegebenenfalls noch benötigte Unterlagen.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion-050",
    "occasion": "dank",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Nach dem Bearbeitungsstand fragen",
    "text": "Guten Tag {name},\n\nich möchte mich nach dem Stand meiner Anfrage zu {anlass} erkundigen. Bitte teilen Sie mir mit, ob Ihnen alle nötigen Angaben vorliegen und wann ich ungefähr mit einer Antwort rechnen kann.\n\nVielen Dank für Ihre Rückmeldung.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion-051",
    "occasion": "dank",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Danke für die Fahrt",
    "text": "Danke, {name}, dass du mich gefahren hast. Dadurch konnte ich den Termin ohne die zusätzliche Sorge um den Weg wahrnehmen. Besonders angenehm war, dass du mir Zeit gelassen hast und ich mich nicht beeilen musste.",
    "short": false
  },
  {
    "id": "text-expansion-052",
    "occasion": "dank",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Danke für eine verständliche Erklärung",
    "text": "Danke für deine geduldige Erklärung, {name}. Du hast mich selbst ausprobieren lassen und meine Fragen ernst genommen. Jetzt traue ich mir den nächsten Versuch allein zu. Es war hilfreich, dass ich nicht alles beim ersten Mal verstehen musste.",
    "short": false
  },
  {
    "id": "text-expansion-053",
    "occasion": "glueckwuensche",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Zum Beginn des Ruhestands",
    "text": "Guten Tag {name},\n\nzum Beginn Ihres Ruhestands gratulieren wir Ihnen herzlich. Für die gemeinsame Arbeit und Ihre Unterstützung danken wir Ihnen. Wir wünschen Ihnen Zeit für eigene Vorhaben und einen Übergang in den neuen Alltag, der Ihren Wünschen entspricht.\n\nMit den besten Grüßen",
    "short": false
  },
  {
    "id": "text-expansion-054",
    "occasion": "glueckwuensche",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Zum neuen Zuhause",
    "text": "Alles Gute für dein neues Zuhause, {name}! Ich wünsche dir, dass die fremden Wege bald vertraut werden und du einen Lieblingsplatz findest. Die Kartons müssen nicht alle auf einmal verschwinden. Wenn du Hilfe beim Auspacken möchtest, sag gern Bescheid.",
    "short": false
  },
  {
    "id": "text-expansion-055",
    "occasion": "jubilaeum",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Zum Hochzeitstag nach vielen Jahren",
    "text": "Zu eurem Hochzeitstag gratuliere ich euch herzlich, {name}. Ihr habt viele gewöhnliche und besondere Tage miteinander geteilt. Ich wünsche euch weiter Freude an euren Gemeinsamkeiten und genügend Raum für die eigenen Interessen. Feiert diesen Tag so, wie es euch beiden gefällt.",
    "short": false
  },
  {
    "id": "text-expansion-056",
    "occasion": "mutmachen",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Vor dem ersten Computerkurs",
    "text": "Viel Freude beim ersten Computerkurs, {name}! Du musst nicht schneller sein als die anderen. Frag nach, wenn ein Schritt zu rasch geht, und lass dir Zeit zum Ausprobieren. Danach höre ich gern, was für dich neu oder nützlich war.",
    "short": false
  },
  {
    "id": "text-expansion-057",
    "occasion": "trost",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Wenn eine Reise ausfällt",
    "text": "Wie schade, dass deine Reise ausfällt, {name}. Du hattest dich darauf gefreut, und diese Enttäuschung muss nicht sofort einer neuen Idee weichen. Wenn dir später nach einem kleinen Ersatz-Ausflug ist, plane ich gern etwas mit dir.",
    "short": false
  },
  {
    "id": "text-expansion-058",
    "occasion": "weihnachten",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Weihnachtsgruß an eine helfende Stelle",
    "text": "Guten Tag {name},\n\nzum Weihnachtsfest möchte ich Ihnen für Ihre Unterstützung im vergangenen Jahr danken. Ihre verlässlichen Antworten haben mir vieles erleichtert. Ich wünsche Ihnen und Ihrem Team angenehme Feiertage und Zeit zum Erholen.\n\nMit herzlichen Weihnachtsgrüßen",
    "short": false
  },
  {
    "id": "text-expansion-059",
    "occasion": "trauer",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Nicht bei der Trauerfeier dabei sein",
    "text": "Hallo {name},\n\nleider kann ich nicht zur Trauerfeier kommen. Ich denke an diesem Tag an dich und möchte dir mein Mitgefühl aussprechen. Wenn du danach erzählen möchtest, nehme ich mir gern Zeit. Du brauchst mir aber keinen Bericht über den Tag zu geben.\n\nIn Verbundenheit",
    "short": false
  },
  {
    "id": "text-expansion-060",
    "occasion": "ostern",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Ostergruß mit kleinem Ausflug",
    "text": "Frohe Ostern, {name}! Wenn du Lust hast, suchen wir nach den Feiertagen bei einem kleinen Spaziergang die ersten Blüten. Es muss keine lange Strecke sein. Bis dahin wünsche ich dir gemütliche Tage und schicke dir einen fröhlichen Frühlingsgruß.",
    "short": false
  }
]);


// Additive original templates; baseline exports and records remain unchanged.
occasions.push(...[
  {
    "id": "einzug",
    "label": "Einzug"
  },
  {
    "id": "abschied",
    "label": "Abschied"
  },
  {
    "id": "entschuldigung",
    "label": "Entschuldigung"
  },
  {
    "id": "alltagsbriefe",
    "label": "Alltagsbriefe"
  }
]);
templates.push(...[
  {
    "id": "text-expansion2-001",
    "occasion": "einzug",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Willkommen im Haus",
    "text": "Willkommen im Haus, {name}! Wenn du eine Frage zur Müllabfuhr oder zum Fahrradkeller hast, klopf gern bei mir. Ich wünsche dir einen freundlichen Anfang in unserer Nachbarschaft.",
    "short": true
  },
  {
    "id": "text-expansion2-002",
    "occasion": "einzug",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Den ersten Abend erleichtern",
    "text": "Hallo {name},\n\nfür den Umzugstag biete ich dir gern eine einfache Mahlzeit an. Dann brauchst du zwischen den Kisten nicht auch noch zu kochen. Sag mir vorher, was du essen möchtest und wann es ungefähr passt. Ich bringe es vorbei, ohne mich zum Besuch einzuladen.\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion2-003",
    "occasion": "einzug",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Sich nebenan vorstellen",
    "text": "Guten Tag {name},\n\nich bin neu eingezogen und möchte mich Ihnen kurz als Ihre neue Nachbarin vorstellen. Ich freue mich auf ein gutes Miteinander. Falls es beim Einräumen einmal etwas lauter wird, bitte ich um Nachsicht. Sprechen Sie mich gern an, wenn etwas stört.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion2-004",
    "occasion": "einzug",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Für den kleinen Balkon",
    "text": "Zum Einzug, {name}, würde ich dir gern eine Pflanze für deinen Balkon schenken. Such sie bitte selbst aus, damit sie zum Platz und zu deinen Vorlieben passt. Wir können zusammen zur Gärtnerei fahren.",
    "short": false
  },
  {
    "id": "text-expansion2-005",
    "occasion": "einzug",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Die neue Umgebung kennenlernen",
    "text": "Hallo {name},\n\nhast du Lust, mit mir die Wege in deinem neuen Viertel auszuprobieren? Wir könnten schauen, wo der nächste Briefkasten und eine gute Bäckerei sind. Du bestimmst, wie weit wir gehen. Wenn du erst einmal ankommen möchtest, hat der Rundgang Zeit.\n\nEin lieber Gruß",
    "short": false
  },
  {
    "id": "text-expansion2-006",
    "occasion": "einzug",
    "tone": "foermlich",
    "format": "Karte",
    "title": "Willkommen in der Wohnanlage",
    "text": "Guten Tag {name}, herzlich willkommen in unserer Wohnanlage. Wenn Sie möchten, zeige ich Ihnen die Gemeinschaftsräume. Wir können einen Zeitpunkt vereinbaren, sobald Sie sich eingerichtet haben.",
    "short": false
  },
  {
    "id": "text-expansion2-007",
    "occasion": "einzug",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Nach dem kleiner werdenden Haushalt",
    "text": "Alles Gute zum Einzug, {name}. In einer kleineren Wohnung braucht manches einen neuen Platz. Wenn du Gesellschaft beim Einräumen möchtest, komme ich gern dazu. Du entscheidest, was wohin gehört.",
    "short": false
  },
  {
    "id": "text-expansion2-008",
    "occasion": "einzug",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Ein Gruß ohne Besuchstermin",
    "text": "Einen lieben Gruß zum Einzug, {name}! Diese Karte braucht weder einen gedeckten Tisch noch einen Besichtigungstermin. Richte dich erst einmal in Ruhe ein.",
    "short": true
  },
  {
    "id": "text-expansion2-009",
    "occasion": "abschied",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Abschied vom Lesekreis",
    "text": "Hallo {name},\n\nich werde künftig nicht mehr am Lesekreis teilnehmen. Deshalb möchte ich mich bei dir und der Runde verabschieden. Ich wünsche euch weiter anregende Bücher und Gespräche. Falls sich irgendwann ein offener Leseabend ergibt, freue ich mich über einen Hinweis.\n\nHerzliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion2-010",
    "occasion": "abschied",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Eine Kursleitung verabschieden",
    "text": "Guten Tag {name},\n\nzum Ende Ihrer Tätigkeit als Kursleitung wünsche ich Ihnen alles Gute. Für die Vorbereitung der Stunden und Ihre Zeit danke ich Ihnen herzlich. Ich hoffe, dass Ihr nächstes Vorhaben Ihnen Freude macht und dass auch freie Nachmittage darin Platz haben.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion2-011",
    "occasion": "abschied",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Wenn die Nachbarin fortzieht",
    "text": "Für deinen Umzug wünsche ich dir alles Gute, {name}. Unsere Türen liegen bald nicht mehr nebeneinander. Wenn du möchtest, tauschen wir vor deinem Abschied noch unsere Postanschriften aus.",
    "short": false
  },
  {
    "id": "text-expansion2-012",
    "occasion": "abschied",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Aus einer festen Verabredung aussteigen",
    "text": "Hallo {name},\n\nich möchte unsere regelmäßige Verabredung vorerst beenden. Mir wird der feste Rhythmus zu viel. Das liegt nicht an einem einzelnen Treffen. Ich sage es dir lieber offen, statt immer wieder kurzfristig abzusagen. Vielleicht finden wir später eine lockerere Form des Kontakts.\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion2-013",
    "occasion": "abschied",
    "tone": "foermlich",
    "format": "Karte",
    "title": "Abschied von der Hausgemeinschaft",
    "text": "Guten Tag {name}, ich ziehe aus dem Haus aus und möchte mich von Ihnen verabschieden. Für das Zusammenleben wünsche ich Ihnen weiterhin ein gutes Miteinander. Alles Gute für Sie und Ihre Familie.",
    "short": false
  },
  {
    "id": "text-expansion2-014",
    "occasion": "abschied",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Vor einer längeren Reise",
    "text": "Eine gute Reise, {name}! Du musst mir unterwegs keine regelmäßigen Berichte schicken. Wenn dir nach einer Karte ist, freue ich mich. Sonst erzählst du mir nach deiner Rückkehr, was du teilen möchtest.",
    "short": false
  },
  {
    "id": "text-expansion2-015",
    "occasion": "abschied",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Ein Ehrenamt abgeben",
    "text": "Zum Abschied aus deinem Ehrenamt wünsche ich dir freie Zeit, {name}, die du nach deinen eigenen Vorstellungen nutzen kannst. Du brauchst nicht gleich die nächste Aufgabe zu übernehmen.",
    "short": false
  },
  {
    "id": "text-expansion2-016",
    "occasion": "abschied",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Einen Besuchsdienst verabschieden",
    "text": "Guten Tag {name},\n\nSie beenden Ihren Besuchsdienst, und ich möchte Ihnen für die dafür eingesetzte Zeit danken. Für die Zukunft wünsche ich Ihnen alles Gute. Ein weiterer Kontakt soll keine Verpflichtung für Sie sein. Bitte nehmen Sie diesen Brief als herzlichen Abschiedsgruß.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion2-017",
    "occasion": "entschuldigung",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Ein geliehenes Buch zu spät zurückgeben",
    "text": "Entschuldige bitte, {name}, dass ich dein Buch noch nicht zurückgegeben habe. Ich habe es länger behalten als abgesprochen. Wann kann ich es dir bringen? Ich richte mich nach dir.",
    "short": true
  },
  {
    "id": "text-expansion2-018",
    "occasion": "entschuldigung",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Eine versehentlich falsche Nachricht",
    "text": "Guten Tag {name},\n\nmeine vorige Nachricht war nicht für Sie bestimmt. Bitte entschuldigen Sie das Versehen. Sie brauchen auf ihren Inhalt nicht zu reagieren. Ich werde künftig vor dem Absenden genauer auf die Empfängerangabe achten.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion2-019",
    "occasion": "entschuldigung",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Im Gespräch unterbrochen",
    "text": "Hallo {name},\n\nich habe dich in unserem Gespräch mehrfach unterbrochen. Das war unhöflich, und es tut mir leid. Ich möchte dir nicht nachträglich erklären, was du angeblich gemeint hast. Wenn du das Gespräch fortsetzen möchtest, will ich erst einmal zuhören und dich ausreden lassen.\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion2-020",
    "occasion": "entschuldigung",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Einen Namen verwechselt",
    "text": "Bitte entschuldige, {name}, dass ich dich mit dem falschen Namen angesprochen habe. Das war mein Versehen. Ich wollte es nicht einfach übergehen und möchte mich bei dir dafür entschuldigen.",
    "short": false
  },
  {
    "id": "text-expansion2-021",
    "occasion": "entschuldigung",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Für Lärm am Abend entschuldigen",
    "text": "Guten Tag {name},\n\nbeim Möbelrücken war ich gestern Abend zu laut. Es tut mir leid, dass ich damit Ihre Ruhe gestört habe. Die restlichen Arbeiten werde ich tagsüber erledigen. Wenn dafür noch ein größerer Aufwand nötig ist, gebe ich Ihnen vorher Bescheid.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion2-022",
    "occasion": "entschuldigung",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Eine vertrauliche Sache weitererzählt",
    "text": "Hallo {name},\n\nich habe etwas weitererzählt, das du mir im Vertrauen gesagt hattest. Das hätte ich nicht tun dürfen. Es tut mir leid. Ich werde es nicht weiter verbreiten. Ich verstehe, wenn du Abstand möchtest, und erwarte nicht, dass mit dieser Entschuldigung alles erledigt ist.\n\nEin aufrichtiger Gruß",
    "short": false
  },
  {
    "id": "text-expansion2-023",
    "occasion": "entschuldigung",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Eine Verabredung vergessen",
    "text": "Es tut mir leid, {name}, dass ich unsere Verabredung vergessen und dich habe warten lassen. Das war ärgerlich für dich. Einen neuen Termin möchte ich dir nur anbieten, wenn du das noch möchtest.",
    "short": false
  },
  {
    "id": "text-expansion2-024",
    "occasion": "entschuldigung",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Eine Nachricht schroff formuliert",
    "text": "Guten Tag {name},\n\nmeine letzte Nachricht war unnötig schroff formuliert. Dafür bitte ich Sie um Entschuldigung. Mein Anliegen hätte ich ruhig und sachlich vorbringen können. Wenn Sie einverstanden sind, möchte ich unser Gespräch in diesem Ton fortsetzen.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion2-025",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Eine Papierrechnung erbitten",
    "text": "Guten Tag {name},\n\nbitte senden Sie mir die Rechnung nach Möglichkeit auch auf Papier. So kann ich sie in Ruhe lesen und zu meinen Unterlagen nehmen. Falls dafür Kosten entstehen, informieren Sie mich bitte vorab.\n\nVielen Dank und freundliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion2-026",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Große Schrift anfragen",
    "text": "Guten Tag {name},\n\nich möchte Ihr Veranstaltungsprogramm gern selbst lesen. Gibt es eine Ausgabe in größerer Schrift? Bitte teilen Sie mir mit, ob Sie mir eine solche Fassung zusenden oder zur Abholung bereitlegen können.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion2-027",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Einen Handwerkerbesuch eingrenzen",
    "text": "Guten Tag {name},\n\nfür den angekündigten Handwerkerbesuch bitte ich um ein möglichst genaues Zeitfenster. Ich kann nicht den ganzen Tag zu Hause warten. Falls sich die Ankunft deutlich verschiebt, wäre ein kurzer Anruf hilfreich.\n\nVielen Dank und freundliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion2-028",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Eine Reparatur vorab besprechen",
    "text": "Guten Tag {name},\n\nbevor Sie mit der Reparatur beginnen, möchte ich wissen, welche Arbeiten vorgesehen sind und mit welchen Kosten ungefähr zu rechnen ist. Bitte sprechen Sie zusätzliche Arbeiten zuerst mit mir ab.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion2-029",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Nach einem Fundstück fragen",
    "text": "Guten Tag {name},\n\nich vermisse meinen Schal und möchte fragen, ob er bei Ihnen abgegeben wurde. Er ist dunkelblau und hat helle Fransen. Falls ein passendes Fundstück vorliegt, teilen Sie mir bitte mit, wann ich zur Abholung kommen kann.\n\nVielen Dank und freundliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion2-030",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Längere Ausleihe anfragen",
    "text": "Guten Tag {name},\n\nich möchte die ausgeliehenen Bücher gern etwas länger behalten. Können Sie bitte prüfen, ob eine Verlängerung möglich ist? Falls eines der Bücher bereits vorgemerkt ist, geben Sie mir bitte Bescheid.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion2-031",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Eine Sitzgelegenheit erfragen",
    "text": "Guten Tag {name},\n\nich interessiere mich für Ihre Führung. Gibt es unterwegs Sitzgelegenheiten, und sind kurze Pausen vorgesehen? Mit diesen Angaben kann ich besser einschätzen, ob ich teilnehmen möchte.\n\nVielen Dank und freundliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion2-032",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Einen Abholauftrag begrenzen",
    "text": "Guten Tag {name},\n\nbitte legen Sie die bestellte Ware zur Abholung bereit. Sollte ein Artikel fehlen, möchte ich keinen Ersatz ohne vorherige Rückfrage. Informieren Sie mich bitte, sobald die Bestellung abholbereit ist.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion2-033",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Eine Fahrgemeinschaft anfragen",
    "text": "Hallo {name}, fährst du auch zum nächsten Vereinstreffen? Wenn es für dich passt, würde ich gern mitfahren und mich an den Fahrtkosten beteiligen. Falls nicht, kümmere ich mich um einen anderen Weg.",
    "short": false
  },
  {
    "id": "text-expansion2-034",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Eine Leihgabe anbieten",
    "text": "Hallo {name},\n\nwenn du für deinen Besuch zusätzliche Stühle brauchst, kannst du dir welche bei mir leihen. Wir sprechen vorher ab, wie viele es sein sollen und wie sie zu dir kommen. Bitte sag auch, wann du sie ungefähr zurückbringen kannst.\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion2-035",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Bei einer unleserlichen Kopie nachfragen",
    "text": "Guten Tag {name},\n\neinige Stellen der zugesandten Kopie kann ich leider nicht entziffern. Bitte senden Sie mir eine besser lesbare Fassung. Ich möchte vermeiden, einzelne Angaben falsch zu verstehen.\n\nVielen Dank und freundliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion2-036",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Einen Gegenstand zur Abholung anbieten",
    "text": "Guten Tag {name},\n\nich möchte einen gut erhaltenen Tisch abgeben. Können Sie mir sagen, ob Ihre Einrichtung zurzeit einen solchen Tisch benötigt und ob eine Abholung möglich wäre? Bei Interesse schicke ich Ihnen zunächst Maße und ein Foto.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion2-037",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Um Ruhe am Telefon bitten",
    "text": "Hallo {name},\n\nbitte ruf mich möglichst nicht spät am Abend an. Dann möchte ich zur Ruhe kommen. Tagsüber können wir gern miteinander sprechen. Wenn ich nicht abnehme, hinterlasse bitte eine kurze Nachricht, damit ich zurückrufen kann.\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion2-038",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Telefonnummer nicht an die Gruppe weitergeben",
    "text": "Guten Tag {name},\n\nbitte geben Sie meine Telefonnummer nicht ohne Rücksprache an die ganze Gruppe weiter. Für organisatorische Nachrichten können Sie mich weiterhin direkt erreichen. Falls andere Teilnehmende Kontakt wünschen, fragen Sie mich bitte zunächst.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion2-039",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Eine Pause im Kurs erfragen",
    "text": "Guten Tag {name},\n\nich möchte für einige Wochen mit dem Kurs aussetzen. Ist es möglich, danach in dieselbe Gruppe zurückzukehren? Bitte teilen Sie mir auch mit, wie eine solche Pause organisatorisch geregelt wird und welche Kosten weiterlaufen.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion2-040",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Einen gemeinsamen Einkauf planen",
    "text": "Hallo {name}, möchtest du beim nächsten Einkauf mitkommen? Wir könnten vorher überlegen, welche Läden wir brauchen, und unterwegs eine Pause einplanen. Den Tag stimmen wir so ab, dass niemand in Eile ist.",
    "short": false
  },
  {
    "id": "text-expansion2-041",
    "occasion": "geburtstag",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Geburtstagsgruß an einen Zwilling",
    "text": "Alles Liebe zum Geburtstag, {name}! Heute gilt dieser Gruß ganz dir, auch wenn du deinen Geburtstag mit einem anderen Menschen teilst. Ich wünsche dir Zeit für etwas, das du selbst gern tun möchtest.",
    "short": false
  },
  {
    "id": "text-expansion2-042",
    "occasion": "geburtstag",
    "tone": "foermlich",
    "format": "Karte",
    "title": "Ein schlichter förmlicher Kartengruß",
    "text": "Guten Tag {name}, zu Ihrem Geburtstag gratuliere ich Ihnen herzlich. Für das neue Lebensjahr wünsche ich Ihnen Wohlergehen und schöne Begegnungen. Genießen Sie Ihren Tag.",
    "short": true
  },
  {
    "id": "text-expansion2-043",
    "occasion": "geburtstag",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Ein selbst gewähltes Geschenk",
    "text": "Hallo {name},\n\nalles Liebe zu deinem Geburtstag! Statt etwas auszusuchen, das vielleicht nur im Schrank steht, möchte ich dich gern in eine Buchhandlung einladen. Du suchst dir ein Buch aus, ich schenke es dir. Wenn du lieber etwas anderes möchtest, sag es mir ruhig.\n\nHerzliche Geburtstagsgrüße",
    "short": false
  },
  {
    "id": "text-expansion2-044",
    "occasion": "geburtstag",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Geburtstag nach einem Verlust",
    "text": "Hallo {name},\n\nich möchte dir zum Geburtstag gratulieren und weiß zugleich, dass dir gerade ein Mensch sehr fehlt. Mein Gruß soll keine fröhliche Antwort verlangen. Wenn du den Tag nicht allein verbringen möchtest, biete ich dir gern meine Gesellschaft an.\n\nIn herzlicher Verbundenheit",
    "short": false
  },
  {
    "id": "text-expansion2-045",
    "occasion": "geburtstag",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Geburtstagsgruß ohne Geschenkpflicht",
    "text": "Herzlichen Glückwunsch, {name}! Ich schicke dir heute nur eine Karte, ohne ein Geschenk beizulegen. Mein Gruß soll dir sagen, dass ich an dich denke. Du brauchst dich dafür nicht zu revanchieren.",
    "short": false
  },
  {
    "id": "text-expansion2-046",
    "occasion": "geburtstag",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Eine Geburtstagsfeier absagen",
    "text": "Hallo {name},\n\nzu deinem Geburtstag wünsche ich dir von Herzen alles Gute. Zu deiner Feier kann ich leider nicht kommen. Bitte plane ohne mich und halte keinen Platz frei. Ich hoffe, du verbringst einen schönen Tag mit deinen Gästen.\n\nLiebe Geburtstagsgrüße",
    "short": false
  },
  {
    "id": "text-expansion2-047",
    "occasion": "geburtstag",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Zum achtzigsten Geburtstag",
    "text": "Zum achtzigsten Geburtstag gratuliere ich dir herzlich, {name}! Heute gehört der gute Platz am Tisch dir. Ich wünsche dir einen Tag mit nettem Besuch und genügend Ruhe dazwischen.",
    "short": true
  },
  {
    "id": "text-expansion2-048",
    "occasion": "geburtstag",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Zum Geburtstag etwas zusammen pflanzen",
    "text": "Alles Liebe zum Geburtstag, {name}! Wenn du magst, schenke ich dir einen Nachmittag zum gemeinsamen Bepflanzen eines Topfes. Was darin wachsen soll, suchst du aus. Wir finden dafür einen passenden Tag.",
    "short": false
  },
  {
    "id": "text-expansion2-049",
    "occasion": "trauer",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Mitgefühl für einen wenig bekannten Menschen",
    "text": "Guten Tag {name},\n\nwir kennen einander nur flüchtig. Dennoch möchte ich Ihnen nach Ihrem Verlust meine Anteilnahme aussprechen. Ich werde nicht nach Einzelheiten fragen. Dieser Brief soll Ihnen einfach einen stillen Gruß überbringen.\n\nMit aufrichtigem Mitgefühl",
    "short": false
  },
  {
    "id": "text-expansion2-050",
    "occasion": "trauer",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Wenn das Verhältnis schwierig war",
    "text": "Hallo {name},\n\nnach dem Tod eines Menschen sind die Gefühle nicht immer eindeutig. Ich möchte dir nicht sagen, was du jetzt empfinden solltest. Wenn du reden möchtest, höre ich dir zu, auch wenn dein Verhältnis zu diesem Menschen schwierig war. Du brauchst es mir nicht zu erklären oder zu rechtfertigen.\n\nEin stiller Gruß",
    "short": false
  },
  {
    "id": "text-expansion2-051",
    "occasion": "trauer",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Am Geburtstag eines verstorbenen Menschen",
    "text": "Heute ist der Geburtstag des Menschen, den du vermisst, {name}. Ich denke an dich. Wenn du an diesem Tag etwas unternehmen möchtest, begleite ich dich gern. Vielleicht möchtest du ihn auch für dich verbringen.",
    "short": false
  },
  {
    "id": "text-expansion2-052",
    "occasion": "trauer",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Bei einem Friedhofsbesuch begleiten",
    "text": "Hallo {name},\n\nwenn du nicht allein zum Friedhof gehen möchtest, komme ich gern mit. Wir können einen Tag vereinbaren und uns dort so viel Zeit nehmen, wie du möchtest. Wenn du lieber allein gehst, brauchst du mir keinen Grund dafür zu nennen.\n\nIn Verbundenheit",
    "short": false
  },
  {
    "id": "text-expansion2-053",
    "occasion": "trauer",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Nicht nach der Todesursache fragen",
    "text": "Mein herzliches Mitgefühl, {name}. Du brauchst mir nicht zu erzählen, woran der Mensch gestorben ist, den du verloren hast. Ich möchte dir Nähe anbieten, ohne eine Auskunft zu erwarten.",
    "short": false
  },
  {
    "id": "text-expansion2-054",
    "occasion": "trauer",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Für Blumen zur Trauerfeier danken",
    "text": "Guten Tag {name},\n\nfür die Blumen zur Trauerfeier danke ich Ihnen herzlich. Sie waren ein freundliches Zeichen Ihrer Anteilnahme. Bitte haben Sie Verständnis, dass ich mich erst jetzt bei Ihnen melde.\n\nMit stillem Dank",
    "short": false
  },
  {
    "id": "text-expansion2-055",
    "occasion": "trauer",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Beim Sichten von Erinnerungsfotos helfen",
    "text": "Hallo {name},\n\nfalls du irgendwann Bilder des Menschen sammeln möchtest, den du verloren hast, helfe ich dir gern beim Sichten. Ich werde nichts aussuchen oder weitergeben, ohne dich zu fragen. Es muss jetzt nichts entschieden werden. Du kannst auch später auf das Angebot zurückkommen.\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion2-056",
    "occasion": "trauer",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Ein kurzer Gruß ohne Frage",
    "text": "Ich denke an dich, {name}, und schicke dir mein Mitgefühl. Diesmal steht keine Frage am Ende meines Grußes. Du brauchst heute nichts zu beantworten.",
    "short": true
  },
  {
    "id": "text-expansion2-057",
    "occasion": "genesung",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Ein Gruß in die Reha",
    "text": "Guten Tag {name},\n\nich sende Ihnen herzliche Grüße in die Reha. Ich wünsche Ihnen aufmerksame Begleitung und Zeiten, in denen Sie sich von den Terminen erholen können. Über Ihre Fortschritte brauchen Sie mir keinen Bericht zu geben.\n\nMit guten Wünschen",
    "short": false
  },
  {
    "id": "text-expansion2-058",
    "occasion": "genesung",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Lektüre nach Wunsch anbieten",
    "text": "Hallo {name}, wenn du etwas zum Lesen möchtest, bringe ich dir gern eine Zeitschrift oder ein Buch. Sag mir einfach, wonach dir ist. Falls Lesen gerade anstrengend ist, bleibt es bei einem lieben Gruß.",
    "short": false
  },
  {
    "id": "text-expansion2-059",
    "occasion": "genesung",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Nach einem abgesagten Besuch",
    "text": "Hallo {name},\n\ndu hast unseren Besuch abgesagt, und ich möchte dir sagen: Du brauchst dich dafür nicht zu entschuldigen. Wir haben keine neue Verabredung, die du einhalten musst. Wenn dir wieder nach Gesellschaft ist, können wir in Ruhe überlegen, was dann passt.\n\nAlles Gute für deine Erholung",
    "short": false
  },
  {
    "id": "text-expansion2-060",
    "occasion": "genesung",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Eine Karte statt Blumen",
    "text": "Einen herzlichen Genesungsgruß, {name}! Ich schicke dir lieber eine Karte statt Blumen, um die du dich kümmern müsstest. Ich wünsche dir einen möglichst angenehmen Tag und gute Unterstützung.",
    "short": false
  }
]);

// Weitere eigene Originaltexte; bestehende Objekte bleiben unverändert.
occasions.push(...[
  {
    "id": "alltagsgruesse",
    "label": "Alltagsgrüße"
  }
]);
templates.push(...[
  {
    "id": "text-expansion3-001",
    "occasion": "einladung",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Fotos gemeinsam beschriften",
    "text": "Hallo {name},\n\nich möchte meine alten Fotos beschriften, solange mir die Namen noch einfallen. Hast du Lust, mit mir ein paar Bilder anzusehen? Vielleicht erkennst du jemanden, bei dem ich nicht weiterweiß. Wir nehmen uns nur einen kleinen Stapel vor. Wann hättest du Zeit?\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion3-002",
    "occasion": "einladung",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Eine offene Handarbeitsrunde",
    "text": "Hallo {name}, möchtest du einmal zu unserer Handarbeitsrunde mitkommen? Du kannst etwas Eigenes mitbringen oder erst einmal zuschauen. Sag mir bei Interesse Bescheid, dann kläre ich den nächsten Termin und unseren Treffpunkt mit dir.",
    "short": false
  },
  {
    "id": "text-expansion3-003",
    "occasion": "einladung",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Zusammen ein vertrautes Gericht kochen",
    "text": "Hallo {name},\n\nich würde gern mit dir ein Gericht kochen, das du besonders magst. Du zeigst mir, wie du es zubereitest, und wir essen anschließend zusammen. Wir besprechen vorher die Zutaten und teilen die Arbeit so auf, wie es uns passt. Welcher Tag wäre dir recht?\n\nIch freue mich darauf",
    "short": false
  },
  {
    "id": "text-expansion3-004",
    "occasion": "einladung",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Ein Spiel erklären und ausprobieren",
    "text": "Hallo {name}, ich habe ein Gesellschaftsspiel, das ich gern mit dir ausprobieren würde. Die Regeln lesen wir gemeinsam; wir müssen sie nicht schon kennen. Magst du einen Nachmittag dafür aussuchen? Wir vereinbaren dann auch, bei wem wir spielen.",
    "short": false
  },
  {
    "id": "text-expansion3-005",
    "occasion": "einladung",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Eine Schnupperstunde gemeinsam besuchen",
    "text": "Guten Tag {name},\n\nich überlege, eine Schnupperstunde zu besuchen, und würde mich über Ihre Gesellschaft freuen. Bevor Sie zusagen, schicke ich Ihnen gern die Angaben zum Angebot, zum Termin und zu möglichen Kosten. Möchten Sie diese Informationen bekommen?\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion3-006",
    "occasion": "einladung",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Ernte zum Mitnehmen anbieten",
    "text": "Hallo {name}, in meinem Garten ist gerade mehr reif, als ich selbst verbrauchen kann. Wenn du etwas davon möchtest, lade ich dich zum Pflücken ein. Ruf vorher kurz an, dann besprechen wir, was noch da ist und wann du kommen kannst.",
    "short": false
  },
  {
    "id": "text-expansion3-007",
    "occasion": "einladung",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Ein Treffen zu zweit statt in großer Runde",
    "text": "Hallo {name},\n\nin einer großen Runde komme ich kaum dazu, mit dir zu sprechen. Ich würde dich deshalb gern einmal allein treffen. Wäre ein gemeinsamer Mittagstisch etwas für dich? Wir suchen zusammen einen Ort und einen Termin aus.\n\nHerzliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion3-008",
    "occasion": "einladung",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Eine kleine Vorlesezeit",
    "text": "Hallo {name}, magst du mit mir eine Vorlesezeit ausprobieren? Jede Person bringt etwas Kurzes mit, das sie selbst geschrieben hat. Wer lieber zuhört, kann das ebenso tun. Wenn dir die Idee gefällt, stimmen wir einen ersten Termin ab.",
    "short": false
  },
  {
    "id": "text-expansion3-009",
    "occasion": "einladung",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Gemeinsam etwas ausbessern",
    "text": "Hallo {name}, bei mir warten ein loser Knopf und ein kleiner Riss auf ihre Reparatur. Hast du auch etwas zum Ausbessern? Wir könnten uns mit Nähzeug an einen Tisch setzen und dabei erzählen. Sag mir, ob du Lust hast; dann suchen wir einen passenden Nachmittag.",
    "short": false
  },
  {
    "id": "text-expansion3-010",
    "occasion": "einladung",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Gäste um eine Rückmeldung bitten",
    "text": "Guten Tag {name},\n\nich plane gerade die Plätze für unser angekündigtes Treffen. Können Sie mir bitte mitteilen, ob Sie kommen werden? Auch wenn Sie noch unsicher sind, hilft mir ein kurzer Hinweis. Falls Ihnen die Einladung mit den genauen Angaben fehlt, sende ich sie Ihnen gern noch einmal.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion3-011",
    "occasion": "dank",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Danke fürs Blumengießen im Urlaub",
    "text": "Danke, {name}, dass du während meiner Abwesenheit die Blumen gegossen hast. Es war gut zu wissen, dass ich mich darum nicht kümmern musste. Wann kann ich den Schlüssel wieder bei dir abholen?",
    "short": false
  },
  {
    "id": "text-expansion3-012",
    "occasion": "dank",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Danke für ein selbst gemachtes Geschenk",
    "text": "Dein selbst gemachtes Geschenk hat mich sehr gefreut, {name}. Danke für die Zeit und die Arbeit, die du hineingesteckt hast. Ich wollte dir das noch einmal sagen, nachdem beim Auspacken so viel auf einmal los war.",
    "short": false
  },
  {
    "id": "text-expansion3-013",
    "occasion": "dank",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Nach dem Besuch mithelfen",
    "text": "Hallo {name},\n\ndanke, dass du nach unserem Treffen noch beim Aufräumen geblieben bist. Als die anderen gegangen waren, war ich schon ziemlich müde. Dass wir die Küche zusammen wieder in Ordnung gebracht haben, hat mir den Abend leichter gemacht.\n\nEin herzlicher Dank",
    "short": false
  },
  {
    "id": "text-expansion3-014",
    "occasion": "dank",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Danke für die ehrenamtliche Organisation",
    "text": "Guten Tag {name},\n\nfür die Organisation unseres Treffens möchte ich Ihnen danken. Zur Vorbereitung gehören viele Absprachen, die man beim Treffen kaum noch bemerkt. Ich weiß Ihre dafür eingesetzte freie Zeit zu schätzen.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion3-015",
    "occasion": "dank",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Danke für das ausgeliehene Werkzeug",
    "text": "Danke, {name}, dass ich dein Werkzeug ausleihen durfte. So musste ich für diese eine Arbeit nichts extra anschaffen. Ich möchte es dir wiederbringen. Wann passt es dir?",
    "short": true
  },
  {
    "id": "text-expansion3-016",
    "occasion": "dank",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Danke für eine ehrliche Absage",
    "text": "Hallo {name},\n\ndanke, dass du mir offen gesagt hast, dass du die Aufgabe nicht übernehmen kannst. So konnte ich mich rechtzeitig anders darum kümmern. Mir ist eine klare Antwort lieber als eine Zusage, die dir zu viel wird.\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion3-017",
    "occasion": "dank",
    "tone": "foermlich",
    "format": "Karte",
    "title": "Danke für das Nachsenden",
    "text": "Guten Tag {name}, vielen Dank, dass Sie mir die liegen gebliebenen Sachen nachgeschickt haben. Das hat mir einen zusätzlichen Weg erspart. Bitte teilen Sie mir mit, welche Portokosten ich Ihnen erstatten darf.",
    "short": false
  },
  {
    "id": "text-expansion3-018",
    "occasion": "dank",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Danke für Gesellschaft beim Warten",
    "text": "Danke, {name}, dass du mit mir gewartet hast. Wir wussten beide nicht, wie lange es dauern würde. Mit dir zu reden war angenehmer, als immer wieder auf die Uhr zu schauen.",
    "short": true
  },
  {
    "id": "text-expansion3-019",
    "occasion": "dank",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Danke für die Empfehlung ohne Druck",
    "text": "Danke für deinen Vorschlag, {name}. Du hast mir erklärt, warum dir das Angebot gefällt, und mir die Entscheidung überlassen. Ich sehe es mir in Ruhe an und sage dir danach, ob es auch etwas für mich ist.",
    "short": false
  },
  {
    "id": "text-expansion3-020",
    "occasion": "dank",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Eine lange gepflegte Gewohnheit würdigen",
    "text": "Hallo {name},\n\nich möchte dir für deine regelmäßigen Karten danken. Ich antworte nicht jedes Mal, freue mich aber über deine Nachrichten. Dass du auch an gewöhnlichen Tagen an mich denkst, bedeutet mir viel. Heute soll deshalb einmal ein Gruß von mir bei dir ankommen.\n\nHerzlichen Dank",
    "short": false
  },
  {
    "id": "text-expansion3-021",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Einen Treffpunkt genauer erfragen",
    "text": "Guten Tag {name},\n\nin der Ankündigung steht der Treffpunkt noch nicht genau. Können Sie mir bitte sagen, an welchem Eingang die Gruppe wartet? Eine Beschreibung mit einem gut erkennbaren Merkmal würde mir helfen, den richtigen Platz zu finden.\n\nVielen Dank und freundliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion3-022",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Eine Anmeldung ohne Internet erfragen",
    "text": "Guten Tag {name},\n\nich möchte mich zu Ihrem Angebot anmelden, kann dafür aber kein Internetformular nutzen. Ist die Anmeldung auch telefonisch, per Brief oder persönlich möglich? Bitte sagen Sie mir, welche Angaben Sie auf diesem Weg benötigen.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion3-023",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Ein Ersatzteil anhand eines Fotos anfragen",
    "text": "Guten Tag {name},\n\nich suche ein Ersatzteil und bin bei der Bezeichnung unsicher. Darf ich Ihnen ein Foto des Geräts und des gesuchten Teils schicken? Bitte teilen Sie mir mit, welche weiteren Angaben Sie brauchen, um das passende Teil zu bestimmen.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion3-024",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Nach der Dauer einer Veranstaltung fragen",
    "text": "Guten Tag {name},\n\nich möchte nach Ihrer Veranstaltung die Heimfahrt planen. Wann beginnt das Programm, und wann ist das Ende ungefähr vorgesehen? Bitte geben Sie auch an, ob dazwischen eine längere Unterbrechung geplant ist.\n\nVielen Dank und freundliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion3-025",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Ein Paket bei der Nachbarschaft abholen",
    "text": "Hallo {name}, laut Benachrichtigung liegt mein Paket bei dir. Danke fürs Annehmen. Wann kann ich es abholen, ohne dich zu stören? Ich komme erst vorbei, wenn wir eine Zeit abgesprochen haben.",
    "short": false
  },
  {
    "id": "text-expansion3-026",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Um einen Blick auf den Briefkasten bitten",
    "text": "Hallo {name}, könntest du während meiner Abwesenheit meinen Briefkasten leeren? Wenn du Zeit dafür hast, sprechen wir die Tage und die Schlüsselübergabe ab. Die Post kannst du ungeöffnet für mich sammeln. Falls es nicht passt, frage ich jemand anderen.",
    "short": false
  },
  {
    "id": "text-expansion3-027",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Ein gebrauchtes Gerät gemeinsam einrichten",
    "text": "Hallo {name},\n\nich habe ein anderes Telefon und möchte die Grundfunktionen kennenlernen. Könntest du mir zeigen, wie ich anrufe und einen Kontakt speichere? Ich würde die Schritte gern selbst ausführen und mir Notizen machen. Wir können dafür einen Termin mit ausreichend Zeit vereinbaren.\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion3-028",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Eine Nachricht nicht nur als Sprachnachricht erhalten",
    "text": "Guten Tag {name},\n\nbitte schicken Sie mir wichtige Angaben zu Terminen und Treffpunkten als geschriebenen Text statt nur als Sprachnachricht. So kann ich sie bei Bedarf noch einmal nachlesen. Eine kurze Nachricht mit den nötigen Angaben genügt.\n\nVielen Dank und freundliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion3-029",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Vor dem Veröffentlichen eines Fotos fragen",
    "text": "Hallo {name}, auf einem Foto von unserem Treffen bist du gut zu erkennen. Ich würde es gern in unserer Gruppe teilen. Ist dir das recht? Ohne deine Zustimmung lasse ich es bei meinen eigenen Bildern und gebe es nicht weiter.",
    "short": false
  },
  {
    "id": "text-expansion3-030",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Nicht auf einem Gruppenfoto erscheinen wollen",
    "text": "Guten Tag {name},\n\nich möchte beim nächsten Treffen nicht auf Fotos zu sehen sein. Bitte sagen Sie der Person Bescheid, die fotografiert, und berücksichtigen Sie das auch beim Gruppenbild. An der Veranstaltung nehme ich trotzdem gern teil.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion3-031",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Ein ausgeliehenes Stück zurückerbitten",
    "text": "Hallo {name},\n\nich brauche die Sachen, die ich dir geliehen habe, bald wieder selbst. Wann könntest du sie zurückbringen? Falls der Weg gerade schwierig ist, können wir eine Abholung vereinbaren. Bitte gib mir kurz Bescheid, damit ich planen kann.\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion3-032",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Nach dem Ausleihen einen Schaden melden",
    "text": "Hallo {name}, an dem Gegenstand, den du mir geliehen hast, ist bei mir etwas kaputtgegangen. Das tut mir leid. Ich möchte dir zuerst zeigen, was passiert ist, und mit dir besprechen, wie wir damit umgehen. Ich werde nicht ohne Rücksprache etwas daran verändern.",
    "short": false
  },
  {
    "id": "text-expansion3-033",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Einen vergessenen Schirm zur Abholung bereitlegen",
    "text": "Guten Tag {name},\n\nbei uns ist nach Ihrem Besuch ein Schirm stehen geblieben. Falls er Ihnen gehört, beschreiben Sie ihn bitte kurz. Dann können wir einen Zeitpunkt zur Abholung vereinbaren. Ich bewahre ihn bis zur Klärung hier auf.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion3-034",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Eine Hilfe zeitlich begrenzen",
    "text": "Hallo {name},\n\nich kann dir bei der Vorbereitung helfen, aber nicht bis zum Ende bleiben. Bitte plane die restliche Arbeit ohne mich. Bevor wir anfangen, sollten wir absprechen, welchen Teil ich in der verfügbaren Zeit übernehmen kann.\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion3-035",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Mitbringsel für ein gemeinsames Essen abstimmen",
    "text": "Hallo {name}, ich möchte zum gemeinsamen Essen etwas beitragen. Was fehlt noch, und gibt es etwas, das ich bei den Zutaten beachten soll? Ich warte mit der Zubereitung auf deine Antwort, damit wir nicht dasselbe mitbringen.",
    "short": false
  },
  {
    "id": "text-expansion3-036",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Nach einer Warteliste fragen",
    "text": "Guten Tag {name},\n\nder Kurs, der mich interessiert, ist bereits ausgebucht. Führen Sie eine Warteliste? Falls ja, möchte ich gern wissen, wie ich mich eintragen lassen kann und wie Sie mich informieren, wenn ein Platz frei wird.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion3-037",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Eine unpassende Gruppeneinteilung ansprechen",
    "text": "Guten Tag {name},\n\nich merke, dass das Tempo in meiner Kursgruppe nicht zu mir passt. Können wir besprechen, ob eine andere Gruppe geeigneter wäre? Bevor ich mich entscheide, würde ich gern wissen, wie dort gearbeitet wird.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion3-038",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Nach einem persönlichen Ansprechpartner fragen",
    "text": "Guten Tag {name},\n\nbei meiner Anfrage bin ich nicht sicher, an wen ich mich wenden soll. Können Sie mir bitte die zuständige Ansprechperson nennen und sagen, wie ich sie erreiche? Dann kann ich mein Anliegen direkt an der richtigen Stelle erklären.\n\nVielen Dank und freundliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion3-039",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Namensschreibung berichtigen – eigenen Absender prüfen",
    "text": "Guten Tag {name},\n\nmein Name wurde in Ihrer Nachricht anders geschrieben. Ich habe die richtige Schreibweise als Absender dieser Antwort angegeben. Bitte verwenden Sie sie künftig und prüfen Sie, ob sie auch in Ihrer Teilnahmeliste berichtigt werden muss.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion3-040",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Eine Ankunftsverspätung mitteilen",
    "text": "Hallo {name}, ich verspäte mich und kann die vereinbarte Zeit nicht einhalten. Bitte warte mit deinen Plänen nicht auf mich. Sobald ich meine Ankunft besser einschätzen kann, melde ich mich noch einmal. Es tut mir leid, dass ich dir Umstände mache.",
    "short": false
  },
  {
    "id": "text-expansion3-041",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Vor einer Abholung um einen Anruf bitten",
    "text": "Hallo {name}, bitte ruf kurz an, bevor du mich abholst. Dann kann ich mich fertig machen und muss nicht längere Zeit draußen warten. Falls ich nicht gleich abnehme, versuche es bitte noch einmal, bevor du losfährst.",
    "short": false
  },
  {
    "id": "text-expansion3-042",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Einen Aushang zusätzlich ausgedruckt erbitten",
    "text": "Guten Tag {name},\n\nich habe gehört, dass es neue Informationen für die Hausgemeinschaft gibt. Könnten Sie diese bitte auch im Haus aushängen? Nicht alle von uns lesen die Nachrichten in der digitalen Gruppe. Ein Ausdruck an der bisherigen Anschlagtafel wäre hilfreich.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion3-043",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Unangekündigte Besuche vorher absprechen",
    "text": "Hallo {name},\n\nich möchte Besuche künftig vorher mit dir absprechen. Wenn es unerwartet klingelt, passt es mir nicht immer, die Tür zu öffnen. Schreib mir bitte zuerst oder ruf an. Dann können wir eine Zeit finden, zu der ich mich auch auf deinen Besuch einstellen kann.\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion3-044",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Eine Vorbestellung auf Verfügbarkeit prüfen lassen",
    "text": "Guten Tag {name},\n\nbevor ich den Weg zu Ihnen mache, möchte ich fragen, ob meine vorbestellten Sachen inzwischen da sind. Bitte bestätigen Sie mir, was zur Abholung bereitliegt und zu welchen Zeiten ich kommen kann. Ich warte Ihre Antwort ab.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion3-045",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Ein Werkzeug gemeinsam statt allein tragen",
    "text": "Hallo {name}, ich möchte das schwere Gerät nicht allein tragen. Könntest du mir dabei helfen? Wir schauen zuerst gemeinsam, ob wir es sicher bewegen können. Wenn es zu schwer ist, suchen wir eine andere Lösung.",
    "short": false
  },
  {
    "id": "text-expansion3-046",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Die Aufgabe bei einem Fest klären",
    "text": "Hallo {name},\n\nbevor ich meine Hilfe für das Fest zusage, möchte ich wissen, was genau zu tun ist. Geht es um die Vorbereitung, die Betreuung eines Tisches oder das Aufräumen? Bitte sag mir auch, wie lange du mich ungefähr einplanen würdest. Dann kann ich dir eine verlässliche Antwort geben.\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion3-047",
    "occasion": "alltagsbriefe",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Um eine Wegbeschreibung ohne Kartenlink bitten",
    "text": "Guten Tag {name},\n\nkönnen Sie mir den Weg von der nächsten Haltestelle zu Ihrem Eingang mit Worten beschreiben? Einen Kartenlink kann ich unterwegs nicht nutzen. Hilfreich wären der Name der Haltestelle und die Straßen, in die ich abbiegen muss.\n\nVielen Dank und freundliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion3-048",
    "occasion": "alltagsbriefe",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Eine Gruppenaufgabe tauschen",
    "text": "Hallo {name}, wäre es für dich möglich, unsere Aufgaben beim nächsten Treffen zu tauschen? Ich würde diesmal lieber die Vorbereitung übernehmen als den Abschluss. Bitte sag offen, ob dir das passt. Solange wir nichts anderes vereinbart haben, bleibt es bei der bisherigen Aufteilung.",
    "short": false
  },
  {
    "id": "text-expansion3-049",
    "occasion": "alltagsgruesse",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Ein Gruß ohne besonderen Anlass",
    "text": "Hallo {name}, heute gibt es nichts Besonderes zu berichten. Ich wollte dir trotzdem einen Gruß schicken. Wenn wir uns das nächste Mal sehen, hören wir voneinander, was der Alltag so mit sich gebracht hat.",
    "short": false
  },
  {
    "id": "text-expansion3-050",
    "occasion": "alltagsgruesse",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Aus der Ferne verbunden bleiben",
    "text": "Einen lieben Gruß aus der Ferne, {name}! Ich kann nicht einfach bei dir vorbeischauen. Mit dieser Karte möchte ich mich trotzdem einmal melden. Wenn du magst, verabreden wir demnächst einen Anruf.",
    "short": false
  },
  {
    "id": "text-expansion3-051",
    "occasion": "alltagsgruesse",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Nach einer stillen Zeit wieder schreiben",
    "text": "Hallo {name},\n\nich habe eine Weile nichts von mir hören lassen. Heute möchte ich wieder anfangen und dir schreiben. Du musst mir nicht alles erzählen, was inzwischen passiert ist. Vielleicht beginnen wir einfach mit der Frage, was dich gerade beschäftigt.\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion3-052",
    "occasion": "alltagsgruesse",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Eine Karte aus dem Urlaub",
    "text": "Liebe Urlaubsgrüße, {name}! Ich schicke dir eine Karte und erzähle dir den Rest lieber bei unserem nächsten Treffen. Dann möchte ich auch hören, was es bei dir Neues gibt. Bis dahin alles Gute!",
    "short": false
  },
  {
    "id": "text-expansion3-053",
    "occasion": "alltagsgruesse",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Einen Wechsel beim Kontakt vorschlagen",
    "text": "Hallo {name},\n\nich würde dir gern wieder richtige Briefe schreiben, statt nur kurze Nachrichten zu schicken. Mir gefällt, dass man dabei nicht sofort antworten muss. Wenn du lieber telefonierst, sag es mir. Wir finden bestimmt eine Form, die uns beiden liegt.\n\nHerzliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion3-054",
    "occasion": "alltagsgruesse",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Einen früheren Kontakt freundlich aufnehmen",
    "text": "Guten Tag {name},\n\nseit unserem letzten Kontakt ist einige Zeit vergangen. Ich möchte Ihnen einen freundlichen Gruß senden. Falls Sie den Austausch wieder aufnehmen möchten, freue ich mich über eine Nachricht. Bitte verstehen Sie diesen Brief nicht als Erwartung einer Antwort.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion3-055",
    "occasion": "alltagsgruesse",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Ein Gespräch später fortsetzen",
    "text": "Hallo {name}, unser Gespräch musste beim letzten Mal ziemlich plötzlich enden. Ich würde gern noch hören, was du sagen wolltest. Wenn es dir noch wichtig ist, nehmen wir uns beim nächsten Telefonat zuerst dafür Zeit.",
    "short": false
  },
  {
    "id": "text-expansion3-056",
    "occasion": "alltagsgruesse",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Neue Anschrift mitteilen – eigene Adresse auf der Karte ergänzen",
    "text": "Hallo {name}, unter der Absenderanschrift dieser Karte erreichst du mich jetzt auch per Post. Ich freue mich weiterhin über deine Briefe. Vielleicht ist dies gleich der Anfang unseres nächsten Briefwechsels.",
    "short": false
  },
  {
    "id": "text-expansion3-057",
    "occasion": "trost",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Nach einem Streit Gesellschaft anbieten",
    "text": "Hallo {name},\n\nder Streit beschäftigt dich noch. Ich war nicht dabei und möchte kein Urteil über die anderen fällen. Wenn du erzählen willst, höre ich dir zu. Wir können aber auch etwas zusammen unternehmen, ohne das Gespräch noch einmal durchzugehen.\n\nEin lieber Gruß",
    "short": false
  },
  {
    "id": "text-expansion3-058",
    "occasion": "trost",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Wenn eine vertraute Gruppe sich auflöst",
    "text": "Es tut mir leid, dass eure Gruppe nicht mehr zusammenkommt, {name}. Die regelmäßigen Treffen können im Alltag fehlen. Wenn du magst, erzählst du mir, was du daran besonders gern hattest. Wir müssen nicht sofort nach einem Ersatz suchen.",
    "short": false
  },
  {
    "id": "text-expansion3-059",
    "occasion": "mutmachen",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Vor dem ersten Treffen einer neuen Gruppe",
    "text": "Hallo {name}, für dein erstes Treffen in der neuen Runde wünsche ich dir einen freundlichen Empfang. Du musst nicht gleich viel erzählen oder dich für eine regelmäßige Teilnahme entscheiden. Danach kannst du in Ruhe überlegen, ob du wieder hingehen möchtest.",
    "short": false
  },
  {
    "id": "text-expansion3-060",
    "occasion": "genesung",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Eine versäumte Feier ohne Nachholpflicht",
    "text": "Einen lieben Gruß, {name}. Du konntest bei unserer Feier nicht dabei sein. Bitte mach dir wegen eines nachträglichen Besuchs oder Geschenks keine Gedanken. Ich wünsche dir gute Erholung. Wenn dir später nach Erzählen ist, melde ich mich gern bei dir.",
    "short": false
  }
]);


// 36 weitere eigene Originalvorlagen; vorheriger Quelltext und Bestand unverändert.
templates.push(...[
  {
    "id": "text-expansion4-001",
    "occasion": "geburtstag",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Ein Geburtstag mitten in der Woche",
    "text": "Alles Liebe zum Geburtstag, {name}! Auch wenn heute ein gewöhnlicher Wochentag ist, soll dich ein besonderer Gruß erreichen. Ich wünsche dir eine schöne Pause zwischen den täglichen Dingen und ein neues Lebensjahr mit vielen guten Begegnungen.",
    "short": false
  },
  {
    "id": "text-expansion4-002",
    "occasion": "geburtstag",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Zum Geburtstag eine Lieblingsmusik teilen",
    "text": "Hallo {name},\n\nzu deinem Geburtstag möchte ich dir etwas gemeinsame Zeit schenken. Wenn du magst, hören wir zusammen Musik, die du gern hast. Du suchst aus, ich kümmere mich um die Getränke. Dabei können wir erzählen oder einfach zuhören. Den Nachmittag stimmen wir noch ab.\n\nAlles Liebe zum Geburtstag",
    "short": false
  },
  {
    "id": "text-expansion4-003",
    "occasion": "geburtstag",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Geburtstagsgruß aus dem Lesekreis",
    "text": "Guten Tag {name},\n\nzu Ihrem Geburtstag sende ich Ihnen herzliche Glückwünsche. Ich freue mich, dass wir uns im Lesekreis begegnen und unsere unterschiedlichen Eindrücke austauschen können. Für Ihr neues Lebensjahr wünsche ich Ihnen anregende Lektüre und Menschen, mit denen Sie Ihre Freude daran teilen können.\n\nMit herzlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion4-004",
    "occasion": "geburtstag",
    "tone": "herzlich",
    "format": "Spruch",
    "title": "Ein kleiner Geburtstagsgruß für zwischendurch",
    "text": "Zum Geburtstag alles Liebe, {name}! Ich wünsche dir heute etwas, das dir Freude macht, und jemanden, dem du davon erzählen möchtest.",
    "short": true
  },
  {
    "id": "text-expansion4-005",
    "occasion": "geburtstag",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Geburtstag der erwachsenen Enkelin oder des Enkels",
    "text": "Alles Liebe zum Geburtstag, {name}! Ich freue mich, wenn du mir aus deinem Leben erzählst. Dabei muss nicht immer etwas Großes passiert sein. Für das neue Lebensjahr wünsche ich dir gute Freunde und Zeit für deine eigenen Wünsche. Einen lieben Geburtstagsgruß von mir!",
    "short": false
  },
  {
    "id": "text-expansion4-006",
    "occasion": "geburtstag",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Ein Geburtstagsgruß für ein Geschwister",
    "text": "Hallo {name},\n\nzu deinem Geburtstag denke ich daran, wie lange wir uns schon kennen. Trotzdem gibt es immer wieder Neues voneinander zu erfahren. Ich würde gern bald mit dir zusammensitzen und hören, was dich gerade freut. Für heute wünsche ich dir einen schönen Geburtstag und schicke dir einen besonders lieben Gruß.\n\nAlles Gute für dein neues Lebensjahr",
    "short": false
  },
  {
    "id": "text-expansion4-007",
    "occasion": "dank",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Danke für das gemeinsame Sortieren",
    "text": "Danke, {name}, dass du mit mir die Unterlagen sortiert hast. Du hast gefragt, bevor du etwas weggelegt hast, und mir die Entscheidungen überlassen. Jetzt finde ich mich wieder besser zurecht.",
    "short": false
  },
  {
    "id": "text-expansion4-008",
    "occasion": "dank",
    "tone": "herzlich",
    "format": "Spruch",
    "title": "Danke für das Mitdenken",
    "text": "Danke, {name}, dass du auch an die kleinen Dinge gedacht hast. Gerade die haben mir heute einiges leichter gemacht.",
    "short": true
  },
  {
    "id": "text-expansion4-009",
    "occasion": "dank",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Danke für eine Rückmeldung trotz offener Frage",
    "text": "Guten Tag {name},\n\nvielen Dank für Ihre Zwischenmeldung. Auch wenn meine Frage noch nicht abschließend beantwortet ist, weiß ich nun, dass sie bei Ihnen angekommen ist. Ich schätze es, dass Sie mich über den Stand informiert haben.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion4-010",
    "occasion": "dank",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Danke für einen ruhigen Platz beim Fest",
    "text": "Hallo {name},\n\ndanke, dass du bei unserem Fest einen ruhigeren Platz für mich gefunden hast. Dort konnte ich die Gespräche besser verfolgen und trotzdem dabei sein. Es war schön, dass du auf meinen Wunsch eingegangen bist, ohne viel Aufhebens darum zu machen.\n\nEin herzlicher Dank",
    "short": false
  },
  {
    "id": "text-expansion4-011",
    "occasion": "dank",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Danke für das Weitergeben eines Rezepts",
    "text": "Danke für dein Rezept, {name}! Besonders hilfreich sind deine Hinweise zu den einzelnen Schritten. Ich werde es in Ruhe ausprobieren. Schön, dass du dir die Zeit genommen hast, es für mich aufzuschreiben.",
    "short": false
  },
  {
    "id": "text-expansion4-012",
    "occasion": "dank",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Danke für eine unaufgeregte Pannenhilfe",
    "text": "Hallo {name},\n\ndanke, dass du mir bei der kleinen Panne geholfen hast. Ich war im ersten Moment ratlos. Du bist ruhig geblieben und hast mit mir geschaut, was sich machen lässt. Dass ich mich dabei nicht für mein Missgeschick schämen musste, hat mir besonders gutgetan.\n\nLiebe Grüße und noch einmal danke",
    "short": false
  },
  {
    "id": "text-expansion4-013",
    "occasion": "genesung",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Genesungsgruß mit vertrauten Alltagsthemen",
    "text": "Liebe Grüße, {name}. Wenn dir nach etwas Alltäglichem ist, erzähle ich dir gern beim nächsten Gespräch von meinem Garten oder einem Buch. Deine Erkrankung muss nicht jedes Mal unser Thema sein. Für deine Erholung wünsche ich dir gute Unterstützung.",
    "short": false
  },
  {
    "id": "text-expansion4-014",
    "occasion": "genesung",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Ein Gruß für Tage mit vielen Nachrichten",
    "text": "Hallo {name},\n\nvielleicht erreichen dich gerade viele Nachrichten. Meine soll keine weitere Aufgabe sein. Ich denke an dich und wünsche dir möglichst angenehme Stunden. Du musst diesen Brief nicht beantworten und mir auch keine Neuigkeiten schicken.\n\nEin lieber Genesungsgruß",
    "short": false
  },
  {
    "id": "text-expansion4-015",
    "occasion": "genesung",
    "tone": "herzlich",
    "format": "Spruch",
    "title": "Ein Genesungswunsch für diesen Tag",
    "text": "Für heute wünsche ich dir, {name}, etwas Ruhe, gute Begleitung und einen kleinen Moment, in dem du dich wohlfühlst.",
    "short": true
  },
  {
    "id": "text-expansion4-016",
    "occasion": "genesung",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Genesungsgruß aus der gemeinsamen Runde",
    "text": "Guten Tag {name},\n\nwir senden Ihnen herzliche Grüße aus unserer Runde und wünschen Ihnen gute Erholung. Wegen der ausgefallenen Treffen müssen Sie nichts nacharbeiten. Wenn Sie später wieder teilnehmen möchten, erzählen wir Ihnen gern, was Sie interessiert.\n\nMit den besten Wünschen",
    "short": false
  },
  {
    "id": "text-expansion4-017",
    "occasion": "genesung",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Eine kleine Tasche mit Wunschdingen",
    "text": "Hallo {name}, wenn du noch etwas von zu Hause brauchst, kann ich es dir nach Absprache bringen. Vielleicht fehlt dir die Lesebrille oder ein vertrautes Kleidungsstück. Schreib mir nur, was ich holen darf und wann die Übergabe passt. Ich wünsche dir gute Erholung.",
    "short": false
  },
  {
    "id": "text-expansion4-018",
    "occasion": "genesung",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Ein Gruß ohne Durchhalteparolen",
    "text": "Hallo {name},\n\nich möchte dir heute keine Aufforderung zum Durchhalten schicken. Ich wünsche dir, dass deine Beschwerden ernst genommen werden und du sagen kannst, was du brauchst. Von mir kommt ein lieber Gruß, ohne Erwartung an deine Stimmung.\n\nIch denke an dich",
    "short": false
  },
  {
    "id": "text-expansion4-019",
    "occasion": "trauer",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Mitgefühl nach dem Tod eines Geschwisters",
    "text": "Mein herzliches Mitgefühl, {name}. Es tut mir leid, dass deine Schwester oder dein Bruder gestorben ist. Wenn du von eurer gemeinsamen Zeit erzählen möchtest, höre ich dir gern zu. Auch für widersprüchliche Erinnerungen darf Platz sein.",
    "short": false
  },
  {
    "id": "text-expansion4-020",
    "occasion": "trauer",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Nach der Trauerfeier ein Stück mitgehen",
    "text": "Hallo {name},\n\nwenn du nach der Trauerfeier nicht gleich allein nach Hause gehen möchtest, begleite ich dich gern ein Stück. Wir können vorher absprechen, wo wir uns treffen. Du darfst dich an dem Tag auch anders entscheiden. Mein Mitgefühl bleibt, unabhängig davon, ob du Gesellschaft möchtest.\n\nEin stiller Gruß",
    "short": false
  },
  {
    "id": "text-expansion4-021",
    "occasion": "trauer",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Anteilnahme nach einem Todesfall im Verein",
    "text": "Guten Tag {name},\n\nzum Tod eines Ihnen nahestehenden Menschen spreche ich Ihnen meine aufrichtige Anteilnahme aus. Falls Sie Ihre Aufgaben im Verein vorerst ruhen lassen möchten, können wir die Vertretung gemeinsam klären. Bitte nehmen Sie diesen Brief zunächst einfach als Zeichen meines Mitgefühls.\n\nIn stiller Verbundenheit",
    "short": false
  },
  {
    "id": "text-expansion4-022",
    "occasion": "trauer",
    "tone": "herzlich",
    "format": "Spruch",
    "title": "Ein stilles Zeichen am schweren Tag",
    "text": "Ich sende dir mein Mitgefühl, {name}. Dieser Gruß möchte nichts erklären und nichts von dir verlangen. Er soll dir zeigen, dass ich an dich denke.",
    "short": true
  },
  {
    "id": "text-expansion4-023",
    "occasion": "trauer",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Einen Erinnerungsgegenstand nicht ungefragt bringen",
    "text": "Hallo {name},\n\nich habe noch einen Gegenstand, der mit dem Menschen verbunden ist, den du verloren hast. Bevor ich ihn dir bringe, möchte ich fragen, ob du ihn überhaupt haben möchtest. Du musst dich nicht jetzt entscheiden. Ich bewahre ihn vorerst auf und warte auf deine Rückmeldung.\n\nMit herzlichem Mitgefühl",
    "short": false
  },
  {
    "id": "text-expansion4-024",
    "occasion": "trauer",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Wenn das Vermissen unerwartet wiederkommt",
    "text": "Ich denke an dich, {name}. Manchmal wird das Vermissen an einem ganz gewöhnlichen Tag wieder stark. Du musst es mir nicht erst mit einem besonderen Datum erklären. Wenn du erzählen möchtest, nehme ich mir gern Zeit.",
    "short": false
  },
  {
    "id": "text-expansion4-025",
    "occasion": "einladung",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Ein gemeinsamer Nachmittag mit Postkarten",
    "text": "Hallo {name},\n\nich würde gern einen Nachmittag mit dir am Tisch sitzen und Postkarten schreiben. Jede Person bringt ihre Karten und Anschriften mit; Briefmarken besorgen wir nach Bedarf vorher. Wenn dir die Idee gefällt, suchen wir einen Tag aus und vereinbaren, bei wem wir uns treffen.\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion4-026",
    "occasion": "einladung",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Eine Tasse Tee am Fenster",
    "text": "Hallo {name}, magst du zu einer Tasse Tee zu mir kommen? Wir können am Fenster sitzen und in Ruhe erzählen. Ruf mich bei Interesse an, dann vereinbaren wir Tag und Uhrzeit. Du brauchst nichts mitzubringen.",
    "short": false
  },
  {
    "id": "text-expansion4-027",
    "occasion": "einladung",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Einladung zum Kennenlernen in kleiner Runde",
    "text": "Guten Tag {name},\n\nich möchte Sie gern zu einem kleinen Treffen mit Menschen aus der Nachbarschaft einladen. Wir wollen uns bei einem Getränk kennenlernen. Wenn Sie Interesse haben, sende ich Ihnen vor Ihrer Zusage die genauen Angaben zu Termin, Ort und Dauer.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion4-028",
    "occasion": "einladung",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Zusammen einen alten Lieblingsfilm ansehen",
    "text": "Hallo {name},\n\nhast du Lust, mit mir einen Film anzusehen, den wir beide gern mögen? Wir suchen gemeinsam aus, was wir schauen, und können zwischendurch eine Pause machen. Sag mir, ob dir die Idee gefällt. Dann stimmen wir den Nachmittag und den Treffpunkt ab.\n\nIch freue mich auf deine Nachricht",
    "short": false
  },
  {
    "id": "text-expansion4-029",
    "occasion": "einladung",
    "tone": "herzlich",
    "format": "Spruch",
    "title": "Eine kurze Runde mit Pause verabreden",
    "text": "Hallo {name}, hast du Lust auf eine kleine Runde mit einer Pause auf der Bank? Den Tag und den Treffpunkt sprechen wir vorher ab.",
    "short": true
  },
  {
    "id": "text-expansion4-030",
    "occasion": "einladung",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Ein Treffen zum gemeinsamen Zeichnen",
    "text": "Hallo {name}, möchtest du mit mir zeichnen? Ein paar Stifte und Papier reichen. Es geht ums Ausprobieren, nicht um ein vorzeigbares Ergebnis. Wenn du Lust hast, suchen wir einen ruhigen Platz und verabreden Tag und Uhrzeit.",
    "short": false
  },
  {
    "id": "text-expansion4-031",
    "occasion": "alltagsgruesse",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Nach einer freundlichen Begegnung schreiben",
    "text": "Hallo {name},\n\nich habe mich gefreut, dich neulich zu sehen. Unser kurzes Gespräch war ein schöner Teil meines Tages. Mit diesem Brief möchte ich den Gruß noch ein wenig verlängern. Wenn du magst, nehmen wir uns bei Gelegenheit mehr Zeit füreinander.\n\nHerzliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion4-032",
    "occasion": "alltagsgruesse",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Eine neue kleine Gewohnheit erzählen",
    "text": "Hallo {name},\n\nich versuche gerade, mir morgens etwas Zeit ohne Aufgabenliste zu lassen. Manchmal klappt es, manchmal denke ich doch schon an alles, was wartet. Ich wollte dir davon erzählen und würde gern hören, welche kleine Gewohnheit dir im Alltag gefällt.\n\nEin lieber Gruß",
    "short": false
  },
  {
    "id": "text-expansion4-033",
    "occasion": "alltagsgruesse",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Ein Gruß bei Regenwetter",
    "text": "Einen lieben Gruß, {name}! Heute passt ein ruhiger Platz drinnen besser als ein langer Weg nach draußen. Ich hoffe, du findest etwas Angenehmes für deinen Tag. Vielleicht hören wir bald wieder voneinander.",
    "short": false
  },
  {
    "id": "text-expansion4-034",
    "occasion": "alltagsgruesse",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Wieder ein Rätselheft zur Hand nehmen",
    "text": "Hallo {name},\n\nich habe wieder ein Rätselheft zur Hand genommen. Einige Fragen konnte ich gleich beantworten, an anderen bleibe ich hängen. Gerade das macht mir Spaß, solange ich es ohne Eile angehe. Gibt es etwas, das du nach einer längeren Pause wieder gern machst? Wenn du magst, erzählst du mir beim nächsten Mal davon.\n\nLiebe Grüße",
    "short": false
  },
  {
    "id": "text-expansion4-035",
    "occasion": "alltagsgruesse",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Ein freundlicher Gruß an eine frühere Nachbarschaft",
    "text": "Guten Tag {name},\n\nich möchte Ihnen einen herzlichen Gruß schicken. Seit meinem Umzug sehen wir uns nicht mehr im Hausflur. Ich hoffe, Sie haben angenehme Tage in der vertrauten Umgebung. Wenn Sie einmal schreiben möchten, freue ich mich über Neuigkeiten, aber auch über einen ganz gewöhnlichen Gruß.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion4-036",
    "occasion": "alltagsgruesse",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Ein Brief darf ohne große Nachricht beginnen",
    "text": "Hallo {name},\n\nich habe heute keine große Neuigkeit für dich. Trotzdem wollte ich nicht länger auf einen besonderen Anlass warten. Mich würde interessieren, was du gerade gern liest, hörst oder machst. Wenn du mir davon erzählen magst, freue ich mich. Dieser Brief darf aber auch einfach als Gruß bei dir bleiben.\n\nAlles Liebe",
    "short": false
  },
  {
    "id": "text-expansion5-001",
    "occasion": "hochzeit",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Nach der kleinen standesamtlichen Feier",
    "text": "Hallo {name},\n\nzu eurer standesamtlichen Hochzeit gratuliere ich euch von Herzen. Eine kleine Feier macht diesen Schritt nicht weniger bedeutend. Ich wünsche euch, dass ihr euch gern an den Tag erinnert und im gemeinsamen Alltag weiterhin Platz für eure eigenen Gewohnheiten behaltet.\n\nAlles Liebe für euch beide",
    "short": false
  },
  {
    "id": "text-expansion5-002",
    "occasion": "hochzeit",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Ein Wunsch für zwei vertraute Alltage",
    "text": "Zur Hochzeit wünsche ich euch, {name}, nicht nur besondere Feste, sondern auch viele gute gewöhnliche Tage. Mögt ihr einander zuhören, Unterschiede freundlich ansprechen und immer wieder Zeit für das finden, was euch gemeinsam Freude macht.",
    "short": false
  },
  {
    "id": "text-expansion5-003",
    "occasion": "hochzeit",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Glückwunsch zur späteren Hochzeitsfeier",
    "text": "Guten Tag {name},\n\nzu Ihrer Hochzeit gratulieren wir Ihnen herzlich. Auch wenn unsere Glückwünsche Sie erst nach der Feier erreichen, kommen sie von Herzen. Für Ihren gemeinsamen Weg wünschen wir Ihnen gegenseitige Achtung, verlässliche Gespräche und viele schöne Erinnerungen.\n\nMit den besten Wünschen",
    "short": false
  },
  {
    "id": "text-expansion5-004",
    "occasion": "hochzeit",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Wenn nicht alle mitfeiern können",
    "text": "Liebe Hochzeitsgrüße an euch, {name}! Ich wäre gern bei eurer Feier dabei gewesen und denke heute besonders an euch. Sobald es für euch passt, möchte ich gern in Ruhe hören, wie ihr den Tag erlebt habt, und persönlich mit euch anstoßen.",
    "short": false
  },
  {
    "id": "text-expansion5-005",
    "occasion": "jubilaeum",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Viele Jahre im selben Chor",
    "text": "Hallo {name},\n\nzu deinem Chorjubiläum gratuliere ich dir herzlich. Du hast viele Proben, Auftritte und ganz gewöhnliche Vereinsabende miterlebt. Mit deiner Stimme und deiner Verlässlichkeit gehörst du zu dieser Gemeinschaft. Ich wünsche dir weiterhin Freude an der Musik und an den Menschen neben dir.\n\nHerzliche Grüße",
    "short": false
  },
  {
    "id": "text-expansion5-006",
    "occasion": "jubilaeum",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Ein gemeinsamer Weg mit Unterbrechungen",
    "text": "Herzlichen Glückwunsch zum Jubiläum, {name}! Ein langer gemeinsamer Weg muss nicht ohne Pausen oder Umwege verlaufen. Gerade deshalb darf heute gewürdigt werden, was geblieben, neu begonnen und miteinander getragen worden ist.",
    "short": false
  },
  {
    "id": "text-expansion5-007",
    "occasion": "jubilaeum",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Dank zum ehrenamtlichen Jubiläum",
    "text": "Guten Tag {name},\n\nzu Ihrem ehrenamtlichen Jubiläum gratulieren wir Ihnen herzlich. Über viele Jahre haben Sie Zeit, Erfahrung und Aufmerksamkeit eingebracht. Dafür danken wir Ihnen ausdrücklich. Wir wünschen Ihnen weiterhin Aufgaben, die zu Ihren Möglichkeiten passen, und Freude an der Gemeinschaft.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion5-008",
    "occasion": "jubilaeum",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Ein Jubiläum ohne große Feier",
    "text": "Zu deinem Jubiläum gratuliere ich dir, {name}. Du möchtest heute keine große Feier, und das respektiere ich. Dieser kleine Gruß soll trotzdem festhalten, dass ich deinen langen Weg sehe und mich über das freue, was du erreicht hast.",
    "short": false
  },
  {
    "id": "text-expansion5-009",
    "occasion": "weihnachten",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Weihnachtsgruß an jemanden allein zu Hause",
    "text": "Hallo {name},\n\nzu Weihnachten schicke ich dir einen besonders herzlichen Gruß. Falls der Tag stiller wird, als du es dir wünschst, darfst du dich gern bei mir melden. Wir können telefonieren oder einen Besuch für die nächsten Tage verabreden. Du musst an den Feiertagen keine gute Stimmung vorspielen.\n\nIch denke an dich",
    "short": false
  },
  {
    "id": "text-expansion5-010",
    "occasion": "weihnachten",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Zwischen den Jahren in Ruhe melden",
    "text": "Frohe Weihnachten, {name}! Für die Tage zwischen den Jahren wünsche ich dir etwas Ruhe nach allen Vorbereitungen. Wenn du magst, melden wir uns ohne festen Plan bei einander und schauen, ob Zeit für einen Tee oder ein Gespräch ist.",
    "short": false
  },
  {
    "id": "text-expansion5-011",
    "occasion": "weihnachten",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Feiertagsgruß an eine hilfreiche Praxis",
    "text": "Guten Tag {name},\n\nzum Jahresende möchte ich mich für die freundliche und verlässliche Unterstützung in Ihrer Praxis bedanken. Ich wünsche Ihnen und Ihrem Team erholsame Feiertage und einen guten Beginn des neuen Jahres. Dieser Gruß ist mit keiner Bitte um eine Rückmeldung verbunden.\n\nMit freundlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion5-012",
    "occasion": "weihnachten",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Erstes Weihnachten nach einem Umzug",
    "text": "Liebe Weihnachtsgrüße, {name}! Im neuen Zuhause fühlt sich manches schon vertraut an und anderes noch ungewohnt. Ich wünsche dir ruhige Feiertage, an denen du deinen eigenen Rhythmus findest. Im neuen Jahr komme ich gern auf einen Besuch vorbei.",
    "short": false
  },
  {
    "id": "text-expansion5-013",
    "occasion": "ostern",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Ostergruß nach langer Funkstille",
    "text": "Hallo {name},\n\nzu Ostern möchte ich dir einen herzlichen Gruß schicken. Wir haben lange nichts voneinander gehört, und ich möchte nicht so tun, als wäre keine Zeit vergangen. Wenn du Lust hast, können wir langsam wieder Kontakt aufnehmen. Eine kurze Nachricht genügt, und sie hat keine Eile.\n\nFrohe Ostern",
    "short": false
  },
  {
    "id": "text-expansion5-014",
    "occasion": "ostern",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Ein ruhiger Osterfeiertag",
    "text": "Frohe Ostern, {name}! Ich wünsche dir einen ruhigen Feiertag mit etwas Frühlingslicht und ohne unnötige Eile. Ob du Besuch bekommst oder den Tag für dich verbringst: Er darf so aussehen, wie es dir guttut.",
    "short": false
  },
  {
    "id": "text-expansion5-015",
    "occasion": "ostern",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Ostergruß aus der Nachbarschaft",
    "text": "Guten Tag {name},\n\nzu den Osterfeiertagen sende ich Ihnen herzliche Grüße aus der Nachbarschaft. Ich wünsche Ihnen angenehme Tage und hoffe, dass der Frühling Gelegenheit für kleine Wege und freundliche Begegnungen bietet. Vielleicht sehen wir uns bald wieder im Haus oder vor der Tür.\n\nMit besten Grüßen",
    "short": false
  },
  {
    "id": "text-expansion5-016",
    "occasion": "ostern",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Ein kleines Osterfrühstück verabreden",
    "text": "Hallo {name}, hast du Lust auf ein kleines Osterfrühstück mit mir? Wir müssen kein großes Fest daraus machen. Ein gedeckter Tisch und etwas Zeit füreinander reichen. Wenn du magst, vereinbaren wir gemeinsam Tag, Uhrzeit und Ort.",
    "short": false
  },
  {
    "id": "text-expansion5-017",
    "occasion": "mutmachen",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Vor einem schwierigen Gespräch",
    "text": "Hallo {name},\n\ndu hast ein schwieriges Gespräch vor dir. Ich wünsche dir, dass du deine wichtigsten Gedanken in Ruhe sagen kannst und dir Zeit zum Antworten lässt. Wenn du möchtest, können wir vorher gemeinsam sortieren, was dir wichtig ist. Die Entscheidung, was du sagst, bleibt bei dir.\n\nIch denke an dich",
    "short": false
  },
  {
    "id": "text-expansion5-018",
    "occasion": "mutmachen",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Nach einem misslungenen ersten Versuch",
    "text": "Liebe Grüße, {name}. Der erste Versuch ist nicht so gelaufen, wie du gehofft hast. Das darf enttäuschen. Wenn du später noch einmal beginnen möchtest, kannst du aus dem Erlebten etwas mitnehmen. Heute musst du aber noch keinen neuen Plan haben.",
    "short": false
  },
  {
    "id": "text-expansion5-019",
    "occasion": "mutmachen",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Zuversicht vor einer neuen Aufgabe",
    "text": "Guten Tag {name},\n\nfür Ihre neue Aufgabe wünsche ich Ihnen einen guten Beginn. Sie müssen nicht am ersten Tag jede Einzelheit kennen. Ich hoffe, dass Sie verständliche Informationen, erreichbare Ansprechpersonen und ausreichend Zeit zum Einarbeiten erhalten.\n\nMit den besten Wünschen",
    "short": false
  },
  {
    "id": "text-expansion5-020",
    "occasion": "mutmachen",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Eine Entscheidung darf Zeit brauchen",
    "text": "Für dich, {name}: Du darfst eine wichtige Entscheidung in deinem eigenen Tempo prüfen. Nicht jede Frage muss heute beantwortet werden. Ich höre dir gern zu, ohne dich in eine bestimmte Richtung zu drängen.",
    "short": false
  },
  {
    "id": "text-expansion5-021",
    "occasion": "trost",
    "tone": "persoenlich",
    "format": "Brief",
    "title": "Wenn ein vertrauter Plan nicht mehr möglich ist",
    "text": "Hallo {name},\n\nes tut mir leid, dass dein vertrauter Plan nicht mehr möglich ist. Du musst darin nicht sofort eine neue Chance erkennen. Erst einmal darfst du enttäuscht sein. Wenn du später überlegen möchtest, was nun passen könnte, setze ich mich gern mit dir zusammen.\n\nEin lieber Gruß",
    "short": false
  },
  {
    "id": "text-expansion5-022",
    "occasion": "trost",
    "tone": "herzlich",
    "format": "Karte",
    "title": "Nach einem enttäuschenden Bescheid",
    "text": "Es tut mir leid, {name}, dass du diesen enttäuschenden Bescheid bekommen hast. Du musst heute weder gelassen reagieren noch schon den nächsten Schritt kennen. Wenn du Gesellschaft oder Hilfe beim Sortieren der Unterlagen möchtest, sag mir gern Bescheid.",
    "short": false
  },
  {
    "id": "text-expansion5-023",
    "occasion": "trost",
    "tone": "foermlich",
    "format": "Brief",
    "title": "Mitgefühl nach einem schweren Rückschlag",
    "text": "Guten Tag {name},\n\nmit Bedauern habe ich von Ihrem schweren Rückschlag erfahren. Ich wünsche Ihnen für die nächste Zeit verlässliche Unterstützung und Menschen, die Ihre Situation ernst nehmen. Bitte verstehen Sie diesen Brief als Zeichen meiner Verbundenheit; eine Antwort ist nicht erforderlich.\n\nMit herzlichen Grüßen",
    "short": false
  },
  {
    "id": "text-expansion5-024",
    "occasion": "trost",
    "tone": "persoenlich",
    "format": "Karte",
    "title": "Ein stiller Gruß nach einer Trennung",
    "text": "Ich denke an dich, {name}. Nach einer Trennung können Traurigkeit, Erleichterung und Unsicherheit nebeneinander stehen. Du musst mir nichts erklären. Wenn du einen ruhigen Besuch oder einen Spaziergang möchtest, bin ich gern da.",
    "short": false
  }
]);
