const QUESTIONS = [
  {
    "domain": "kv_koronar",
    "question": "Ein 62-jähriger Mann hat seit 40 Minuten retrosternale Schmerzen. Das EKG zeigt ST-Hebungen von 0,3 mV in V2 bis V4. Welche Diagnose steht im Vordergrund?",
    "options": {
      "A": "Akuter Hinterwandinfarkt durch Verschluss der rechten Kranzarterie",
      "B": "Akute Perikarditis mit diffusen ST-Hebungen in allen Ableitungen",
      "C": "Instabile Angina pectoris ohne Nachweis einer Myokardschädigung",
      "D": "Akuter Vorderwandinfarkt (STEMI) im Versorgungsgebiet des RIVA"
    },
    "answer": "D",
    "explanation": "ST-Hebungen in V2 bis V4 zeigen den Vorderwandinfarkt, meist durch Verschluss des R. interventricularis anterior. Eine Hinterwand-Lokalisation würde sich in II, III und aVF zeigen. Bei Perikarditis sind die Hebungen diffus und konkav, nicht auf eine Gefäßregion begrenzt.",
    "id": 1
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Aussage zur Troponinbestimmung bei Verdacht auf Herzinfarkt trifft zu?",
    "options": {
      "A": "Anstieg erst nach 24 Stunden mit Normalisierung innerhalb von 6 Stunden",
      "B": "Erhöhung ist herzspezifisch, daher beweist ein erhöhter Wert einen Herzinfarkt ohne Dynamik",
      "C": "Anstieg etwa 3 bis 4 Stunden nach Nekrosebeginn, erhöht bis zu 14 Tage",
      "D": "Abfall binnen zwei Stunden, deshalb eignet es sich besonders zum Nachweis von Reinfarkten"
    },
    "answer": "C",
    "explanation": "Troponin ist ein sehr sensitiver Marker, der verzögert ansteigt und lange erhöht bleibt. Erhöhungen kommen auch bei Lungenembolie, Myokarditis, Sepsis und Niereninsuffizienz vor, daher ist die Dynamik entscheidend. Für den Reinfarkt-Nachweis wird eher die kürzer erhöhte CK-MB herangezogen.",
    "id": 2
  },
  {
    "domain": "kv_koronar",
    "question": "Eine 58-jährige Patientin mit Brustschmerz kommt in die Notaufnahme. Das erste EKG ist unauffällig, hs-Troponin zum Zeitpunkt 0 liegt deutlich unter dem Grenzwert. Wie geht man nach ESC-Empfehlung vor?",
    "options": {
      "A": "Kontrolle nach 1 Stunde nach 0/1-Stunden-Algorithmus, bei Dynamik Diagnose NSTEMI",
      "B": "Entlassung der Patientin, weil ein einziges unauffälliges EKG den Infarkt sicher ausschließt",
      "C": "Sofortige Lyse, da das Troponin im weiteren Verlauf noch ansteigen könnte",
      "D": "Zweite Messung erst nach 12 Stunden, da kürzere Intervalle nicht zugelassen sind"
    },
    "answer": "A",
    "explanation": "Der 0/1-Stunden-Algorithmus der ESC erlaubt eine schnelle Einordnung mit hochsensitivem Troponin. Ein einzelnes EKG schließt einen NSTEMI nicht aus. Lyse ist nur beim STEMI ohne rechtzeitige PCI vorgesehen.",
    "id": 3
  },
  {
    "domain": "kv_koronar",
    "question": "Welches Kriterium gilt für die EKG-Diagnose eines STEMI bei einem 55-jährigen Mann in den Ableitungen V2 und V3?",
    "options": {
      "A": "ST-Senkung von mindestens 0,05 mV in zwei benachbarten Ableitungen im Ruhe-EKG des Patienten",
      "B": "Negative T-Welle von 0,1 mV in einer einzelnen Brustwandableitung",
      "C": "Verlängerung der PQ-Zeit auf mehr als 0,20 Sekunden in Ableitung I",
      "D": "ST-Hebung am J-Punkt von mindestens 0,2 mV in zwei benachbarten Ableitungen"
    },
    "answer": "D",
    "explanation": "Für V2 und V3 gelten höhere Schwellen als für die übrigen Ableitungen: bei Männern ab 40 Jahren 0,2 mV. In den anderen Ableitungen genügen 0,1 mV. ST-Senkungen und T-Negativierungen sprechen eher für NSTEMI oder Ischämie ohne Hebung.",
    "id": 4
  },
  {
    "domain": "kv_koronar",
    "question": "Ein Patient hat typische ST-Hebungen in II, III und aVF sowie Hypotonie und gestaute Halsvenen bei klarer Lunge. Was ist die wahrscheinlichste Ursache und das richtige Vorgehen?",
    "options": {
      "A": "Linksventrikuläres Pumpversagen; hochdosiert Furosemid und Nitroglycerin geben",
      "B": "Perikardtamponade; Notfallpunktion ohne vorherige Bildgebung",
      "C": "Rechtsventrikulärer Infarkt; vorsichtige Volumengabe",
      "D": "Lungenembolie; sofortige Lyse mit Alteplase unabhängig vom EKG"
    },
    "answer": "C",
    "explanation": "Inferiorer Infarkt mit Hypotonie, Halsvenenstauung und freier Lunge weist auf eine Mitbeteiligung des rechten Ventrikels hin. Dieser ist vorlastabhängig, daher schaden Nitrate und Diuretika. Eine Zusatzableitung V4R sichert die Diagnose.",
    "id": 5
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Ableitungen ergänzt man bei ST-Senkungen in V1 bis V3 mit hoher R-Zacke, um einen Hinterwandinfarkt nachzuweisen?",
    "options": {
      "A": "V7 bis V9",
      "B": "V4R bis V6R",
      "C": "Ableitungen nach Nehb ohne Brustwandelektroden",
      "D": "Zusätzliche Extremitätenableitungen aVL und aVR"
    },
    "answer": "A",
    "explanation": "Ein isolierter Posterior-Infarkt spiegelt sich in V1 bis V3 als ST-Senkung, die posterioren Ableitungen V7 bis V9 zeigen die Hebung. V4R dient dem Nachweis rechtsventrikulärer Beteiligung.",
    "id": 6
  },
  {
    "domain": "kv_koronar",
    "question": "Bis zu welcher Zeit nach der Diagnose eines STEMI soll bei einem Patienten in einem Haus ohne Katheterlabor die Verlegung zur PCI angestrebt werden, damit keine Lyse nötig ist?",
    "options": {
      "A": "Die PCI muss innerhalb von 12 Stunden nach Symptombeginn erfolgen",
      "B": "Die PCI soll innerhalb von 120 Minuten nach STEMI-Diagnose möglich sein",
      "C": "Die PCI soll innerhalb von 30 Minuten nach Krankenhausankunft erfolgen im Zentrum",
      "D": "Die PCI darf bis zu 48 Stunden nach der Diagnose aufgeschoben werden"
    },
    "answer": "B",
    "explanation": "Ist die primäre PCI nicht innerhalb von 120 Minuten nach Diagnosestellung erreichbar, wird eine Fibrinolyse innerhalb von 10 Minuten empfohlen. Danach folgt die Verlegung zur Angiografie. Der Zeitfaktor entscheidet über den Myokarderhalt.",
    "id": 7
  },
  {
    "domain": "kv_koronar",
    "question": "Ein 70-jähriger Mann hat seit 3 Stunden Brustschmerz mit STEMI. Das nächste Katheterlabor ist 3 Stunden entfernt. Was ist indiziert?",
    "options": {
      "A": "Fibrinolyse innerhalb von 10 Minuten, danach Verlegung in ein PCI-Zentrum",
      "B": "Abwarten bis zur Verlegung und erst bei Ankunft im Zentrum Heparin geben",
      "C": "Gabe von Nitroglycerin allein mit Beobachtung auf der Intensivstation über Nacht",
      "D": "Echokardiografie und Katheteruntersuchung am Folgetag nach stabiler Hämodynamik"
    },
    "answer": "A",
    "explanation": "Bei langem Transportweg ist die Fibrinolyse die Reperfusionsstrategie der Wahl, sofern keine Kontraindikation besteht. Nach Lyse folgt eine Angiografie innerhalb von 2 bis 24 Stunden. Abwarten kostet Herzmuskel.",
    "id": 8
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Aufgabe hat Acetylsalicylsäure beim akuten Koronarsyndrom?",
    "options": {
      "A": "Senkung des LDL-Spiegels durch Hemmung der Cholesterinsynthese in der Leber",
      "B": "Blockade des ADP-Rezeptors P2Y12, daher kann der zweite Plättchenhemmer entfallen",
      "C": "Erweiterung der Koronararterien durch Freisetzung von Stickstoffmonoxid in der Gefäßwand",
      "D": "Hemmung der Cyclooxygenase in Thrombozyten, Aufsättigung oral oder intravenös"
    },
    "answer": "D",
    "explanation": "ASS blockiert die Thromboxan-A2-Bildung und damit die Thrombozytenaggregation. Die Hemmung des ADP-Rezeptors übernehmen Clopidogrel, Prasugrel und Ticagrelor. LDL senken Statine.",
    "id": 9
  },
  {
    "domain": "kv_koronar",
    "question": "Ein Patient mit NSTEMI soll nach PCI mit Stent eine duale Plättchenhemmung erhalten. Welche Standarddauer gilt ohne erhöhtes Blutungsrisiko?",
    "options": {
      "A": "1 Woche ASS plus Clopidogrel, danach Beendigung der Plättchenhemmung",
      "B": "12 Monate ASS plus P2Y12-Hemmer, anschließend ASS dauerhaft weiter",
      "C": "24 Stunden Doppeltherapie und danach lebenslang Marcumar",
      "D": "5 Jahre Doppeltherapie, anschließend Umstellung auf Heparin"
    },
    "answer": "B",
    "explanation": "Nach ACS wird in der Regel 12 Monate dual therapiert, bei hohem Blutungsrisiko verkürzt. Danach bleibt eine Monotherapie. Cumarine sind keine Standardprophylaxe nach Stent.",
    "id": 10
  },
  {
    "domain": "kv_koronar",
    "question": "Welcher P2Y12-Hemmer ist bei ACS laut Leitlinie bevorzugt, falls keine Kontraindikation besteht?",
    "options": {
      "A": "Prasugrel oder Ticagrelor wegen stärkerer Wirkung als Clopidogrel",
      "B": "Clopidogrel, da es stärker als die neueren Substanzen wirkt und besser verträglich ist",
      "C": "Abciximab als orale Dauertherapie",
      "D": "Ticlopidin wegen seines günstigen Nebenwirkungsprofils"
    },
    "answer": "A",
    "explanation": "Prasugrel und Ticagrelor senken ischämische Ereignisse stärker als Clopidogrel. Prasugrel ist bei früherem Schlaganfall kontraindiziert. Ticlopidin ist wegen Knochenmarkstoxizität obsolet.",
    "id": 11
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Kontraindikation besteht für Prasugrel?",
    "options": {
      "A": "Vorausgegangene Bypassoperation vor mehr als 10 Jahren",
      "B": "Bekannte Hypercholesterinämie unter Statintherapie",
      "C": "Früherer Schlaganfall oder transitorische ischämische Attacke",
      "D": "Typ-2-Diabetes mellitus mit HbA1c von 7 Prozent"
    },
    "answer": "C",
    "explanation": "Bei Schlaganfall oder TIA in der Vorgeschichte erhöht Prasugrel das Risiko intrakranieller Blutungen, die Gabe ist kontraindiziert. Diabetes und Dyslipidämie sind keine Gegenanzeigen.",
    "id": 12
  },
  {
    "domain": "kv_koronar",
    "question": "Ein Patient mit akutem Koronarsyndrom hat vor 6 Stunden Sildenafil eingenommen. Was gilt für sublinguales Nitroglycerin?",
    "options": {
      "A": "Nitroglycerin ist unbedenklich und wird in doppelter Dosis gegeben",
      "B": "Nitrate sind kontraindiziert, da eine schwere Hypotonie droht",
      "C": "Nitroglycerin wird intravenös gegeben, sublingual aber nicht",
      "D": "Die Wirkung von Nitroglycerin wird durch Sildenafil abgeschwächt, daher muss mehr gegeben werden"
    },
    "answer": "B",
    "explanation": "PDE-5-Hemmer verstärken die Vasodilatation durch Nitrate; die Kombination kann zu einem schweren Blutdruckabfall führen. Nach Sildenafil gilt eine Karenz von 24 Stunden (Tadalafil 48 Stunden).",
    "id": 13
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Wirkung ist der Hauptgrund für Nitroglycerin bei Angina pectoris?",
    "options": {
      "A": "Hemmung der Reninfreisetzung mit Senkung der Nachlast über Angiotensin",
      "B": "Steigerung der Herzfrequenz mit Zunahme des Herzzeitvolumens in Ruhe",
      "C": "Blockade von Kalziumkanälen im Sinusknoten mit verlängerter Überleitung",
      "D": "Senkung von Vorlast und Sauerstoffverbrauch"
    },
    "answer": "D",
    "explanation": "Nitrate setzen Stickstoffmonoxid frei, erweitern vor allem die Venen und senken so die Vorlast. Die Sauerstoffversorgung verbessert sich durch Koronardilatation. Eine Herzfrequenzsteigerung wäre ischämiefördernd.",
    "id": 14
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Betablocker-Gabe ist bei einem Patienten mit Hinterwandinfarkt, Pulsfrequenz 42 pro Minute und AV-Block II° Typ Mobitz Wenckebach-ähnlich zu beachten?",
    "options": {
      "A": "Betablocker werden intravenös in doppelter Dosis zur Frequenzsteigerung gegeben",
      "B": "Betablocker sind bei Bradykardie die erste Wahl, da sie den Sinusknoten stabilisieren im Akutfall",
      "C": "Betablocker sind wegen Bradykardie und AV-Überleitungsstörung zunächst nicht indiziert",
      "D": "Betablocker werden abgesetzt und durch Digitalis ersetzt, das den AV-Block bessert"
    },
    "answer": "C",
    "explanation": "Bei Bradykardie und höhergradigem AV-Block sind Betablocker kontraindiziert. Ein Hinterwandinfarkt kann reversible AV-Blockierungen auslösen, da der AV-Knoten meist über die rechte Kranzarterie versorgt wird.",
    "id": 15
  },
  {
    "domain": "kv_koronar",
    "question": "Welcher LDL-Zielwert wird nach ESC 2019 bei sehr hohem kardiovaskulärem Risiko nach akutem Koronarsyndrom angestrebt?",
    "options": {
      "A": "LDL unter 55 mg/dl (1,4 mmol/l) und Senkung um mindestens die Hälfte",
      "B": "LDL unter 130 mg/dl bei gleichzeitiger Anhebung des HDL-Cholesterins",
      "C": "LDL unter 190 mg/dl, höhere Werte gelten nach Infarkt noch als Zielbereich",
      "D": "Kein LDL-Ziel, entscheidend ist das Gesamtcholesterin unter 200 mg/dl"
    },
    "answer": "A",
    "explanation": "Bei sehr hohem Risiko soll LDL unter 55 mg/dl gesenkt werden, mit Statin, bei Bedarf plus Ezetimib und später PCSK9-Hemmer. Ein reines Gesamtcholesterin-Ziel wird nicht verwendet.",
    "id": 16
  },
  {
    "domain": "kv_koronar",
    "question": "Ein Patient nach Herzinfarkt hat eine linksventrikuläre Ejektionsfraktion von 30 Prozent und Diabetes. Welche zusätzliche Therapie ist neben ACE-Hemmer und Betablocker angezeigt?",
    "options": {
      "A": "Kalziumantagonist vom Verapamil-Typ zur Senkung der Herzfrequenz in Ruhe",
      "B": "Orales Kalium zur Vorbeugung von Rhythmusstörungen bei bestehender Herzschwäche",
      "C": "Mineralokortikoidrezeptor-Antagonist wie Eplerenon mit Kontrolle von Kalium und Kreatinin",
      "D": "Hoch dosiertes Digoxin zur Steigerung der Kontraktilität über Wochen"
    },
    "answer": "C",
    "explanation": "Eplerenon senkt bei EF unter 40 Prozent mit Herzinsuffizienz oder Diabetes die Sterblichkeit nach Infarkt. Verapamil ist bei reduzierter EF ungünstig. Kalium ist bei MRA und ACE-Hemmer riskant.",
    "id": 17
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Ursache hat ein neu aufgetretenes lautes Systolikum mit plötzlicher Lungenstauung 4 Tage nach Hinterwandinfarkt am häufigsten?",
    "options": {
      "A": "Chronische Aortenstenose mit konzentrischer Hypertrophie",
      "B": "Papillarmuskelabriss mit akuter Mitralinsuffizienz",
      "C": "Rheumatische Mitralstenose mit Vorhofthrombus",
      "D": "Endokarditis der Trikuspidalklappe bei Drogenabusus"
    },
    "answer": "B",
    "explanation": "Der posteromediale Papillarmuskel hat nur eine Blutversorgung und reißt nach Hinterwandinfarkt am ehesten. Die Folge ist eine akute schwere Mitralinsuffizienz mit Lungenödem. Echokardiografie sichert die Diagnose.",
    "id": 18
  },
  {
    "domain": "kv_koronar",
    "question": "Wenige Tage nach Vorderwandinfarkt hört man ein neues lautes holosystolisches Geräusch parasternal links, gleichzeitig Schock. Welche Komplikation liegt am ehesten vor?",
    "options": {
      "A": "Ventrikelseptumruptur mit Links-rechts-Shunt",
      "B": "Perikarditis epistenocardica mit Reibegeräusch",
      "C": "Koronarspasmus nach Kokainkonsum",
      "D": "Dressler-Syndrom mit Pleuraerguss"
    },
    "answer": "A",
    "explanation": "Die Septumruptur tritt meist 3 bis 5 Tage nach Infarkt auf, mit neuem Systolikum und kardiogenem Schock. Echokardiografie zeigt den Shunt. Die Notfalloperation oder Katheter-Verschluss ist die Therapie.",
    "id": 19
  },
  {
    "domain": "kv_koronar",
    "question": "Zwei Wochen nach Herzinfarkt entwickelt ein Patient Fieber, Perikardreiben und Pleuraerguss. Welche Diagnose passt?",
    "options": {
      "A": "Frühe Stentthrombose mit Reinfarkt",
      "B": "Chronische Aorteninsuffizienz mit Austin-Flint-Geräusch bei bekannter Klappenerkrankung",
      "C": "Dressler-Syndrom als Autoimmunreaktion nach Myokardschaden",
      "D": "Rechtsventrikuläre Dekompensation durch Lungenembolie"
    },
    "answer": "C",
    "explanation": "Das Dressler-Syndrom tritt Wochen nach Infarkt oder Herzoperation auf und wird mit ASS oder NSAR behandelt. Antikoagulation wird vermieden, um Einblutung ins Perikard zu verhindern.",
    "id": 20
  },
  {
    "domain": "kv_koronar",
    "question": "Bei einem Patienten mit akutem Myokardinfarkt zeigt sich ein Lungenödem mit Rasselgeräuschen über allen Lungenfeldern, Blutdruck 130/80 mmHg. Welcher Killip-Grad liegt vor?",
    "options": {
      "A": "Killip III (Lungenödem)",
      "B": "Killip I (keine Herzinsuffizienz)",
      "C": "Killip II (basale Rasselgeräusche und dritter Herzton)",
      "D": "Killip IV (kardiogener Schock)"
    },
    "answer": "A",
    "explanation": "Killip I bedeutet keine Zeichen der Herzinsuffizienz, II Rasselgeräusche über unteren Lungenfeldern, III ein Lungenödem und IV den kardiogenen Schock mit Hypotonie. Der Blutdruck ist hier noch normal.",
    "id": 21
  },
  {
    "domain": "kv_koronar",
    "question": "Ein Patient im kardiogenen Schock nach Vorderwandinfarkt hat einen mittleren arteriellen Druck von 55 mmHg. Welche Katecholamin-Strategie ist laut Leitlinie üblich?",
    "options": {
      "A": "Dauerinfusion von Nitroglycerin zur Senkung der Nachlast im Schock",
      "B": "Betablocker intravenös zur Senkung der Herzfrequenz und des Sauerstoffbedarfs",
      "C": "Rascher Volumenbolus von 3 Litern Kristalloid zur Füllung des Herzens",
      "D": "Noradrenalin zur Blutdruckstabilisierung und frühe Revaskularisation"
    },
    "answer": "D",
    "explanation": "Im kardiogenen Schock steht die Revaskularisation des Infarktgefäßes im Vordergrund. Zur Kreislaufstützung wird Noradrenalin bevorzugt. Große Volumenmengen und Betablocker verschlechtern ein Pumpversagen.",
    "id": 22
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Aussage über Morphin beim akuten Koronarsyndrom ist richtig?",
    "options": {
      "A": "Morphin ist Mittel der ersten Wahl und beschleunigt die Wirkung von Ticagrelor im Akutfall",
      "B": "Morphin lindert Schmerz, kann aber die Resorption oraler P2Y12-Hemmer verzögern",
      "C": "Morphin ist wegen der Atemdepression bei jedem Herzinfarkt ausgeschlossen",
      "D": "Morphin verbessert die Prognose durch Senkung des Troponinspiegels im Blut"
    },
    "answer": "B",
    "explanation": "Opioide verzögern die gastrale Aufnahme und die Wirkung oraler Plättchenhemmer. Bei starken Schmerzen können sie dennoch titriert gegeben werden. Eine Prognoseverbesserung ist nicht belegt.",
    "id": 23
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Aussage zur stabilen Angina pectoris (CCS II) trifft zu?",
    "options": {
      "A": "Beschwerden schon in Ruhe, Dauer über 30 Minuten, mit Schweißausbruch und Übelkeit",
      "B": "Beschwerden bei geringster Belastung wie Waschen oder Ankleiden, Besserung nach Nitrogabe",
      "C": "Beschwerden fehlen bei Belastung, nachts im Liegen mit Besserung im Sitzen",
      "D": "Beschwerden bei stärkerer Belastung, etwa Treppensteigen über ein Stockwerk, Besserung in Ruhe"
    },
    "answer": "D",
    "explanation": "Die CCS-Klassifikation teilt die Angina nach Belastbarkeit ein. Klasse II bedeutet leichte Einschränkung, Klasse III deutliche Einschränkung, Klasse IV Beschwerden bei geringster Belastung oder in Ruhe.",
    "id": 24
  },
  {
    "domain": "kv_koronar",
    "question": "Bei einem 45-jährigen Mann mit atypischer Brustschmerzsymptomatik und niedriger bis mittlerer Vortestwahrscheinlichkeit für KHK ist welche Untersuchung als erste bildgebende Maßnahme sinnvoll?",
    "options": {
      "A": "Sofortige invasive Koronarangiografie mit Intervention",
      "B": "Belastungs-EKG als alleiniger Beweis für eine KHK",
      "C": "Lungenfunktionsprüfung mit Bodyplethysmografie",
      "D": "Koronar-CT-Angiografie zum Ausschluss einer relevanten Stenose"
    },
    "answer": "D",
    "explanation": "Bei niedriger bis mittlerer Vortestwahrscheinlichkeit eignet sich die CT-Angiografie wegen ihres hohen negativen Vorhersagewerts. Die invasive Angiografie bleibt hoher Wahrscheinlichkeit vorbehalten.",
    "id": 25
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Aussage zur Prinzmetal-Angina trifft zu?",
    "options": {
      "A": "Fixierte 90-prozentige Stenose, Behandlung mit nichtselektiven Betablockern",
      "B": "Belastungsabhängige Beschwerden mit ST-Senkungen und gutem Ansprechen auf Betablocker",
      "C": "Plötzlicher Gefäßverschluss mit Troponinanstieg, Behandlung mit Clopidogrel als Dauertherapie",
      "D": "Koronarspasmus mit nächtlichen Ruheschmerzen, Kalziumantagonisten wirken"
    },
    "answer": "D",
    "explanation": "Die vasospastische Angina zeigt vorübergehende ST-Hebungen. Kalziumantagonisten und Nitrate helfen, nichtselektive Betablocker können den Spasmus verstärken.",
    "id": 26
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Aussage zu Betablockern bei Kokain-assoziiertem Brustschmerz ist richtig?",
    "options": {
      "A": "Betablocker meiden, da alpha-Stimulation den Koronarspasmus verstärken kann",
      "B": "Betablocker als Mittel der Wahl, weil sie die Herzfrequenz rasch normalisieren",
      "C": "Betablocker als Infusion, da sie die Kokainwirkung im Gewebe aufheben",
      "D": "Betablocker sind unbedenklich, solange die Dosis niedrig gewählt wird"
    },
    "answer": "A",
    "explanation": "Bei Kokain wird zunächst mit Benzodiazepinen, Nitraten und Kalziumantagonisten behandelt. Betablocker können die alpha-vermittelte Vasokonstriktion unverändert lassen und den Spasmus verschlimmern.",
    "id": 27
  },
  {
    "domain": "kv_koronar",
    "question": "Welche EKG-Konstellation passt zu einem Wellens-Syndrom?",
    "options": {
      "A": "Delta-Welle und kurze PQ-Zeit als Hinweis auf eine akzessorische Leitungsbahn",
      "B": "Hohe spitze T-Wellen in V2 bis V4 als Hinweis auf eine Hyperkaliämie",
      "C": "Tiefe oder biphasische T-Negativierung in V2 und V3 bei schmerzfreiem Patienten",
      "D": "Diffuse konkave ST-Hebungen mit PR-Senkungen als Zeichen der Perikarditis im Frühstadium"
    },
    "answer": "C",
    "explanation": "Das Wellens-Zeichen deutet auf eine hochgradige proximale RIVA-Stenose hin; ein Belastungstest ist riskant, es ist eine zeitnahe Angiografie angezeigt.",
    "id": 28
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Revaskularisation wird bei einem Diabetiker mit koronarer Dreigefäßerkrankung und hohem SYNTAX-Score bevorzugt?",
    "options": {
      "A": "Medikamentöse Therapie ohne Revaskularisation, da Bypass bei Diabetes ungeeignet ist",
      "B": "Elektive Fibrinolyse mit Tenecteplase bei hohem SYNTAX-Score und stabiler Angina",
      "C": "Bypassoperation, besonders bei RIVA-Beteiligung und erhaltener Pumpfunktion",
      "D": "Ballondilatation einer einzelnen Stenose ohne Stentimplantation bei Mehrgefäßerkrankung"
    },
    "answer": "C",
    "explanation": "Bei Mehrgefäßerkrankung und Diabetes ist die Bypassoperation der PCI überlegen, vor allem bei hohem SYNTAX-Score und Hauptstammbeteiligung.",
    "id": 29
  },
  {
    "domain": "kv_koronar",
    "question": "Ein Patient mit Vorhofflimmern erhält nach PCI mit Stent eine Therapie. Welche Kombination ist laut Leitlinie üblich?",
    "options": {
      "A": "Dreifachtherapie mit ASS, Clopidogrel und Antikoagulans über 12 Monate",
      "B": "ASS als Monotherapie ohne Antikoagulation",
      "C": "Orales Antikoagulans plus ein Plättchenhemmer, meist Clopidogrel",
      "D": "Phenprocoumon als einzige Therapie ohne Plättchenhemmer"
    },
    "answer": "C",
    "explanation": "Die Dreifachtherapie wird kurz gehalten (bis zu einer Woche), danach Antikoagulans plus Clopidogrel. Das senkt Blutungen, ohne den Stentschutz zu gefährden.",
    "id": 30
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Konstellation macht eine Lysetherapie beim STEMI absolut kontraindiziert?",
    "options": {
      "A": "Alter über 60 Jahre ohne weitere Risikofaktoren",
      "B": "Behandelte arterielle Hypertonie mit Blutdruck 140/90 mmHg",
      "C": "Vorangegangene intrakranielle Blutung",
      "D": "Voraufgegangene Bypassoperation vor 5 Jahren"
    },
    "answer": "C",
    "explanation": "Absolute Kontraindikationen sind frühere intrakranielle Blutung, ischämischer Schlaganfall in den letzten 6 Monaten, ZNS-Neoplasie, aktive Blutung und Aortendissektion.",
    "id": 31
  },
  {
    "domain": "kv_koronar",
    "question": "Ein Patient mit akutem Brustschmerz hat einen Blutdruckunterschied von 40 mmHg zwischen beiden Armen und zerreißenden Rückenschmerz. Welche Maßnahme ist vor einer Antikoagulation wichtig?",
    "options": {
      "A": "Aortendissektion ausschließen, etwa per CT-Angiografie",
      "B": "ASS und Heparin sofort in doppelter Dosis, weil ein STEMI wahrscheinlich ist",
      "C": "Sofortige Lyse, weil das Troponin unabhängig von der Ursache ansteigt",
      "D": "Belastungstest zur Klärung der Diagnose vor weiterer Therapie"
    },
    "answer": "A",
    "explanation": "Ein Blutdruckunterschied und ein zerreißender Schmerz sind Zeichen einer Aortendissektion. Antikoagulation oder Lyse wäre hier gefährlich.",
    "id": 32
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Aussage zur Takotsubo-Kardiomyopathie ist richtig?",
    "options": {
      "A": "Verschluss der rechten Kranzarterie, daher ist eine Stentimplantation nötig",
      "B": "Stressauslöser, apikale Ballonierung und unauffällige Koronararterien in der Angiografie",
      "C": "Junge Männer nach Kokainkonsum mit Koronarspasmus und Thrombusbildung im Gefäß",
      "D": "Fieber und CRP-Anstieg nach Virusinfektion mit Beteiligung des Herzmuskels"
    },
    "answer": "B",
    "explanation": "Typisch sind postmenopausale Frauen, ein Auslöser mit emotionalem oder körperlichem Stress, EKG-Veränderungen wie bei Infarkt und eine meist reversible Wandbewegungsstörung ohne Koronarstenose.",
    "id": 33
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Aussage zu Frauen mit akutem Koronarsyndrom ist zutreffend?",
    "options": {
      "A": "Kaum Beschwerden, deshalb liegt bei ihnen selten ein Herzinfarkt vor",
      "B": "Häufiger atypische Beschwerden wie Übelkeit, Dyspnoe oder Rückenschmerz",
      "C": "Infarkte treten erst nach der Menopause auf und verlaufen typisch",
      "D": "Schlechtes Ansprechen auf Thrombozytenaggregationshemmer wegen hormoneller Faktoren"
    },
    "answer": "B",
    "explanation": "Frauen und Diabetiker präsentieren sich häufiger atypisch, was zu Verzögerungen führt. Die Diagnostik und Behandlung folgen denselben Leitlinien wie bei Männern.",
    "id": 34
  },
  {
    "domain": "kv_koronar",
    "question": "Was bedeutet ein Anstieg von hochsensitivem Troponin bei einem Patienten mit terminaler Niereninsuffizienz ohne Brustschmerz?",
    "options": {
      "A": "Der Wert beweist einen akuten Myokardinfarkt und verlangt die sofortige Lyse",
      "B": "Ein Laborfehler, der ohne weitere Konsequenz ignoriert werden kann",
      "C": "Hinweis auf eine isolierte Leberschädigung ohne Bezug zum Herzen",
      "D": "Unspezifisch, Beurteilung nach Dynamik und Klinik"
    },
    "answer": "D",
    "explanation": "Troponin kann bei Niereninsuffizienz, Herzinsuffizienz, Sepsis oder Lungenembolie dauerhaft erhöht sein. Entscheidend ist der Anstieg oder Abfall im Verlauf in Verbindung mit Symptomen oder EKG-Veränderungen.",
    "id": 35
  },
  {
    "domain": "kv_koronar",
    "question": "Ein Patient berichtet von Angina bei Belastung seit zwei Monaten, keine Veränderung. Welche medikamentöse Basistherapie ist indiziert?",
    "options": {
      "A": "Betablocker oder Kalziumantagonist gegen Beschwerden plus ASS und Statin gegen Ereignisse",
      "B": "Nitroglycerin-Spray bei Bedarf allein, eine Dauertherapie ist nicht nötig",
      "C": "Orales Heparin zur Gerinnungshemmung und Diuretika zur Entlastung des Herzens",
      "D": "Digoxin und Amiodaron zur Rhythmusstabilisierung bei bekannter Belastungsangina"
    },
    "answer": "A",
    "explanation": "Bei chronischem Koronarsyndrom werden Antianginosa zur Beschwerdekontrolle gegeben und ASS plus Statin zur Verhinderung von Ereignissen. Nitrospray dient der Akuttherapie.",
    "id": 36
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Aufklärung ist vor einer Koronarangiografie bei einem Patienten mit Diabetes und Metformintherapie besonders zu beachten?",
    "options": {
      "A": "Metformin in doppelter Dosis geben, um das Kontrastmittel zu neutralisieren",
      "B": "Bei eingeschränkter Nierenfunktion Metformin um die Kontrastmittelgabe pausieren",
      "C": "Kontrastmittel bei Diabetes verbieten und stattdessen nichtinvasiv untersuchen",
      "D": "Metformin vier Wochen vor und nach der Untersuchung weglassen und Insulin verordnen"
    },
    "answer": "B",
    "explanation": "Bei eGFR unter 30 oder akutem Nierenschaden pausiert man Metformin wegen des Risikos der Laktatazidose. Kontrastmittelnephropathie wird durch Hydratation vermieden.",
    "id": 37
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Lokalisation des Infarkts passt zu ST-Hebungen in I, aVL und V5 bis V6?",
    "options": {
      "A": "Inferiorer Infarkt durch Verschluss der rechten Kranzarterie mit Beteiligung der Hinterwand",
      "B": "Septaler Infarkt mit alleiniger Beteiligung der Ableitung V1",
      "C": "Rechtsventrikulärer Infarkt mit Beteiligung von V4R und Hypotonie",
      "D": "Lateralwandinfarkt, meist Verschluss des R. circumflexus oder eines Diagonalasts"
    },
    "answer": "D",
    "explanation": "Die Ableitungen I, aVL, V5 und V6 blicken auf die Lateralwand des linken Ventrikels. Die Hinterwand zeigt sich in II, III, aVF, die Vorderwand in V1 bis V4.",
    "id": 38
  },
  {
    "domain": "kv_koronar",
    "question": "Ein Patient hat 30 Minuten nach Beginn der Beschwerden normale Troponinwerte, aber ST-Senkungen von 0,2 mV in V4 bis V6 und Ruheschmerz. Wie ist er einzuordnen?",
    "options": {
      "A": "Hochrisiko-ACS, Troponin kann noch normal sein, daher Kontrolle und Angiografie erwägen",
      "B": "Kein ACS, weil das Troponin normal ist, daher Entlassung nach Hause mit ambulanter Kontrolle",
      "C": "Gesicherter STEMI, daher Lyse ohne weitere Diagnostik",
      "D": "Stabile Angina, Entlassung mit Nitrospray genügt"
    },
    "answer": "A",
    "explanation": "Troponin steigt erst 3 bis 4 Stunden nach Infarktbeginn an. ST-Senkungen mit Ruheschmerz sprechen für ein Hochrisiko-ACS, das monitorüberwacht wird. Eine Lyse ist beim NSTEMI nicht indiziert.",
    "id": 39
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Zeitvorgabe gilt für die Fibrinolyse nach STEMI-Diagnose, wenn eine PCI nicht rechtzeitig möglich ist?",
    "options": {
      "A": "Beginn innerhalb von 6 Stunden nach Eintreffen in der Klinik",
      "B": "Beginn innerhalb von 10 Minuten nach Diagnose",
      "C": "Beginn nach 60 Minuten Beobachtungsphase",
      "D": "Beginn erst nach negativem Troponin-Verlauf"
    },
    "answer": "B",
    "explanation": "Fibrinolyse ist umso wirksamer, je früher sie beginnt. Das Zeitziel nach STEMI-Diagnose beträgt 10 Minuten. Troponin-Verlauf wird nicht abgewartet.",
    "id": 40
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Medikamentengruppe verbessert nach Herzinfarkt mit eingeschränkter linksventrikulärer Funktion die Prognose und wird früh begonnen?",
    "options": {
      "A": "ACE-Hemmer, bei Unverträglichkeit Sartane",
      "B": "Klasse-I-Antiarrhythmika wie Flecainid",
      "C": "Kurzwirksame Dihydropyridine wie Nifedipin",
      "D": "Schleifendiuretika als Dauertherapie ohne Herzinsuffizienz"
    },
    "answer": "A",
    "explanation": "ACE-Hemmer verhindern das linksventrikuläre Remodeling und senken die Sterblichkeit. Flecainid erhöhte in der CAST-Studie die Sterblichkeit nach Infarkt.",
    "id": 41
  },
  {
    "domain": "kv_koronar",
    "question": "Wofür steht das Akronym MONA im Zusammenhang mit der Erstversorgung des ACS?",
    "options": {
      "A": "Morphin, Sauerstoff, Nitrat und ASS, heute differenziert statt routinemäßig",
      "B": "Magnesium, Sauerstoff, Natriumbikarbonat und Adrenalin als feste Reihenfolge der Erstversorgung",
      "C": "Metoprolol, Nitrat, Atropin und Amiodaron als Standardregime bei jedem Brustschmerz",
      "D": "Monitor, Notarzt, Anamnese und Labor als Prüfschema der Aufnahme"
    },
    "answer": "A",
    "explanation": "Sauerstoff wird nur bei Sättigung unter 90 Prozent gegeben, Morphin und Nitrate nach Bedarf. ASS bleibt die einzige feste Maßnahme.",
    "id": 42
  },
  {
    "domain": "kv_koronar",
    "question": "Ab welcher Sauerstoffsättigung ist beim akuten Koronarsyndrom eine Sauerstoffgabe empfohlen?",
    "options": {
      "A": "Bei Sättigung unter 98 Prozent",
      "B": "Bei jedem Patienten mit Brustschmerz, unabhängig von der Sättigung",
      "C": "Bei Sättigung unter 90 Prozent",
      "D": "Erst bei Sättigung unter 70 Prozent"
    },
    "answer": "C",
    "explanation": "Routinemäßiger Sauerstoff bei normaler Sättigung kann schaden und vergrößert eventuell das Infarktareal. Die Grenze liegt bei 90 Prozent.",
    "id": 43
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Rolle spielt der HEART-Score in der Notaufnahme?",
    "options": {
      "A": "Berechnung der Heparindosis nach Körpergewicht und Nierenfunktion beim ACS",
      "B": "Schätzung des Risikos schwerer kardialer Ereignisse bei Brustschmerz zur Entlassungsentscheidung",
      "C": "Beurteilung der Schwere einer Herzinsuffizienz nach der NYHA-Klassifikation im Verlauf",
      "D": "Einteilung des Schweregrads einer Aortenstenose anhand der Klappenöffnungsfläche"
    },
    "answer": "B",
    "explanation": "Der HEART-Score kombiniert Anamnese, EKG, Alter, Risikofaktoren und Troponin. Niedrige Werte erlauben bei zusätzlich unauffälligem Troponin eine sichere Entlassung.",
    "id": 44
  },
  {
    "domain": "kv_koronar",
    "question": "Ein Patient nimmt Ticagrelor und klagt über Atemnot ohne Zeichen einer Herzinsuffizienz. Was ist die wahrscheinlichste Erklärung?",
    "options": {
      "A": "Lungenödem durch Natriumretention unter Ticagrelor mit Gewichtszunahme",
      "B": "Dyspnoe als bekannte Nebenwirkung von Ticagrelor durch Adenosin-Effekte",
      "C": "Bronchokonstriktion unter Ticagrelor mit einem echten Asthmaanfall",
      "D": "Pneumonie durch Immunsuppression, die der Wirkstoff als Nebenwirkung auslöst"
    },
    "answer": "B",
    "explanation": "Die Dyspnoe unter Ticagrelor tritt bei bis zu jedem sechsten Patienten auf und ist meist mild und selbstlimitierend. Sie wird mit einer Veränderung der Adenosinwirkung erklärt.",
    "id": 45
  },
  {
    "domain": "kv_koronar",
    "question": "Wie lange sollte nach Infarkt eine Rehabilitation üblicherweise beginnen?",
    "options": {
      "A": "Erst nach 6 Monaten Bettruhe",
      "B": "Mit Frühmobilisation im Krankenhaus und Anschlussheilbehandlung innerhalb von Wochen",
      "C": "Nach Abschluss der Statintherapie nach einem Jahr",
      "D": "Rehabilitation wird nicht empfohlen, da Belastung Reinfarkte auslöst"
    },
    "answer": "B",
    "explanation": "Kardiale Rehabilitation senkt Sterblichkeit und Wiederaufnahmen. Sie umfasst Training, Risikofaktorenmanagement und Schulung.",
    "id": 46
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Kombination beschreibt eine Stentthrombose am besten?",
    "options": {
      "A": "Langsam zunehmende Belastungsangina Jahre nach Implantation durch Neoatherosklerose im Stent",
      "B": "Allergische Reaktion auf das Kontrastmittel mit Kreislaufkollaps nach Katheter",
      "C": "Perikarderguss durch Perforation der Koronararterie bei Ballondilatation",
      "D": "Plötzlicher Verschluss des Stents mit STEMI"
    },
    "answer": "D",
    "explanation": "Die Stentthrombose ist selten, aber lebensbedrohlich. Der wichtigste vermeidbare Auslöser ist das eigenmächtige Absetzen der dualen Therapie.",
    "id": 47
  },
  {
    "domain": "kv_koronar",
    "question": "Ein 54-jähriger Patient mit Brustschmerz hat im Ruhe-EKG eine ST-Hebung in aVR und diffuse ST-Senkungen. Was ist die wichtigste Differenzialdiagnose?",
    "options": {
      "A": "Perikarditis mit diffusen ST-Hebungen, PR-Senkungen und Besserung im Sitzen nach vorn gebeugt",
      "B": "Hauptstammstenose oder Mehrgefäßerkrankung mit ausgedehnter subendokardialer Ischämie",
      "C": "Frühe Repolarisation bei jungen, sportlichen Männern mit konkaven ST-Hebungen und stabilem Verlauf",
      "D": "Hyperkaliämie mit spitzen T-Wellen, verbreiterten QRS-Komplexen und flacher werdenden P-Wellen"
    },
    "answer": "B",
    "explanation": "Die ST-Hebung in aVR mit diffusen Senkungen weist auf einen Hauptstammverschluss oder ein Mehrgefäßleiden hin und erfordert eine rasche Angiografie.",
    "id": 48
  },
  {
    "domain": "kv_koronar",
    "question": "Ein Patient wird mit STEMI kathetergestützt behandelt. Welcher Zeitraum gilt als Ziel von der Diagnose bis zum Draht-Durchtritt in Zentren?",
    "options": {
      "A": "Höchstens 6 Stunden, danach verliert die PCI den Nutzen für den Patienten",
      "B": "Höchstens 24 Stunden bei stabilem Blutdruck",
      "C": "Höchstens 60 Minuten bei direkter Aufnahme im PCI-Zentrum",
      "D": "Höchstens 30 Tage bei elektiver Planung"
    },
    "answer": "C",
    "explanation": "Ziel ist eine Verzögerung von nicht mehr als 60 Minuten bei Aufnahme im PCI-Zentrum und höchstens 90 Minuten bei Übernahme von einem anderen Krankenhaus.",
    "id": 49
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Aussage zur Statintherapie bei ACS ist richtig?",
    "options": {
      "A": "Statine werden erst nach einem Jahr stabiler Remission begonnen",
      "B": "Statine sind bei ACS wegen des Rhabdomyolyse-Risikos kontraindiziert",
      "C": "Hochintensive Statintherapie wird früh begonnen",
      "D": "Statine werden gegeben, wenn das LDL über 250 mg/dl liegt"
    },
    "answer": "C",
    "explanation": "Früher Beginn hochintensiver Statintherapie senkt Ereignisse. Rhabdomyolyse ist selten. Das Zielniveau wird mit Ezetimib ergänzt, wenn nötig.",
    "id": 50
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Wirkung hat Ranolazin?",
    "options": {
      "A": "Hemmung der Cyclooxygenase mit Verringerung der Thrombozytenaggregation im Gefäß",
      "B": "Blockade der Betarezeptoren mit Senkung der Herzfrequenz und des Blutdrucks",
      "C": "Hemmung des späten Natriumstroms, Linderung der Angina ohne Senkung von Frequenz oder Druck",
      "D": "Hemmung der Reninaktivität mit Senkung der Nachlast über das Renin-System"
    },
    "answer": "C",
    "explanation": "Ranolazin ist Zusatztherapie bei chronischem Koronarsyndrom. Ivabradin dagegen senkt die Herzfrequenz über den If-Kanal.",
    "id": 51
  },
  {
    "domain": "kv_koronar",
    "question": "Was ist ein Ausschlusskriterium für Ivabradin?",
    "options": {
      "A": "Vorhofflimmern, da der Wirkstoff den Sinusknoten voraussetzt",
      "B": "Sinusrhythmus mit Ruhepuls von 80 pro Minute bei Angina",
      "C": "Stabile Angina pectoris bei Betablocker-Unverträglichkeit",
      "D": "Behandelte Hypertonie mit Ramipril und gutem Blutdruck"
    },
    "answer": "A",
    "explanation": "Ivabradin wirkt am Sinusknoten und ist bei Vorhofflimmern wirkungslos. Es wird bei Sinusrhythmus und Herzfrequenz über 70 pro Minute eingesetzt.",
    "id": 52
  },
  {
    "domain": "kv_koronar",
    "question": "Eine 67-jährige Patientin hat seit 10 Minuten Brustschmerz in Ruhe, das EKG ist unauffällig, Troponin nach 1 Stunde deutlich angestiegen. Welche Diagnose wird gestellt?",
    "options": {
      "A": "STEMI",
      "B": "Instabile Angina pectoris",
      "C": "Stabile Angina pectoris",
      "D": "NSTEMI"
    },
    "answer": "D",
    "explanation": "Ein Troponinanstieg ohne ST-Hebung ist ein NSTEMI. Bei instabiler Angina ist das Troponin normal. Die Therapie umfasst Plättchenhemmung, Antikoagulation und Angiografie je nach Risiko.",
    "id": 53
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Antikoagulation wird bei einem Patienten mit NSTEMI und eingeschränkter Nierenfunktion (eGFR 25) bevorzugt?",
    "options": {
      "A": "Enoxaparin in voller Standarddosis ohne weitere Anpassung an die Nierenfunktion",
      "B": "Rivaroxaban in Standarddosis als Ersatz für die parenterale Antikoagulation",
      "C": "Unfraktioniertes Heparin mit aPTT-Steuerung, da Enoxaparin renal eliminiert wird",
      "D": "Fondaparinux 2,5 mg bei Niereninsuffizienz ohne weitere Kontrolle der Nierenwerte"
    },
    "answer": "C",
    "explanation": "Niedermolekulare Heparine und Fondaparinux kumulieren bei eingeschränkter Nierenfunktion. Unfraktioniertes Heparin ist steuerbar und mit Protamin antagonisierbar.",
    "id": 54
  },
  {
    "domain": "kv_koronar",
    "question": "Bei welchem Befund sollte nach Erstversorgung eines NSTEMI innerhalb von 2 Stunden eine Koronarangiografie erfolgen?",
    "options": {
      "A": "Normale Hämodynamik bei beschwerdefreiem Patienten ohne Rhythmusstörung",
      "B": "Refraktäre Angina, hämodynamische Instabilität oder lebensbedrohliche Rhythmusstörung",
      "C": "Hohes Alter über 85 Jahre ohne weitere Risikokonstellation",
      "D": "Ausgeschlossene KHK im Vorjahr bei stabilen Beschwerden im Verlauf"
    },
    "answer": "B",
    "explanation": "Die sofortige invasive Strategie gilt für sehr hohes Risiko. Bei Hochrisikopatienten ohne Instabilität reicht eine frühe Angiografie innerhalb von 24 Stunden.",
    "id": 55
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Aussage über die Rolle von Heparin bei der primären PCI trifft zu?",
    "options": {
      "A": "Heparin wird erst Tage nach der PCI begonnen, damit die Gerinnung nicht gehemmt wird",
      "B": "Gewichtsadaptiert während der PCI gegeben, Kontrolle über die ACT",
      "C": "Heparin ersetzt die Plättchenhemmung, daher wird auf ASS und P2Y12-Hemmer verzichtet",
      "D": "Heparin ist während der PCI wegen der Blutungsgefahr am Zugang kontraindiziert"
    },
    "answer": "B",
    "explanation": "Antikoagulation und duale Plättchenhemmung ergänzen sich. Heparin hemmt die plasmatische Gerinnung, P2Y12-Hemmer und ASS die Plättchenfunktion.",
    "id": 56
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Erstmaßnahme ist bei Kammerflimmern im Rahmen eines akuten Infarkts entscheidend?",
    "options": {
      "A": "Betablocker zur Frequenzsenkung nach dem Schock",
      "B": "Synchronisierte Kardioversion mit 50 J, Sedierung",
      "C": "Atropin 0,5 mg intravenös zur Anhebung der Frequenz",
      "D": "Sofortige Defibrillation nach Reanimationsalgorithmus"
    },
    "answer": "D",
    "explanation": "Kammerflimmern ist ein nicht perfundierender Rhythmus, der defibrilliert wird. Die Kardioversion erfolgt bei Tachykardie mit Puls.",
    "id": 57
  },
  {
    "domain": "kv_koronar",
    "question": "Wie lange nach einem unkomplizierten Infarkt gilt üblicherweise ein Fahrverbot für private Pkw laut Begutachtungsleitlinien?",
    "options": {
      "A": "Befristetes Fahrverbot von meist wenigen Wochen",
      "B": "Es gibt nach einem Herzinfarkt kein Fahrverbot, auch bei hochgradiger Einschränkung",
      "C": "Ein Fahrverbot gilt lebenslang, unabhängig von Therapie und Befund",
      "D": "Ein Fahrverbot von zehn Jahren mit anschließender Nachuntersuchung beim Hausarzt"
    },
    "answer": "A",
    "explanation": "Die Fahreignung hängt von Rhythmusstörungen, EF und Revaskularisation ab. Die Aufklärung und Dokumentation obliegen dem behandelnden Arzt.",
    "id": 58
  },
  {
    "domain": "kv_koronar",
    "question": "Wie berechnet man den Anteil der Herzkranzgefäße bei einer 70-prozentigen Lumeneinengung des Durchmessers?",
    "options": {
      "A": "Die Fläche verringert sich ebenfalls um 70 Prozent, da sie linear vom Durchmesser abhängt",
      "B": "Die Fläche verringert sich um 35 Prozent, da der Radius halb so stark zählt",
      "C": "Die Querschnittsfläche sinkt um etwa 91 Prozent",
      "D": "Die Fläche bleibt unverändert, da der Umfang des Gefäßes maßgeblich ist"
    },
    "answer": "C",
    "explanation": "Die Fläche steigt mit dem Quadrat des Radius: 0,3 mal 0,3 ist 0,09, also bleiben 9 Prozent der Fläche, 91 Prozent gehen verloren. Deshalb sind hochgradige Stenosen klinisch relevant.",
    "id": 59
  },
  {
    "domain": "kv_koronar",
    "question": "Wofür wird die Fraktionelle Flussreserve (FFR) bei Koronarangiografie genutzt?",
    "options": {
      "A": "Messung des linksventrikulären Auswurfs mit dem Druckdraht, ein Wert unter 50 Prozent spricht für Pumpschwäche",
      "B": "Bestimmung des Cholesterinspiegels in der Gefäßwand durch Druckmessung, Werte über 200 mg/dl gelten als krankhaft",
      "C": "Berechnung der Gerinnungszeit während der Katheteruntersuchung am Draht, um die Heparindosis anzupassen",
      "D": "Beurteilung der funktionellen Relevanz einer mittelgradigen Stenose, Wert unter 0,80 deutet auf Ischämie"
    },
    "answer": "D",
    "explanation": "Mit einem Druckdraht wird der Druckabfall über der Stenose gemessen. Bei FFR unter 0,80 profitiert der Patient meist von einer Revaskularisation.",
    "id": 60
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Gruppe von Patienten hat nach Infarkt mit PCI am ehesten eine Indikation zu verlängerter Doppelplättchenhemmung über 12 Monate hinaus?",
    "options": {
      "A": "Aktive gastrointestinale Blutung mit Transfusionsbedarf in der Vorgeschichte",
      "B": "Frühere intrakranielle Blutung mit bleibendem neurologischem Defizit",
      "C": "Hohes ischämisches und niedriges Blutungsrisiko",
      "D": "Schwere Thrombozytopenie mit Werten unter 50.000 pro Mikroliter"
    },
    "answer": "C",
    "explanation": "Die Entscheidung folgt einer Abwägung von Ischämie- und Blutungsrisiko. Blutungsfälle sprechen für Verkürzung der Therapie.",
    "id": 61
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Maßnahme senkt das Risiko von Kontrastmittel-induziertem Nierenversagen vor Koronarangiografie am wirksamsten?",
    "options": {
      "A": "Gabe von Furosemid zur forcierten Ausschwemmung und Kontrolle der Urinmenge",
      "B": "Zusätzliche Gabe von NSAR zur Schmerzlinderung nach der Untersuchung",
      "C": "Fastenzeit von 24 Stunden ohne Flüssigkeit vor dem Eingriff",
      "D": "Ausreichende Hydratation und möglichst geringe Kontrastmittelmenge"
    },
    "answer": "D",
    "explanation": "Die Prophylaxe besteht aus isotoner Infusion und Meidung nephrotoxischer Substanzen wie NSAR. Diuretika können das Risiko erhöhen.",
    "id": 62
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Aussage zum Post-Infarkt-Herzbeutelerguss mit Hämoperikard bei Ventrikelruptur ist richtig?",
    "options": {
      "A": "Tamponade mit Hypotonie, gestauten Halsvenen und leisen Herztönen",
      "B": "Lungenembolie mit Zeichen der Rechtsherzbelastung und Hypoxie",
      "C": "Pneumothorax mit einseitig aufgehobenem Atemgeräusch und Hyperresonanz",
      "D": "Perikarditis mit Reibegeräusch, die allein mit ASS therapiert wird"
    },
    "answer": "A",
    "explanation": "Die Beck-Trias aus Hypotonie, Halsvenenstauung und leisen Herztönen kennzeichnet die Tamponade. Entlastung und operative Versorgung sind erforderlich.",
    "id": 63
  },
  {
    "domain": "kv_koronar",
    "question": "Welche ST-Strecken-Veränderung beschreibt ein persistierender ST-Hebung Wochen nach Infarkt mit Q-Zacken am ehesten?",
    "options": {
      "A": "Linksventrikuläres Aneurysma",
      "B": "Frische Stentthrombose",
      "C": "Perikarditis epistenocardica",
      "D": "Akute Lungenembolie"
    },
    "answer": "A",
    "explanation": "Eine anhaltende ST-Hebung nach Infarkt spricht für ein Aneurysma der Vorderwand. Komplikationen sind Thromben, Rhythmusstörungen und Herzinsuffizienz.",
    "id": 64
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Aussage über den Wirkungsmechanismus von Alteplase ist richtig?",
    "options": {
      "A": "Es hemmt Faktor Xa und verhindert die Thrombinbildung",
      "B": "Es blockiert den Thrombozytenrezeptor GPIIb/IIIa",
      "C": "Es hemmt die Vitamin-K-Epoxid-Reduktase",
      "D": "Es aktiviert Plasminogen zu Plasmin, das Fibrin auflöst"
    },
    "answer": "D",
    "explanation": "Fibrinolytika wandeln Plasminogen in Plasmin um. Faktor-Xa-Hemmer sind Rivaroxaban und Apixaban, Cumarine hemmen die Vitamin-K-Epoxid-Reduktase.",
    "id": 65
  },
  {
    "domain": "kv_koronar",
    "question": "Eine Patientin mit Verdacht auf ACS hat Schmerzen im Oberbauch und Übelkeit, das EKG zeigt ST-Hebungen in III und aVF. Was ist zu tun?",
    "options": {
      "A": "Als inferioren STEMI behandeln und reperfundieren",
      "B": "Gastroskopie veranlassen und die Antikoagulation bis zum Befund abwarten",
      "C": "Als Gastritis behandeln, da Brustschmerzen fehlen, und Protonenpumpenhemmer geben",
      "D": "Abdomen-Sonografie am Folgetag planen und die Patientin bis dahin beobachten"
    },
    "answer": "A",
    "explanation": "Der inferiore Infarkt äußert sich häufig mit Oberbauchschmerz und vagaler Symptomatik. Das EKG bestimmt das Vorgehen.",
    "id": 66
  },
  {
    "domain": "kv_koronar",
    "question": "Wie lautet die Definition einer instabilen Angina pectoris?",
    "options": {
      "A": "Angina bei stärkster Belastung, seit Jahren unverändert und gut behandelt",
      "B": "Neue, zunehmende oder in Ruhe auftretende Angina ohne Troponinanstieg",
      "C": "Angina mit Troponinanstieg und ST-Hebung im EKG",
      "D": "Angina nach Mahlzeiten ohne Abhängigkeit von der Belastung"
    },
    "answer": "B",
    "explanation": "Instabile Angina und NSTEMI werden zum NSTE-ACS zusammengefasst; der Troponinwert trennt sie. Das Risiko für Infarkt ist erhöht.",
    "id": 67
  },
  {
    "domain": "kv_koronar",
    "question": "Welche Aussage zu Betablockern nach Herzinfarkt ohne Herzinsuffizienz ist heute korrekt?",
    "options": {
      "A": "Betablocker sind bei erhaltener EF lebenslang vorgeschrieben und nicht verhandelbar",
      "B": "Nutzen bei erhaltener EF weniger gesichert, bei reduzierter EF klare Indikation",
      "C": "Betablocker sind nach Infarkt kontraindiziert, weil sie die Prognose verschlechtern",
      "D": "Betablocker ersetzen die Statintherapie und werden deshalb statt dieser gegeben"
    },
    "answer": "B",
    "explanation": "Neuere Studien stellen den Routine-Nutzen bei erhaltener EF in Frage. Bei EF unter 40 Prozent bleiben Betablocker wirksam.",
    "id": 68
  },
  {
    "domain": "kv_koronar",
    "question": "Welches Vorgehen ist beim Patienten mit ACS und bekannter Penicillin-Allergie, aber ohne relevante Kontraindikation gegen Plättchenhemmer, zu beachten?",
    "options": {
      "A": "ASS ist wegen einer Kreuzallergie mit Penicillin kontraindiziert",
      "B": "Clopidogrel ist bei Penicillinallergie nicht erlaubt, daher Wechsel auf Heparin",
      "C": "Heparin darf wegen der Allergie nicht gegeben werden, Fondaparinux auch nicht",
      "D": "Kein Einfluss der Allergie auf die Plättchenhemmung"
    },
    "answer": "D",
    "explanation": "Penicillin und Plättchenhemmer sind chemisch nicht verwandt. Eine echte ASS-Allergie wäre ein anderer Sachverhalt.",
    "id": 69
  },
  {
    "domain": "kv_koronar",
    "question": "Wie wird bei akutem Lungenödem im Rahmen eines Infarkts mit Blutdruck 160/100 mmHg zunächst vorgegangen?",
    "options": {
      "A": "Flach lagern und Infusion von 1000 ml Kristalloid zur Stabilisierung des Kreislaufs",
      "B": "Oberkörper hoch, Nitroglycerin, Furosemid und gegebenenfalls nichtinvasive Beatmung",
      "C": "Betablocker intravenös zur Frequenzsenkung und Sedierung mit Midazolam",
      "D": "Atropin zur Beschleunigung der Herzfrequenz und Gabe von Sauerstoff über Maske"
    },
    "answer": "B",
    "explanation": "Nitrate senken die Vorlast, Diuretika verringern das Volumen, CPAP entlastet das Herz. Volumengabe verschlechtert das Ödem.",
    "id": 70
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein 68-jähriger Patient bekommt schon beim langsamen Gehen auf ebener Strecke und beim Anziehen Luftnot und muss pausieren, in Ruhe ist er beschwerdefrei. Welcher NYHA-Klasse entspricht das?",
    "options": {
      "A": "NYHA II: Beschwerden erst bei stärkerer Belastung wie Treppensteigen",
      "B": "NYHA I: Herzerkrankung ohne Einschränkung der körperlichen Leistung",
      "C": "NYHA III: Beschwerden schon bei geringer Alltagsbelastung, in Ruhe keine",
      "D": "NYHA IV: Beschwerden bereits in Ruhe oder bei geringster körperlicher Aktivität"
    },
    "answer": "C",
    "explanation": "Bei NYHA III treten Symptome schon bei leichter Belastung auf, in Ruhe besteht Beschwerdefreiheit. NYHA II bedeutet Beschwerden bei stärkerer Belastung, NYHA IV schon Symptome in Ruhe.",
    "id": 71
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welche Ejektionsfraktion definiert nach ESC-Leitlinie die Herzinsuffizienz mit reduzierter Ejektionsfraktion (HFrEF)?",
    "options": {
      "A": "Linksventrikuläre Ejektionsfraktion zwischen 41 und 49 Prozent",
      "B": "Linksventrikuläre Ejektionsfraktion von 50 Prozent oder mehr",
      "C": "Linksventrikuläre Ejektionsfraktion von 30 Prozent oder weniger",
      "D": "Linksventrikuläre Ejektionsfraktion von 40 Prozent oder weniger"
    },
    "answer": "D",
    "explanation": "HFrEF liegt bei einer EF von 40 Prozent oder weniger vor. Der Bereich 41 bis 49 Prozent heißt leicht reduziert (HFmrEF), ab 50 Prozent spricht man von erhaltener EF (HFpEF).",
    "id": 72
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein Patient mit HFrEF entwickelt unter Ramipril einen trockenen Reizhusten. Das Medikament wird sonst gut vertragen. Was ist der nächste sinnvolle Schritt?",
    "options": {
      "A": "Zusätzliche Gabe eines Antitussivums wie Codein zur Hustendämpfung",
      "B": "Absetzen der gesamten Therapie des Renin-Angiotensin-Systems",
      "C": "Ersatz des ACE-Hemmers durch einen Kalziumkanalblocker wie Verapamil",
      "D": "Wechsel auf einen AT1-Rezeptorblocker wie Candesartan oder Valsartan"
    },
    "answer": "D",
    "explanation": "Der Husten beruht auf dem Bradykinin-Anstieg unter ACE-Hemmern. AT1-Blocker haben diesen Effekt nicht und sind bei Unverträglichkeit die Alternative. Verapamil ist bei HFrEF ungeeignet.",
    "id": 73
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein Patient soll von Enalapril auf Sacubitril/Valsartan umgestellt werden. Was ist vorher unbedingt zu beachten?",
    "options": {
      "A": "Der ACE-Hemmer wird zusammen mit dem ARNI zur Dosisanpassung weitergegeben",
      "B": "Der ACE-Hemmer muss mindestens 36 Stunden vorher abgesetzt sein",
      "C": "Vor der Umstellung muss der Betablocker für eine Woche pausiert werden",
      "D": "Vor der Umstellung muss die Dosis des Schleifendiuretikums verdoppelt werden"
    },
    "answer": "B",
    "explanation": "Die gleichzeitige Hemmung von Neprilysin und ACE erhöht das Risiko eines Angioödems. Deshalb gilt ein Abstand von 36 Stunden nach dem letzten ACE-Hemmer.",
    "id": 74
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welche Betablocker haben bei HFrEF eine gesicherte Prognoseverbesserung?",
    "options": {
      "A": "Atenolol, Propranolol, Sotalol und Pindolol",
      "B": "Metoprololtartrat, Esmolol, Labetalol und Acebutolol",
      "C": "Bisoprolol, Carvedilol, Metoprololsuccinat und Nebivolol",
      "D": "Sotalol, Bisoprolol, Atenolol und Oxprenolol"
    },
    "answer": "C",
    "explanation": "Die Studien zur Prognose bei HFrEF belegen Bisoprolol, Carvedilol, Metoprololsuccinat und Nebivolol. Atenolol, Propranolol und Sotalol gehören nicht zu den empfohlenen Substanzen.",
    "id": 75
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein Patient mit HFrEF erhält Spironolacton. Die Laborkontrolle zeigt Kalium 5,9 mmol/l. Was ist zu tun?",
    "options": {
      "A": "Die Dosis von Spironolacton wegen guter Wirkung steigern",
      "B": "Spironolacton pausieren, Kalium und Kreatinin engmaschig kontrollieren",
      "C": "Zusätzlich Kaliumchlorid-Brause zur Stabilisierung des Gleichgewichts geben",
      "D": "Die Therapie unverändert lassen und in einem Monat erneut kontrollieren"
    },
    "answer": "B",
    "explanation": "MRA können eine Hyperkaliämie verursachen, besonders bei eingeschränkter Nierenfunktion. Bei Kalium über 5,5 mmol/l wird die Dosis reduziert oder pausiert, Kontrollen folgen kurzfristig.",
    "id": 76
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welche Aussage zu SGLT2-Hemmern wie Dapagliflozin oder Empagliflozin bei Herzinsuffizienz trifft zu?",
    "options": {
      "A": "Sie wirken bei Herzinsuffizienz, wenn gleichzeitig ein Diabetes vorliegt",
      "B": "Sie sind bei Herzinsuffizienz kontraindiziert, da sie das Volumen senken",
      "C": "Sie senken Hospitalisierungen und gehören zur Therapie auch ohne Diabetes",
      "D": "Sie ersetzen bei HFrEF den Betablocker und den ACE-Hemmer"
    },
    "answer": "C",
    "explanation": "SGLT2-Hemmer sind in der Leitlinie für HFrEF empfohlen und zeigen auch bei HFpEF Nutzen, unabhängig vom Diabetes. Sie ergänzen die übrige Basistherapie, ersetzen sie aber nicht.",
    "id": 77
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein Patient mit HFrEF im Sinusrhythmus hat trotz maximal verträglicher Betablocker-Dosis eine Ruheherzfrequenz von 82/min. Welches Medikament kommt zusätzlich infrage?",
    "options": {
      "A": "Verapamil zur weiteren Frequenzsenkung bei erhaltenem Sinusrhythmus",
      "B": "Digoxin als Mittel erster Wahl zur Senkung der Sinusfrequenz",
      "C": "Adenosin als Dauertherapie zur Frequenzkontrolle",
      "D": "Ivabradin, wenn die Frequenz bei Sinusrhythmus 70/min oder höher bleibt"
    },
    "answer": "D",
    "explanation": "Ivabradin hemmt den If-Strom im Sinusknoten und ist bei Sinusrhythmus mit Frequenz ab 70/min trotz Betablocker zugelassen. Verapamil ist bei HFrEF negativ inotrop und zu vermeiden.",
    "id": 78
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein 74-jähriger Patient kommt mit akutem Lungenödem, RR 150/90 mmHg, SpO2 85 Prozent, feuchten Rasselgeräuschen. Welche Maßnahme gehört zur Erstversorgung?",
    "options": {
      "A": "Flachlagerung mit Beinhochlagerung, rasche Infusion von einem Liter Kristalloid und Gabe von Sauerstoff",
      "B": "Gabe eines Betablockers intravenös zur Frequenzsenkung und Blutdrucksenkung",
      "C": "Gabe von Heparin als einzige Maßnahme bis zur Klärung der Ursache",
      "D": "Oberkörperhochlagerung, Sauerstoff, Furosemid intravenös und Nitrat bei ausreichendem Blutdruck"
    },
    "answer": "D",
    "explanation": "Das kardiale Lungenödem wird mit sitzender Lagerung, Sauerstoff, Schleifendiuretikum und bei erhaltenem Druck Nitraten behandelt. Volumengabe verschlechtert die Lage.",
    "id": 79
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welchen Aussagewert hat ein niedriger NT-proBNP-Wert in der Notaufnahme bei akuter Luftnot?",
    "options": {
      "A": "Ein niedriger Wert beweist eine chronische Rechtsherzbelastung",
      "B": "Ein niedriger Wert schließt eine Lungenembolie sicher aus",
      "C": "Ein Wert unter 300 pg/ml macht eine akute Herzinsuffizienz sehr unwahrscheinlich",
      "D": "Ein niedriger Wert ist auch bei Niereninsuffizienz und hohem Alter besonders aussagekräftig"
    },
    "answer": "C",
    "explanation": "NT-proBNP hat einen hohen negativen prädiktiven Wert: Unter 300 pg/ml ist eine akute Herzinsuffizienz unwahrscheinlich. Eine Lungenembolie lässt sich damit nicht ausschließen.",
    "id": 80
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welche Untersuchung ist die Basisdiagnostik zur Bestimmung von Ejektionsfraktion und Klappenfunktion bei Verdacht auf Herzinsuffizienz?",
    "options": {
      "A": "Ruhe-EKG mit Auswertung der Herzfrequenz",
      "B": "Transthorakale Echokardiografie",
      "C": "Röntgenaufnahme des Thorax in zwei Ebenen",
      "D": "Spiroergometrie mit Messung der Sauerstoffaufnahme"
    },
    "answer": "B",
    "explanation": "Die Echokardiografie liefert Ejektionsfraktion, Klappenmorphologie, Wandbewegung und Druckverhältnisse. EKG und Röntgen ergänzen, ersetzen sie aber nicht.",
    "id": 81
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein älterer Patient unter Digitoxin klagt über Übelkeit, Sehstörungen mit Gelbsehen und Herzrhythmusstörungen. Kalium liegt bei 3,0 mmol/l. Was trifft zu?",
    "options": {
      "A": "Eine Hypokaliämie schützt vor Digitalisintoxikation und kann belassen werden",
      "B": "Eine Hypokaliämie verstärkt die Digitalistoxizität und muss ausgeglichen werden",
      "C": "Das Gelbsehen ist ein Zeichen einer Unterdosierung der Substanz",
      "D": "Der Spiegel von Kalzium, nicht der von Kalium, bestimmt die Toxizität"
    },
    "answer": "B",
    "explanation": "Niedriges Kalium begünstigt Digitalis-Arrhythmien, da das Glykosid mit Kalium um die Bindung an die Na-K-ATPase konkurriert. Bei Intoxikation: Glykosid pausieren, Kalium ausgleichen, Antidot Digitalis-Antikörper erwägen.",
    "id": 82
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welche Symptomtrias ist typisch für eine symptomatische Aortenklappenstenose?",
    "options": {
      "A": "Fieber, Gewichtsverlust und Nachtschweiß",
      "B": "Hämoptyse, Heiserkeit und Schluckbeschwerden",
      "C": "Palpitationen, Tremor und Schwitzen",
      "D": "Angina pectoris, Synkope und Belastungsdyspnoe"
    },
    "answer": "D",
    "explanation": "Die klassische Trias bei Aortenstenose lautet Angina pectoris, Synkope und Dyspnoe. Das Auftreten dieser Symptome verschlechtert die Prognose deutlich.",
    "id": 83
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Wo hört man das Systolikum der Aortenstenose am lautesten, und wohin wird es fortgeleitet?",
    "options": {
      "A": "5. ICR links medioklavikulär, Fortleitung in die Axilla",
      "B": "2. ICR links parasternal, Fortleitung in den Rücken",
      "C": "2. ICR rechts parasternal, Fortleitung in die Karotiden",
      "D": "4. ICR links parasternal, Fortleitung zum Jugulum"
    },
    "answer": "C",
    "explanation": "Das raue Crescendo-Decrescendo-Systolikum ist über dem Aortenareal am 2. ICR rechts am lautesten und wird in die Halsgefäße fortgeleitet. Die Axilla ist die Fortleitung bei Mitralinsuffizienz.",
    "id": 84
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Eine 81-jährige Patientin hat eine symptomatische hochgradige Aortenstenose und mehrere Begleiterkrankungen mit erhöhtem OP-Risiko. Welches Verfahren ist zu erwägen?",
    "options": {
      "A": "Medikamentöse Therapie mit Nitroglyzerin als Dauertherapie",
      "B": "Ballonvalvuloplastie der Aortenklappe als endgültiges Verfahren der ersten Wahl nach Entscheidung des Herzteams",
      "C": "Beobachtung mit jährlicher Echokardiografie bis zur Synkope",
      "D": "Kathetergestützte Aortenklappenimplantation (TAVI) nach Entscheidung des Herzteams"
    },
    "answer": "D",
    "explanation": "Bei symptomatischer schwerer Aortenstenose ist ein Klappenersatz indiziert. Bei höherem Alter und OP-Risiko wird die TAVI vom Herzteam erwogen, die Medikamente verbessern die Prognose nicht.",
    "id": 85
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein Patient hat eine Aorteninsuffizienz. Welcher Befund passt am besten dazu?",
    "options": {
      "A": "Systolisches Crescendo-Decrescendo mit kleiner Blutdruckamplitude",
      "B": "Pauken des ersten Herztons mit Mitralöffnungston",
      "C": "Holosystolisches Geräusch mit Fortleitung in die Axilla",
      "D": "Diastolisches Decrescendo-Geräusch mit großer Blutdruckamplitude"
    },
    "answer": "D",
    "explanation": "Die Regurgitation in der Diastole erzeugt ein Decrescendo-Diastolikum und eine große Blutdruckamplitude mit niedrigem diastolischem Wert. Typisch sind Quincke-Kapillarpuls und Corrigan-Puls.",
    "id": 86
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Eine 45-jährige Frau mit rheumatischem Fieber in der Kindheit hat Belastungsdyspnoe und neu aufgetretenes Vorhofflimmern. Auskultation: paukender 1. Herzton, Mitralöffnungston, diastolisches Rollen. Welche Antikoagulation ist angezeigt?",
    "options": {
      "A": "Ein NOAK wie Apixaban in Standarddosis",
      "B": "Vitamin-K-Antagonist mit Ziel-INR im therapeutischen Bereich",
      "C": "Acetylsalicylsäure 100 mg als Monotherapie",
      "D": "Keine Antikoagulation, da Vorhofflimmern selten Thromben bildet"
    },
    "answer": "B",
    "explanation": "Bei mittel- bis hochgradiger Mitralstenose mit Vorhofflimmern sind Vitamin-K-Antagonisten Standard, NOAK sind hier nicht zugelassen und unterlegen. Das Thromboembolierisiko ist hoch.",
    "id": 87
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Auskultation: holosystolisches Geräusch mit Punctum maximum an der Herzspitze und Fortleitung in die Axilla. Welcher Befund liegt am wahrscheinlichsten vor?",
    "options": {
      "A": "Aortenklappenstenose",
      "B": "Mitralklappeninsuffizienz",
      "C": "Trikuspidalklappenstenose",
      "D": "Pulmonalklappeninsuffizienz"
    },
    "answer": "B",
    "explanation": "Ein pansystolisches Geräusch über der Herzspitze mit Fortleitung in die Axilla ist typisch für eine Mitralinsuffizienz, das Blut fließt in der Systole zurück in den linken Vorhof.",
    "id": 88
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Bei einem Patienten nach Hinterwandinfarkt kommt es am dritten Tag zu plötzlicher Dyspnoe, neuem lautem Systolikum und Lungenödem. Welche Komplikation ist am wahrscheinlichsten?",
    "options": {
      "A": "Rezidivierende Perikarditis mit Erguss und Reibegeräusch",
      "B": "Ausbildung eines chronischen Aneurysmas mit Thrombus",
      "C": "Neu aufgetretene Aortenklappenstenose",
      "D": "Akute Mitralinsuffizienz durch Papillarmuskelabriss"
    },
    "answer": "D",
    "explanation": "Der Papillarmuskelabriss führt zur akuten schweren Mitralinsuffizienz mit Lungenödem und Schock, oft in den ersten Tagen. Therapie ist die rasche operative Versorgung.",
    "id": 89
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein 28-jähriger Patient mit intravenösem Drogenkonsum hat Fieber seit einer Woche und ein neues Systolikum. Welcher Erreger ist am wahrscheinlichsten?",
    "options": {
      "A": "Streptococcus viridans",
      "B": "Enterococcus faecalis aus dem Urogenitaltrakt",
      "C": "Candida albicans der Mundschleimhaut",
      "D": "Staphylococcus aureus"
    },
    "answer": "D",
    "explanation": "Bei intravenösem Drogenkonsum ist Staphylococcus aureus der häufigste Erreger der akuten Endokarditis, oft an der Trikuspidalklappe. Streptococcus viridans verursacht eher die subakute Form nach Zahnbehandlung.",
    "id": 90
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Wie ist bei Verdacht auf infektiöse Endokarditis die Blutkulturdiagnostik zu gestalten?",
    "options": {
      "A": "Mindestens drei Blutkulturpaare aus getrennten Punktionen vor der ersten Antibiotikagabe",
      "B": "Eine einzelne Blutkultur während des Fieberanstiegs, entnommen kurz nach dem Beginn der Antibiotikagabe",
      "C": "Ein Blutkulturpaar aus dem liegenden zentralen Venenkatheter",
      "D": "Zwei Blutkulturen erst nach drei Tagen empirischer Therapie"
    },
    "answer": "A",
    "explanation": "Mehrere Blutkulturpaare aus verschiedenen Punktionsstellen vor Antibiotikagabe erhöhen die Erregerausbeute und helfen, Kontaminanten zu erkennen.",
    "id": 91
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welche Befunde sind periphere Zeichen einer Endokarditis (Duke-Kriterien)?",
    "options": {
      "A": "Heberden-Knoten, Bouchard-Knoten und Tophi",
      "B": "Osler-Knötchen, Janeway-Läsionen, Roth-Flecken und Splinter-Blutungen",
      "C": "Café-au-lait-Flecken, Neurofibrome und Lisch-Knötchen",
      "D": "Trommelschlägelfinger, Teleangiektasien, Spider naevi und Palmarerythem der Hände"
    },
    "answer": "B",
    "explanation": "Osler-Knötchen, Janeway-Läsionen, Roth-Flecken und Splinter-Blutungen sind immunologische und embolische Zeichen der Endokarditis. Die anderen Gruppen gehören zu anderen Erkrankungen.",
    "id": 92
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Bei welchem Patienten besteht vor einer zahnärztlichen Behandlung mit Manipulation der Gingiva die Indikation zur Endokarditisprophylaxe?",
    "options": {
      "A": "Bei Patienten mit mechanischer Herzklappe oder früher durchgemachter Endokarditis",
      "B": "Bei Patienten mit leichter Mitralinsuffizienz ohne Symptome",
      "C": "Bei Patienten mit koronarer Bypass-Operation und überstandenem Herzinfarkt vor zwei Jahren",
      "D": "Bei Patienten mit arterieller Hypertonie unter Therapie"
    },
    "answer": "A",
    "explanation": "Die Prophylaxe ist bei hohem Risiko empfohlen: Klappenprothese, frühere Endokarditis und bestimmte angeborene Herzfehler. Üblich ist Amoxicillin als Einzeldosis vor dem Eingriff.",
    "id": 93
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welche Ursache ist bei einer dilatativen Kardiomyopathie (DCM) bekannt?",
    "options": {
      "A": "Chronische Druckbelastung des Herzens durch eine langjährig schlecht eingestellte Hypertonie",
      "B": "Chronischer Alkoholabusus, Virusmyokarditis oder genetische Veränderungen",
      "C": "Speicherung von Amyloid in der Myokardwand",
      "D": "Fibrose des Perikards mit Verkalkung"
    },
    "answer": "B",
    "explanation": "DCM entsteht durch Alkohol, Myokarditis, Toxine oder genetische Ursachen. Amyloid führt zur restriktiven Form, Perikardfibrose zur konstriktiven Perikarditis.",
    "id": 94
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein 19-jähriger Basketballspieler bricht beim Training plötzlich zusammen und verstirbt. Welche Erkrankung ist als Ursache bei jungen Sportlern am typischsten?",
    "options": {
      "A": "Restriktive Kardiomyopathie durch Amyloid",
      "B": "Mitralklappenprolaps mit leichter Regurgitation",
      "C": "Hypertrophe Kardiomyopathie",
      "D": "Vorhofseptumdefekt vom Sekundumtyp"
    },
    "answer": "C",
    "explanation": "Die hypertrophe Kardiomyopathie ist eine häufige Ursache des plötzlichen Herztods junger Sportler, meist autosomal-dominant durch Sarkomermutationen verursacht.",
    "id": 95
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Wie verhält sich das Systolikum bei der hypertrophen obstruktiven Kardiomyopathie (HOCM) unter dem Valsalva-Manöver?",
    "options": {
      "A": "Es nimmt ab, da der Ventrikel stärker gefüllt wird",
      "B": "Es nimmt zu, da das Füllungsvolumen des linken Ventrikels abnimmt",
      "C": "Es bleibt unverändert, da die Obstruktion der Ausflussbahn unabhängig vom Füllungsvolumen fixiert ist",
      "D": "Es verschwindet vorübergehend bei höherem Vorlastdruck"
    },
    "answer": "B",
    "explanation": "Valsalva senkt den venösen Rückstrom, der Ventrikel ist kleiner, die Obstruktion der Ausflussbahn nimmt zu. Hocken und Anheben der Beine verringern das Geräusch.",
    "id": 96
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welche Medikamente sind bei der HOCM zur Symptomkontrolle vorrangig?",
    "options": {
      "A": "Betablocker oder Verapamil, Vermeidung von Vasodilatatoren und hohen Diuretikadosen",
      "B": "Nitrate und ACE-Hemmer in hoher Dosierung zur Vorlastsenkung",
      "C": "Dihydropyridin-Kalziumantagonisten wie Nifedipin in hoher Dosis zur Nachlastsenkung und Symptomkontrolle",
      "D": "Schleifendiuretika in hoher Dosis zur Entlastung des Ventrikels"
    },
    "answer": "A",
    "explanation": "Betablocker oder Verapamil senken die Kontraktilität und verlängern die Füllungszeit. Vorlast- und Nachlastsenker verschlechtern die Obstruktion.",
    "id": 97
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein 62-jähriger Patient hat Herzinsuffizienz, Niedervoltage im EKG und verdickte Ventrikelwände in der Echokardiografie. Welche Erkrankung muss erwogen werden?",
    "options": {
      "A": "Dilatative Kardiomyopathie nach Alkoholkonsum",
      "B": "Mitralstenose bei rheumatischem Fieber",
      "C": "Kardiale Amyloidose mit restriktiver Kardiomyopathie",
      "D": "Hypertensive Herzkrankheit mit hohen QRS-Amplituden"
    },
    "answer": "C",
    "explanation": "Verdickte Wände bei Niedervoltage im EKG sind ein Hinweis auf Amyloid, da eine echte Hypertrophie hohe Amplituden erzeugen würde.",
    "id": 98
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Eine 66-jährige Frau entwickelt nach dem Tod ihres Ehemannes akute Brustschmerzen, ST-Hebungen und leicht erhöhtes Troponin. Die Koronarangiografie zeigt unauffällige Gefäße, die Ventrikelspitze ist ballonartig erweitert. Welche Diagnose passt?",
    "options": {
      "A": "Akute Perikarditis mit Perimyokarditis",
      "B": "Spasmus der Koronargefäße bei Prinzmetal-Angina",
      "C": "Takotsubo-Syndrom",
      "D": "Lungenembolie mit Rechtsherzbelastung"
    },
    "answer": "C",
    "explanation": "Das Takotsubo-Syndrom tritt oft bei postmenopausalen Frauen nach emotionalem Stress auf, die Koronarien sind unauffällig, die Spitze ist dyskinetisch.",
    "id": 99
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welche Maßnahme gehört zur Therapie einer akuten Myokarditis?",
    "options": {
      "A": "Hochdosierte nichtsteroidale Antirheumatika zur Entzündungshemmung",
      "B": "Körperliche Schonung und Sportkarenz für mehrere Monate",
      "C": "Frühzeitige Gabe von Kortison bei viraler Ursache",
      "D": "Regelmäßige Belastungstraining zur Förderung der Erholung"
    },
    "answer": "B",
    "explanation": "Bei Myokarditis wird körperliche Schonung für etwa drei bis sechs Monate empfohlen, NSAR können den Verlauf verschlechtern. Die Herzinsuffizienz wird leitliniengerecht behandelt.",
    "id": 100
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein Patient mit Perikarderguss zeigt Hypotonie, gestaute Halsvenen und leise Herztöne. Welche Diagnose und welche Maßnahme sind richtig?",
    "options": {
      "A": "Spannungspneumothorax, sofortige Nadeldekompression im 2. ICR",
      "B": "Akute Lungenembolie, sofortige Thrombolyse mit Alteplase",
      "C": "Akute Aortendissektion, Blutdrucksenkung mit Nitroprussid",
      "D": "Herzbeuteltamponade, Notfall-Perikardpunktion unter Echokardiografie"
    },
    "answer": "D",
    "explanation": "Die Beck-Trias aus Hypotonie, Halsvenenstauung und leisen Herztönen weist auf eine Tamponade hin. Therapie ist die rasche Entlastung durch Perikardpunktion oder chirurgische Drainage.",
    "id": 101
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welches Zeichen ist typisch für die Perikardtamponade und beschreibt einen inspiratorischen Abfall des systolischen Blutdrucks?",
    "options": {
      "A": "Pulsus paradoxus mit Abfall um mehr als 10 mmHg",
      "B": "Pulsus celer et altus mit großer Amplitude",
      "C": "Pulsus alternans mit wechselnder Pulsstärke",
      "D": "Pulsus bisferiens mit doppelgipfligem Verlauf"
    },
    "answer": "A",
    "explanation": "Beim Pulsus paradoxus sinkt der systolische Druck bei Inspiration um mehr als 10 mmHg. Pulsus alternans findet sich bei schwerer Linksherzinsuffizienz.",
    "id": 102
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Bei einem Patienten mit konstriktiver Perikarditis nehmen die Halsvenen bei Inspiration zu statt ab. Wie heißt dieses Zeichen?",
    "options": {
      "A": "Quincke-Zeichen",
      "B": "Trousseau-Zeichen",
      "C": "Kussmaul-Zeichen",
      "D": "Chvostek-Zeichen"
    },
    "answer": "C",
    "explanation": "Das Kussmaul-Zeichen beschreibt die inspiratorische Zunahme der Jugularvenenfüllung bei konstriktiver Perikarditis, Perikardtamponade oder Rechtsherzbelastung.",
    "id": 103
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein 30-jähriger Mann hat nach einem Infekt stechende Brustschmerzen, die beim Vorbeugen besser werden. EKG: diffuse konkave ST-Hebungen und PR-Senkungen. Welche Therapie ist Standard?",
    "options": {
      "A": "Ibuprofen oder ASS in hoher Dosis, ergänzt durch Colchicin",
      "B": "Doppelte Thrombozytenaggregationshemmung mit Heparin und Koronarangiografie",
      "C": "Thrombolyse mit Alteplase bei ST-Hebung",
      "D": "Betablocker in hoher Dosis zur Frequenzkontrolle"
    },
    "answer": "A",
    "explanation": "Bei akuter Perikarditis sind ein NSAR oder ASS plus Colchicin Standard. Diffuse ST-Hebungen mit PR-Senkung sprechen gegen einen koronaren Verschluss, daher ist keine Lyse indiziert.",
    "id": 104
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welcher Befund passt am ehesten zu einer isolierten Rechtsherzinsuffizienz?",
    "options": {
      "A": "Beinödeme, Halsvenenstauung und Hepatomegalie ohne Lungenstauung",
      "B": "Orthopnoe, feuchte Rasselgeräusche und Lungenödem",
      "C": "Asthma cardiale mit nächtlichem Husten, Orthopnoe und schaumigem Sputum",
      "D": "Synkope und Angina pectoris bei Belastung"
    },
    "answer": "A",
    "explanation": "Die Rechtsherzinsuffizienz führt zum Rückstau in die Körpervenen mit Ödemen, Stauungsleber und Halsvenenstauung. Lungenstauung ist ein Zeichen der Linksherzinsuffizienz.",
    "id": 105
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein Patient mit HFrEF, EF 30 Prozent, NYHA II, hat trotz drei Monaten optimaler medikamentöser Therapie eine EF von 30 Prozent bei guter Lebenserwartung. Was ist zu erwägen?",
    "options": {
      "A": "Verschreibung eines Antiarrhythmikums der Klasse I als Dauertherapie",
      "B": "Fortführung der Medikamente ohne Device-Therapie",
      "C": "Implantation eines ICD zur Primärprophylaxe des plötzlichen Herztods",
      "D": "Herztransplantation als erste Maßnahme"
    },
    "answer": "C",
    "explanation": "Bei EF von 35 Prozent oder weniger trotz mindestens drei Monaten optimaler Therapie und Lebenserwartung über einem Jahr ist ein ICD zur Primärprophylaxe indiziert. Klasse-I-Antiarrhythmika erhöhen die Sterblichkeit.",
    "id": 106
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Bei welchem Patienten ist eine kardiale Resynchronisationstherapie (CRT) besonders gut begründet?",
    "options": {
      "A": "EF 55 Prozent, Rechtsschenkelblock mit QRS-Dauer von 110 ms, NYHA I bei guter Belastbarkeit",
      "B": "EF 30 Prozent, Linksschenkelblock mit QRS-Dauer von 160 ms, NYHA III trotz Therapie",
      "C": "EF 45 Prozent, schmaler QRS-Komplex von 90 ms",
      "D": "EF 25 Prozent, schmaler QRS-Komplex ohne Leitungsstörung"
    },
    "answer": "B",
    "explanation": "CRT hilft vor allem bei reduzierter EF, Linksschenkelblock und breitem QRS-Komplex ab etwa 150 ms. Bei schmalem QRS zeigt sich kein Nutzen.",
    "id": 107
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein Patient mit mechanischer Mitralklappe soll antikoagulieren. Was ist richtig?",
    "options": {
      "A": "Apixaban in Standarddosis, da es bei mechanischen Klappen sicherer als Marcumar ist und keine INR-Kontrolle braucht",
      "B": "Vitamin-K-Antagonist mit höherem INR-Zielbereich als bei mechanischer Aortenklappe",
      "C": "Rivaroxaban 20 mg einmal täglich ohne Laborkontrolle",
      "D": "ASS 100 mg als einzige Therapie"
    },
    "answer": "B",
    "explanation": "Bei mechanischen Klappen sind Vitamin-K-Antagonisten Standard, NOAK sind kontraindiziert. Die Mitralposition hat ein höheres Thromboserisiko und braucht einen höheren INR-Bereich.",
    "id": 108
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein Patient mit Herzinsuffizienz nimmt täglich Ibuprofen wegen Kniearthrose. Was ist zu raten?",
    "options": {
      "A": "Absetzen, da NSAR Wasser und Natrium retinieren und die Herzinsuffizienz verschlechtern",
      "B": "Weiterführen, da Ibuprofen die Nierenfunktion verbessert und Wassereinlagerungen im Körper verringert",
      "C": "Dosis verdoppeln, um Schmerzen besser zu kontrollieren",
      "D": "Auf Diclofenac wechseln, das herzneutral ist"
    },
    "answer": "A",
    "explanation": "NSAR führen zu Salz- und Wasserretention und können Herzinsuffizienz dekompensieren und Nierenfunktion verschlechtern. Alternativen sind Paracetamol oder Metamizol.",
    "id": 109
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein Patient mit HFrEF hat eine Gewichtszunahme von 3 kg in drei Tagen. Wie ist das einzuordnen?",
    "options": {
      "A": "Normale Gewichtsschwankung, die keinen Handlungsbedarf auslöst",
      "B": "Zeichen einer Dehydrierung, bei der mehr Flüssigkeit getrunken und die Diuretikadosis gesenkt werden soll",
      "C": "Hinweis auf Volumenretention, der Diuretikadosis-Anpassung und ärztliche Kontrolle nötig macht",
      "D": "Hinweis auf eine Schilddrüsenüberfunktion"
    },
    "answer": "C",
    "explanation": "Eine Zunahme von mehr als 2 kg innerhalb von drei Tagen gilt als Warnzeichen einer Dekompensation durch Wassereinlagerung. Patienten sollen sich dann melden und die Diuretikadosis anpassen lassen.",
    "id": 110
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welches Medikament ist bei HFrEF wegen negativer Inotropie grundsätzlich zu vermeiden?",
    "options": {
      "A": "Spironolacton",
      "B": "Furosemid",
      "C": "Ramipril",
      "D": "Verapamil"
    },
    "answer": "D",
    "explanation": "Nicht-Dihydropyridin-Kalziumantagonisten wie Verapamil und Diltiazem verschlechtern die Pumpfunktion bei HFrEF. Die anderen Substanzen gehören zur Therapie.",
    "id": 111
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein Patient entwickelt unter Spironolacton eine schmerzhafte Gynäkomastie. Was ist die sinnvolle Alternative?",
    "options": {
      "A": "Zusatz von Furosemid zur Linderung der Brustschmerzen",
      "B": "Wechsel auf Amlodipin als Ersatz",
      "C": "Wechsel auf Eplerenon als selektiveren Aldosteronantagonisten",
      "D": "Reduktion auf ein Viertel der Dosis bei gleichbleibender Wirkung auf das Herz"
    },
    "answer": "C",
    "explanation": "Eplerenon blockiert den Mineralokortikoidrezeptor selektiver und verursacht kaum antiandrogene Nebenwirkungen wie Gynäkomastie.",
    "id": 112
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welche Nebenwirkung ist beim hochdosierten Einsatz von Furosemid typisch?",
    "options": {
      "A": "Hyperkaliämie mit erhöhtem Risiko für Bradykardie und Herzrhythmusstörungen",
      "B": "Hypokaliämie, Hyponatriämie und bei rascher Gabe Ototoxizität",
      "C": "Hyperkalzämie mit Nierensteinen",
      "D": "Hypermagnesiämie mit Muskelschwäche"
    },
    "answer": "B",
    "explanation": "Schleifendiuretika verursachen Kaliumverlust und Magnesiumverlust, hohe intravenöse Dosen können das Gehör schädigen. Hyperkaliämie ist eher bei MRA und ACE-Hemmern zu erwarten.",
    "id": 113
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welche Faktoren lösen häufig die akute Dekompensation einer chronischen Herzinsuffizienz aus?",
    "options": {
      "A": "Infekt, Tachyarrhythmie, Absetzen der Medikamente und NSAR-Einnahme",
      "B": "Leichte körperliche Aktivität nach individuellem Belastungsplan",
      "C": "Impfungen gegen Influenza und Pneumokokken",
      "D": "Absenkung der Cholesterinwerte unter Statin"
    },
    "answer": "A",
    "explanation": "Typische Auslöser sind Infekte, Rhythmusstörungen, Ischämie, mangelnde Therapietreue und Medikamente wie NSAR. Impfungen und Bewegung sind Teil der Prävention.",
    "id": 114
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welche Parameter definieren eine schwere Aortenklappenstenose im Echo?",
    "options": {
      "A": "Klappenöffnungsfläche von 2,0 cm² und Druckgradient von 10 mmHg",
      "B": "Klappenöffnungsfläche über 1,5 cm² und mittlerer Druckgradient von 20 mmHg",
      "C": "Klappenöffnungsfläche unter 1,0 cm² und mittlerer Druckgradient ab 40 mmHg",
      "D": "Klappenöffnungsfläche von 1,5 cm² und Druckgradient unter 15 mmHg"
    },
    "answer": "C",
    "explanation": "Eine schwere Aortenstenose liegt bei Klappenfläche unter 1,0 cm², mittlerem Gradienten von 40 mmHg oder mehr oder Spitzengeschwindigkeit über 4 m/s vor.",
    "id": 115
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein 5-jähriges Kind zeigt ein fixiert gespaltenes zweites Herzton über der Pulmonalis ohne Zyanose. Welcher Herzfehler liegt vor?",
    "options": {
      "A": "Ventrikelseptumdefekt mit lautem Pansystolikum",
      "B": "Vorhofseptumdefekt",
      "C": "Fallot-Tetralogie mit Zyanose",
      "D": "Persistierender Ductus mit Maschinengeräusch"
    },
    "answer": "B",
    "explanation": "Beim Vorhofseptumdefekt führt der Links-rechts-Shunt zu einer fixierten Spaltung des zweiten Herztons, das Kind ist meist azyanotisch.",
    "id": 116
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein Kind mit Fallot-Tetralogie geht nach Belastung in die Hocke. Welchen Effekt hat die Hocke?",
    "options": {
      "A": "Sie erhöht den systemischen Widerstand und verringert den Rechts-links-Shunt",
      "B": "Sie senkt den systemischen Widerstand und verstärkt den Shunt",
      "C": "Sie erhöht den pulmonalen Widerstand und verschlechtert die Sauerstoffsättigung",
      "D": "Sie verringert den venösen Rückstrom und die Zyanose"
    },
    "answer": "A",
    "explanation": "Durch die Hocke steigt der Widerstand im großen Kreislauf, dadurch fließt weniger Blut über den Ventrikelseptumdefekt nach rechts-links, die Sättigung bessert sich.",
    "id": 117
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein junger Mann hat Hypertonie der Arme und kühle Beine mit abgeschwächten Femoralispulsen. Röntgen: Rippenusuren. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Marfan-Syndrom mit Aortenwurzelerweiterung",
      "B": "Aortenisthmusstenose",
      "C": "Arteriitis temporalis",
      "D": "Morbus Takayasu der Pulmonalarterien"
    },
    "answer": "B",
    "explanation": "Eine Aortenisthmusstenose führt zu Hypertonie der oberen Körperhälfte und niedrigem Druck an den Beinen. Kollateralgefäße der Interkostalarterien erzeugen die Rippenusuren.",
    "id": 118
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welche Krankheit erhöht bei Streptokokken-Infektion des Rachens das Risiko für Herzklappenschäden und muss mit Penicillin behandelt werden?",
    "options": {
      "A": "Löffler-Endokarditis",
      "B": "Libman-Sacks-Endokarditis",
      "C": "Rheumatisches Fieber",
      "D": "Kawasaki-Syndrom"
    },
    "answer": "C",
    "explanation": "Das rheumatische Fieber folgt einer Infektion mit Streptokokken der Gruppe A und kann Karditis mit Mitralstenose hervorrufen. Die Penicillintherapie des Racheninfekts senkt das Risiko.",
    "id": 119
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein Patient mit biologischem Aortenklappenersatz fragt nach der Antikoagulation. Was gilt?",
    "options": {
      "A": "Zunächst Vitamin-K-Antagonist für etwa drei Monate oder ASS, danach in der Regel ASS",
      "B": "Lebenslange Marcumar-Therapie mit INR-Ziel über 4",
      "C": "Keine Antithrombotika notwendig, da Gewebeklappen im Gegensatz zu mechanischen nicht thrombogen sind",
      "D": "Lebenslange duale Plättchenhemmung mit ASS und Clopidogrel"
    },
    "answer": "A",
    "explanation": "Bei Bioprothesen genügt meist eine zeitlich begrenzte Antikoagulation oder ASS, danach ASS. Die Klappe selbst ist weniger thrombogen als eine mechanische Prothese.",
    "id": 120
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein Patient mit HFpEF und Hypertonie, EF 58 Prozent, hat Luftnot. Welche Maßnahme belegt eine Verbesserung der Prognose?",
    "options": {
      "A": "Kombination von ACE-Hemmer und Betablocker in hoher Dosis",
      "B": "Digitalisgabe zur Steigerung der Kontraktilität",
      "C": "Regelmäßige Gabe von Nitraten zur Vorlastsenkung",
      "D": "SGLT2-Hemmer und Behandlung der Komorbiditäten wie Hypertonie"
    },
    "answer": "D",
    "explanation": "Bei HFpEF ist der SGLT2-Hemmer die Therapie mit Nutzen für Hospitalisierungen, Diuretika lindern Symptome, Komorbiditäten werden behandelt.",
    "id": 121
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Eine Patientin mit Herzinsuffizienz hat einen Ferritinwert von 60 µg/l und Transferrinsättigung unter 20 Prozent. Was ist zu erwägen?",
    "options": {
      "A": "Orale Eisengabe in hoher Dosis als einzige empfohlene Form",
      "B": "Gabe von Erythropoetin zur Anhebung des Hämoglobins",
      "C": "Bluttransfusion unabhängig vom Hämoglobinwert",
      "D": "Intravenöse Eisensubstitution, z. B. Eisencarboxymaltose"
    },
    "answer": "D",
    "explanation": "Eisenmangel bei Herzinsuffizienz sollte intravenös ausgeglichen werden, da orale Präparate schlecht aufgenommen werden. Das verbessert Symptome und Hospitalisierungen.",
    "id": 122
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein Patient hat kardiogenen Schock mit RR 80/50 mmHg, kalten Extremitäten und Lungenstauung. Was gehört zur Therapie?",
    "options": {
      "A": "Rasche Gabe eines Liters Kristalloid zur Anhebung der Vorlast und des Blutdrucks",
      "B": "Hochdosiertes Nitroglyzerin zur Nachlastsenkung",
      "C": "Betablocker zur Reduktion der Herzfrequenz",
      "D": "Katecholamine wie Noradrenalin oder Dobutamin und Ursachenbehandlung"
    },
    "answer": "D",
    "explanation": "Im kardiogenen Schock wird der Druck mit Katecholaminen gestützt, die Ursache (z. B. Infarkt) wird behandelt. Volumen verschlechtert die Lungenstauung.",
    "id": 123
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Eine 32-jährige Frau entwickelt zwei Monate nach der Entbindung Dyspnoe, Ödeme und eine EF von 30 Prozent. Welche Diagnose ist wahrscheinlich?",
    "options": {
      "A": "Peripartale Kardiomyopathie",
      "B": "Hypertrophe obstruktive Kardiomyopathie",
      "C": "Chronische Perikarditis constrictiva",
      "D": "Mitralklappenprolaps mit Insuffizienz"
    },
    "answer": "A",
    "explanation": "Die peripartale Kardiomyopathie tritt gegen Ende der Schwangerschaft oder in den Monaten nach der Entbindung auf und führt zu systolischer Dysfunktion.",
    "id": 124
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welche Impfung wird Patienten mit Herzinsuffizienz zusätzlich zur Therapie ausdrücklich empfohlen?",
    "options": {
      "A": "Jährliche Influenzaimpfung und Pneumokokkenimpfung",
      "B": "Impfung gegen Frühsommer-Meningoenzephalitis im Dreijahresabstand",
      "C": "Cholera-Impfung vor Fernreisen",
      "D": "Gelbfieber-Impfung bei allen Patienten"
    },
    "answer": "A",
    "explanation": "Infekte können Herzinsuffizienz dekompensieren. Influenza- und Pneumokokkenimpfung sind daher empfohlen.",
    "id": 125
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein Patient mit systolischer Herzinsuffizienz und Vorhofflimmern mit schneller Überleitung braucht Frequenzkontrolle. Was ist geeignet?",
    "options": {
      "A": "Betablocker, bei Bedarf Digitalis in niedriger Dosis",
      "B": "Verapamil in hoher Dosis zur Frequenzsenkung",
      "C": "Dronedaron als Dauertherapie bei Dekompensation",
      "D": "Flecainid als Standardtherapie"
    },
    "answer": "A",
    "explanation": "Bei reduzierter EF sind Betablocker und eventuell Digitalis geeignet. Verapamil und Flecainid sind bei struktureller Herzerkrankung mit reduzierter Pumpfunktion kontraindiziert.",
    "id": 126
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein Patient hat gleichzeitig Herzinsuffizienz und Leberzirrhose mit Aszites. Welche Besonderheit ist bei Diuretika zu beachten?",
    "options": {
      "A": "Spironolacton ist wegen Leberzirrhose kontraindiziert",
      "B": "Eine hohe Flüssigkeitszufuhr von drei Litern täglich ist günstig, weil sie den Aszites ausschwemmt",
      "C": "Thiazide sind Mittel erster Wahl bei Aszites",
      "D": "Spironolacton ist bei Aszites wirksam, Kalium und Nierenwerte werden kontrolliert"
    },
    "answer": "D",
    "explanation": "Aldosteronantagonisten sind bei Aszites ein Grundpfeiler, wegen Hyperkaliämie und Nierenfunktion sind Kontrollen notwendig.",
    "id": 127
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Welche Aussage über Digoxin trifft zu?",
    "options": {
      "A": "Es hat eine große therapeutische Breite und wird hepatisch abgebaut",
      "B": "Es senkt die Mortalität bei HFrEF in der Standarddosis deutlich",
      "C": "Es hat eine geringe therapeutische Breite und wird renal ausgeschieden",
      "D": "Es ist bei Niereninsuffizienz in höherer Dosis zu geben"
    },
    "answer": "C",
    "explanation": "Digoxin hat eine geringe therapeutische Breite und wird über die Niere eliminiert, bei Niereninsuffizienz muss die Dosis reduziert werden.",
    "id": 128
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Eine Patientin mit Marfan-Syndrom hat einen neu aufgetretenen diastolischen Herzgeräusch am linken Sternalrand und einen Aortenwurzeldurchmesser von 5,2 cm. Was ist am ehesten die Ursache?",
    "options": {
      "A": "Aortenklappeninsuffizienz durch Dilatation der Aortenwurzel",
      "B": "Mitralklappenstenose bei rheumatischem Fieber",
      "C": "Pulmonalklappenstenose bei Noonan-Syndrom",
      "D": "Trikuspidalklappeninsuffizienz bei Rechtsherzbelastung"
    },
    "answer": "A",
    "explanation": "Beim Marfan-Syndrom dilatiert die Aortenwurzel, der Klappenring weitet sich und die Aortenklappe wird insuffizient. Zusätzlich droht eine Dissektion.",
    "id": 129
  },
  {
    "domain": "kv_herz_klappen",
    "question": "Ein 55-jähriger Mann hat Herzinsuffizienz, Diabetes, Hautverfärbung und Leberwerterhöhung. Die Ferritinwerte sind stark erhöht. Welche Ursache der Kardiomyopathie ist zu erwägen?",
    "options": {
      "A": "Hämochromatose mit Eiseneinlagerung im Myokard, Therapie durch Aderlass",
      "B": "Amyloidose mit Ablagerung von Leichtketten, Therapie durch Aderlass",
      "C": "Sarkoidose mit granulomatöser Entzündung, Therapie durch Antibiotika",
      "D": "Chagas-Krankheit durch Trypanosomen, Therapie durch Digitalis"
    },
    "answer": "A",
    "explanation": "Die Eisenüberladung bei Hämochromatose kann Herz, Leber und Pankreas schädigen und führt zu Kardiomyopathie. Aderlässe senken den Eisengehalt, Leberwerte und Diabetes sind Zeichen der Mehrorganbeteiligung.",
    "id": 130
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Eine 72-jährige Patientin hat Vorhofflimmern, arterielle Hypertonie und Diabetes mellitus Typ 2, aber keine Herzinsuffizienz und keinen Schlaganfall. Welchen CHA2DS2-VASc-Score hat sie?",
    "options": {
      "A": "4 Punkte: Alter 65 bis 74, weibliches Geschlecht, Hypertonie und Diabetes",
      "B": "5 Punkte: das Alter zählt doppelt, dazu Hypertonie, Diabetes und Geschlecht",
      "C": "3 Punkte: Hypertonie, Diabetes und Alter über 65 Jahre, das Geschlecht zählt nicht",
      "D": "2 Punkte: Hypertonie und Diabetes zählen, Alter und Geschlecht werden nicht bewertet"
    },
    "answer": "A",
    "explanation": "Alter 65 bis 74 Jahre gibt 1 Punkt, weibliches Geschlecht 1, Hypertonie 1 und Diabetes 1, zusammen 4. Erst ab 75 Jahren zählt das Alter doppelt. Bei diesem Score ist eine orale Antikoagulation klar indiziert.",
    "id": 131
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein 80-jähriger Mann mit Vorhofflimmern hat eine bekannte Herzinsuffizienz, jedoch weder Hypertonie noch Diabetes, Schlaganfall oder Gefäßerkrankung. Wie hoch ist sein CHA2DS2-VASc-Score?",
    "options": {
      "A": "1 Punkt, weil bei Männern das Lebensalter keine Rolle für das Schlaganfallrisiko spielt",
      "B": "4 Punkte, weil ein männliches Geschlecht im Score einen zusätzlichen Punkt ergibt",
      "C": "3 Punkte, davon 2 für das Alter ab 75 Jahren und 1 für die Herzinsuffizienz",
      "D": "2 Punkte, weil das Alter ab 75 Jahren einfach bewertet wird und die Herzinsuffizienz nicht zählt"
    },
    "answer": "C",
    "explanation": "Das Alter ab 75 Jahren wird mit 2 Punkten bewertet, die Herzinsuffizienz mit 1 Punkt. Männliches Geschlecht ergibt keinen Punkt, nur das weibliche Geschlecht wird gezählt.",
    "id": 132
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient mit mechanischer Aortenklappe entwickelt Vorhofflimmern. Welche Antikoagulation ist angemessen?",
    "options": {
      "A": "Ein Vitamin-K-Antagonist wie Phenprocoumon mit einem INR-Zielbereich nach Klappentyp",
      "B": "Apixaban 5 mg zweimal täglich, da DOAK bei Vorhofflimmern überlegen sind",
      "C": "Rivaroxaban 20 mg einmal täglich zum Abendessen als gleichwertige Alternative",
      "D": "Acetylsalicylsäure 100 mg täglich kombiniert mit Clopidogrel 75 mg zur Thromboseprophylaxe"
    },
    "answer": "A",
    "explanation": "Bei mechanischen Herzklappen sind direkte orale Antikoagulanzien kontraindiziert, weil sie in Studien mehr Thromboembolien und Blutungen zeigten. Es bleibt der Vitamin-K-Antagonist. Thrombozytenhemmer allein schützen nicht ausreichend.",
    "id": 133
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein 83-jähriger Patient mit nicht-valvulärem Vorhofflimmern wiegt 57 kg, das Serumkreatinin beträgt 1,2 mg/dl. Welche Apixaban-Dosierung ist richtig?",
    "options": {
      "A": "5 mg zweimal täglich, weil das Kreatinin unter 1,5 mg/dl liegt und die Dosis deshalb nicht reduziert wird",
      "B": "2,5 mg einmal täglich, weil Patienten über 80 Jahre die halbe Tagesdosis erhalten",
      "C": "10 mg zweimal täglich, weil bei hohem Alter eine höhere Dosis gegen Schlaganfall schützt",
      "D": "2,5 mg zweimal täglich, weil Alter über 80 Jahre und Gewicht unter 60 kg zusammen zutreffen"
    },
    "answer": "D",
    "explanation": "Die Dosis wird auf 2,5 mg zweimal täglich reduziert, wenn mindestens zwei von drei Kriterien erfüllt sind: Alter ab 80 Jahren, Körpergewicht bis 60 kg, Kreatinin ab 1,5 mg/dl. Hier treffen Alter und Gewicht zu.",
    "id": 134
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein stabiler Patient hat seit unbekannter Zeit Vorhofflimmern, eine elektrische Kardioversion ist geplant. Was ist vorher erforderlich?",
    "options": {
      "A": "Ausschluss eines Vorhofthrombus durch TEE oder mindestens drei Wochen wirksame Antikoagulation",
      "B": "Eine transthorakale Echokardiografie schließt Thromben im linken Vorhofohr aus",
      "C": "Ein unauffälliges Ruhe-EKG vor der Kardioversion schließt linksatriale Thromben ausreichend aus",
      "D": "Eine einzelne Heparindosis kurz vor dem Schock genügt ohne weitere Diagnostik"
    },
    "answer": "A",
    "explanation": "Bei Dauer über 48 Stunden oder unbekannter Dauer besteht ein Thromboembolierisiko bei der Kardioversion. Daher TEE oder drei Wochen therapeutische Antikoagulation. Die transthorakale Untersuchung erreicht das Vorhofohr nicht sicher.",
    "id": 135
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein 66-jähriger Patient mit Vorhofflimmern (Kammerfrequenz 165/min) ist kaltschweißig, hat Brustschmerzen und einen Blutdruck von 70/40 mmHg. Was ist die richtige Maßnahme?",
    "options": {
      "A": "Synchronisierte elektrische Kardioversion in Analgosedierung",
      "B": "Flecainid oral als einmalige Dosis nach dem Pill-in-the-pocket-Prinzip",
      "C": "Digoxin oral als schnelle Aufsättigung über mehrere Stunden",
      "D": "Verapamil 5 mg intravenös langsam zur Frequenzsenkung unter Monitoring"
    },
    "answer": "A",
    "explanation": "Bei hämodynamischer Instabilität durch eine Tachyarrhythmie ist die synchronisierte Kardioversion indiziert. Medikamente wirken zu langsam, Verapamil würde bei Hypotonie den Blutdruck weiter senken.",
    "id": 136
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient mit Vorhofflimmern (Kammerfrequenz 130/min, LVEF 30 Prozent) ist stabil. Welches Medikament sollte zur Frequenzkontrolle wegen negativ-inotroper Wirkung vermieden werden?",
    "options": {
      "A": "Amiodaron intravenös, wenn andere Substanzen nicht ausreichen oder nicht möglich sind",
      "B": "Verapamil, weil es bei reduzierter Pumpfunktion die Dekompensation fördern kann",
      "C": "Digoxin, dosiert nach Nierenfunktion mit Kontrolle des Serumspiegels",
      "D": "Bisoprolol, einschleichend dosiert unter Kontrolle von Herzfrequenz und Blutdruck"
    },
    "answer": "B",
    "explanation": "Verapamil und Diltiazem wirken negativ inotrop und sind bei LVEF unter 40 Prozent zu meiden. Betablocker, Digoxin und Amiodaron können bei Herzinsuffizienz zur Frequenzkontrolle eingesetzt werden.",
    "id": 137
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein junger Mann mit bekannter Delta-Welle im Ruhe-EKG hat eine unregelmäßige Breitkomplextachykardie mit 220/min, er ist kreislaufstabil. Welche Substanz ist kontraindiziert?",
    "options": {
      "A": "Verapamil intravenös, weil es die Überleitung über die akzessorische Bahn beschleunigen kann",
      "B": "Prokainamid intravenös, langsam infundiert, wenn es verfügbar ist",
      "C": "Synchronisierte elektrische Kardioversion in Kurznarkose, falls sich der Zustand des Patienten verschlechtert",
      "D": "Ajmalin intravenös unter kontinuierlicher EKG-Überwachung als antiarrhythmische Option"
    },
    "answer": "A",
    "explanation": "Bei präexzitiertem Vorhofflimmern (WPW) dürfen AV-Knoten-blockierende Substanzen wie Verapamil, Digoxin, Betablocker oder Adenosin nicht gegeben werden, da Kammerflimmern droht. Möglich sind Ajmalin oder die Kardioversion.",
    "id": 138
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Welche Aussage zum HAS-BLED-Score ist richtig?",
    "options": {
      "A": "Er erfasst beeinflussbare Blutungsrisiken wie unkontrollierte Hypertonie, Alkohol oder NSAR, die gezielt behandelt werden sollen",
      "B": "Er dient der Wahl zwischen Phenprocoumon und DOAK anhand des erwarteten INR-Verlaufs und der Nierenfunktion bei Therapiebeginn",
      "C": "Ein hoher Wert ist ein Grund, die Antikoagulation bei hohem Schlaganfallrisiko zu beenden, weil die Blutungsgefahr den Nutzen übersteigt",
      "D": "Er schätzt das Schlaganfallrisiko bei Vorhofflimmern ab und bestimmt damit, ob eine Antikoagulation indiziert ist"
    },
    "answer": "A",
    "explanation": "HAS-BLED hilft, modifizierbare Blutungsrisikofaktoren zu finden. Er ersetzt nicht den CHA2DS2-VASc-Score und ist kein Argument, einem Hochrisikopatienten die Antikoagulation vorzuenthalten.",
    "id": 139
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient unter Langzeittherapie mit Amiodaron entwickelt trockenen Husten, Belastungsdyspnoe und beidseitige retikuläre Infiltrate. An welche Komplikation ist zu denken?",
    "options": {
      "A": "Amiodaron-Pneumonitis mit möglicher Lungenfibrose, das Medikament muss überprüft und meist abgesetzt werden",
      "B": "Lungenstauung durch eine Hypothyreose, die eine Dosiserhöhung verlangt",
      "C": "ACE-Hemmer-Husten, der durch einen Wechsel auf ein anderes Antiarrhythmikum behoben wird",
      "D": "Lungenembolie durch das Vorhofflimmern, die eine Lysetherapie erfordert"
    },
    "answer": "A",
    "explanation": "Amiodaron kann Lungenfibrose, Schilddrüsenfunktionsstörungen, Leberschäden, Hornhautablagerungen und Photosensibilität auslösen. Bei neuer Dyspnoe unter Therapie ist die Pneumonitis eine wichtige Differenzialdiagnose.",
    "id": 140
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Bei welchem Patienten ist Flecainid zur Rhythmuskontrolle bei Vorhofflimmern kontraindiziert?",
    "options": {
      "A": "Frau, 35 Jahre, mit paroxysmalem Vorhofflimmern und unauffälliger Echokardiografie",
      "B": "Mann, 45 Jahre, mit anfallsweisem Vorhofflimmern und normalem Belastungs-EKG",
      "C": "Mann mit Zustand nach Hinterwandinfarkt und Narbe, LVEF 40 Prozent",
      "D": "Mann, 40 Jahre, mit Vorhofflimmern ohne strukturelle Herzerkrankung und normaler Koronarangiografie"
    },
    "answer": "C",
    "explanation": "Klasse-Ic-Antiarrhythmika wie Flecainid sind bei struktureller Herzerkrankung, Koronarer Herzkrankheit und Herzinsuffizienz kontraindiziert, weil sie proarrhythmisch wirken (CAST-Studie).",
    "id": 141
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Eine 78-jährige Patientin unter Digoxin und Furosemid klagt über Übelkeit, Gelbsehen und Schwindel, Herzfrequenz 42/min, Kalium 2,9 mmol/l. Was liegt am ehesten vor?",
    "options": {
      "A": "Amiodaron-Intoxikation mit Hornhautablagerungen und Schilddrüsenstörung",
      "B": "Thiazidbedingte Hyponatriämie mit Verwirrtheit und Gangunsicherheit",
      "C": "Digitalis-Intoxikation, begünstigt durch die Hypokaliämie",
      "D": "Verapamil-Überdosierung mit Obstipation und Gingivahyperplasie"
    },
    "answer": "C",
    "explanation": "Gelbsehen, Übelkeit, Bradykardie und AV-Blockierungen sprechen für eine Digitalisintoxikation. Hypokaliämie erhöht die Digoxinwirkung. Therapie: Digoxin absetzen, Kalium ausgleichen, bei schwerer Intoxikation Antikörperfragmente.",
    "id": 142
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Eine junge Frau hat plötzlich Palpitationen, regelmäßige Schmalkomplextachykardie mit 190/min und ist kreislaufstabil. Was ist der erste Schritt?",
    "options": {
      "A": "Amiodaron 300 mg intravenös als sofortige Kurzinfusion",
      "B": "Digoxin intravenös zur raschen Aufsättigung",
      "C": "Sofortige synchronisierte Kardioversion in Kurznarkose trotz stabilem Kreislauf",
      "D": "Vagusmanöver, bei Misserfolg Adenosin 6 mg als schneller intravenöser Bolus"
    },
    "answer": "D",
    "explanation": "Bei stabiler AV-Knoten-Reentrytachykardie werden zuerst Vagusmanöver eingesetzt, dann Adenosin als rascher Bolus, dann Verapamil oder Betablocker. Eine Kardioversion ist erst bei Instabilität nötig.",
    "id": 143
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Im EKG zeigt sich ein Sägezahnmuster in II, III und aVF mit regelmäßiger Kammerfrequenz von 150/min. Welche Diagnose und welche Langzeittherapie passen?",
    "options": {
      "A": "AV-Knoten-Reentrytachykardie, Ablation der langsamen Leitungsbahn",
      "B": "Vorhofflimmern mit schneller Überleitung, Pulmonalvenenisolation als Standardverfahren der Wahl",
      "C": "Sinustachykardie bei Fieber, Betablocker als Dauertherapie",
      "D": "Typisches Vorhofflattern mit 2:1-Überleitung, Katheterablation des cavotrikuspidalen Isthmus"
    },
    "answer": "D",
    "explanation": "Das Sägezahnmuster und die feste Frequenz um 150/min sprechen für Vorhofflattern mit 2:1-Block. Die Ablation des cavotrikuspidalen Isthmus ist sehr erfolgreich. Eine Antikoagulation richtet sich nach dem Score.",
    "id": 144
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient hat Torsades de pointes bei QTc von 560 ms, er ist kreislaufstabil. Welche Maßnahme ist richtig?",
    "options": {
      "A": "Sotalol intravenös als Betablocker mit antiarrhythmischer Wirkung",
      "B": "Magnesiumsulfat 2 g intravenös, Kalium ausgleichen und QT-verlängernde Medikamente absetzen",
      "C": "Ajmalin intravenös zur Verkürzung der QT-Zeit",
      "D": "Amiodaron intravenös zur Rhythmuskontrolle, da es Kammertachykardien zuverlässig unterdrückt und das QT-Intervall nicht beeinflusst"
    },
    "answer": "B",
    "explanation": "Torsades de pointes treten bei verlängerter QT-Zeit auf. Magnesium ist Mittel der ersten Wahl, dazu Elektrolytkorrektur. Amiodaron, Sotalol und Ajmalin verlängern das QT-Intervall und sind ungeeignet.",
    "id": 145
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Im Langzeit-EKG eines 74-Jährigen finden sich Pausen und Blockierungen: konstantes PQ-Intervall, dann plötzlich ein ausfallender QRS-Komplex ohne vorherige PQ-Verlängerung. Welche Konsequenz folgt?",
    "options": {
      "A": "AV-Block II° Typ Wenckebach: Beobachtung, da meist harmlos und vagal bedingt, ein Schrittmacher ist nicht nötig",
      "B": "AV-Block II° Typ Mobitz: Schrittmacherindikation, da ein Übergang in den AV-Block III° droht",
      "C": "Sinusarrest: Therapie mit Betablocker zur Stabilisierung",
      "D": "AV-Block I°: keine Konsequenz, Kontrolle der PQ-Zeit genügt"
    },
    "answer": "B",
    "explanation": "Konstantes PQ mit plötzlichem Ausfall ist typisch für Mobitz Typ II. Der Block liegt unterhalb des AV-Knotens und kann in einen kompletten Block übergehen, daher wird ein Schrittmacher empfohlen.",
    "id": 146
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Eine 22-jährige Sportlerin hat nachts im EKG eine zunehmende PQ-Verlängerung bis zum Ausfall eines QRS-Komplexes, sie ist beschwerdefrei. Was trifft zu?",
    "options": {
      "A": "AV-Block III°, bei dem Atropin als Dauertherapie gegeben wird",
      "B": "AV-Block II° Typ Mobitz, ein Schrittmacher sollte rasch und vorsorglich implantiert werden",
      "C": "Sick-Sinus-Syndrom, bei dem ein Betablocker eingesetzt wird",
      "D": "AV-Block II° Typ Wenckebach, meist vagal bedingt, ohne Symptome keine Therapie nötig"
    },
    "answer": "D",
    "explanation": "Die zunehmende PQ-Verlängerung vor dem Ausfall ist typisch für Wenckebach. Er entsteht im AV-Knoten und ist bei Sportlern und im Schlaf oft ein Normalbefund.",
    "id": 147
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein 70-jähriger Patient hat eine Herzfrequenz von 32/min, Blutdruck 70/40 mmHg, ist schwindelig und blass, schmaler QRS-Komplex. Welche Erstmaßnahme ist richtig?",
    "options": {
      "A": "Verapamil 5 mg intravenös langsam zur Rhythmusstabilisierung unter EKG-Kontrolle",
      "B": "Amiodaron 300 mg intravenös als Kurzinfusion",
      "C": "Adrenalin 1 mg intravenös als Bolus wie bei der Reanimation",
      "D": "Atropin 0,5 mg intravenös, bei Bedarf wiederholt bis maximal 3 mg"
    },
    "answer": "D",
    "explanation": "Beim bradykarden Notfall mit Schocksymptomen ist Atropin erste Wahl (0,5 mg, maximal 3 mg). Bei Versagen folgen transkutane Stimulation oder Adrenalin-Infusion.",
    "id": 148
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient mit Zustand nach Myokardinfarkt hat eine regelmäßige Breitkomplextachykardie von 170/min, ist wach und kreislaufstabil. Welche Behandlung ist richtig?",
    "options": {
      "A": "Verapamil 5 mg intravenös wie bei supraventrikulärer Tachykardie",
      "B": "Wiederholte Adenosingaben bis zur Konversion in den Sinusrhythmus unter laufender EKG-Ableitung",
      "C": "Atropin 0,5 mg intravenös zur Steigerung der Überleitung",
      "D": "Amiodaron 300 mg intravenös über 10 bis 20 Minuten unter Monitoring, bei Instabilität Kardioversion"
    },
    "answer": "D",
    "explanation": "Eine Breitkomplextachykardie nach Infarkt ist bis zum Beweis des Gegenteils eine Kammertachykardie. Verapamil kann hier zum Kreislaufkollaps führen. Stabil: Amiodaron, instabil: synchronisierte Kardioversion.",
    "id": 149
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient überlebt Kammerflimmern ohne reversible Ursache und nicht in den ersten 48 Stunden nach einem Infarkt. Was ist indiziert?",
    "options": {
      "A": "Betablocker, da er die Sterblichkeit ausreichend senkt",
      "B": "Beobachtung ohne Therapie, da das Ereignis einmalig war",
      "C": "ICD-Implantation zur Sekundärprophylaxe des plötzlichen Herztods",
      "D": "Amiodaron als Prophylaxe anstelle eines implantierbaren Defibrillators bei guter Verträglichkeit"
    },
    "answer": "C",
    "explanation": "Nach überlebtem Kammerflimmern ohne reversible Ursache ist der ICD Standard zur Sekundärprävention. Medikamente allein senken das Risiko nicht in gleichem Maß.",
    "id": 150
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Welche Grenzwerte gelten für die Diagnose einer arteriellen Hypertonie?",
    "options": {
      "A": "Praxis 140/90 mmHg, Heimmessung im Mittel 135/85 mmHg, 24-Stunden-Mittel 130/80 mmHg",
      "B": "Praxis 130/80 mmHg, Heimmessung 135/85 mmHg, 24-Stunden-Mittel 140/90 mmHg",
      "C": "Praxis 140/90 mmHg, Heimmessung 140/90 mmHg, 24-Stunden-Mittel 135/85 mmHg",
      "D": "Praxis 160/100 mmHg, Heimmessung 150/90 mmHg, 24-Stunden-Mittel 130/80 mmHg, Tagesmittel 140/90 mmHg"
    },
    "answer": "A",
    "explanation": "Die Praxisgrenze liegt bei 140/90 mmHg. Heim- und Tagesmittel der ABDM gelten ab 135/85 mmHg, das 24-Stunden-Mittel ab 130/80 mmHg.",
    "id": 151
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient hat bei zwei Praxisbesuchen 152/94 mmHg, in der Heimmessung im Mittel 124/78 mmHg. Wie lautet die Einordnung und das Vorgehen?",
    "options": {
      "A": "Sekundäre Hypertonie bei chronischer Nierenerkrankung, Überweisung zur Nierenbiopsie",
      "B": "Therapieresistente Hypertonie, Abklärung einer Nierenarterienstenose",
      "C": "Weißkittelhypertonie, Bestätigung durch 24-Stunden-Messung, Lebensstilberatung und Verlaufskontrolle",
      "D": "Maskierte Hypertonie, sofortiger Beginn einer Dreifachtherapie"
    },
    "answer": "C",
    "explanation": "Hohe Praxiswerte bei normalen Außerhauswerten sprechen für eine Weißkittelhypertonie. Eine ABDM sichert die Diagnose, eine medikamentöse Therapie ist meist nicht nötig.",
    "id": 152
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein 58-Jähriger hat 210/125 mmHg, Kopfdruck, aber keine Zeichen eines akuten Organschadens. Wie ist dies einzuordnen und zu behandeln?",
    "options": {
      "A": "Hypertensive Dringlichkeit, orale Blutdrucksenkung über Stunden bis Tage unter Kontrolle",
      "B": "Maligne Hypertonie, sofortige Normalisierung des Blutdrucks auf 120/80 mmHg",
      "C": "Hypertensiver Notfall, intravenöse Senkung auf der Intensivstation innerhalb von Minuten",
      "D": "Normalbefund bei Aufregung, Therapie ist nicht erforderlich"
    },
    "answer": "A",
    "explanation": "Ein Notfall liegt nur bei akutem Endorganschaden vor. Ohne Organschaden spricht man von hypertensiver Dringlichkeit, eine zu schnelle Senkung kann ischämische Schäden verursachen.",
    "id": 153
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient hat 230/130 mmHg, Orthopnoe und ein Lungenödem, Troponin negativ. Welche Therapie ist am besten?",
    "options": {
      "A": "Metoprolol intravenös als Bolus zur Frequenz- und Blutdrucksenkung",
      "B": "Nitroglyzerin, Schleifendiuretikum und Oberkörperhochlagerung",
      "C": "Nifedipin-Kapsel sublingual zur raschen Senkung",
      "D": "Clonidin oral als Einmaldosis zur langsamen Senkung"
    },
    "answer": "B",
    "explanation": "Beim hypertensiven Notfall mit Lungenödem senken Nitrate die Vor- und Nachlast, Diuretika reduzieren die Überwässerung. Betablocker können ein akutes Lungenödem verschlechtern.",
    "id": 154
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "In welchem Maß wird der Blutdruck beim hypertensiven Notfall (ohne Aortendissektion) in der ersten Stunde gesenkt?",
    "options": {
      "A": "Es erfolgt zunächst keine Senkung, bis der Organschaden durch Bildgebung gesichert ist",
      "B": "Innerhalb von 15 Minuten auf Normalwerte unter 120/80 mmHg",
      "C": "Um 50 Prozent in den ersten 30 Minuten zur Organprotektion",
      "D": "Um höchstens 25 Prozent des mittleren arteriellen Drucks, danach langsame Weiterführung"
    },
    "answer": "D",
    "explanation": "Eine zu schnelle Senkung kann die Autoregulation überfordern und Hirn, Herz oder Niere schädigen. Ausnahmen mit stärkerer Senkung sind die Aortendissektion und das Lungenödem.",
    "id": 155
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Eine Schwangere in der 28. Woche mit chronischer Hypertonie nimmt Ramipril ein. Was ist richtig?",
    "options": {
      "A": "ACE-Hemmer sind im ersten Trimenon problematisch, danach ist die Gabe möglich",
      "B": "ACE-Hemmer sind in der Schwangerschaft kontraindiziert, Umstellung auf Methyldopa, Labetalol oder Nifedipin",
      "C": "Ramipril kann bis zur Geburt weitergegeben werden, die Dosis wird halbiert",
      "D": "ACE-Hemmer sind in der Schwangerschaft bevorzugt, da sie die Plazentadurchblutung fördern und den Fetus schützen"
    },
    "answer": "B",
    "explanation": "ACE-Hemmer und Sartane sind fetotoxisch (Nierenschäden, Oligohydramnion, Schädelfehlbildungen) und kontraindiziert. Erste Wahl sind Methyldopa, Labetalol und Nifedipin.",
    "id": 156
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Nach Beginn von Ramipril schwellen bei einem Patienten Lippen und Zunge an, es besteht Atemnot ohne Urtikaria. Welche Aussage trifft zu?",
    "options": {
      "A": "Hyperkaliämiebedingtes Lungenödem, Fortführung bei niedrigerer Dosis",
      "B": "Normale Nebenwirkung, Wechsel auf einen anderen ACE-Hemmer löst das Problem",
      "C": "Bradykininvermitteltes Angioödem, Ramipril wird abgesetzt und ein ACE-Hemmer nicht wieder gegeben",
      "D": "Immunglobulin-E-vermittelte Anaphylaxie, Weiterführung nach Antihistaminikagabe und Kortison"
    },
    "answer": "C",
    "explanation": "ACE-Hemmer hemmen den Bradykininabbau und können ein Angioödem auslösen. Das ist ein Klasseneffekt, ein Wechsel innerhalb der Gruppe ist nicht sinnvoll. Sartane können mit Vorsicht erwogen werden.",
    "id": 157
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein 68-Jähriger mit KHK und pAVK bekommt Ramipril, das Kreatinin steigt von 1,0 auf 2,4 mg/dl, über dem Nabel besteht ein Strömungsgeräusch. Was ist am wahrscheinlichsten?",
    "options": {
      "A": "Glomerulonephritis durch den ACE-Hemmer, die Nierenbiopsie ist der nächste Schritt",
      "B": "Hepatorenales Syndrom, Therapie mit Albumin und Terlipressin",
      "C": "Obstruktive Uropathie, Therapie mit Schleifendiuretikum",
      "D": "Beidseitige Nierenarterienstenose, ACE-Hemmer absetzen und Duplexsonografie der Nierenarterien"
    },
    "answer": "D",
    "explanation": "Bei beidseitiger Nierenarterienstenose hängt die Filtration vom Angiotensin-II-vermittelten Tonus der Vas efferens ab. ACE-Hemmer lösen dann ein akutes Nierenversagen aus.",
    "id": 158
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Trotz Valsartan 320 mg, Amlodipin 10 mg und Hydrochlorothiazid 25 mg liegt der Blutdruck bei 165/95 mmHg, Adhärenz und ABDM bestätigen dies. Welcher nächste Schritt ist leitliniengerecht?",
    "options": {
      "A": "Zusätzlich Nifedipin zu Amlodipin geben, um zwei Kalziumantagonisten zu kombinieren",
      "B": "Spironolacton 25 mg ergänzen und Kalium sowie Kreatinin kontrollieren",
      "C": "Zusätzlich Ramipril zur Kombination mit Valsartan geben",
      "D": "Hydrochlorothiazid auf 100 mg steigern"
    },
    "answer": "B",
    "explanation": "Bei resistenter Hypertonie ist Spironolacton der wirksamste vierte Wirkstoff. Die Kombination von ACE-Hemmer und Sartan ist nicht sinnvoll, zwei Kalziumantagonisten bringen keinen Zusatznutzen.",
    "id": 159
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein 22-jähriger Mann hat am Arm 170/100 mmHg, am Bein 110/70 mmHg, schwache Femoralispulse und im Röntgenbild Rippenusuren. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Aortenklappenstenose mit Linksherzhypertrophie",
      "B": "Nierenarterienstenose durch fibromuskuläre Dysplasie",
      "C": "Takayasu-Arteriitis mit beidseitiger Subklaviastenose",
      "D": "Aortenisthmusstenose"
    },
    "answer": "D",
    "explanation": "Hypertonie an den Armen mit niedrigeren Beinwerten, schwache Femoralispulse und Rippenusuren durch Kollateralen sind typisch für die Aortenisthmusstenose.",
    "id": 160
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Welche Laborkonstellation passt typischerweise zu einer Langzeittherapie mit Hydrochlorothiazid?",
    "options": {
      "A": "Hyperkaliämie, Hyponatriämie, Hypourikämie und Hypokalzämie",
      "B": "Hypokaliämie, Hyponatriämie, Hyperurikämie und Hyperkalzämie",
      "C": "Hyperkaliämie, Hypernatriämie, Hyperurikämie und Hyperkalzämie",
      "D": "Hypokaliämie, Hypernatriämie, Hypourikämie und Hypokalzämie"
    },
    "answer": "B",
    "explanation": "Thiazide führen zu Kalium- und Natriumverlust, steigern die Harnsäure durch Konkurrenz um die tubuläre Sekretion und senken die Kalziumausscheidung. Schleifendiuretika wirken dagegen kalziuretisch.",
    "id": 161
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient unter Amlodipin hat symmetrische Unterschenkelödeme, keine Dyspnoe, normales NT-proBNP. Was ist die wahrscheinlichste Ursache?",
    "options": {
      "A": "Hypothyreose mit Myxödem, Beginn einer Substitution mit Levothyroxin ohne weitere Diagnostik",
      "B": "Präkapilläre Vasodilatation durch den Kalziumantagonisten, Dosisreduktion oder Kombination mit ACE-Hemmer",
      "C": "Nephrotisches Syndrom mit Proteinurie, daher als nächster Schritt eine Nierenbiopsie veranlassen",
      "D": "Kardiale Dekompensation mit Rückwärtsversagen, daher Schleifendiuretikum und Flüssigkeitsrestriktion"
    },
    "answer": "B",
    "explanation": "Dihydropyridine weiten Arteriolen, ohne die Venolen gleich stark zu beeinflussen, dadurch steigt der kapilläre Druck. Das Ödem ist dosisabhängig und spricht auf Diuretika nicht gut an.",
    "id": 162
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Welche Medikamentenkombination ist wegen der Gefahr schwerer Bradykardie und AV-Blockierungen besonders riskant?",
    "options": {
      "A": "Amlodipin zusammen mit Ramipril",
      "B": "Candesartan zusammen mit Hydrochlorothiazid",
      "C": "Verapamil zusammen mit Metoprolol",
      "D": "Bisoprolol zusammen mit Spironolacton"
    },
    "answer": "C",
    "explanation": "Verapamil und Betablocker hemmen beide Sinus- und AV-Knoten. Die Kombination kann zu hochgradigen Blockierungen bis zur Asystolie führen.",
    "id": 163
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Welche Kochsalzzufuhr wird Patienten mit Hypertonie als Ziel empfohlen?",
    "options": {
      "A": "Etwa 12 g pro Tag, da stärkere Reduktion das Herzzeitvolumen senkt",
      "B": "Unter 1 g pro Tag, also eine salzfreie Kost",
      "C": "Etwa 5 bis 6 g pro Tag",
      "D": "Unter 8 bis 10 g pro Tag, da der Blutdruck erst darüber reagiert"
    },
    "answer": "C",
    "explanation": "Eine Kochsalzzufuhr von etwa 5 bis 6 g pro Tag senkt den Blutdruck messbar. Ergänzend wirken Gewichtsreduktion, DASH-Kost, Bewegung und weniger Alkohol.",
    "id": 164
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Bei welcher Begleiterkrankung ist ein nicht-selektiver Betablocker kontraindiziert?",
    "options": {
      "A": "Bronchialasthma",
      "B": "Zustand nach Herzinfarkt",
      "C": "Stabile Angina pectoris",
      "D": "Vorhofflimmern mit schneller Überleitung"
    },
    "answer": "A",
    "explanation": "Nicht-selektive Betablocker können einen Bronchospasmus auslösen. Nach Infarkt, bei Vorhofflimmern und Angina sind sie dagegen indiziert.",
    "id": 165
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Diabetiker mit Hypertonie hat eine Albuminurie. Welche Wirkstoffgruppe wird bevorzugt?",
    "options": {
      "A": "Thiazid als Monotherapie",
      "B": "ACE-Hemmer oder Sartan wegen ihres nephroprotektiven Effekts",
      "C": "Alphablocker als Mittel der ersten Wahl",
      "D": "Betablocker, weil sie die Albuminurie am stärksten senken und das Herz zusätzlich schützen"
    },
    "answer": "B",
    "explanation": "ACE-Hemmer und Sartane senken den intraglomerulären Druck und verzögern das Fortschreiten der diabetischen Nephropathie.",
    "id": 166
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein 55-jähriger Hypertoniker hat plötzlich einen reißenden Schmerz zwischen den Schulterblättern, der Blutdruck beträgt rechts 180/100 und links 130/70 mmHg. Welche Diagnostik ist bei stabilem Patienten erste Wahl?",
    "options": {
      "A": "D-Dimer-Bestimmung als Ausschluss einer Dissektion",
      "B": "CT-Angiografie der gesamten Aorta",
      "C": "Röntgen-Thorax zur Bestätigung der Diagnose",
      "D": "Koronarangiografie zum Ausschluss eines Infarkts der Vorderwand"
    },
    "answer": "B",
    "explanation": "Reißender Schmerz mit Blutdruckdifferenz zwischen den Armen ist verdächtig auf eine Aortendissektion. Die CT-Angiografie bestätigt sie rasch. Das Röntgenbild kann sie nicht sicher ausschließen.",
    "id": 167
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Welche Therapie ist bei einer Aortendissektion Stanford A richtig?",
    "options": {
      "A": "Lysetherapie mit Alteplase wegen vermutetem Myokardinfarkt",
      "B": "Notfalloperation mit Aortenersatz, bis dahin Frequenz und Blutdruck mit Betablocker senken",
      "C": "Vollheparinisierung und Beobachtung auf der Normalstation",
      "D": "Konservative Therapie wie bei Typ B, da die Dissektion meist spontan ausheilt und kein Eingriff nötig ist"
    },
    "answer": "B",
    "explanation": "Typ A betrifft die Aorta ascendens mit Gefahr von Perikardtamponade, Klappeninsuffizienz und Koronarverschluss, daher OP. Lyse und Antikoagulation sind kontraindiziert.",
    "id": 168
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Welche Zielwerte gelten für die medikamentöse Therapie einer akuten Aortendissektion?",
    "options": {
      "A": "Herzfrequenz 80/min und systolischer Blutdruck unter 90 mmHg",
      "B": "Herzfrequenz unter 60/min und systolischer Blutdruck 100 bis 120 mmHg",
      "C": "Herzfrequenz 90 bis 100/min und systolischer Blutdruck um 150 bis 160 mmHg als Zielbereich",
      "D": "Herzfrequenz unter 40/min und systolischer Blutdruck über 160 mmHg"
    },
    "answer": "B",
    "explanation": "Die Wandbelastung wird durch niedrige Herzfrequenz und niedrigen Druck gesenkt. Zuerst erfolgt ein Betablocker (z. B. Esmolol), danach bei Bedarf ein Vasodilatator.",
    "id": 169
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Welche Maßnahme ist bei einer unkomplizierten Dissektion Stanford B in der Regel angezeigt?",
    "options": {
      "A": "Orale Antikoagulation mit Phenprocoumon über sechs Monate, um das falsche Lumen zu thrombosieren",
      "B": "Therapie mit Thrombolytika zur Auflösung des falschen Lumens, begleitet von enger Blutdruckkontrolle",
      "C": "Konservative Therapie mit Blutdruck- und Frequenzkontrolle, bei Komplikationen endovaskuläre Stentgraftversorgung",
      "D": "Sofortige offene Operation mit Herz-Lungen-Maschine bei Typ A und Typ B"
    },
    "answer": "C",
    "explanation": "Typ B betrifft die Aorta descendens. Unkomplizierte Fälle werden medikamentös behandelt, bei Malperfusion, Ruptur oder Schmerzpersistenz folgt TEVAR.",
    "id": 170
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein 66-jähriger Raucher fragt nach einer Vorsorge für Gefäßerkrankungen. Was bietet die gesetzliche Krankenversicherung Männern ab 65 Jahren an?",
    "options": {
      "A": "Eine Ultraschalluntersuchung der Bauchaorta für Frauen ab 60 Jahren alle zwei Jahre",
      "B": "Eine jährliche CT-Angiografie der Aorta ab dem 50. Lebensjahr",
      "C": "Ein Röntgenbild des Abdomens alle zwei Jahre",
      "D": "Eine einmalige Ultraschalluntersuchung der Bauchaorta zur Früherkennung eines Aneurysmas"
    },
    "answer": "D",
    "explanation": "Das Screening auf ein Bauchaortenaneurysma ist eine einmalige Sonografie für Männer ab 65 Jahren. Risikofaktoren sind Rauchen, Hypertonie und männliches Geschlecht.",
    "id": 171
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Bei einem 72-jährigen Mann wird zufällig ein asymptomatisches infrarenales Aortenaneurysma von 5,8 cm Durchmesser gefunden. Was ist angezeigt?",
    "options": {
      "A": "Elektive Behandlung durch EVAR oder offene Operation, da die Schwelle bei Männern 5,5 cm beträgt",
      "B": "Sonografische Kontrolle in zwölf Monaten, die Behandlung beginnt erst ab 7 cm",
      "C": "Eine Operation ist erst bei Auftreten von Schmerzen sinnvoll, ganz gleich wie groß der Durchmesser ist",
      "D": "Rein medikamentöse Therapie mit Betablocker und Statin ohne Eingriff"
    },
    "answer": "A",
    "explanation": "Mit steigendem Durchmesser nimmt das Rupturrisiko stark zu. Bei Männern wird ab 5,5 cm elektiv behandelt, bei Frauen etwa ab 5,0 cm.",
    "id": 172
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein 70-Jähriger hat plötzlich Flankenschmerz, Synkope, einen Blutdruck von 70/40 mmHg und einen pulsierenden abdominellen Tumor. Was ist richtig?",
    "options": {
      "A": "Zuerst ein CT des Abdomens abwarten, auch bei Kreislaufinstabilität, um die Ruptur zu bestätigen",
      "B": "Volle Heparinisierung zur Vermeidung einer Thrombose im Aneurysma und danach Verlegung in den Operationssaal",
      "C": "Verdacht auf rupturiertes Bauchaortenaneurysma: großlumige Zugänge, permissive Hypotonie, sofortiger Transport in den Operationssaal",
      "D": "Großzügige Volumengabe bis zu einem Blutdruck von 140 mmHg vor der Diagnostik, um die Organe zu schützen"
    },
    "answer": "C",
    "explanation": "Beim rupturierten Aortenaneurysma gilt rasche Blutstillung. Zu hoher Druck fördert die Blutung, deshalb permissive Hypotonie. Eine Verzögerung durch CT bei Instabilität ist gefährlich.",
    "id": 173
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient hat nach 150 m Gehstrecke Wadenschmerzen, die im Stehen verschwinden. Welches Stadium nach Fontaine liegt vor?",
    "options": {
      "A": "Stadium IIb mit einer schmerzfreien Gehstrecke unter 200 m",
      "B": "Stadium IIa mit einer schmerzfreien Gehstrecke über 200 m",
      "C": "Stadium I mit Beschwerdefreiheit bei nachweisbarer Stenose",
      "D": "Stadium III mit Ruheschmerzen vor allem nachts"
    },
    "answer": "A",
    "explanation": "Fontaine I: beschwerdefrei, IIa: Gehstrecke über 200 m, IIb: unter 200 m, III: Ruheschmerz, IV: Nekrose oder Ulkus.",
    "id": 174
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Diabetiker mit Fußulkus hat einen Knöchel-Arm-Index von 1,5, die Fußpulse sind kaum tastbar. Was bedeutet dies?",
    "options": {
      "A": "Mediasklerose mit falsch hohen Werten, weiterführend sind Zehendrücke oder Duplexsonografie nötig",
      "B": "Normalbefund, eine periphere arterielle Verschlusskrankheit ist damit ausgeschlossen",
      "C": "Hyperperfusion durch Entzündung, Antibiotikatherapie genügt",
      "D": "Tiefe Beinvenenthrombose mit Rückstau"
    },
    "answer": "A",
    "explanation": "Ein ABI über 1,3 spricht für nicht komprimierbare, verkalkte Gefäße. Der Wert ist dann nicht verwertbar, alternative Methoden sind Zehen-Arm-Index, Duplex oder Oszillografie.",
    "id": 175
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Welche Therapie ist bei einem Patienten mit pAVK im Stadium IIa die Basis?",
    "options": {
      "A": "Antikoagulation mit Phenprocoumon über Jahre",
      "B": "Beinhochlagerung und Wärmeanwendung",
      "C": "Strukturiertes Gehtraining, Thrombozytenaggregationshemmer, Statin und Rauchstopp",
      "D": "Sofortige Bypassoperation der betroffenen Extremität mit anschließender Antikoagulation"
    },
    "answer": "C",
    "explanation": "Im Stadium II steht die konservative Therapie mit Risikofaktorkontrolle im Mittelpunkt. Revaskularisation erfolgt bei Ruheschmerz, Ulkus oder stark limitierender Claudicatio.",
    "id": 176
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient mit Vorhofflimmern hat plötzlich einen kalten, blassen Unterschenkel mit fehlenden Pulsen, Gefühlsstörung und starken Schmerzen. Was ist richtig?",
    "options": {
      "A": "Systemische Lyse mit Alteplase als Therapie der Wahl bei einem Embolus",
      "B": "Kompressionsverband und Gabe von Acetylsalicylsäure",
      "C": "Abwarten, Beinhochlagerung und Wärmeanwendung",
      "D": "Sofortige Heparingabe und gefäßchirurgische Embolektomie"
    },
    "answer": "D",
    "explanation": "Der akute Arterienverschluss mit sensomotorischen Ausfällen ist ein Notfall. Heparin verhindert die Thrombusausbreitung, die Embolektomie stellt die Durchblutung innerhalb weniger Stunden wieder her.",
    "id": 177
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Eine 55-Jährige hat seit zwei Tagen eine Schwellung der linken Wade, der Umfang ist um 4 cm größer, die klinische Wahrscheinlichkeit ist hoch. Welches Vorgehen ist richtig?",
    "options": {
      "A": "Kompressionssonografie der Beinvenen und bei hoher Wahrscheinlichkeit parallel therapeutische Antikoagulation",
      "B": "D-Dimer-Test, ein negativer Wert schließt die Thrombose auch bei hoher klinischer Wahrscheinlichkeit aus",
      "C": "Phlebografie als primäre Standarduntersuchung",
      "D": "Sonografie ist erst nach dem Beginn einer Kompressionsstrumpftherapie sinnvoll"
    },
    "answer": "A",
    "explanation": "Bei hoher klinischer Wahrscheinlichkeit nach Wells-Score ist ein D-Dimer-Test nicht aussagekräftig genug. Kompressionssonografie und frühe Antikoagulation sind indiziert.",
    "id": 178
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Welche Apixaban-Dosierung gilt bei akuter tiefer Beinvenenthrombose zu Beginn der Therapie?",
    "options": {
      "A": "15 mg zweimal täglich für drei Wochen, danach 20 mg einmal täglich",
      "B": "10 mg zweimal täglich für sieben Tage, danach 5 mg zweimal täglich",
      "C": "5 mg zweimal täglich von Beginn an ohne Aufsättigung",
      "D": "2,5 mg zweimal täglich über sechs Monate"
    },
    "answer": "B",
    "explanation": "Apixaban wird bei akuter Thrombose initial hoch dosiert. Das Schema mit 15 mg zweimal täglich über drei Wochen gilt für Rivaroxaban.",
    "id": 179
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient hatte drei Wochen nach einer Knieoperation eine erste, klar provozierte Beinvenenthrombose. Wie lange wird antikoaguliert?",
    "options": {
      "A": "Eine Woche, bis die Schwellung zurückgeht",
      "B": "Lebenslang wie bei idiopathischer rezidivierender Thrombose",
      "C": "Zwölf Monate, auch bei klarem Auslöser",
      "D": "Mindestens drei Monate"
    },
    "answer": "D",
    "explanation": "Bei provozierter Thrombose durch einen vorübergehenden Risikofaktor genügen drei Monate. Eine längere Dauer ist bei unprovozierter oder rezidivierender Thrombose zu erwägen.",
    "id": 180
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient bekommt seit acht Tagen Heparin, die Thrombozyten fallen von 280 auf 90/nl, es tritt eine neue Thrombose auf. Was ist richtig?",
    "options": {
      "A": "Thrombozytenkonzentrate transfundieren und Heparin beibehalten, da die Thrombozytopenie das Blutungsrisiko erhöht",
      "B": "Auf ein niedermolekulares Heparin wechseln, da dieses seltener Antikörper auslöst und die Thrombose weiter behandelt",
      "C": "Heparindosis erhöhen, um die Thrombose zu behandeln und die Gerinnung wieder zu normalisieren",
      "D": "Verdacht auf heparininduzierte Thrombozytopenie Typ II: Heparin stoppen und mit Argatroban weiterbehandeln"
    },
    "answer": "D",
    "explanation": "HIT Typ II ist immunvermittelt und führt zu Thrombosen, nicht zu Blutungen. Alle Heparine müssen abgesetzt werden, Alternativen sind Argatroban oder Danaparoid.",
    "id": 181
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient hatte eine Amaurosis fugax, die ipsilaterale Arteria carotis interna ist zu 80 Prozent stenosiert (NASCET). Was wird empfohlen?",
    "options": {
      "A": "Karotisendarteriektomie oder Stenting innerhalb von etwa 14 Tagen",
      "B": "Antikoagulation mit Phenprocoumon als Therapie",
      "C": "Eingriff erst nach einem Schlaganfall mit bleibendem neurologischem Defizit",
      "D": "Abwarten für sechs Monate und dann erneute Beurteilung"
    },
    "answer": "A",
    "explanation": "Eine symptomatische hochgradige Karotisstenose hat ein hohes Frührisiko für einen Schlaganfall. Die Revaskularisation sollte rasch erfolgen, zusätzlich Thrombozytenhemmer und Statin.",
    "id": 182
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Eine 70-Jährige hat ein Ulkus am medialen Innenknöchel mit Ödem und braunen Pigmentierungen, die Fußpulse sind tastbar. Welche Therapie ist am wichtigsten?",
    "options": {
      "A": "Hochdosierte Penicillintherapie wie bei Erysipel",
      "B": "Kompression ist kontraindiziert, es ist eine Revaskularisation nötig",
      "C": "Entlastung des Fußes wie beim diabetischen Ulkus",
      "D": "Kompressionstherapie zusammen mit Wundversorgung"
    },
    "answer": "D",
    "explanation": "Lokalisation am Innenknöchel, Hyperpigmentierung und tastbare Pulse sprechen für ein venöses Ulkus. Kompression ist die kausale Therapie. Bei arteriellen Ulzera wäre sie schädlich.",
    "id": 183
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient unter Phenprocoumon hat einen INR von 8 und eine intrakranielle Blutung. Was ist angezeigt?",
    "options": {
      "A": "Prothrombinkomplex-Konzentrat plus Vitamin K intravenös",
      "B": "Desmopressin als Standardantidot bei Cumarinen",
      "C": "Protamin intravenös zur Aufhebung der Cumarinwirkung",
      "D": "Vitamin K oral, da die Wirkung nach zwölf Stunden eintritt"
    },
    "answer": "A",
    "explanation": "Bei lebensbedrohlicher Blutung unter Vitamin-K-Antagonisten wird mit PPSB sofort ersetzt und Vitamin K intravenös zur anhaltenden Wirkung gegeben.",
    "id": 184
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient unter Dabigatran hat eine lebensbedrohliche gastrointestinale Blutung. Welches spezifische Antidot steht zur Verfügung?",
    "options": {
      "A": "Vitamin K intravenös",
      "B": "Protamin",
      "C": "Idarucizumab",
      "D": "Desmopressin"
    },
    "answer": "C",
    "explanation": "Idarucizumab ist ein monoklonaler Antikörperfragment, das Dabigatran bindet. Protamin wirkt gegen unfraktioniertes Heparin, Vitamin K gegen Cumarine.",
    "id": 185
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Eine Thrombophlebitis der Vena saphena magna reicht über 8 cm und endet etwa 6 cm vor der Krosse. Welche Therapie ist richtig?",
    "options": {
      "A": "Antibiotikatherapie wie bei Erysipel",
      "B": "Sofortige Thrombektomie über die Leiste",
      "C": "Kompressionssalbe mit Heparin als Maßnahme der ersten Wahl über mehrere Wochen",
      "D": "Fondaparinux 2,5 mg einmal täglich über 45 Tage"
    },
    "answer": "D",
    "explanation": "Eine oberflächliche Venenthrombose über 5 cm Länge wird mit Fondaparinux über 45 Tage antikoaguliert, weil sie in das tiefe Venensystem fortschreiten kann. Endet sie weniger als 3 cm vor der Krosse, wird wie bei einer tiefen Thrombose therapeutisch antikoaguliert.",
    "id": 186
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient bekommt Schwindel bei Arbeiten mit dem linken Arm, der Blutdruck links ist um 30 mmHg niedriger als rechts. Welche Ursache ist am wahrscheinlichsten?",
    "options": {
      "A": "Vertebralisdissektion nach einem Trauma",
      "B": "Subclavian-Steal-Syndrom mit proximaler Stenose der Arteria subclavia",
      "C": "Thrombose der Vena cava superior",
      "D": "Aortenklappenstenose mit Linksherzhypertrophie und poststenotischer Dilatation der Aorta"
    },
    "answer": "B",
    "explanation": "Eine proximale Subklaviastenose senkt den Druck im Arm und kann einen Rückfluss in der Arteria vertebralis auslösen. Das erklärt den Schwindel bei Armarbeit.",
    "id": 187
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Welche Synkope ist am ehesten kardial bedingt?",
    "options": {
      "A": "Synkope morgens beim Aufstehen mit Blutdruckabfall um 30 mmHg nach dem Aufrichten und Schwindel",
      "B": "Synkope nach langem Stehen mit Schwitzen und Übelkeit",
      "C": "Synkope bei körperlicher Belastung ohne Vorboten, Familienanamnese mit plötzlichem Herztod",
      "D": "Synkope beim Husten oder Wasserlassen"
    },
    "answer": "C",
    "explanation": "Belastungsabhängige Synkopen ohne Prodromi und eine belastete Familienanamnese sind Warnzeichen für Kardiomyopathie oder Kanalerkrankung. Die übrigen Formen sind reflektorisch oder orthostatisch.",
    "id": 188
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Wie ist die orthostatische Hypotonie definiert?",
    "options": {
      "A": "Diastolischer Abfall um 30 mmHg bei gleichbleibendem systolischem Wert, gemessen nach fünf Minuten Stehen",
      "B": "Systolischer Blutdruckabfall um mindestens 20 mmHg oder diastolisch um 10 mmHg innerhalb von drei Minuten nach dem Aufstehen",
      "C": "Systolischer Abfall um 10 mmHg und diastolisch um 5 mmHg innerhalb einer Minute nach dem Aufrichten",
      "D": "Systolischer Abfall um 40 mmHg und diastolisch um 20 mmHg erst nach zehn Minuten Stehen, mit begleitender Bradykardie und Schwindel"
    },
    "answer": "B",
    "explanation": "Die Messung erfolgt nach fünf Minuten Liegen und dann nach einer und drei Minuten im Stehen. Ein Abfall um 20/10 mmHg gilt als pathologisch.",
    "id": 189
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Eine 78-jährige Patientin mit CHA2DS2-VASc von 5 lehnt Antikoagulation ab und möchte stattdessen Acetylsalicylsäure. Was ist richtig?",
    "options": {
      "A": "Acetylsalicylsäure bietet keinen ausreichenden Schutz vor Schlaganfall bei Vorhofflimmern und erhöht trotzdem das Blutungsrisiko",
      "B": "Acetylsalicylsäure mit Clopidogrel schützt besser als ein DOAK und ist bei hohem Blutungsrisiko die bevorzugte Alternative bei Älteren",
      "C": "Bei Frauen reicht ein Thrombozytenhemmer bei hohem Score, weil das weibliche Geschlecht das Schlaganfallrisiko deutlich mindert",
      "D": "Acetylsalicylsäure 100 mg ist der Antikoagulation gleichwertig und wird bei Ablehnung von Marcumar leitliniengerecht eingesetzt"
    },
    "answer": "A",
    "explanation": "Thrombozytenhemmer sind zur Schlaganfallprophylaxe bei Vorhofflimmern wenig wirksam. Bei Kontraindikation gegen Antikoagulation kann ein Verschluss des Vorhofohrs erwogen werden.",
    "id": 190
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Bei einer 80-Jährigen mit Vorhofflimmern traten unter Antikoagulation wiederholt schwere Blutungen auf. Was kann erwogen werden?",
    "options": {
      "A": "Fortführung der Antikoagulation in doppelter Dosis",
      "B": "Umstellung auf Acetylsalicylsäure plus Clopidogrel",
      "C": "Interventioneller Verschluss des linken Vorhofohrs",
      "D": "Pulmonalvenenisolation zur Senkung des Blutungsrisikos"
    },
    "answer": "C",
    "explanation": "Der Vorhofohrverschluss kann bei Kontraindikation gegen langfristige Antikoagulation das Schlaganfallrisiko senken, weil die meisten Thromben im Vorhofohr entstehen.",
    "id": 191
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Wie lange sollte nach einer erfolgreichen Kardioversion bei Vorhofflimmern mindestens antikoaguliert werden?",
    "options": {
      "A": "Erst bei einem Rezidiv des Vorhofflimmerns",
      "B": "Eine Woche, danach ist ein Thrombus ausgeschlossen",
      "C": "Bis zur Normalisierung des EKG, meist etwa 24 bis 48 Stunden nach dem Schock",
      "D": "Mindestens vier Wochen, bei erhöhtem Risiko langfristig"
    },
    "answer": "D",
    "explanation": "Nach Kardioversion ist die mechanische Vorhofkontraktion zunächst gestört (Vorhofstunning). Daher mindestens vier Wochen Antikoagulation, bei CHA2DS2-VASc-Risiko auch darüber hinaus.",
    "id": 192
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Eine 78-jährige Patientin hat Schwindel, Pausen bis 4 Sekunden und wechselnd Vorhofflimmern mit schneller Überleitung. Welche Therapie ist richtig?",
    "options": {
      "A": "Betablocker zur Behandlung von Tachykardie und Bradykardie ohne Schrittmacherimplantation",
      "B": "Schrittmacherimplantation, danach Frequenzkontrolle mit Betablocker bei Bedarf",
      "C": "Amiodaron zur Stabilisierung des Sinusknotens",
      "D": "Digoxin als Therapie der Wahl"
    },
    "answer": "B",
    "explanation": "Das Tachykardie-Bradykardie-Syndrom ist eine Form des Sick-Sinus-Syndroms. Frequenzsenkende Medikamente verschlimmern die Pausen, daher erst Schrittmacher.",
    "id": 193
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Eine junge Frau hat beim Schwimmen eine Synkope, QTc 520 ms. Welche Diagnose und Therapie passen?",
    "options": {
      "A": "Vagovasale Synkope, Beruhigung, Flüssigkeitszufuhr und Kontrolle des Blutdrucks in Ruhe ohne Therapie",
      "B": "Brugada-Syndrom mit Verapamil zur Rhythmuskontrolle und Meidung von Fieber und Natriumkanalblockern",
      "C": "Long-QT-Syndrom Typ 1, Betablocker und Vermeidung auslösender Faktoren wie Schwimmen und QT-verlängernde Medikamente",
      "D": "Wolff-Parkinson-White-Syndrom mit Flecainid als Dauertherapie und Verzicht auf eine Ablation im Verlauf"
    },
    "answer": "C",
    "explanation": "Beim LQTS Typ 1 lösen Schwimmen und körperliche Belastung Arrhythmien aus. Betablocker sind die Basistherapie, bei Synkopen trotz Therapie wird ein ICD erwogen.",
    "id": 194
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein gesunder 30-jähriger Mann hat vereinzelte ventrikuläre Extrasystolen, Echokardiografie und Belastungs-EKG sind normal. Was ist richtig?",
    "options": {
      "A": "Aufklärung ohne antiarrhythmische Therapie",
      "B": "Amiodaron als Langzeittherapie",
      "C": "ICD-Implantation zur Prophylaxe des plötzlichen Herztods",
      "D": "Flecainid als Dauermedikation zur Unterdrückung"
    },
    "answer": "A",
    "explanation": "Ventrikuläre Extrasystolen bei Herzgesunden sind meist benigne. Antiarrhythmika sind nicht indiziert, die CAST-Studie zeigte sogar eine höhere Sterblichkeit nach Infarkt.",
    "id": 195
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Welche Basisdiagnostik gehört zur Abklärung eines neu aufgetretenen Vorhofflimmerns?",
    "options": {
      "A": "Koronarangiografie bei allen Patienten",
      "B": "Echokardiografie, TSH, Elektrolyte und Kreatinin",
      "C": "CT des Thorax zum Ausschluss einer Lungenembolie",
      "D": "Lungenfunktionsprüfung mit Bodyplethysmografie"
    },
    "answer": "B",
    "explanation": "Ursachen und Komplikationen werden durch Echokardiografie (Klappen, Pumpfunktion, Vorhofgröße) sowie Laborwerte wie TSH und Elektrolyte erfasst.",
    "id": 196
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein 35-jähriger starker Raucher hat Ischämien an Fingern und Zehen, wandernde oberflächliche Phlebitiden und eine plantare Claudicatio. Welche Aussage trifft zu?",
    "options": {
      "A": "Takayasu-Arteriitis, die Therapie besteht in einer Antikoagulation mit Phenprocoumon",
      "B": "Raynaud-Syndrom ohne Gefäßveränderungen, Wärme genügt",
      "C": "Thrombangiitis obliterans (Morbus Buerger), der Rauchstopp ist die wirksamste Maßnahme",
      "D": "Arteriosklerose des Alters, Statine sind ausreichend"
    },
    "answer": "C",
    "explanation": "Buerger-Krankheit betrifft junge Raucher mit entzündlichem Verschluss kleiner und mittelgroßer Gefäße. Nikotinkarenz stoppt das Fortschreiten oft.",
    "id": 197
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Welcher Befund spricht am ehesten für eine sekundäre Hypertonie?",
    "options": {
      "A": "Blutdruckanstieg bei der Messung in der Arztpraxis, der zu Hause und in der 24-Stunden-Messung normal bleibt",
      "B": "Mäßig erhöhte Werte bei hohem Salzkonsum und Bewegungsmangel, mit positiver Familienanamnese und langsamem Anstieg über viele Jahre",
      "C": "Beginn vor dem 30. Lebensjahr ohne Risikofaktoren oder plötzliche Verschlechterung einer bisher gut eingestellten Hypertonie",
      "D": "Beginn im Alter von 60 Jahren bei Adipositas, Familienanamnese und langsamem Verlauf über Jahre"
    },
    "answer": "C",
    "explanation": "Junge Patienten, therapieresistente Hypertonie, Hypokaliämie oder abrupte Verschlechterung sollten an Nierenarterienstenose, Hyperaldosteronismus, Phäochromozytom oder Nierenerkrankung denken lassen.",
    "id": 198
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Eine 60-jährige Patientin hat eine Herzfrequenz von 38/min mit komplett dissoziierten P-Wellen und QRS-Komplexen und rezidivierenden Synkopen. Welche Diagnose und Therapie ist richtig?",
    "options": {
      "A": "Sinusbradykardie bei Sportlern, keine Therapie nötig",
      "B": "Wenckebach-Periodik, Gabe von Atropin als Dauertherapie bei Beschwerden",
      "C": "AV-Block I°, Beobachtung und jährliche Kontrolle",
      "D": "AV-Block III° mit Adams-Stokes-Anfällen, Schrittmacherimplantation"
    },
    "answer": "D",
    "explanation": "Beim kompletten AV-Block schlagen Vorhöfe und Kammern unabhängig. Bei Synkopen ist ein Schrittmacher indiziert, vorübergehend helfen Atropin, Stimulation oder Katecholamine.",
    "id": 199
  },
  {
    "domain": "kv_rhythmus_hypertonie",
    "question": "Ein Patient mit Vorhofflimmern und mittelgradiger Mitralstenose benötigt eine Antikoagulation. Was ist richtig?",
    "options": {
      "A": "Rivaroxaban 20 mg, da DOAK bei Klappenerkrankungen dem Vitamin-K-Antagonisten überlegen sind",
      "B": "Ein Vitamin-K-Antagonist, da DOAK bei mittel- bis hochgradiger Mitralstenose nicht empfohlen sind",
      "C": "Acetylsalicylsäure 100 mg als ausreichender Schutz vor Embolien bei Vorhofflimmern mit Mitralstenose",
      "D": "Keine Antikoagulation, da die Stenose den Fluss bremst und das Thromboserisiko deutlich senkt, Kontrolle genügt"
    },
    "answer": "B",
    "explanation": "Bei klinisch relevanter Mitralstenose und mechanischen Klappen sind Vitamin-K-Antagonisten Standard. DOAK sind nur bei nicht-valvulärem Vorhofflimmern zugelassen.",
    "id": 200
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein 24-jähriger Patient klagt seit Monaten über nächtlichen trockenen Husten und pfeifende Atemgeräusche nach körperlicher Belastung. Die Spirometrie ist unauffällig. Welche Untersuchung ist als nächster Schritt am sinnvollsten?",
    "options": {
      "A": "Bestimmung des Alpha-1-Antitrypsin-Spiegels im Serum mit anschließender Genotypisierung bei Auffälligkeit",
      "B": "Röntgenaufnahme des Thorax in zwei Ebenen mit anschließender Bronchoskopie zur Biopsie",
      "C": "Peak-Flow-Protokoll über mehrere Wochen oder unspezifische bronchiale Provokation mit Methacholin",
      "D": "Langzeit-EKG über 24 Stunden mit Belastungs-EKG auf dem Laufband zum Ausschluss einer KHK"
    },
    "answer": "C",
    "explanation": "Bei Asthmaverdacht und normaler Spirometrie weisen eine Tagesschwankung des Peak-Flows oder eine bronchiale Hyperreagibilität die variable Obstruktion nach. Alpha-1-Antitrypsin und Bronchoskopie passen nicht zum Bild eines jungen Patienten mit Belastungsasthma, eine kardiale Abklärung ist nicht der nächste Schritt.",
    "id": 201
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Nach Gabe von 400 µg Salbutamol steigt die FEV1 einer Patientin von 2,0 Liter auf 2,4 Liter. Wie ist der Test zu werten?",
    "options": {
      "A": "Unsicher, da zusätzlich der Anstieg der Vitalkapazität gemessen werden müsste",
      "B": "Negativ, da der Anstieg weniger als 25 Prozent des Ausgangswerts beträgt",
      "C": "Negativ, da erst ein Anstieg um mehr als 500 ml als Reversibilität gilt",
      "D": "Positiv, da der Anstieg 20 Prozent und mehr als 200 ml beträgt"
    },
    "answer": "D",
    "explanation": "Als reversibel gilt eine Zunahme der FEV1 um mindestens 12 Prozent und mindestens 200 ml. Hier sind es 400 ml und 20 Prozent des Ausgangswerts, der Test ist also positiv und spricht für Asthma.",
    "id": 202
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein 62-jähriger Raucher (30 Packungsjahre) hat nach Gabe eines Bronchodilatators eine FEV1/FVC von 0,62 und eine FEV1 von 65 Prozent des Solls. Welche Einordnung nach GOLD trifft zu?",
    "options": {
      "A": "COPD mit GOLD-Grad 1, da die FEV1 höher als 60 Prozent des Solls liegt",
      "B": "Restriktive Ventilationsstörung, da die FEV1 gegenüber dem Soll vermindert ist",
      "C": "COPD mit GOLD-Grad 3, da die FEV1/FVC deutlich unter 0,70 liegt",
      "D": "COPD mit GOLD-Grad 2, da FEV1 zwischen 50 und 79 Prozent des Solls liegt"
    },
    "answer": "D",
    "explanation": "Eine postbronchodilatatorische FEV1/FVC unter 0,70 sichert die Obstruktion. Der Schweregrad richtet sich nach der FEV1: Grad 1 mindestens 80, Grad 2 von 50 bis 79, Grad 3 von 30 bis 49, Grad 4 unter 30 Prozent. Eine Restriktion hätte eine normale oder erhöhte Tiffeneau-Relation.",
    "id": 203
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein 45-jähriger Nichtraucher hat seit Jahren Belastungsdyspnoe, die Röntgenaufnahme zeigt ein Lungenemphysem mit Betonung der Unterfelder, die Mutter starb früh an einer Lebererkrankung. An welchen Befund sollte gedacht werden?",
    "options": {
      "A": "Zystische Fibrose mit Pankreasinsuffizienz und gleichzeitiger Besiedlung mit Pseudomonas",
      "B": "Alpha-1-Antitrypsin-Mangel, der mit Lungenemphysem und Leberzirrhose einhergehen kann",
      "C": "Sarkoidose Stadium I mit bihilärer Lymphadenopathie und Erythema nodosum",
      "D": "Exogen-allergische Alveolitis mit Mosaikmuster und Auskultation mit Knisterrasseln"
    },
    "answer": "B",
    "explanation": "Ein frühes, basal betontes Emphysem bei fehlender Raucheranamnese und Lebererkrankung in der Familie weist auf einen Alpha-1-Antitrypsin-Mangel hin. Die anderen Krankheitsbilder haben andere typische Befunde.",
    "id": 204
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Befundkonstellation spricht in der Lungenfunktion am ehesten für ein Lungenemphysem?",
    "options": {
      "A": "Erniedrigte totale Lungenkapazität und erhöhte CO-Diffusionskapazität im Ruhezustand",
      "B": "Normale totale Lungenkapazität und erhöhte Tiffeneau-Relation",
      "C": "Erhöhte totale Lungenkapazität und erniedrigte CO-Diffusionskapazität",
      "D": "Erniedrigte Vitalkapazität bei normaler Residualvolumen-Messung"
    },
    "answer": "C",
    "explanation": "Beim Emphysem gehen Alveolarwände verloren: Die Überblähung erhöht Residualvolumen und totale Lungenkapazität, die Gasaustauschfläche und damit die Diffusionskapazität sinken. Erhöhte Tiffeneau-Relation und niedrige Totalkapazität sind Zeichen restriktiver Erkrankungen.",
    "id": 205
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Aussage zur Inhalationstherapie mit Dosieraerosol trifft zu?",
    "options": {
      "A": "Pulverinhalatoren benötigen einen niedrigeren Atemfluss als Dosieraerosole, daher sind sie für Kinder besser",
      "B": "Bei schlechter Koordination verbessert eine Inhalierhilfe (Spacer) die Wirkstoffabgabe in der Lunge",
      "C": "Nach einem Kortikosteroid ist Milch zur Neutralisierung im Rachen nötig",
      "D": "Ein Spacer verringert die Wirksamkeit, weil weniger Wirkstoff den Mund erreicht"
    },
    "answer": "B",
    "explanation": "Ein Spacer reduziert die Koordinationsanforderung und die Ablagerung im Rachen, sodass mehr Wirkstoff in die Atemwege gelangt. Nach inhalativen Steroiden spült man den Mund, um Soor zu vermeiden. Pulverinhalatoren brauchen einen kräftigen Atemzug.",
    "id": 206
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein 55-jähriger Patient mit schwerer Asthmaerkrankung hat trotz hochdosierter ICS/LABA-Therapie häufige Exazerbationen, Eosinophile im Blut 600/µl und eine allergische Sensibilisierung. Welche Option kommt in Betracht?",
    "options": {
      "A": "Eine Lungenvolumenreduktion mit endobronchialen Ventilen",
      "B": "Eine Langzeittherapie mit systemischen Antibiotika zur Verminderung der Exazerbationen",
      "C": "Eine Biologika-Therapie, zum Beispiel mit einem Anti-IgE- oder Anti-IL-5-Antikörper",
      "D": "Eine Dauertherapie mit Montelukast als Ersatz für das inhalative Kortikosteroid"
    },
    "answer": "C",
    "explanation": "Bei schwerem, eosinophilem oder allergischem Asthma trotz Maximaltherapie sind Biologika wie Omalizumab (Anti-IgE), Mepolizumab (Anti-IL-5) oder Dupilumab zugelassen. Ventile sind für das Emphysem gedacht, ein Ersatz des Steroids durch Montelukast ist unzureichend.",
    "id": 207
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein 28-jähriger Patient mit bekanntem Asthma hat nach Einnahme von Ibuprofen Atemnot, Nasenpolypen sind bekannt. Wie lautet die wahrscheinlichste Diagnose?",
    "options": {
      "A": "Allergische Sofortreaktion auf Ibuprofen vom IgE-vermittelten Typ mit Urtikaria",
      "B": "Spontanpneumothorax infolge einer Überblähung der Lunge",
      "C": "Lungenembolie bei Immobilisation nach einer Sportverletzung",
      "D": "Analgetika-Intoleranz mit Asthma (NSAR-exazerbierte Atemwegserkrankung)"
    },
    "answer": "D",
    "explanation": "Asthma, Nasenpolypen und Atemnot nach Cyclooxygenase-Hemmern bilden die klassische Trias der NSAR-exazerbierten Atemwegserkrankung. Der Mechanismus ist pseudoallergisch über den Leukotrien-Stoffwechsel, nicht IgE-vermittelt.",
    "id": 208
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Medikamentengruppe sollte bei einem Patienten mit Asthma bronchiale besonders vermieden werden?",
    "options": {
      "A": "Leukotrienrezeptor-Antagonisten, da sie die Bronchialmuskulatur sensibilisieren",
      "B": "Inhalative Kortikosteroide, da sie die Schleimhaut atrophieren lassen",
      "C": "Langwirksame Anticholinergika, da sie die Bronchien verengen",
      "D": "Nicht selektive Betablocker, da sie eine Bronchokonstriktion auslösen können"
    },
    "answer": "D",
    "explanation": "Nicht selektive Betablocker blockieren die Beta-2-Rezeptoren der Bronchien und können einen schweren Anfall auslösen. Die übrigen genannten Substanzen sind Standardtherapeutika oder erweitern die Atemwege.",
    "id": 209
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Eine Patientin mit Asthma bronchiale hat einen Peak-Flow von 45 Prozent ihres Bestwerts, spricht nur in kurzen Sätzen, die Herzfrequenz beträgt 120/min. Wie wird der Anfall eingeordnet?",
    "options": {
      "A": "Leichter Asthmaanfall",
      "B": "Beginnende Exazerbation ohne Behandlungsbedarf",
      "C": "Schwerer Asthmaanfall",
      "D": "Lebensbedrohlicher Asthmaanfall"
    },
    "answer": "C",
    "explanation": "Peak-Flow zwischen 33 und 50 Prozent, Sprechen nur in kurzen Sätzen und Herzfrequenz über 110/min kennzeichnen einen schweren Anfall. Lebensbedrohlich wären Peak-Flow unter 33 Prozent, stille Lunge, Zyanose, Bradykardie oder Erschöpfung.",
    "id": 210
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Bei welchem Zeichen eines Asthmaanfalls besteht unmittelbare Lebensgefahr?",
    "options": {
      "A": "Einsatz der Atemhilfsmuskulatur mit Sprechen in ganzen Sätzen",
      "B": "Stille Lunge mit kaum hörbarem Atemgeräusch und beginnender Bewusstseinstrübung",
      "C": "Husten mit zähem glasigem Auswurf nach der Inhalation",
      "D": "Lautes Giemen und Brummen über beiden Lungenflügeln mit verlängertem Exspirium und deutlicher Atemarbeit"
    },
    "answer": "B",
    "explanation": "Eine stille Lunge zeigt, dass kaum noch Luft bewegt wird, und gilt zusammen mit Zyanose, Bradykardie und Erschöpfung als lebensbedrohlich. Lautes Giemen weist dagegen auf Luftfluss hin.",
    "id": 211
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein Patient im schweren Asthmaanfall hat eine SpO2 von 89 Prozent. Welche Sauerstoffzielsättigung wird angestrebt?",
    "options": {
      "A": "Mehr als 99 Prozent",
      "B": "93 bis 95 Prozent",
      "C": "88 bis 92 Prozent",
      "D": "85 bis 88 Prozent"
    },
    "answer": "B",
    "explanation": "Im Asthmaanfall ohne bekannte chronische Hyperkapnie wird eine Sättigung von etwa 93 bis 95 Prozent angestrebt. Das niedrigere Ziel von 88 bis 92 Prozent gilt für Patienten mit Risiko für CO2-Retention.",
    "id": 212
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Maßnahme gehört zur Akuttherapie des schweren Asthmaanfalls?",
    "options": {
      "A": "Lorazepam intravenös zur Anxiolyse mit Beobachtung der Atemfrequenz",
      "B": "Metoprolol intravenös zur Senkung der Herzfrequenz bei Tachykardie",
      "C": "Morphin intravenös zur Dämpfung des Atemantriebs und zur Beruhigung des unruhigen Patienten",
      "D": "Salbutamol und Ipratropium inhalativ, Prednisolon 50 mg und Sauerstoff nach Zielsättigung"
    },
    "answer": "D",
    "explanation": "Die Akuttherapie besteht aus kurz wirksamem Beta-2-Agonisten, Ipratropium, systemischem Kortikosteroid und Sauerstoff. Opioide, Benzodiazepine und Betablocker verschlechtern die Situation durch Atemdepression oder Bronchokonstriktion.",
    "id": 213
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Im lebensbedrohlichen Asthmaanfall bessert sich der Patient unter Salbutamol und Prednisolon nicht. Welche zusätzliche Medikation ist laut Leitlinie möglich?",
    "options": {
      "A": "Kalziumglukonat 2 g intravenös als Kurzinfusion",
      "B": "Digoxin intravenös zur Frequenzkontrolle",
      "C": "Magnesiumsulfat 2 g intravenös über 20 Minuten",
      "D": "Furosemid 40 mg intravenös zur Entwässerung der Lunge"
    },
    "answer": "C",
    "explanation": "Magnesiumsulfat wirkt bronchodilatierend und wird bei schwerem oder lebensbedrohlichem Anfall ohne ausreichendes Ansprechen als einmalige Kurzinfusion gegeben. Kalzium, Furosemid und Digoxin haben beim Bronchospasmus keinen Platz.",
    "id": 214
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein Patient mit COPD GOLD 3 zeigt eine akute Verschlechterung mit vermehrter Atemnot, vermehrtem Auswurf und purulentem Sputum. Wie lautet die korrekte Therapie?",
    "options": {
      "A": "Alleinige Sauerstoffgabe mit hohem Fluss und Verzicht auf weitere Maßnahmen",
      "B": "Prednisolon 40 mg für 6 Wochen und anschließendes Ausschleichen über mehrere Monate mit Kontrolle",
      "C": "Hochdosierte Theophyllin-Infusion als Monotherapie mit Spiegelkontrolle",
      "D": "Kurz wirksame Bronchodilatatoren, Prednisolon 40 mg für 5 Tage und eine Antibiotikatherapie"
    },
    "answer": "D",
    "explanation": "Bei Exazerbation mit mehr Dyspnoe, Sputummenge und Eiterigkeit sind Bronchodilatatoren, ein systemisches Steroid über 5 Tage und ein Antibiotikum angezeigt. Längere Steroidgaben bringen mehr Nebenwirkungen ohne Vorteil.",
    "id": 215
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein COPD-Patient mit Hyperkapnie in der Vorgeschichte erhält im Rettungswagen 15 l/min Sauerstoff über eine Reservoirmaske. Er wird zunehmend somnolent. Was ist die wahrscheinlichste Ursache?",
    "options": {
      "A": "Anaphylaxie durch das Material der Sauerstoffmaske",
      "B": "Hypoxämie durch zu geringe Sauerstoffzufuhr trotz hohem Fluss über die Reservoirmaske",
      "C": "Hyperventilation mit respiratorischer Alkalose und Tetanie",
      "D": "Hyperoxie mit Zunahme der CO2-Retention bei vermindertem Atemantrieb"
    },
    "answer": "D",
    "explanation": "Bei chronischer Hyperkapnie kann hochdosierter Sauerstoff die hypoxische Vasokonstriktion aufheben und den Atemantrieb senken, der CO2-Wert steigt, es droht eine CO2-Narkose. Daher wird eine Zielsättigung von 88 bis 92 Prozent angestrebt.",
    "id": 216
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Blutgasanalyse passt zu einer akuten ventilatorischen Insuffizienz bei COPD-Exazerbation (pH 7,28)?",
    "options": {
      "A": "pCO2 28 mmHg, HCO3 14 mmol/l, pO2 96 mmHg unter Raumluft",
      "B": "pCO2 68 mmHg, HCO3 30 mmol/l, pO2 52 mmHg",
      "C": "pCO2 60 mmHg, HCO3 38 mmol/l, pO2 70 mmHg",
      "D": "pCO2 40 mmHg, HCO3 12 mmol/l, pO2 98 mmHg"
    },
    "answer": "B",
    "explanation": "Ein pH von 7,28 mit hohem pCO2 und nur leicht erhöhtem Bicarbonat ist eine akute respiratorische Azidose mit Hypoxämie. Ein deutlich erhöhtes Bicarbonat bei hohem pCO2 und fast normalem pH zeigt dagegen eine chronische Kompensation.",
    "id": 217
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ab welchem Befund ist bei einer COPD-Exazerbation eine nicht-invasive Beatmung (NIV) indiziert?",
    "options": {
      "A": "pCO2 von 40 mmHg bei normalem pH und leichter Dyspnoe",
      "B": "Akute hyperkapnische Azidose mit pH unter 7,35 trotz Standardtherapie",
      "C": "Exazerbation mit einer SpO2 von unter 96 Prozent und leichter Dyspnoe ohne Azidose im Blutgas",
      "D": "Isolierte Hypoxämie mit pO2 von 62 mmHg ohne Azidose"
    },
    "answer": "B",
    "explanation": "Die NIV senkt bei akuter hyperkapnischer respiratorischer Insuffizienz mit Azidose die Intubationsrate und Letalität. Eine leichte Hypoxämie ohne Azidose wird primär mit Sauerstoff behandelt.",
    "id": 218
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein Patient mit COPD erhält NIV. Welche Situation ist eine Kontraindikation?",
    "options": {
      "A": "Ein pH von 7,28 mit einem pCO2 von 70 mmHg",
      "B": "Atemfrequenz von 30/min mit Einsatz der Atemhilfsmuskulatur",
      "C": "Vigilanzminderung mit erhaltener Ansprechbarkeit auf Aufforderung",
      "D": "Bewusstlosigkeit mit fehlenden Schutzreflexen und Erbrechen"
    },
    "answer": "D",
    "explanation": "Bei fehlenden Schutzreflexen, Erbrechen oder Atemstillstand besteht Aspirationsgefahr, hier ist die Intubation angezeigt. Azidose, Tachypnoe und Atemhilfsmuskulatur sind gerade die Indikation für NIV.",
    "id": 219
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Befundkonstellation berechtigt zur Langzeit-Sauerstofftherapie (LTOT) bei COPD?",
    "options": {
      "A": "Belastungsdyspnoe bei Treppensteigen mit normalem Ruhe-pO2 von 78 mmHg und Sättigung von 95 Prozent",
      "B": "Ein pCO2 von 55 mmHg bei einem pO2 von 75 mmHg",
      "C": "Belastungsdyspnoe bei Treppensteigen mit normalem Ruhe-pO2 von 78 mmHg",
      "D": "Ruhe-pO2 von höchstens 55 mmHg im stabilen Zustand an mindestens zwei Messungen"
    },
    "answer": "D",
    "explanation": "Eine LTOT ist bei chronischer Hypoxämie mit pO2 höchstens 55 mmHg, bei Cor pulmonale oder Polyglobulie auch bis 60 mmHg, im stabilen Zustand indiziert und soll mindestens 15 Stunden pro Tag erfolgen. Messungen während einer Exazerbation zählen nicht.",
    "id": 220
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Maßnahme senkt bei COPD nachweislich die Mortalität?",
    "options": {
      "A": "Rauchstopp sowie bei chronischer Hypoxämie die Langzeit-Sauerstofftherapie",
      "B": "Hochdosierte Vitamin-C-Gabe zur Stärkung der Lungenabwehr",
      "C": "Dauerhafte Gabe von Hustenstillern am Abend zur Verbesserung des Schlafs",
      "D": "Regelmäßige Gabe von Antibiotika zur Vorbeugung ohne Infektzeichen"
    },
    "answer": "A",
    "explanation": "Der Rauchstopp bremst den Abfall der FEV1, die LTOT verlängert bei chronischer Hypoxämie das Überleben. Die übrigen Maßnahmen haben keinen belegten Überlebensvorteil.",
    "id": 221
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Impfungen werden Patienten mit COPD laut STIKO besonders empfohlen?",
    "options": {
      "A": "Gelbfieber-Impfung und Typhus-Impfung",
      "B": "Influenza-Impfung jährlich und Pneumokokken-Impfung",
      "C": "Meningokokken-B-Impfung und Rotavirus-Impfung",
      "D": "Hepatitis-A-Impfung und FSME-Impfung für Reisende in Endemiegebiete"
    },
    "answer": "B",
    "explanation": "Infekte lösen Exazerbationen aus, deshalb sind jährliche Influenza- und die Pneumokokken-Impfung empfohlen, ebenso aktuelle Impfungen gegen COVID-19 und RSV nach den STIKO-Kriterien. Reiseimpfungen betreffen COPD nicht.",
    "id": 222
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein 68-jähriger Patient mit COPD GOLD-Gruppe E erhält bisher nur ein kurz wirksames Bronchodilatativum. Was ist als Dauertherapie zu empfehlen?",
    "options": {
      "A": "Kombination aus LABA und LAMA, bei Eosinophilen über 300/µl auch mit ICS",
      "B": "Alleinige Gabe eines inhalativen Steroids ohne langwirksamen Bronchodilatator in niedriger Dosis",
      "C": "Orales Prednisolon 20 mg täglich als Langzeittherapie",
      "D": "Dauerhafte Therapie mit einem Hustenmittel und Mukolytikum"
    },
    "answer": "A",
    "explanation": "Gruppe E bedeutet mindestens eine Exazerbation mit Krankenhausaufenthalt oder zwei mittelschwere Exazerbationen. Empfohlen ist LABA plus LAMA, bei hohen Eosinophilen mit Zusatz von ICS. Orale Dauersteroide schaden mehr, als sie nützen.",
    "id": 223
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welches Medikament ist bei schwerer COPD mit chronischer Bronchitis und häufigen Exazerbationen als Zusatz zugelassen und führt häufig zu Gewichtsverlust und Übelkeit?",
    "options": {
      "A": "Montelukast, ein Leukotrienrezeptor-Antagonist",
      "B": "Roflumilast, ein Phosphodiesterase-4-Hemmer",
      "C": "Cromoglicinsäure als Mastzellstabilisator",
      "D": "Omalizumab, ein Anti-IgE-Antikörper"
    },
    "answer": "B",
    "explanation": "Roflumilast hemmt die Phosphodiesterase 4, senkt die Exazerbationsrate bei schwerer COPD mit chronischer Bronchitis und verursacht Gewichtsverlust, Übelkeit und Schlafstörungen. Die anderen Substanzen sind für Asthma oder allergische Erkrankungen gedacht.",
    "id": 224
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein 70-jähriger Patient mit COPD und Prostatahyperplasie entwickelt unter einem neu angesetzten langwirksamen Anticholinergikum Schwierigkeiten beim Wasserlassen. Was ist die wahrscheinlichste Ursache?",
    "options": {
      "A": "Ein allergischer Effekt der Treibmittel im Dosieraerosol auf die Harnröhre",
      "B": "Eine Hypokaliämie durch den inhalierten Beta-2-Agonisten mit Blasenatonie",
      "C": "Der anticholinerge Effekt des Medikaments auf die Blasenmuskulatur mit Harnverhalt",
      "D": "Eine direkte Wirkung auf die Nieren mit akutem Nierenversagen und Oligurie"
    },
    "answer": "C",
    "explanation": "Anticholinergika hemmen die Kontraktion des Detrusors und können bei Prostatavergrößerung einen Harnverhalt auslösen, ebenso wirken sie bei Engwinkelglaukom ungünstig. Die anderen Erklärungen passen nicht zu dem Symptom.",
    "id": 225
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein Patient unter hochdosierter Salbutamol-Inhalation im Anfall zeigt Tremor, Herzklopfen und ein Kalium von 3,0 mmol/l. Welche Erklärung trifft zu?",
    "options": {
      "A": "Der Tremor ist Zeichen eines Kalziummangels durch die Therapie",
      "B": "Beta-2-Agonisten verschieben Kalium in die Zellen und können eine Hypokaliämie auslösen",
      "C": "Beta-2-Agonisten bewirken eine renale Kaliumretention mit Hyperkaliämie",
      "D": "Beta-2-Agonisten bewirken eine renale Kaliumretention mit Hyperkaliämie und Muskelschwäche"
    },
    "answer": "B",
    "explanation": "Beta-2-Stimulation aktiviert die Natrium-Kalium-ATPase, Kalium wandert in die Zellen und der Serumspiegel sinkt. Dazu passen Tremor und Tachykardie als typische Nebenwirkungen.",
    "id": 226
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Aussage zur Theophyllin-Therapie trifft zu?",
    "options": {
      "A": "Der Wirkstoff hat eine geringe therapeutische Breite, und Ciprofloxacin kann den Spiegel erhöhen",
      "B": "Der Spiegel sinkt unter Ciprofloxacin, sodass die Dosis gesteigert werden muss",
      "C": "Der Wirkstoff ist Mittel der ersten Wahl und braucht keine Spiegelkontrolle",
      "D": "Überdosierung verursacht Bradykardie und Schläfrigkeit, aber keine Krampfanfälle"
    },
    "answer": "A",
    "explanation": "Theophyllin hat eine enge therapeutische Breite. Ciprofloxacin und Makrolide hemmen den Abbau über CYP1A2 bzw. CYP3A4 und erhöhen den Spiegel. Überdosierung führt zu Tachykardie, Übelkeit, Unruhe und Krampfanfällen.",
    "id": 227
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Spirometrie-Konstellation spricht für eine restriktive Ventilationsstörung?",
    "options": {
      "A": "Normale totale Lungenkapazität mit erniedrigtem Peak-Flow",
      "B": "Vitalkapazität normal bei erniedrigter FEV1/FVC von 0,55 und hohem Residualvolumen",
      "C": "Vitalkapazität erniedrigt bei normaler oder erhöhter FEV1/FVC",
      "D": "Erhöhtes Residualvolumen mit stark erniedrigter FEV1/FVC"
    },
    "answer": "C",
    "explanation": "Bei der Restriktion sind alle Volumina verkleinert, die Tiffeneau-Relation bleibt normal oder steigt. Eine erniedrigte Relation und ein erhöhtes Residualvolumen zeigen Obstruktion bzw. Überblähung.",
    "id": 228
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Bei einem Patienten mit schwerem Emphysem zeigt die Röntgenaufnahme des Thorax typischerweise welchen Befund?",
    "options": {
      "A": "Hochstehende Zwerchfelle mit kleinen Lungenvolumina und Plattenatelektasen",
      "B": "Ein isolierter lobärer Verschattung mit positivem Bronchopneumogramm",
      "C": "Tiefstehende, abgeflachte Zwerchfelle, erweiterte Intercostalräume und schmales Herz",
      "D": "Beidseitige Kerley-B-Linien mit verbreitertem Herzschatten"
    },
    "answer": "C",
    "explanation": "Das Emphysem erhöht das Lungenvolumen: Die Zwerchfelle stehen tief und flach, der Thorax wird fassförmig, das Herz erscheint schmal (Tropfenherz). Kerley-Linien weisen auf Stauung, eine lobäre Verschattung auf Pneumonie.",
    "id": 229
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Eine Patientin hat unter Raumluft pO2 52 mmHg und pCO2 33 mmHg. Wie lautet die korrekte Einordnung?",
    "options": {
      "A": "Ventilatorische Insuffizienz mit isolierter Hyperkapnie",
      "B": "Partialinsuffizienz (Typ 1) mit Hypoxämie und normalem bis erniedrigtem pCO2",
      "C": "Globalinsuffizienz (Typ 2) mit Hypoxämie und Hyperkapnie",
      "D": "Normalbefund bei älteren Patienten mit altersbedingtem Abfall des pO2 unter Raumluft"
    },
    "answer": "B",
    "explanation": "Bei Partialinsuffizienz ist nur der Sauerstoff erniedrigt, der pCO2 bleibt normal oder sinkt durch Hyperventilation. Eine Globalinsuffizienz erfordert zusätzlich einen erhöhten pCO2, ein pO2 von 52 mmHg ist auch im Alter nicht normal.",
    "id": 230
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche der folgenden Ursachen führt zu einer hyperkapnischen respiratorischen Insuffizienz durch Pumpversagen?",
    "options": {
      "A": "Lungenembolie mit Perfusionsausfall eines Lappens",
      "B": "Interstitielle Lungenfibrose mit Diffusionsstörung",
      "C": "Höhenaufenthalt mit niedrigem inspiratorischem Sauerstoffpartialdruck",
      "D": "Guillain-Barré-Syndrom mit Lähmung der Atemmuskulatur"
    },
    "answer": "D",
    "explanation": "Eine Lähmung der Atemmuskulatur oder ein gestörter Atemantrieb senken die alveoläre Ventilation, sodass CO2 nicht abgeatmet wird. Embolie, Fibrose und Höhe verursachen Hypoxämie ohne primär gestörte Atempumpe.",
    "id": 231
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein Patient mit Pneumonie atmet schnell und flach. Das Blutgas zeigt pH 7,52, pCO2 28 mmHg und pO2 55 mmHg. Wie lautet die Interpretation?",
    "options": {
      "A": "Respiratorische Alkalose durch Hyperventilation bei Hypoxämie",
      "B": "Metabolische Alkalose mit respiratorischer Kompensation durch Hypoventilation",
      "C": "Gemischte Störung mit metabolischer Azidose und Alkalose",
      "D": "Akute respiratorische Azidose durch Hypoventilation"
    },
    "answer": "A",
    "explanation": "Alkalischer pH mit niedrigem pCO2 zeigt, dass zu viel CO2 abgeatmet wird. Die Hypoxämie treibt die Atmung an. Bei metabolischer Alkalose wäre das Bicarbonat primär erhöht.",
    "id": 232
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welches Sauerstoffsystem liefert bei einer Nasenbrille mit 4 l/min etwa die inspiratorische Sauerstofffraktion?",
    "options": {
      "A": "Etwa 60 Prozent",
      "B": "Etwa 21 Prozent",
      "C": "Etwa 36 Prozent",
      "D": "Etwa 90 Prozent"
    },
    "answer": "C",
    "explanation": "Pro Liter Sauerstoff über die Nasenbrille steigt die FiO2 um etwa 3 bis 4 Prozentpunkte über 21 Prozent, bei 4 l/min also auf rund 36 Prozent. Höhere Werte erreicht man mit Reservoirmaske.",
    "id": 233
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welches Gerät erlaubt bei COPD mit Hyperkapnierisiko eine definierte, niedrige Sauerstoffkonzentration?",
    "options": {
      "A": "Venturi-Maske mit Sauerstoffanteil von 24 oder 28 Prozent",
      "B": "High-Flow-System mit einer FiO2 von 100 Prozent",
      "C": "Nicht-Rückatemmaske mit Reservoir und 15 l/min bei hoher inspiratorischer Fraktion",
      "D": "Nicht-Rückatemmaske mit Reservoir und 15 l/min"
    },
    "answer": "A",
    "explanation": "Die Venturi-Maske mischt Raumluft über Düsen bei und liefert unabhängig vom Atemzug eine konstante FiO2, was bei Hyperkapnierisiko wichtig ist. Reservoirsysteme geben sehr hohe Konzentrationen ab.",
    "id": 234
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Aussage zur Pulsoxymetrie ist richtig?",
    "options": {
      "A": "Bei Kohlenmonoxidvergiftung wird die Sättigung fälschlich normal oder zu hoch angezeigt",
      "B": "Die Methode misst den pCO2 und die Ventilation zuverlässig mit",
      "C": "Das Gerät erkennt Kohlenmonoxid-Hämoglobin und zeigt daher die wahre Sättigung",
      "D": "Bei schlechter Perfusion mit kalten Fingern ist der Wert besonders genau"
    },
    "answer": "A",
    "explanation": "Die konventionelle Pulsoxymetrie kann Carboxyhämoglobin nicht von Oxyhämoglobin unterscheiden und zeigt bei CO-Vergiftung irreführend hohe Werte. Gemessen wird nur die Sauerstoffsättigung, nicht die Ventilation.",
    "id": 235
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein 35-jähriger Patient hat im Rahmen einer Pneumonie einen PaO2/FiO2-Quotienten von 120 mmHg unter PEEP 8 cmH2O, bilaterale Infiltrate und keine Herzinsuffizienz als Ursache. Welcher Schweregrad nach der Berlin-Definition liegt vor?",
    "options": {
      "A": "Schweres ARDS (Quotient unter 100 mmHg)",
      "B": "Kein ARDS, da der PEEP unter 10 cmH2O liegt",
      "C": "Moderates ARDS (Quotient von 100 bis 200 mmHg)",
      "D": "Leichtes ARDS (Quotient von 200 bis 300 mmHg bei bilateralen Infiltraten)"
    },
    "answer": "C",
    "explanation": "Die Berlin-Definition setzt PEEP von mindestens 5 cmH2O voraus. Ein Quotient zwischen 100 und 200 mmHg entspricht dem moderaten, unter 100 mmHg dem schweren Grad.",
    "id": 236
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Beatmungsstrategie gehört zum lungenprotektiven Vorgehen beim ARDS?",
    "options": {
      "A": "Plateaudruck von 40 cmH2O, um die kollabierten Alveolen zu eröffnen",
      "B": "Tidalvolumen von etwa 6 ml/kg idealem Körpergewicht und Plateaudruck unter 30 cmH2O",
      "C": "Tidalvolumen von 12 ml/kg tatsächlichem Körpergewicht zur besseren Rekrutierung der Alveolen",
      "D": "Atemfrequenz von 8/min zur Vermeidung von Atemzügen mit hohem Druck"
    },
    "answer": "B",
    "explanation": "Zur Vermeidung von Überdehnung und Scherkräften wird mit kleinen Tidalvolumina nach idealem Gewicht beatmet und der Plateaudruck unter 30 cmH2O gehalten. Höhere Volumina und Drücke schädigen die Lunge.",
    "id": 237
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche zusätzliche Maßnahme senkt beim schweren ARDS nachweislich die Sterblichkeit?",
    "options": {
      "A": "Routinemäßige Gabe von Immunglobulinen",
      "B": "Bauchlagerung für mindestens 12 bis 16 Stunden pro Tag",
      "C": "Hochdosierte Diuretikagabe zur Erzielung einer negativen Bilanz von 5 Litern",
      "D": "Dauerhafte Flachlagerung zur Vermeidung von Aspiration"
    },
    "answer": "B",
    "explanation": "Bei schwerem ARDS verbessert die lange Bauchlage die Oxygenierung und senkt die Letalität. Diuretika und Immunglobuline haben diesen Effekt nicht.",
    "id": 238
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Befundkombination spricht beim Lungenödem eher für ein kardiales Ödem als für ein ARDS?",
    "options": {
      "A": "Erhöhtes NT-proBNP, dritter Herzton und prompte Besserung unter Diuretika",
      "B": "Nachweis einer Sepsis und Pankreatitis als Auslöser des Lungenversagens",
      "C": "Fieber, Leukozytose und einseitiges Infiltrat nach Aspiration",
      "D": "Normale Herzgröße, normaler BNP-Wert und fehlendes Ansprechen auf Diuretika"
    },
    "answer": "A",
    "explanation": "Kardiales Ödem geht mit Zeichen der Linksherzbelastung einher und spricht auf Diuretika an. ARDS ist durch eine erhöhte Kapillarpermeabilität gekennzeichnet und entsteht nach Auslösern wie Sepsis oder Aspiration.",
    "id": 239
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Eine 72-jährige Patientin mit COPD hat Beinödeme, gestaute Halsvenen, Hämatokrit 55 Prozent und betontes P-pulmonale im EKG. Welche Komplikation liegt vor?",
    "options": {
      "A": "Dekompensierte Linksherzinsuffizienz mit Lungenstauung und Rückstau in den Lungenkreislauf",
      "B": "Hepatische Enzephalopathie bei Leberzirrhose",
      "C": "Cor pulmonale als Rechtsherzbelastung infolge chronischer Hypoxämie",
      "D": "Dekompensierte Linksherzinsuffizienz mit Lungenstauung"
    },
    "answer": "C",
    "explanation": "Chronische Hypoxie führt zu pulmonaler Vasokonstriktion, Druckerhöhung im Lungenkreislauf und Rechtsherzversagen, dazu passen Ödeme, Halsvenenstauung, P pulmonale und Polyglobulie.",
    "id": 240
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welches Atemmanöver erleichtert die Atmung von Patienten mit Emphysem?",
    "options": {
      "A": "Hechelatmung mit hoher Frequenz im Sitzen",
      "B": "Schnelle tiefe Einatmung mit anschließendem Atemanhalten für eine Minute",
      "C": "Pressatmung gegen den geschlossenen Mund",
      "D": "Lippenbremse mit verlängerter Ausatmung gegen leichten Widerstand"
    },
    "answer": "D",
    "explanation": "Die Lippenbremse erzeugt einen Staudruck in den Atemwegen und verhindert den Kollaps der kleinen Bronchien beim Ausatmen. So wird weniger Luft eingeschlossen.",
    "id": 241
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein Patient mit COPD wird wegen Exazerbation behandelt. Welcher Befund spricht für eine stationäre Aufnahme?",
    "options": {
      "A": "Wunsch des Patienten nach einem Hustensaft bei normalem Allgemeinzustand",
      "B": "Leichte Zunahme der Dyspnoe mit gutem Ansprechen auf Salbutamol",
      "C": "Akute Verwirrtheit und Hyperkapnie mit pH unter 7,35",
      "D": "Unveränderter Husten ohne Fieber mit SpO2 von 94 Prozent"
    },
    "answer": "C",
    "explanation": "Neu aufgetretene Verwirrtheit, Hyperkapnie mit Azidose, schwere Dyspnoe ohne Besserung oder wichtige Begleiterkrankungen rechtfertigen die stationäre Aufnahme. Leichte Exazerbationen werden ambulant behandelt.",
    "id": 242
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Wann ist eine antibiotische Therapie bei einer COPD-Exazerbation indiziert?",
    "options": {
      "A": "Wenn die Eosinophilen im Blut über 300/µl liegen",
      "B": "Bei zunehmender Dyspnoe, vermehrtem Auswurf und Eiterigkeit des Sputums oder bei Beatmungspflicht",
      "C": "Bei Exazerbation auch ohne Veränderung des Sputums, wegen des Infektionsrisikos der Atemwege",
      "D": "Bei Husten ohne Veränderung von Sputummenge und Farbe"
    },
    "answer": "B",
    "explanation": "Nach den Anthonisen-Kriterien profitieren Patienten mit Eiterigkeit plus mindestens einem weiteren Kardinalsymptom sowie beatmete Patienten. Eosinophile sind ein Kriterium für Steroide, nicht für Antibiotika.",
    "id": 243
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Substanz wird bei refraktärer Atemnot in der Palliativsituation der COPD zur Symptomlinderung eingesetzt?",
    "options": {
      "A": "Niedrig dosiertes Opioid, zum Beispiel retardiertes Morphin",
      "B": "Metoprolol zur Dämpfung der Atemfrequenz",
      "C": "Hochdosiertes Prednisolon über mehrere Wochen zur Dämpfung der Atemnot im Endstadium",
      "D": "Zusätzliche Gabe von Salbutamol im Dauerbetrieb"
    },
    "answer": "A",
    "explanation": "Niedrig dosierte Opioide senken das Atemnotempfinden und werden in der Palliativversorgung eingesetzt. Steroide in hoher Dosis, Betablocker und mehr Beta-Agonisten bringen keinen Nutzen oder schaden.",
    "id": 244
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche nichtmedikamentöse Maßnahme verbessert bei stabiler COPD Belastbarkeit und Lebensqualität am besten?",
    "options": {
      "A": "Strikte körperliche Schonung zur Entlastung der Atemmuskulatur",
      "B": "Zusätzliche Gabe von Sauerstoff bei Belastung ohne nachgewiesene Hypoxämie",
      "C": "Pneumologische Rehabilitation mit Training und Schulung",
      "D": "Verzicht auf Treppensteigen und Spaziergänge im Alltag"
    },
    "answer": "C",
    "explanation": "Strukturierte Rehabilitation mit körperlichem Training, Atemphysiotherapie und Schulung verbessert Belastbarkeit, Dyspnoe und Lebensqualität. Schonung führt zu Dekonditionierung.",
    "id": 245
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein Patient mit COPD gibt im mMRC-Fragebogen Stufe 3 an und hat keine Exazerbation im Vorjahr. Wie wird er in der GOLD-Klassifikation eingeordnet?",
    "options": {
      "A": "Gruppe E (hohes Exazerbationsrisiko)",
      "B": "Gruppe B (mehr Symptome, geringes Exazerbationsrisiko)",
      "C": "Gruppe C (wenige Symptome, hohes Exazerbationsrisiko)",
      "D": "Gruppe A (wenige Symptome, geringes Exazerbationsrisiko)"
    },
    "answer": "B",
    "explanation": "Die aktuelle Klassifikation kennt die Gruppen A, B und E. Ab mMRC 2 gilt der Patient als symptomreicher, ohne Exazerbationen kommt er in Gruppe B. Gruppe E bedeutet Exazerbationsrisiko.",
    "id": 246
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein 19-jähriger Mann bekommt nach dem Besuch eines Bauernhofs Atemnot, Pfeifen und Husten, Prick-Test auf Gräserpollen positiv. Welche Therapieform kann bei Allergen-Asthma langfristig die Krankheitsursache beeinflussen?",
    "options": {
      "A": "Spezifische Immuntherapie (Hyposensibilisierung) bei kontrolliertem Asthma",
      "B": "Gabe von Antibiotika zur Reduktion der Allergenlast",
      "C": "Absetzen der inhalativen Steroide bei Symptomfreiheit",
      "D": "Dauerhafte Gabe oraler Antihistaminika als alleinige Therapie"
    },
    "answer": "A",
    "explanation": "Die spezifische Immuntherapie kann bei gut kontrolliertem allergischem Asthma die Toleranz gegen das Allergen erhöhen. Antihistaminika allein behandeln die bronchiale Entzündung nicht.",
    "id": 247
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Aussage zur Asthmatherapie in der Schwangerschaft ist richtig?",
    "options": {
      "A": "Inhalative Steroide gelten in der Schwangerschaft als schädlich für die Organentwicklung des Kindes",
      "B": "Inhalative Kortikosteroide und kurz wirksame Beta-2-Agonisten gelten als sicher, die Kontrolle ist wichtig",
      "C": "Eine Therapiepause schützt das Kind vor Medikamentenwirkung und senkt Komplikationen",
      "D": "Eine orale Dauertherapie mit Theophyllin ist die bevorzugte Behandlung der Schwangerschaft"
    },
    "answer": "B",
    "explanation": "Ein unkontrolliertes Asthma gefährdet Mutter und Kind stärker als die Medikamente. Inhalative Steroide und Salbutamol werden weitergegeben, die Behandlung wird nicht unterbrochen.",
    "id": 248
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Ursache kommt bei akuter Atemnot mit einseitig abgeschwächtem Atemgeräusch und hypersonorem Klopfschall am ehesten in Betracht?",
    "options": {
      "A": "Pleuraerguss",
      "B": "Lobärpneumonie",
      "C": "Pneumothorax",
      "D": "Lungenstauung durch Linksherzinsuffizienz"
    },
    "answer": "C",
    "explanation": "Hypersonorer Klopfschall und aufgehobenes Atemgeräusch sprechen für Luft im Pleuraspalt. Erguss und Pneumonie dämpfen den Klopfschall, die Lungenstauung ist beidseits.",
    "id": 249
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welcher Parameter beurteilt den Verlauf eines Asthma-Patienten im Alltag am besten selbstständig?",
    "options": {
      "A": "Tägliche Peak-Flow-Messung im Vergleich zum persönlichen Bestwert",
      "B": "Wöchentliche Messung des Körpergewichts",
      "C": "Wöchentliche Messung des Körpergewichts mit Dokumentation der Trinkmenge im Tagesverlauf",
      "D": "Bestimmung der Leukozytenzahl im Kapillarblut"
    },
    "answer": "A",
    "explanation": "Der Peak-Flow spiegelt die Atemwegsverengung und lässt sich zu Hause einfach messen. Zonen von über 80 Prozent (grün), 50 bis 80 Prozent (gelb) und unter 50 Prozent (rot) des Bestwerts leiten die Therapie.",
    "id": 250
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Tagesvariabilität des Peak-Flow gilt als Hinweis auf Asthma?",
    "options": {
      "A": "Schwankung von weniger als 5 Prozent",
      "B": "Schwankung von weniger als 15 ml",
      "C": "Schwankung von etwa 10 Prozent",
      "D": "Schwankung von mehr als 20 Prozent"
    },
    "answer": "D",
    "explanation": "Eine zirkadiane Variabilität über 20 Prozent gilt als Hinweis auf die für Asthma typische variable Obstruktion. Geringe Schwankungen kommen auch bei Gesunden vor.",
    "id": 251
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welches Arzneimittel ist ein langwirksames Anticholinergikum (LAMA)?",
    "options": {
      "A": "Formoterol",
      "B": "Montelukast",
      "C": "Budesonid",
      "D": "Tiotropium"
    },
    "answer": "D",
    "explanation": "Tiotropium ist ein langwirksamer Muskarinrezeptor-Antagonist. Formoterol ist ein LABA, Budesonid ein inhalatives Steroid und Montelukast ein Leukotrienrezeptor-Antagonist.",
    "id": 252
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Warum sollen langwirksame Beta-2-Agonisten bei Asthma nicht ohne inhalatives Steroid verabreicht werden?",
    "options": {
      "A": "Sie führen ohne Steroid zu einer Hyperkaliämie",
      "B": "Sie verursachen ohne Steroid eine Lungenfibrose",
      "C": "Sie verlieren bei gleichzeitiger Steroidgabe ihre Wirkung an den Beta-2-Rezeptoren",
      "D": "Ohne antientzündliche Therapie kann das Risiko schwerer Anfälle steigen"
    },
    "answer": "D",
    "explanation": "LABA lindern die Verengung, behandeln aber nicht die Entzündung, daher wird die Monotherapie bei Asthma als riskant eingestuft. Sie werden mit einem ICS kombiniert.",
    "id": 253
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Eine 40-jährige Frau mit Asthma klagt über Heiserkeit und weißliche Beläge im Mund unter einer Therapie mit Fluticason. Welche Maßnahme ist richtig?",
    "options": {
      "A": "Mundspülung nach der Inhalation und Therapie mit Antimykotikum bei Soor",
      "B": "Sofortiges Absetzen des Steroids und Wechsel auf ein Schmerzmittel aus der Gruppe der NSAR",
      "C": "Erhöhung der Steroiddosis zur Behandlung der Heiserkeit",
      "D": "Zusätzliche Gabe von Antibiotika gegen den Belag"
    },
    "answer": "A",
    "explanation": "Oropharyngeale Candidose und Dysphonie sind lokale Nebenwirkungen inhalativer Steroide. Spacer und Mundspülung beugen vor, bei Soor wird lokal antimykotisch behandelt.",
    "id": 254
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein Patient mit COPD erhält pro Tag 2 l/min Sauerstoff über eine Nasenbrille. Warum sind offene Flammen in seiner Umgebung gefährlich?",
    "options": {
      "A": "Sauerstoff fördert die Verbrennung und erhöht die Brandgefahr",
      "B": "Sauerstoff ist selbst brennbar und explodiert bei Kontakt mit Rauch",
      "C": "Rauch reagiert mit der Nasenbrille und setzt Kohlenmonoxid frei",
      "D": "Die Flammen verbrauchen Sauerstoff und lösen Hypoxämie aus"
    },
    "answer": "A",
    "explanation": "Sauerstoff brennt nicht selbst, beschleunigt aber Verbrennungen stark. Rauchen und offenes Feuer sind bei Sauerstofftherapie daher streng zu vermeiden.",
    "id": 255
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein Patient mit Asthma wird bei einem Anfall im Stadium der Erschöpfung mit Bradykardie und Zyanose vorgefunden. Welche Maßnahme ist jetzt vorrangig?",
    "options": {
      "A": "Vorbereitung der Intubation und Beatmung auf der Intensivstation",
      "B": "Abwarten bis zur Wirkung der inhalativen Therapie nach einer Stunde",
      "C": "Verlegung ohne Monitoring auf die Normalstation",
      "D": "Gabe eines Beruhigungsmittels zur Entspannung"
    },
    "answer": "A",
    "explanation": "Bradykardie, Zyanose und Erschöpfung zeigen ein drohendes Atemversagen. Es braucht Atemwegssicherung und intensivmedizinische Betreuung. Sedativa dämpfen den Atemantrieb weiter.",
    "id": 256
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Aussage zur chronischen Bronchitis ist korrekt?",
    "options": {
      "A": "Trockener Reizhusten ohne Auswurf über mindestens 6 Monate, besonders nachts",
      "B": "Pfeifende Atemgeräusche mit Peak-Flow-Variabilität über 20 Prozent, besser nach Salbutamol",
      "C": "Husten und Auswurf für mindestens 2 Wochen im Rahmen eines akuten Infekts der Atemwege",
      "D": "Husten und Auswurf an den meisten Tagen über mindestens 3 Monate in 2 aufeinanderfolgenden Jahren"
    },
    "answer": "D",
    "explanation": "Die klinische Definition der chronischen Bronchitis verlangt produktiven Husten über mindestens drei Monate in zwei aufeinanderfolgenden Jahren. Die Peak-Flow-Variabilität spricht eher für Asthma.",
    "id": 257
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein Patient mit schwerer COPD hat eine Hypoxämie nur bei Belastung. Welche Aussage zur Sauerstofftherapie stimmt?",
    "options": {
      "A": "Eine Ruhe-Sauerstoffgabe von 15 Stunden ist trotz normalem pO2 verpflichtend",
      "B": "Sauerstoff ist bei Belastung verboten, da er CO2 anhäuft",
      "C": "Eine Belastungs-Sauerstoffgabe kann bei nachgewiesener belastungsinduzierter Hypoxämie geprüft werden",
      "D": "Sauerstoff wird bei Belastung über eine Venturi-Maske am Mund angeboten, nicht über die Nase"
    },
    "answer": "C",
    "explanation": "Bei belastungsinduzierter Hypoxämie kann ein Test mit Sauerstoff unter Belastung die Leistungsfähigkeit verbessern und die Therapie rechtfertigen. Die LTOT-Kriterien betreffen Ruhewerte.",
    "id": 258
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Welche Befundkonstellation passt zu einem Asthma-COPD-Überlappungssyndrom (ACO)?",
    "options": {
      "A": "Raucher mit Obstruktion, nur teilweise reversibel, und früheren Allergien oder Eosinophilie",
      "B": "Nichtraucher mit komplett reversibler Obstruktion und Belastungsasthma ohne Eosinophilie",
      "C": "Restriktion mit Lungenfibrose und Trommelschlegelfingern",
      "D": "Normale Spirometrie mit reiner Hyperventilation"
    },
    "answer": "A",
    "explanation": "Beim ACO bestehen Zeichen beider Krankheiten, zum Beispiel Rauchen und nicht vollständig reversible Obstruktion zusammen mit Atopie oder Eosinophilie. Dieses Bild erfordert meist ein ICS in der Therapie.",
    "id": 259
  },
  {
    "domain": "pu_obstruktiv",
    "question": "Ein 30-jähriger Mann hat nach einer Operation eine ausgeprägte Muskelschwäche. Die Vitalkapazität beträgt 12 ml/kg Körpergewicht, die Atemfrequenz steigt. Welche Konsequenz folgt?",
    "options": {
      "A": "Drohende ventilatorische Erschöpfung, daher intensivmedizinische Überwachung und Beatmungsbereitschaft",
      "B": "Gabe eines Opioids zur Verbesserung der Atemmechanik und Linderung des Atemnotgefühls bei ruhiger Beobachtung",
      "C": "Gabe von Sauerstoff über eine Nasenbrille mit 1 l/min, da die Hypoxie die Ursache der Schwäche ist",
      "D": "Entlassung nach Hause mit Atemgymnastik und Wiedervorstellung in 14 Tagen bei Zunahme der Beschwerden"
    },
    "answer": "A",
    "explanation": "Eine Vitalkapazität unter 15 bis 20 ml/kg gilt bei neuromuskulären Erkrankungen als Warnzeichen für ein Atemversagen. Es braucht Monitoring und gegebenenfalls Beatmung, Opioide verschlechtern die Atmung.",
    "id": 260
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Eine 72-jährige Frau kommt mit Fieber und Husten. Sie ist zeitlich desorientiert, Atemfrequenz 24/min, Blutdruck 118/70 mmHg. Röntgen: Infiltrat rechts unten. Wie lautet der CRB-65-Wert und die Konsequenz?",
    "options": {
      "A": "1 Punkt, wegen des Alters; ambulante Behandlung mit engmaschiger Verlaufskontrolle",
      "B": "0 Punkte, da Atemfrequenz und Blutdruck normal sind; ambulante Therapie mit Amoxicillin",
      "C": "2 Punkte, wegen Verwirrtheit und Alter; die stationäre Aufnahme ist zu erwägen",
      "D": "3 Punkte, wegen Verwirrtheit, Alter und Fieber; Verlegung auf die Intensivstation"
    },
    "answer": "C",
    "explanation": "Gezählt werden Verwirrtheit und Alter ab 65 Jahren, also 2 Punkte. Die Atemfrequenz liegt unter 30/min, der Blutdruck ist normal. Fieber ist kein Bestandteil des Scores. Bei 1 bis 2 Punkten wird eine stationäre Behandlung erwogen, bei 3 bis 4 Punkten ist sie dringlich.",
    "id": 261
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 58-jähriger Mann ohne Vorerkrankungen hat seit drei Tagen Fieber und produktiven Husten. CRB-65 ist 0, Sättigung 96 Prozent. Was ist die Behandlung der Wahl bei ambulant erworbener Pneumonie?",
    "options": {
      "A": "Gentamicin intramuskulär als Monotherapie über drei Tage",
      "B": "Ciprofloxacin oral als Mittel der ersten Wahl über zehn bis vierzehn Tage",
      "C": "Amoxicillin in ausreichend hoher Dosierung oral über etwa fünf bis sieben Tage",
      "D": "Cotrimoxazol oral in Kombination mit Gentamicin über zwei Wochen"
    },
    "answer": "C",
    "explanation": "Bei leichter ambulant erworbener Pneumonie ohne Risikofaktoren wird ein Aminopenicillin empfohlen, weil Pneumokokken der häufigste Erreger sind. Ciprofloxacin wirkt gegen Pneumokokken schwach. Aminoglykoside erreichen im Lungengewebe keine ausreichenden Spiegel.",
    "id": 262
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 61-jähriger Mann kehrt von einer Hotelreise zurück. Er hat hohes Fieber, Durchfall, Kopfschmerzen und Verwirrtheit. Natrium 128 mmol/l. Welche Untersuchung ist am ehesten wegweisend?",
    "options": {
      "A": "Legionellen-Antigen im Urin, bei Therapie mit einem Fluorchinolon oder Makrolid",
      "B": "Pneumokokken-Antigen im Urin, bei Therapie mit Penicillin G hochdosiert",
      "C": "Interferon-Gamma-Test, bei Therapie mit vier Tuberkulostatika",
      "D": "Mykoplasmen-Serologie, bei Therapie mit Cefuroxim über sieben Tage"
    },
    "answer": "A",
    "explanation": "Hotelaufenthalt, Hyponatriämie, Durchfall und neurologische Symptome sprechen für eine Legionellose. Der Urin-Antigentest erfasst Legionella pneumophila Serogruppe 1. Legionellen liegen intrazellulär, deshalb wirken Betalaktame nicht.",
    "id": 263
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 22-jähriger Student hat seit einer Woche trockenen Husten, Kopfschmerzen und mäßiges Fieber. Der Auskultationsbefund ist diskret, das Röntgenbild zeigt deutlich mehr als erwartet. Warum ist Amoxicillin hier unwirksam?",
    "options": {
      "A": "Mykoplasmen liegen im Zellkern und sind für Penicilline nicht erreichbar",
      "B": "Mykoplasmen bilden Betalaktamasen, die Penicilline sofort abbauen",
      "C": "Mykoplasmen sind Viren und sprechen auf Antibiotika nicht an",
      "D": "Mykoplasmen besitzen keine Zellwand, an der Betalaktame angreifen könnten"
    },
    "answer": "D",
    "explanation": "Mykoplasma pneumoniae hat keine Zellwand, daher fehlt das Ziel der Betalaktame. Wirksam sind Doxycyclin oder Makrolide. Typisch ist die Diskrepanz zwischen geringem Auskultationsbefund und ausgeprägtem Röntgenbild bei jungen Erwachsenen.",
    "id": 264
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 45-jähriger Mann hat eine einseitig geschwollene, schmerzhafte Wade und Herzfrequenz 105/min. Eine andere Diagnose erscheint mindestens ebenso wahrscheinlich wie eine Lungenembolie. Wie lautet der Wells-Score und das weitere Vorgehen?",
    "options": {
      "A": "4,5 Punkte, Lungenembolie wahrscheinlich; direkt CT-Angiografie der Lungenarterien",
      "B": "4,5 Punkte, Lungenembolie unwahrscheinlich, da der Wert nicht über 6 liegt; zunächst D-Dimer-Test",
      "C": "7,5 Punkte, hohe Wahrscheinlichkeit; sofortige Lyse ohne Bildgebung",
      "D": "3,0 Punkte, Lungenembolie unwahrscheinlich; zunächst D-Dimer-Test"
    },
    "answer": "A",
    "explanation": "Klinische Zeichen einer Beinvenenthrombose geben 3 Punkte, die Herzfrequenz über 100/min gibt 1,5 Punkte. Die Summe von 4,5 liegt über dem Grenzwert von 4 und gilt als wahrscheinlich. Dann wird direkt mit Bildgebung abgeklärt, ein D-Dimer-Test ist überflüssig.",
    "id": 265
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Welche Aussage zum D-Dimer-Test bei Verdacht auf Lungenembolie trifft zu?",
    "options": {
      "A": "Ein erhöhter Wert ist spezifisch für Thrombosen und tritt bei anderen Zuständen kaum auf",
      "B": "Ein negativer Wert schließt bei unwahrscheinlicher klinischer Wahrscheinlichkeit eine Lungenembolie ausreichend sicher aus",
      "C": "Der Test ist bei wahrscheinlicher klinischer Wahrscheinlichkeit der empfohlene erste Schritt",
      "D": "Ein positiver Wert beweist die Lungenembolie und macht eine weitere Bildgebung überflüssig, weil der Test hoch spezifisch für Thromben ist"
    },
    "answer": "B",
    "explanation": "Der Test hat eine hohe Sensitivität, aber eine geringe Spezifität. Erhöhte Werte finden sich bei Entzündung, Schwangerschaft, Operation, Tumor und im Alter. Er dient daher nur zum Ausschluss bei niedriger oder unwahrscheinlicher Vortestwahrscheinlichkeit.",
    "id": 266
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 74-jähriger Patient hat ein D-Dimer von 650 µg/l, die Lungenembolie ist nach Wells-Score unwahrscheinlich. Der Standardgrenzwert beträgt 500 µg/l. Wie ist der Befund zu werten?",
    "options": {
      "A": "Der altersadaptierte Grenzwert liegt bei 370 µg/l, der Wert ist deutlich erhöht",
      "B": "Der Wert liegt über 500 µg/l und ist damit eindeutig positiv; CT-Angiografie",
      "C": "Der altersadaptierte Grenzwert liegt bei 740 µg/l, der Wert gilt als negativ",
      "D": "Der Wert ist unbrauchbar, weil bei Patienten über 70 kein D-Dimer bestimmt wird"
    },
    "answer": "C",
    "explanation": "Bei Patienten über 50 Jahren wird der Grenzwert als Alter mal 10 µg/l berechnet, hier 740 µg/l. Der Wert 650 µg/l liegt darunter. Das erhöht die Spezifität bei älteren Patienten, ohne die Sicherheit des Ausschlusses zu verringern.",
    "id": 267
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 55-jähriger Mann kollabiert nach einem Langstreckenflug. Blutdruck 70/40 mmHg, Herzfrequenz 130/min, Halsvenen gestaut. Die Echokardiografie zeigt einen stark dilatierten rechten Ventrikel. Welche Maßnahme ist indiziert?",
    "options": {
      "A": "Einlage eines Vena-cava-Filters als erste Maßnahme",
      "B": "Rivaroxaban 15 mg oral zweimal täglich und Verlegung auf die Normalstation mit Kontrolle der Echokardiografie am Folgetag",
      "C": "Systemische Thrombolyse mit Alteplase und gleichzeitig unfraktioniertes Heparin",
      "D": "Niedermolekulares Heparin subkutan und CT-Untersuchung am nächsten Tag"
    },
    "answer": "C",
    "explanation": "Schock bei Lungenembolie bedeutet hohes Risiko, die systemische Lyse ist dann die Standardtherapie. Zugleich wird unfraktioniertes Heparin gegeben, weil es steuerbar und antagonisierbar ist. Orale Antikoagulanzien und Filter sind in dieser Situation kein Ersatz.",
    "id": 268
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Welche Vorerkrankung gilt als absolute Kontraindikation für eine systemische Thrombolyse bei Lungenembolie?",
    "options": {
      "A": "Lebensalter über 75 Jahre und Frailty",
      "B": "Dauertherapie mit ASS 100 mg täglich",
      "C": "Intrakranielle Blutung in der Vorgeschichte",
      "D": "Diabetes mit diabetischer Retinopathie"
    },
    "answer": "C",
    "explanation": "Eine frühere intrakranielle Blutung, ein ischämischer Schlaganfall in den letzten sechs Monaten, ein ZNS-Tumor, aktive Blutung und große Operation oder Trauma in den letzten drei Wochen sind absolute Kontraindikationen. Alter, Retinopathie oder ASS allein sind es nicht. Bei vitaler Bedrohung wird die Abwägung neu getroffen.",
    "id": 269
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 25-jähriger Mann hat eine Stichverletzung links thorakal. Er ist blass, Blutdruck 70/40 mmHg, die Halsvenen sind gestaut, links fehlt das Atemgeräusch, der Klopfschall ist hypersonor. Was ist der nächste Schritt?",
    "options": {
      "A": "CT des Thorax mit Kontrastmittel zur Bestätigung der Diagnose",
      "B": "Anfertigung eines Röntgenbildes des Thorax im Stehen zur Bestätigung, bevor eine Entlastung erwogen wird",
      "C": "Sauerstoffgabe über Maske und Beobachtung des Verlaufs",
      "D": "Sofortige Entlastung der linken Pleurahöhle durch Nadeldekompression oder Fingerthorakostomie"
    },
    "answer": "D",
    "explanation": "Der Spannungspneumothorax ist eine klinische Diagnose. Verzögerung durch Bildgebung gefährdet das Leben, weil der venöse Rückstrom behindert wird. Nach der Entlastung folgt die Anlage einer Thoraxdrainage.",
    "id": 270
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Bei einer Pleurapunktion oder Thoraxdrainage wird der Interkostalraum über dem Oberrand der unteren Rippe punktiert. Warum?",
    "options": {
      "A": "Das Gefäß-Nerven-Bündel verläuft am Unterrand der oberen Rippe",
      "B": "Die Pleura ist an dieser Stelle dünner als im übrigen Interkostalraum",
      "C": "Das Gefäß-Nerven-Bündel verläuft am Oberrand der unteren Rippe",
      "D": "Der Raum ist dort am weitesten und lässt größere Drainagen zu"
    },
    "answer": "A",
    "explanation": "Vene, Arterie und Nerv liegen im Sulcus am Unterrand jeder Rippe. Wer am Oberrand der unteren Rippe einsticht, vermeidet Verletzungen dieser Strukturen und damit Blutung und Nervenschmerz.",
    "id": 271
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Aus einem Pleuraerguss werden Werte gemessen: Eiweiß im Erguss 4,0 g/dl, im Serum 6,8 g/dl; LDH im Erguss 300 U/l, im Serum 240 U/l. Wie ist der Erguss einzuordnen?",
    "options": {
      "A": "Transudat, weil der Eiweißgehalt im Erguss unter 5 g/dl liegt und die LDH nicht über das Doppelte steigt",
      "B": "Eine Einordnung ist ohne Glukose und pH-Wert nicht möglich",
      "C": "Transudat, weil die LDH im Erguss höher ist als im Serum",
      "D": "Exsudat, weil der Eiweißquotient über 0,5 und der LDH-Quotient über 0,6 liegt"
    },
    "answer": "D",
    "explanation": "Nach den Light-Kriterien ist ein Erguss ein Exsudat, wenn der Eiweißquotient über 0,5 oder der LDH-Quotient über 0,6 liegt. Hier ergeben sich 0,59 und 1,25. Ein hoher LDH-Wert im Erguss spricht für Entzündung, nicht für Transsudation.",
    "id": 272
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 80-jähriger Mann mit bekannter Herzinsuffizienz hat beidseitige Pleuraergüsse, Beinödeme und Gewichtszunahme. Was ist die beste initiale Maßnahme?",
    "options": {
      "A": "Intensivierung der Diuretikatherapie bei Behandlung der Herzinsuffizienz",
      "B": "Antibiotikatherapie mit Piperacillin und Tazobactam intravenös über mindestens zehn Tage",
      "C": "Beidseitige Pleurodese mit Talkum am nächsten Tag",
      "D": "Einlage beidseitiger großlumiger Thoraxdrainagen"
    },
    "answer": "A",
    "explanation": "Beidseitige Ergüsse bei Herzinsuffizienz sind meist Transsudate und bessern sich unter Diuretika. Eine Punktion ist erst bei Asymmetrie, Fieber oder fehlendem Ansprechen sinnvoll. Drainage oder Pleurodese wären überzogen.",
    "id": 273
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Bei einem Patienten mit Pneumonie findet sich ein trüber Pleuraerguss, pH 6,9, Glukose 25 mg/dl. Welche Therapie ist indiziert?",
    "options": {
      "A": "Hochdosierte Diuretika und Flüssigkeitsrestriktion",
      "B": "Einmalige Punktion ohne weitere Drainage und ohne Kontrolle",
      "C": "Drainage des Ergusses zusätzlich zur Antibiotikatherapie",
      "D": "Antibiotika ohne Drainage und Kontrolle nach einer Woche"
    },
    "answer": "C",
    "explanation": "Ein pH unter 7,2, niedrige Glukose und Trübung kennzeichnen einen komplizierten parapneumonischen Erguss oder ein Empyem. Eiter muss drainiert werden, Antibiotika erreichen den Pleuraraum unzureichend.",
    "id": 274
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Bei einer therapeutischen Pleurapunktion fließen 2 Liter Erguss ab, danach hustet der Patient und wird dyspnoisch. Welche Komplikation ist am ehesten zu befürchten und wie hätte man ihr vorgebeugt?",
    "options": {
      "A": "Spannungspneumothorax; Punktion in Rückenlage",
      "B": "Reexpansionsödem; Begrenzung der entnommenen Menge auf etwa 1,5 Liter pro Sitzung",
      "C": "Pleuraempyem; prophylaktische Gabe von Antibiotika über vier Wochen vor dem Eingriff",
      "D": "Lungenembolie; vorherige Gabe von Heparin"
    },
    "answer": "B",
    "explanation": "Eine schnelle, große Entlastung kann ein Reexpansionsödem der kollabierten Lunge auslösen. Üblich ist, nicht mehr als etwa 1,5 Liter in einer Sitzung zu entnehmen und bei Husten oder Druckgefühl abzubrechen.",
    "id": 275
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Welche Befundkombination spricht für einen größeren Pleuraerguss rechts?",
    "options": {
      "A": "Gedämpfter Klopfschall, abgeschwächter Stimmfremitus und aufgehobenes Atemgeräusch rechts basal",
      "B": "Gedämpfter Klopfschall, verstärkter Stimmfremitus und klingende Rasselgeräusche rechts",
      "C": "Hypersonorer Klopfschall, verstärkter Stimmfremitus und Bronchialatmen rechts basal über dem gesamten Unterlappen",
      "D": "Hypersonorer Klopfschall, abgeschwächter Stimmfremitus und aufgehobenes Atemgeräusch rechts"
    },
    "answer": "A",
    "explanation": "Flüssigkeit dämpft den Klopfschall und leitet Schall und Stimmschwingungen schlecht, daher fehlt das Atemgeräusch. Klingende Rasselgeräusche, Bronchialatmen und verstärkter Stimmfremitus gehören zur lobären Pneumonie. Hypersonorer Klopfschall findet sich beim Pneumothorax.",
    "id": 276
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Eine 22-jährige schlanke Raucherin hat plötzlich stechende Brustschmerzen und leichte Dyspnoe. Kreislauf stabil, Sättigung 94 Prozent. Röntgen: Pneumothorax rechts mit apikalem Saum von 3 cm. Was ist angemessen?",
    "options": {
      "A": "Sofortige Thorakotomie mit Resektion der Lungenspitze",
      "B": "Nadelaspiration oder Anlage einer kleinlumigen Drainage mit stationärer Überwachung",
      "C": "Pleurodese bereits beim ersten Ereignis als Standardvorgehen",
      "D": "Ambulante Beobachtung ohne Röntgenkontrolle, mit Rückkehr zur Arbeit am nächsten Tag und Flugreise nach einer Woche"
    },
    "answer": "B",
    "explanation": "Ein symptomatischer primärer Spontanpneumothorax mit größerem Saum wird durch Aspiration oder kleine Drainage behandelt. Kleine, symptomarme Pneumothoraces können beobachtet werden. Operative Verfahren sind für Rezidive oder anhaltende Fistel vorgesehen.",
    "id": 277
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Bei einem Patienten tritt zum zweiten Mal ein Pneumothorax auf derselben Seite auf. Welche Maßnahme senkt das Rezidivrisiko am besten?",
    "options": {
      "A": "Langzeittherapie mit inhalativen Kortikosteroiden",
      "B": "Verzicht auf Flugreisen und Beobachtung ohne weitere operative Maßnahme oder Kontrolle",
      "C": "Wiederholte Nadelaspiration bei Rezidiv",
      "D": "Videoassistierte Thorakoskopie mit Bullaresektion und Pleurodese"
    },
    "answer": "D",
    "explanation": "Ab dem zweiten ipsilateralen Ereignis wird eine definitive Maßnahme empfohlen, meist thorakoskopisch mit Resektion von Blasen und Verklebung der Pleurablätter. Konservative Maßnahmen verhindern Rezidive nicht zuverlässig.",
    "id": 278
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 68-jähriger Patient mit schwerer COPD bekommt einen Pneumothorax von 2 cm Saum. Warum wird hier eher eine stationäre Drainage als reine Beobachtung gewählt?",
    "options": {
      "A": "Wegen der geringen Atemreserve wird ein sekundärer Pneumothorax auch bei kleinem Saum schlecht toleriert",
      "B": "Bei COPD-Patienten liegt bei Pneumothorax regelhaft ein Spannungspneumothorax vor, der sofort entlastet werden muss, daher die Drainage",
      "C": "Die Lunge entfaltet sich bei COPD ohne Drainage erfahrungsgemäß nicht",
      "D": "Der Pneumothorax bei COPD ist meist durch eine Infektion bedingt"
    },
    "answer": "A",
    "explanation": "Ein sekundärer Pneumothorax auf dem Boden einer Lungenerkrankung führt rasch zur respiratorischen Dekompensation. Deshalb wird meist stationär drainiert und überwacht. Ein Spannungspneumothorax liegt nicht automatisch vor.",
    "id": 279
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Nach einem Thoraxtrauma fördert die Drainage initial 1.600 ml Blut. Was ist die Konsequenz?",
    "options": {
      "A": "Eine zweite Drainage reicht aus und die Beobachtung wird fortgesetzt",
      "B": "Die Drainage wird zur Entlastung abgeklemmt und das Röntgenbild abgewartet",
      "C": "Es erfolgt eine Pleurodese mit Talkum zur Blutstillung",
      "D": "Die Indikation zur operativen Revision mit Thorakotomie ist gegeben"
    },
    "answer": "D",
    "explanation": "Ein initialer Blutverlust über 1.500 ml oder ein anhaltender Verlust von etwa 200 ml pro Stunde über zwei bis vier Stunden gilt als Indikation zur Thorakotomie. Abklemmen würde die Blutung nicht stillen und die Gefahr der Lungenkompression erhöhen.",
    "id": 280
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Welcher Ultraschallbefund spricht bei einem Patienten nach Thoraxtrauma für einen Pneumothorax?",
    "options": {
      "A": "Verstärkte A-Linien mit lebhaftem Lungengleiten",
      "B": "Multiple B-Linien beidseits mit erhaltenem Lungengleiten",
      "C": "Echofreier Randsaum mit schwimmender Lunge im Erguss",
      "D": "Aufgehobenes Lungengleiten mit Nachweis eines Lungenpunktes"
    },
    "answer": "D",
    "explanation": "Beim Pneumothorax liegt Luft zwischen den Pleurablättern, das Gleiten ist aufgehoben. Der Lungenpunkt, an dem die Lunge die Brustwand wieder berührt, ist spezifisch. B-Linien weisen auf interstitielle Flüssigkeit hin, ein echofreier Saum auf einen Erguss.",
    "id": 281
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Welcher EKG-Befund tritt bei akuter Lungenembolie am häufigsten auf?",
    "options": {
      "A": "ST-Hebungen in den Ableitungen V1 bis V6",
      "B": "Sinustachykardie",
      "C": "Typischer S1Q3T3-Typ in der Mehrzahl der Fälle",
      "D": "Linksschenkelblock mit Linkslagetyp"
    },
    "answer": "B",
    "explanation": "Die Sinustachykardie ist der häufigste, aber unspezifische Befund. Der S1Q3T3-Typ, ein Rechtsschenkelblock oder negative T-Wellen in V1 bis V4 sind selten und sprechen für Rechtsherzbelastung. Ein normales EKG schließt eine Lungenembolie nicht aus.",
    "id": 282
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Eine normotensive 62-jährige Patientin hat eine zentrale Lungenembolie, der rechte Ventrikel ist im Echo dilatiert, das Troponin ist erhöht. Was ist das Vorgehen?",
    "options": {
      "A": "Verzicht auf Antikoagulation bis zur Bestätigung durch ein Angio-CT",
      "B": "Sofortige systemische Lyse bei normotensiven Patienten mit Rechtsherzbelastung und erhöhtem Troponin, um Spätfolgen zu verhindern",
      "C": "Ambulante Behandlung mit oralem Antikoagulans und Kontrolle in einer Woche",
      "D": "Therapeutische Antikoagulation unter Monitorüberwachung, Lyse nur bei hämodynamischer Verschlechterung"
    },
    "answer": "D",
    "explanation": "Rechtsherzbelastung plus erhöhtes Troponin bei stabilem Kreislauf entspricht einem intermediären Risiko mit hoher Komplikationsgefahr. Standard ist Antikoagulation mit Überwachung, die Lyse wird bei Verschlechterung als Rescue erwogen.",
    "id": 283
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 40-jähriger Mann hat eine kleine periphere Lungenembolie, sPESI 0, keine Rechtsherzbelastung, stabile Verhältnisse zu Hause. Was ist vertretbar?",
    "options": {
      "A": "Stationäre Lyse zur Vermeidung von Spätfolgen",
      "B": "Ambulante Behandlung mit einem direkten oralen Antikoagulans",
      "C": "Therapie mit Vitamin-K-Antagonist ohne parenterale Überlappung",
      "D": "Verlegung auf die Intensivstation zur Überwachung"
    },
    "answer": "B",
    "explanation": "Bei sPESI 0, fehlender Rechtsherzbelastung und gesichertem Umfeld ist eine ambulante Therapie sicher. Ein Vitamin-K-Antagonist würde mehrere Tage parenterale Überlappung brauchen. Eine Lyse ist bei niedrigem Risiko nicht indiziert.",
    "id": 284
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Welche Anfangsdosierung gilt für Rivaroxaban bei akuter Lungenembolie?",
    "options": {
      "A": "15 mg einmal täglich über 21 Tage, danach 10 mg einmal täglich",
      "B": "15 mg zweimal täglich über 21 Tage, danach 20 mg einmal täglich",
      "C": "20 mg zweimal täglich über sieben Tage, danach 20 mg einmal täglich",
      "D": "10 mg zweimal täglich über sieben Tage, danach 5 mg zweimal täglich"
    },
    "answer": "B",
    "explanation": "Rivaroxaban beginnt mit 15 mg zweimal täglich für 21 Tage und wird dann auf 20 mg einmal täglich umgestellt, jeweils mit einer Mahlzeit. Das Schema 10 mg zweimal täglich über sieben Tage, danach 5 mg zweimal täglich ist das von Apixaban.",
    "id": 285
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Welche Anfangsdosierung gilt für Apixaban bei akuter venöser Thromboembolie?",
    "options": {
      "A": "10 mg zweimal täglich über sieben Tage, danach 5 mg zweimal täglich",
      "B": "15 mg zweimal täglich über 21 Tage, danach 20 mg einmal täglich",
      "C": "5 mg zweimal täglich über sieben Tage, danach 2,5 mg zweimal täglich",
      "D": "20 mg einmal täglich über 14 Tage, danach 10 mg einmal täglich"
    },
    "answer": "A",
    "explanation": "Apixaban wird mit 10 mg zweimal täglich für sieben Tage begonnen, dann 5 mg zweimal täglich. Die Dosis von 2,5 mg zweimal täglich dient der erweiterten Prophylaxe nach sechs Monaten, nicht der Initialtherapie.",
    "id": 286
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 52-jähriger Mann entwickelt zehn Tage nach einer Hüftoperation eine Lungenembolie. Wie lange soll mindestens antikoaguliert werden?",
    "options": {
      "A": "Sechs Wochen, danach ist das Risiko beseitigt",
      "B": "Zwölf Monate, weil die Operation das Risiko erhöht hat",
      "C": "Unbefristet, weil eine Lungenembolie ein erhöhtes Rezidivrisiko hinterlässt und das Absetzen gefährlich ist",
      "D": "Mindestens drei Monate, weil der Auslöser vorübergehend und bekannt ist"
    },
    "answer": "D",
    "explanation": "Bei einem klar provozierten, vorübergehenden Risikofaktor genügen drei Monate. Bei unprovozierter Embolie wird eine verlängerte Behandlung erwogen, abhängig von Blutungsrisiko und Rezidivrisiko.",
    "id": 287
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Eine Frau in der 20. Schwangerschaftswoche entwickelt eine akute Lungenembolie mit stabilem Kreislauf. Welche Antikoagulation ist geeignet?",
    "options": {
      "A": "Phenprocoumon mit Ziel-INR 2 bis 3 im zweiten Trimenon",
      "B": "ASS 100 mg täglich als Monotherapie der Embolie",
      "C": "Rivaroxaban in Standarddosierung wegen guter Wirkung",
      "D": "Niedermolekulares Heparin in gewichtsadaptierter Dosierung"
    },
    "answer": "D",
    "explanation": "Niedermolekulare Heparine passieren die Plazenta nicht und sind Mittel der Wahl. Vitamin-K-Antagonisten sind teratogen, direkte orale Antikoagulanzien sind in der Schwangerschaft nicht zugelassen. ASS reicht für eine akute Lungenembolie nicht aus.",
    "id": 288
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 70-jähriger Patient mit einer eGFR von 20 ml/min hat eine akute Lungenembolie. Welche Initialtherapie ist am besten geeignet?",
    "options": {
      "A": "Fondaparinux in voller Dosierung",
      "B": "Dabigatran in der Standarddosierung",
      "C": "Unfraktioniertes Heparin intravenös mit aPTT-Kontrolle",
      "D": "Enoxaparin 1 mg/kg zweimal täglich ohne Dosisanpassung"
    },
    "answer": "C",
    "explanation": "Niedermolekulare Heparine, Fondaparinux und Dabigatran akkumulieren bei starker Niereninsuffizienz. Unfraktioniertes Heparin wird unabhängig von der Niere eliminiert, ist steuerbar und mit Protamin antagonisierbar.",
    "id": 289
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein Patient entwickelt am Tag 7 einer Heparintherapie einen Abfall der Thrombozyten von 250 auf 90 Gpt/l und eine neue Thrombose. Was ist zu tun?",
    "options": {
      "A": "Auf niedermolekulares Heparin wechseln, da bei dieser Form der Thrombozytopenie keine Kreuzreaktion besteht",
      "B": "Heparin weiter geben und die Dosis erhöhen",
      "C": "Heparin absetzen und auf ein nicht heparinhaltiges Antikoagulans wie Argatroban wechseln",
      "D": "Thrombozytenkonzentrat transfundieren und Heparin fortsetzen"
    },
    "answer": "C",
    "explanation": "Typisch für eine heparininduzierte Thrombozytopenie Typ II ist der Abfall um mehr als die Hälfte zwischen Tag 5 und 14 mit thrombotischen Ereignissen. Jede Heparinform muss gestoppt werden. Thrombozytentransfusionen können die Thrombosen verstärken.",
    "id": 290
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Bei einem Patienten mit Lungenembolie-Verdacht und schwerer Kontrastmittelallergie ist das Röntgenbild des Thorax unauffällig. Welche Diagnostik ist sinnvoll?",
    "options": {
      "A": "CT-Angiografie mit der gleichen Kontrastmittelmenge unter Antihistaminika",
      "B": "Kardiale Magnetresonanz ohne Kontrastmittel",
      "C": "Ventilations-Perfusions-Szintigrafie der Lunge",
      "D": "Wiederholung des D-Dimer-Tests bis zum Normalwert"
    },
    "answer": "C",
    "explanation": "Bei unauffälligem Röntgenbild ist die Szintigrafie eine gute Alternative, wenn Kontrastmittel nicht eingesetzt werden können, etwa bei Allergie oder schwerer Niereninsuffizienz. Ein normaler Perfusionsbefund schließt die Embolie aus.",
    "id": 291
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Welcher Echokardiografie-Befund spricht bei Kollaps für eine akute Rechtsherzbelastung durch Lungenembolie?",
    "options": {
      "A": "Kleine, hyperdynamische Ventrikel mit kollabierter Vena cava",
      "B": "Konzentrische linksventrikuläre Hypertrophie mit erhaltener Pumpfunktion",
      "C": "Perikarderguss mit diastolischem Kollaps des rechten Vorhofs",
      "D": "Dilatierter rechter Ventrikel mit abgeflachtem, D-förmigem Septum"
    },
    "answer": "D",
    "explanation": "Druckbelastung des rechten Ventrikels dilatiert diesen und verdrängt das Septum nach links. Kleine hyperdynamische Ventrikel sprechen für Hypovolämie, der diastolische Kollaps des rechten Vorhofs für eine Perikardtamponade.",
    "id": 292
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Welcher Befund schließt bei einem Patienten mit niedriger Wahrscheinlichkeit die Erfüllung der PERC-Regel aus?",
    "options": {
      "A": "Fehlende frühere Thrombose",
      "B": "Herzfrequenz von 104/min",
      "C": "Sauerstoffsättigung von 97 Prozent",
      "D": "Lebensalter von 38 Jahren"
    },
    "answer": "B",
    "explanation": "Die PERC-Regel verlangt: Alter unter 50 Jahre, Herzfrequenz unter 100/min, Sättigung mindestens 95 Prozent, keine Hämoptyse, keine Östrogene, keine frühere Thromboembolie, keine Beinschwellung, keine Operation oder Trauma in den letzten vier Wochen. Sind alle erfüllt, ist keine weitere Testung nötig.",
    "id": 293
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 68-jähriger Patient mit Pneumonie hat Blutdruck 82/50 mmHg, Laktat 4,2 mmol/l und Fieber. Welche Maßnahmen sind in der ersten Stunde vorrangig?",
    "options": {
      "A": "Antipyretika geben, Flüssigkeit restriktiv halten und den Verlauf nach sechs Stunden neu beurteilen",
      "B": "Sofortige Gabe von Kortison und Verzicht auf Antibiotika",
      "C": "Zunächst Röntgenverlauf abwarten und Antibiotika am nächsten Morgen beginnen",
      "D": "Blutkulturen abnehmen, Breitspektrum-Antibiotika geben und Kristalloide infundieren"
    },
    "answer": "D",
    "explanation": "Pneumonie mit Hypotonie und Laktaterhöhung bedeutet septischen Schock. Antibiotika sollen innerhalb einer Stunde nach Erkennung starten, nach Abnahme von Blutkulturen, und es wird Volumen gegeben. Verzögerung erhöht die Sterblichkeit.",
    "id": 294
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein Patient erbricht nach einer Reanimation und aspiriert. Zwei Tage später bestehen Fieber und ein Infiltrat im rechten Unterlappen. Welches Antibiotikum ist geeignet?",
    "options": {
      "A": "Doxycyclin oral in niedriger Dosierung",
      "B": "Cotrimoxazol oral über drei Tage",
      "C": "Gentamicin intravenös als Monotherapie",
      "D": "Ampicillin mit Sulbactam intravenös"
    },
    "answer": "D",
    "explanation": "Bei Aspirationspneumonie sind Anaerobier und Mundflora beteiligt. Aminopenicilline mit Betalaktamase-Inhibitor decken diese ab. Aminoglykoside wirken schlecht gegen Anaerobier.",
    "id": 295
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 66-jähriger Patient entwickelt am vierten Tag nach stationärer Aufnahme wegen Herzinsuffizienz Fieber und ein neues Infiltrat. Wie wird die Pneumonie klassifiziert?",
    "options": {
      "A": "Aspirationspneumonie, da sie im Krankenhaus auftritt",
      "B": "Ambulant erworbene Pneumonie, da der Patient schon vor Aufnahme krank war",
      "C": "Beatmungsassoziierte Pneumonie, da Pneumonien im Krankenhaus so bezeichnet werden",
      "D": "Nosokomiale Pneumonie, da sie mehr als 48 Stunden nach Aufnahme beginnt"
    },
    "answer": "D",
    "explanation": "Eine Pneumonie, die frühestens 48 Stunden nach Aufnahme auftritt, gilt als nosokomial. Das Erregerspektrum umfasst gramnegative Keime und Staphylococcus aureus, deshalb unterscheidet sich die Therapie von der ambulanten.",
    "id": 296
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Welche Aufgabe hat die Messung des Procalcitonins bei Pneumonie?",
    "options": {
      "A": "Beurteilung der Nierenfunktion vor Gabe von Kontrastmittel",
      "B": "Ersatz für die Röntgenaufnahme des Thorax zur Diagnosesicherung",
      "C": "Unterstützung bei der Entscheidung, die Antibiotikatherapie zu beenden",
      "D": "Bestimmung des Erregers und seiner Resistenz"
    },
    "answer": "C",
    "explanation": "Ein fallender Procalcitoninwert zeigt, dass die bakterielle Infektion unter Kontrolle ist, und erlaubt eine kürzere Therapie. Er identifiziert weder Erreger noch ersetzt er Bildgebung.",
    "id": 297
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Bei einem stationären Patienten mit mittelschwerer Pneumonie sollen vor Beginn der Antibiotikatherapie welche Untersuchungen veranlasst werden?",
    "options": {
      "A": "Ein Rachenabstrich auf Streptokokken, ein Urinstatus und eine Stuhlkultur vor der ersten Gabe",
      "B": "Zwei Paare Blutkulturen und, wenn möglich, Sputum für die Mikrobiologie",
      "C": "Eine Liquorpunktion und eine Knochenmarkbiopsie",
      "D": "Ein Belastungs-EKG und eine Spirometrie"
    },
    "answer": "B",
    "explanation": "Blutkulturen vor der ersten Antibiotikadosis erhöhen die Ausbeute. Sie werden bei stationär behandelten Patienten empfohlen, ergänzt durch Sputumdiagnostik und Antigentests, ohne die Behandlung zu verzögern.",
    "id": 298
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 67-jähriger Mann ohne Vorerkrankungen fragt nach Impfungen zum Schutz vor Lungenentzündung. Was empfiehlt die STIKO?",
    "options": {
      "A": "Eine Mykoplasmenimpfung ab dem 50. Lebensjahr",
      "B": "Eine Impfung gegen Haemophilus influenzae B alle zehn Jahre",
      "C": "Eine Standardimpfung gegen Pneumokokken ab 60 Jahren sowie eine jährliche Influenzaimpfung",
      "D": "Keine Impfung, da die Pneumokokkenimpfung in Deutschland Kindern vorbehalten ist und im Alter keinen Nutzen zeigt"
    },
    "answer": "C",
    "explanation": "Die STIKO empfiehlt Pneumokokken ab 60 Jahren und jährlich die Influenzaimpfung für diese Altersgruppe. Ein Impfstoff gegen Mykoplasmen existiert nicht.",
    "id": 299
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Welche Untersuchungsbefunde sprechen für eine lobäre Pneumonie?",
    "options": {
      "A": "Gedämpfter Klopfschall, Bronchialatmen, klingende Rasselgeräusche und verstärkter Stimmfremitus",
      "B": "Hypersonorer Klopfschall, abgeschwächtes Atemgeräusch und verminderter Stimmfremitus",
      "C": "Normaler Klopfschall, verlängertes Exspirium und giemende Geräusche beidseits",
      "D": "Gedämpfter Klopfschall, aufgehobenes Atemgeräusch und abgeschwächter Stimmfremitus über dem betroffenen Lungenlappen"
    },
    "answer": "A",
    "explanation": "Verdichtetes Lungengewebe leitet Schall besser, daher Bronchialatmen und verstärkter Stimmfremitus bei gedämpftem Klopfschall. Aufgehobenes Atemgeräusch mit Dämpfung spricht für einen Erguss, hypersonorer Schall für Pneumothorax oder Emphysem.",
    "id": 300
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Welche Kombination beschreibt klinische Stabilität, bei der eine Umstellung auf orale Antibiotika bei Pneumonie erwogen wird?",
    "options": {
      "A": "Temperatur bis 37,0 °C, Herzfrequenz bis 60/min, Atemfrequenz bis 12/min, systolisch mindestens 120 mmHg",
      "B": "Temperatur bis 39,0 °C, Herzfrequenz bis 130/min, Atemfrequenz bis 28/min, systolisch mindestens 80 mmHg",
      "C": "Temperatur bis 37,8 °C, Herzfrequenz bis 100/min, Atemfrequenz bis 24/min, systolisch mindestens 90 mmHg",
      "D": "Temperatur bis 38,5 °C, Herzfrequenz bis 120/min, Atemfrequenz bis 30/min, systolisch mindestens 70 mmHg"
    },
    "answer": "C",
    "explanation": "Zur Stabilität gehören auch Sauerstoffsättigung von mindestens 90 Prozent, klare Bewusstseinslage und die Fähigkeit, Medikamente zu schlucken. Die Werte der übrigen Auswahl sind zu locker oder unphysiologisch streng.",
    "id": 301
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein Patient mit ARDS hat unter PEEP 8 mbar und FiO2 0,6 einen PaO2 von 62 mmHg. Wie ist der Schweregrad nach der Berlin-Definition?",
    "options": {
      "A": "Moderates ARDS, da der Oxygenierungsindex etwa 103 mmHg beträgt",
      "B": "Kein ARDS, da der PaO2 über 60 mmHg liegt",
      "C": "Schweres ARDS, da der Oxygenierungsindex unter 100 mmHg liegt",
      "D": "Mildes ARDS, da der Oxygenierungsindex über 200 mmHg liegt"
    },
    "answer": "A",
    "explanation": "Der Index errechnet sich als PaO2 geteilt durch FiO2, hier 62 geteilt durch 0,6, also 103 mmHg. Mild bedeutet 200 bis 300, moderat 100 bis 200, schwer unter 100 mmHg, jeweils bei einem PEEP von mindestens 5 mbar.",
    "id": 302
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein beatmeter Patient mit ARDS ist 180 cm groß und wiegt 110 kg. Welches Tidalvolumen entspricht einer lungenprotektiven Beatmung mit 6 ml/kg idealem Körpergewicht?",
    "options": {
      "A": "Etwa 450 ml, da das ideale Körpergewicht bei etwa 75 kg liegt",
      "B": "Etwa 880 ml, berechnet mit 8 ml/kg tatsächlichem Gewicht",
      "C": "Etwa 660 ml, berechnet mit dem tatsächlichen Körpergewicht",
      "D": "Etwa 300 ml, berechnet mit 4 ml/kg idealem Gewicht"
    },
    "answer": "A",
    "explanation": "Das ideale Gewicht eines Mannes liegt bei 50 plus 0,91 mal (Größe in cm minus 152,4), hier etwa 75 kg. Sechs Milliliter pro Kilogramm ergeben rund 450 ml. Das tatsächliche Gewicht ist für die Lungengröße nicht maßgeblich.",
    "id": 303
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Bei einem beatmeten Patienten steigen plötzlich der Beatmungsdruck, die Herzfrequenz und der Abfall der Sättigung auf. Links ist das Atemgeräusch aufgehoben, der Blutdruck fällt. Was ist die wahrscheinlichste Ursache und Maßnahme?",
    "options": {
      "A": "Tubusobstruktion durch Sekret; Wechsel der Beatmungsmodi über 30 Minuten",
      "B": "Lungenödem; Gabe von Furosemid und Beobachtung",
      "C": "Spannungspneumothorax links; sofortige Entlastung und Thoraxdrainage",
      "D": "Rechtsseitige Intubation; Zurückziehen des Tubus nach Röntgenaufnahme"
    },
    "answer": "C",
    "explanation": "Druckanstieg, einseitig fehlendes Atemgeräusch und Kreislaufabfall beim beatmeten Patienten sind klassisch für einen Spannungspneumothorax. Die Entlastung erfolgt ohne Verzögerung durch Bildgebung.",
    "id": 304
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Bei einem Patienten mit Thoraxdrainage steigen im Wasserschloss bei jeder Exspiration kontinuierlich Luftblasen auf. Was bedeutet das?",
    "options": {
      "A": "Die Lunge ist entfaltet und der Patient ist geheilt, sodass die Drainage unverzüglich gezogen werden kann",
      "B": "Es besteht ein anhaltendes Luftleck, etwa eine bronchopleurale Fistel oder ein undichtes System",
      "C": "Das Wasserschloss ist verstopft und muss ersetzt werden",
      "D": "Die Drainage liegt im Herzbeutel und muss neu gelegt werden"
    },
    "answer": "B",
    "explanation": "Kontinuierliche Blasen zeigen, dass Luft aus der Lunge oder aus einer Undichtigkeit des Systems nachströmt. Vor dem Ziehen der Drainage sollten Luftleck und Fördermenge nicht mehr bestehen.",
    "id": 305
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein Patient mit Rippenserienfraktur rechts atmet flach und hustet nicht ab. Welche Maßnahme senkt das Risiko für eine Pneumonie am wirksamsten?",
    "options": {
      "A": "Fixierung des Brustkorbs mit einem straffen Verband",
      "B": "Hustenstiller in hoher Dosierung",
      "C": "Ausreichende Analgesie, damit tiefe Atmung und Abhusten möglich sind",
      "D": "Bettruhe in flacher Rückenlage mit Sauerstoffmaske und Verzicht auf Atemübungen"
    },
    "answer": "C",
    "explanation": "Schmerzbedingte Schonatmung führt zu Atelektasen und Pneumonie. Die Analgesie, auch regional, ist Grundlage der Therapie. Enge Verbände und Hustenstiller verschlechtern die Lungenbelüftung.",
    "id": 306
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Nach einem Verkehrsunfall zeigt ein Patient eine paradoxe Thoraxbewegung links, Sättigung 88 Prozent. Welche Maßnahme steht im Vordergrund?",
    "options": {
      "A": "Straffe zirkuläre Thoraxbandage zur Ruhigstellung",
      "B": "Analgesie, Sauerstoff und bei Erschöpfung Atemunterstützung bis hin zur Beatmung",
      "C": "Gabe eines Hustenblockers und Rückenlage",
      "D": "Abwarten ohne Beatmung und ohne Analgesie, da sich die Instabilität meist von selbst bessert"
    },
    "answer": "B",
    "explanation": "Der instabile Thorax mit Lungenkontusion führt zur Hypoxie. Entscheidend sind Schmerztherapie, Oxygenierung und rechtzeitige Beatmung. Eine feste Bandage behindert die Atemexkursion.",
    "id": 307
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Welches Symptom tritt bei akuter Lungenembolie am häufigsten auf?",
    "options": {
      "A": "Plötzlich einsetzende Atemnot",
      "B": "Blutiger Auswurf als Leitsymptom",
      "C": "Starke Schmerzen im Oberbauch",
      "D": "Hohes Fieber über 39 °C mit Schüttelfrost"
    },
    "answer": "A",
    "explanation": "Dyspnoe ist das häufigste Symptom, gefolgt von pleuritischen Schmerzen, Husten und Synkope. Hämoptysen sind selten und Fieber meist gering. Die Symptome sind unspezifisch, deshalb hilft der Score.",
    "id": 308
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein Patient mit Lungenembolie zeigt in der Blutgasanalyse typischerweise welchen Befund?",
    "options": {
      "A": "Hypoxämie mit niedrigem pCO2 durch Hyperventilation",
      "B": "Hypoxämie mit erhöhtem pCO2 und respiratorischer Azidose",
      "C": "Hyperoxämie mit metabolischer Alkalose",
      "D": "Normaler pO2 und erhöhter pCO2"
    },
    "answer": "A",
    "explanation": "Durch Totraumventilation und Hypoxämie hyperventilieren die Patienten, der pCO2 sinkt. Ein erhöhter pCO2 ist ein Spätzeichen bei Erschöpfung.",
    "id": 309
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Bei einem Patienten mit Lungenembolie-Verdacht zeigt die Kompressionssonografie eine nicht komprimierbare Vene in der Leiste. Welche Konsequenz ergibt sich?",
    "options": {
      "A": "Eine tiefe Venenthrombose ist nachgewiesen und die Antikoagulation kann begonnen werden",
      "B": "Eine Lungenembolie ist ausgeschlossen",
      "C": "Eine Lyse ist bei Nachweis einer Beinvenenthrombose zur Vermeidung einer Embolie sofort indiziert",
      "D": "Die Untersuchung ist unbrauchbar, bis ein Phlebogramm vorliegt"
    },
    "answer": "A",
    "explanation": "Der Nachweis einer proximalen Thrombose genügt bei Verdacht auf Lungenembolie als Indikation zur gleichen Antikoagulation. Zusätzliche Lungenbildgebung ist bei stabilen Patienten dann nicht zwingend.",
    "id": 310
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Wann ist bei venöser Thromboembolie ein Vena-cava-Filter am ehesten indiziert?",
    "options": {
      "A": "Bei Thrombosen der Unterschenkelmuskelvenen",
      "B": "Bei akuter proximaler Thrombose mit absoluter Kontraindikation gegen Antikoagulation",
      "C": "Bei Patienten, die Heparin gut vertragen und bei denen eine Rezidivprophylaxe gewünscht wird",
      "D": "Bei einer Erstthrombose zur Rezidivprophylaxe"
    },
    "answer": "B",
    "explanation": "Der Filter fängt Emboli aus der unteren Hohlvene ab, wenn eine Antikoagulation wegen aktiver schwerer Blutung nicht möglich ist. Er ersetzt sie nicht und wird nach Möglichkeit wieder entfernt.",
    "id": 311
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein Patient hat drei Monate nach Lungenembolie weiter Belastungsdyspnoe. Welche Untersuchung ist als nächste sinnvoll?",
    "options": {
      "A": "Ventilations-Perfusions-Szintigrafie zur Suche nach chronisch-thromboembolischer pulmonaler Hypertonie",
      "B": "Belastungs-EKG zur Suche nach Koronarstenosen",
      "C": "Bronchoskopie mit bronchoalveolärer Lavage zur Suche nach organisierten Thromben in den Lappen- und Segmentbronchien",
      "D": "Wiederholung des D-Dimer-Tests"
    },
    "answer": "A",
    "explanation": "Eine anhaltende Dyspnoe nach Lungenembolie weist auf eine nicht aufgelöste Obstruktion hin, die chronisch-thromboembolische pulmonale Hypertonie. Die Szintigrafie ist der empfindlichste Screeningtest.",
    "id": 312
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Bei einem Kreislaufstillstand wird eine Lungenembolie als Ursache vermutet. Was empfehlen die Leitlinien?",
    "options": {
      "A": "Reanimation nach 10 Minuten beenden, wenn kein Puls tastbar ist",
      "B": "Kein Einsatz von Lyse, da Thoraxkompressionen Blutungen erzeugen",
      "C": "Thrombolyse während der Reanimation und Fortsetzung der Reanimationsmaßnahmen für 60 bis 90 Minuten",
      "D": "Gabe von Alteplase 100 mg über zwei Stunden nach Rückkehr des Kreislaufs und Abbruch der Reanimation vorher"
    },
    "answer": "C",
    "explanation": "Bei vermuteter oder bestätigter Lungenembolie als Ursache des Kreislaufstillstands ist die Lyse indiziert. Nach der Gabe soll die Reanimation verlängert werden, damit das Medikament wirken kann.",
    "id": 313
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 70-jähriger Patient hat Wells-Punkte: Tumorerkrankung 1, Hämoptyse 1, Immobilisation 1,5, Herzfrequenz 112/min 1,5, Lungenembolie ist die wahrscheinlichste Diagnose 3. Welche Gesamtsumme ergibt sich?",
    "options": {
      "A": "5 Punkte, daher ist eine Lungenembolie unwahrscheinlich",
      "B": "6,5 Punkte, daher ist ein D-Dimer-Test ausreichend",
      "C": "4 Punkte, daher ist keine Bildgebung nötig",
      "D": "8 Punkte, daher ist eine Lungenembolie wahrscheinlich"
    },
    "answer": "D",
    "explanation": "Die Addition ergibt 1 plus 1 plus 1,5 plus 1,5 plus 3, also 8 Punkte. Der Grenzwert im Zwei-Stufen-Modell liegt bei 4. Bei wahrscheinlicher Embolie wird direkt mit Bildgebung abgeklärt.",
    "id": 314
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein Patient mit Herzinsuffizienz hat Atemnot und beidseitige Rasselgeräusche. Was spricht eher für eine Pneumonie als für ein kardiales Lungenödem?",
    "options": {
      "A": "Deutliche Gewichtszunahme und Orthopnoe",
      "B": "Fieber, einseitiges Infiltrat und erhöhtes Procalcitonin",
      "C": "Deutlich erhöhtes NT-proBNP mit vergrößertem Herzen",
      "D": "Beidseitige symmetrische Verschattungen mit Kerley-Linien und Beinödemen"
    },
    "answer": "B",
    "explanation": "Ein einseitiges Infiltrat mit Fieber und Entzündungsmarkern spricht für Infektion. Kerley-Linien, Orthopnoe, Ödeme und hohes NT-proBNP sprechen für kardiale Stauung, beides kann gleichzeitig bestehen.",
    "id": 315
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 63-jähriger Patient hat eine Pneumonie, CRB-65 gleich 1, und eine Anaphylaxie auf Penicillin in der Vorgeschichte. Welche ambulante Alternative ist geeignet?",
    "options": {
      "A": "Cefuroxim oral in hoher Dosierung",
      "B": "Doxycyclin oral",
      "C": "Piperacillin mit Tazobactam intravenös",
      "D": "Amoxicillin mit Clavulansäure unter Antihistaminikaschutz"
    },
    "answer": "B",
    "explanation": "Bei sicherer Penicillinallergie vom Soforttyp werden Betalaktame vermieden. Bei leichter ambulanter Pneumonie ist Doxycyclin eine empfohlene Alternative, bei Bedarf ein Fluorchinolon der Reserve.",
    "id": 316
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 71-jähriger Patient mit QT-Zeit von 520 ms und Amiodaron-Dauertherapie hat eine Pneumonie. Warum ist die Gabe von Azithromycin hier problematisch?",
    "options": {
      "A": "Makrolide senken die Herzfrequenz und lösen eine Asystolie aus",
      "B": "Makrolide verlängern die QT-Zeit und erhöhen das Risiko für Torsade-de-pointes-Tachykardien",
      "C": "Makrolide führen zu einem Anstieg des Kaliums mit Kammerflimmern",
      "D": "Makrolide hemmen die Wirkung von Amiodaron und führen dadurch zu bedrohlichen Rhythmusstörungen des Herzens"
    },
    "answer": "B",
    "explanation": "Makrolide und Fluorchinolone können wie Amiodaron die QT-Zeit verlängern. Bei bereits verlängerter QT-Zeit wird ein anderes Antibiotikum bevorzugt, etwa Doxycyclin, und das EKG kontrolliert.",
    "id": 317
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein insulinpflichtiger Diabetiker erhält wegen Pneumonie Levofloxacin. Welche Nebenwirkung erfordert besondere Aufmerksamkeit?",
    "options": {
      "A": "Lithiumintoxikation durch Interaktion über die Nierenausscheidung",
      "B": "Hyperkaliämie mit Herzrhythmusstörungen durch Nierenversagen",
      "C": "Malignes neuroleptisches Syndrom mit Rigor und Fieber",
      "D": "Entgleisung des Blutzuckers, insbesondere Hypoglykämien"
    },
    "answer": "D",
    "explanation": "Fluorchinolone können vor allem bei Patienten mit Insulin oder Sulfonylharnstoffen Hypo- und Hyperglykämien auslösen. Weitere Risiken sind Sehnenschäden, QT-Verlängerung und Aortenaneurysma-Ruptur.",
    "id": 318
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein Patient hustet größere Mengen hellrotes Blut bei bekannter Bronchiektasie, die Blutung stammt aus der rechten Lunge. Welche Lagerung ist richtig?",
    "options": {
      "A": "Seitenlage auf der linken Seite, damit sich das Blut in der rechten Lunge nicht staut und abfließen kann",
      "B": "Aufrechter Sitz mit nach vorn gebeugtem Oberkörper",
      "C": "Seitenlage auf der blutenden rechten Seite, damit die gesunde Lunge belüftet bleibt",
      "D": "Flache Rückenlage mit erhöhten Beinen"
    },
    "answer": "C",
    "explanation": "Die blutende Seite wird unten gelagert, damit Blut nicht in die gesunde Lunge aspiriert wird. Danach folgen Atemwegssicherung, Bronchoskopie und gegebenenfalls Embolisation.",
    "id": 319
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Eine 55-jährige Patientin entwickelt nach einer Influenza am fünften Tag erneut hohes Fieber und ein Infiltrat mit Einschmelzung. Welches Erregerspektrum muss die Antibiotikatherapie abdecken?",
    "options": {
      "A": "Pseudomonas aeruginosa als häufigsten Erreger",
      "B": "Staphylococcus aureus und Pneumokokken",
      "C": "Mykoplasmen und Chlamydien als Leitkeime",
      "D": "Pilze und Pneumocystis jirovecii"
    },
    "answer": "B",
    "explanation": "Nach Influenza kommt es häufig zu bakteriellen Superinfektionen mit Pneumokokken, Staphylococcus aureus und Haemophilus. Die Therapie soll Staphylokokken berücksichtigen.",
    "id": 320
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein 50-jähriger Mann hat seit vier Wochen Husten mit Nachtschweiß und Gewichtsverlust, im Sputum finden sich säurefeste Stäbchen. Welche Pflicht besteht für den Arzt?",
    "options": {
      "A": "Keine Meldung, solange der Patient in Behandlung ist",
      "B": "Anonyme Meldung bei positiver Kultur",
      "C": "Namentliche Meldung der Erkrankung an das Gesundheitsamt",
      "D": "Meldung an die Ärztekammer innerhalb von vier Wochen"
    },
    "answer": "C",
    "explanation": "Nach Infektionsschutzgesetz ist die Erkrankung an Tuberkulose und der Tod daran namentlich dem Gesundheitsamt zu melden. Die Meldung betrifft das Gesundheitsamt, nicht die Ärztekammer.",
    "id": 321
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein bettlägeriger Patient mit Pneumonie liegt im Krankenhaus. Welche Maßnahme senkt das Risiko für eine Thromboembolie am besten?",
    "options": {
      "A": "Gewichtsadaptiertes niedermolekulares Heparin, etwa Enoxaparin 40 mg subkutan einmal täglich",
      "B": "Bettruhe mit hochgelagerten Beinen",
      "C": "Rivaroxaban 20 mg zweimal täglich",
      "D": "Hochdosiertes ASS 500 mg täglich zur Thrombozytenaggregationshemmung während des gesamten Aufenthalts"
    },
    "answer": "A",
    "explanation": "Akut erkrankte, immobilisierte Patienten erhalten zur Prophylaxe niedermolekulares Heparin in Prophylaxedosis. ASS bietet keinen ausreichenden Schutz, die therapeutische Dosis eines DOAK ist unnötig und riskant.",
    "id": 322
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Welche Antibiotikatherapie ist bei mittelschwerer ambulant erworbener Pneumonie im Krankenhaus ohne Risikofaktoren für Pseudomonas geeignet?",
    "options": {
      "A": "Piperacillin mit Tazobactam und Vancomycin als Standardtherapie bei stationärer Aufnahme wegen einer mittelschweren Pneumonie",
      "B": "Aminopenicillin mit Betalaktamase-Inhibitor, bei Verdacht auf atypische Erreger ergänzt durch ein Makrolid",
      "C": "Ciprofloxacin oral als Monotherapie",
      "D": "Gentamicin intravenös als Monotherapie"
    },
    "answer": "B",
    "explanation": "Mittelschwere Pneumonien werden mit Aminopenicillin und Inhibitor oder Cephalosporin der Gruppe 3 behandelt, bei Verdacht auf atypische Erreger mit Makrolid. Breitere Mittel bleiben der schweren Pneumonie oder Risikofaktoren vorbehalten.",
    "id": 323
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Eine 30-jährige Frau, 34. Schwangerschaftswoche, hat plötzlich Atemnot und Tachykardie. Beinvenen-Sonografie unauffällig. Welche Bildgebung ist vertretbar?",
    "options": {
      "A": "Ventilations-Perfusions-Szintigrafie oder CT-Angiografie, wenn der Verdacht bleibt",
      "B": "Keine Bildgebung, da Strahlung in der Schwangerschaft kontraindiziert ist",
      "C": "MRT des Beckens ohne Lungenuntersuchung",
      "D": "Wiederholte D-Dimer-Messung bis zur Entbindung, da eine Bildgebung in der Schwangerschaft Risiken birgt"
    },
    "answer": "A",
    "explanation": "Bei begründetem Verdacht ist die Abklärung auch in der Schwangerschaft notwendig, weil die unbehandelte Lungenembolie lebensbedrohlich ist. Die Strahlendosis für den Fetus ist bei beiden Verfahren gering.",
    "id": 324
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Welche Aussage zur Thoraxdrainage bei Pneumothorax trifft zu?",
    "options": {
      "A": "Die Drainage wird beim Spannungspneumothorax zunächst bis zum Eintreffen des Röntgenbildes abgeklemmt und danach vorsichtig geöffnet, um ein Reexpansionsödem zu vermeiden",
      "B": "Sie wird im Safe Triangle eingebracht, meist im vierten bis fünften Interkostalraum der vorderen bis mittleren Axillarlinie",
      "C": "Die Drainage wird am Rippenunterrand eingeführt, damit die Vene geschont wird",
      "D": "Die Drainage wird im zweiten Interkostalraum in der Medioklavikularlinie eingebracht"
    },
    "answer": "B",
    "explanation": "Das Safe Triangle liegt vor dem Rand des Musculus latissimus und seitlich des Musculus pectoralis major. Der zweite Interkostalraum wird für die Nadeldekompression bei Notfall genutzt. Eingestochen wird oberhalb der Rippe.",
    "id": 325
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Welche Zeichen sprechen bei einem Patienten mit Dyspnoe eher für einen Spannungspneumothorax als für eine Pneumonie?",
    "options": {
      "A": "Giemen, verlängertes Exspirium und Fassthorax bei Obstruktion",
      "B": "Schmerz bei Inspiration, Reiben und Fieber über dem Areal",
      "C": "Fieber, produktiver Husten und gedämpfter Klopfschall links",
      "D": "Hypotonie, gestaute Halsvenen und einseitig hypersonorer Klopfschall"
    },
    "answer": "D",
    "explanation": "Der Spannungspneumothorax behindert den venösen Rückstrom, was zu Schock mit Halsvenenstauung führt. Fieber und Husten gehören zur Pneumonie, Giemen zu Obstruktion.",
    "id": 326
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Eine Patientin mit Lungenembolie unter Heparin hat nach zwei Tagen Beinschmerzen und plötzliche Blutung aus einer Punktionsstelle, aPTT 140 Sekunden. Was ist angezeigt?",
    "options": {
      "A": "Idarucizumab zur Antagonisierung einsetzen",
      "B": "Vitamin K intravenös als spezifisches Antidot geben",
      "C": "Heparindosis verdoppeln und Thrombozyten kontrollieren",
      "D": "Heparininfusion stoppen und bei bedrohlicher Blutung Protamin geben"
    },
    "answer": "D",
    "explanation": "Unfraktioniertes Heparin wird durch Protamin antagonisiert, etwa 1 mg pro 100 IE. Vitamin K wirkt bei Vitamin-K-Antagonisten, Idarucizumab bei Dabigatran.",
    "id": 327
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Bei einem Patienten wird ein Pleuraerguss punktiert. Was spricht für ein Transsudat?",
    "options": {
      "A": "Niedriger Eiweißgehalt, niedrige LDH und klare gelbliche Flüssigkeit",
      "B": "pH unter 7,2, niedrige Glukose und Nachweis von Bakterien im Gram-Präparat",
      "C": "Erhöhter Triglyzeridgehalt mit milchigem Aussehen nach Fettmahlzeit",
      "D": "Hoher Eiweißgehalt, hohe LDH und trübes Aussehen mit vielen Leukozyten"
    },
    "answer": "A",
    "explanation": "Transsudate entstehen durch erhöhten hydrostatischen Druck oder niedrigen onkotischen Druck, etwa bei Herz- oder Niereninsuffizienz, und sind eiweißarm. Niedriger pH und Trübung sprechen für Entzündung oder Empyem.",
    "id": 328
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Ein Patient mit Pneumonie hat nach fünf Tagen Antibiotika Fieberfreiheit seit 48 Stunden und normale Kreislaufwerte. Was ist das übliche Vorgehen?",
    "options": {
      "A": "Beendigung der Antibiotikatherapie nach insgesamt fünf bis sieben Tagen bei klinischer Stabilität",
      "B": "Fortsetzung der Antibiotika bis zur Normalisierung von Röntgenbild und CRP, mindestens aber über drei Wochen",
      "C": "Beendigung nach drei Tagen unabhängig von der Klinik",
      "D": "Verlängerung auf 14 Tage zur Sicherheit"
    },
    "answer": "A",
    "explanation": "Die Therapiedauer richtet sich nach klinischer Stabilität, nicht nach dem Röntgenbild, das sich oft erst nach Wochen normalisiert. Fünf bis sieben Tage genügen bei unkomplizierter Verlaufsform.",
    "id": 329
  },
  {
    "domain": "pu_pneumonie_embolie",
    "question": "Welcher Erreger verursacht die ambulant erworbene Pneumonie des Erwachsenen am häufigsten?",
    "options": {
      "A": "Pseudomonas aeruginosa",
      "B": "Streptococcus pneumoniae",
      "C": "Staphylococcus aureus",
      "D": "Klebsiella pneumoniae"
    },
    "answer": "B",
    "explanation": "Pneumokokken sind der häufigste Erreger der ambulant erworbenen Pneumonie. Pseudomonas und Klebsiellen spielen vor allem bei nosokomialen Infektionen und Risikopatienten eine Rolle.",
    "id": 330
  },
  {
    "domain": "ne_niere",
    "question": "Ein 68-jähriger Patient mit Pneumonie hat einen Kreatininanstieg von 0,9 auf 1,3 mg/dl innerhalb von 36 Stunden. Erfüllt dies die KDIGO-Definition eines akuten Nierenversagens?",
    "options": {
      "A": "Nein, die Definition setzt einen Kreatininwert oberhalb von 2,0 mg/dl voraus.",
      "B": "Nein, erst ein Anstieg auf das Doppelte des Ausgangswerts erfüllt die Definition.",
      "C": "Ja, ein Anstieg um mindestens 0,3 mg/dl innerhalb von 48 Stunden genügt für die Diagnose.",
      "D": "Ja, aber erst wenn der Anstieg mindestens sieben Tage lang bestehen bleibt."
    },
    "answer": "C",
    "explanation": "Die KDIGO-Kriterien nennen einen Anstieg um 0,3 mg/dl oder mehr innerhalb von 48 Stunden oder das 1,5-Fache des Ausgangswerts innerhalb von sieben Tagen. Feste Absolutwerte oder eine Mindestdauer von sieben Tagen sind nicht gefordert.",
    "id": 331
  },
  {
    "domain": "ne_niere",
    "question": "Das Ausgangskreatinin einer Patientin beträgt 1,0 mg/dl, aktuell sind es 2,2 mg/dl. Welchem KDIGO-Stadium des akuten Nierenversagens entspricht das?",
    "options": {
      "A": "Stadium 1, da erst ein Anstieg auf das Dreifache ein höheres Stadium begründet.",
      "B": "Stadium 2, da das Kreatinin auf das 2,0- bis 2,9-Fache des Ausgangswerts gestiegen ist.",
      "C": "Stadium 3, da der Absolutwert bereits über 2,0 mg/dl liegt und damit schwer ist.",
      "D": "Stadium 0, da der Wert unter der Grenze für eine Dialysepflicht bleibt."
    },
    "answer": "B",
    "explanation": "Stadium 1 umfasst das 1,5- bis 1,9-Fache oder einen Anstieg um 0,3 mg/dl, Stadium 2 das 2,0- bis 2,9-Fache, Stadium 3 das Dreifache oder mehr. Hier liegt das 2,2-Fache vor.",
    "id": 332
  },
  {
    "domain": "ne_niere",
    "question": "Bei einem Patienten steigt das Kreatinin von 1,0 auf 3,4 mg/dl. Welche Aussage zum KDIGO-Stadium trifft zu?",
    "options": {
      "A": "Es liegt Stadium 3 vor, weil das Kreatinin auf mindestens das Dreifache des Ausgangswerts gestiegen ist.",
      "B": "Es liegt Stadium 2 vor, weil das Kreatinin den Wert von 4,0 mg/dl erst überschreiten muss, bevor Stadium 3 erreicht ist.",
      "C": "Es liegt Stadium 1 vor, weil bisher eine Nierenersatztherapie nicht erforderlich war.",
      "D": "Die Einteilung ist erst nach einer Sonografie der Nieren möglich."
    },
    "answer": "A",
    "explanation": "Stadium 3 ist ab dem 3,0-Fachen des Ausgangswerts, ab einem Kreatinin von 4,0 mg/dl oder bei Beginn einer Nierenersatztherapie erreicht. Hier sind es 3,4-fach. Die Stadieneinteilung stützt sich auf Labor und Urinmenge, nicht auf Bildgebung.",
    "id": 333
  },
  {
    "domain": "ne_niere",
    "question": "Ein 75 kg schwerer Patient scheidet über 8 Stunden weniger als 0,5 ml/kg/h Urin aus. Welches KDIGO-Stadium ergibt sich allein aus der Urinmenge?",
    "options": {
      "A": "Stadium 2, da bereits nach 8 Stunden die Grenze zur mittelschweren Form überschritten ist.",
      "B": "Stadium 3, da eine Oligurie bei Erwachsenen ab 6 Stunden als schwerste Form gilt.",
      "C": "Stadium 0, da die Urinmenge erst nach 24 Stunden beurteilt werden darf.",
      "D": "Stadium 1, da eine Ausscheidung unter 0,5 ml/kg/h über 6 bis 12 Stunden dafür genügt."
    },
    "answer": "D",
    "explanation": "Stadium 1 entspricht weniger als 0,5 ml/kg/h über 6 bis 12 Stunden, Stadium 2 weniger als 0,5 ml/kg/h über mindestens 12 Stunden, Stadium 3 weniger als 0,3 ml/kg/h über mindestens 24 Stunden oder eine Anurie von 12 Stunden.",
    "id": 334
  },
  {
    "domain": "ne_niere",
    "question": "Wie sind Oligurie und Anurie beim Erwachsenen üblicherweise definiert?",
    "options": {
      "A": "Oligurie unter 500 ml Urin pro Tag, Anurie unter 100 ml Urin pro Tag.",
      "B": "Oligurie unter 1500 ml Urin pro Tag, Anurie unter 500 ml Urin pro Tag.",
      "C": "Oligurie unter 800 ml Urin pro Tag, Anurie unter 300 ml Urin pro Tag.",
      "D": "Oligurie unter 200 ml Urin pro Tag, Anurie bei einer Menge von 0 ml pro Tag."
    },
    "answer": "A",
    "explanation": "Die gängigen Grenzen liegen bei unter 500 ml pro Tag für die Oligurie und unter 100 ml pro Tag für die Anurie. Größere Mengen gelten noch als normale oder nur leicht verminderte Ausscheidung.",
    "id": 335
  },
  {
    "domain": "ne_niere",
    "question": "Bei einem Patienten mit Durchfall und Erbrechen liegt ein akutes Nierenversagen vor. Welcher Laborbefund spricht am ehesten für eine prärenale Ursache?",
    "options": {
      "A": "Fraktionelle Natriumexkretion über 2 Prozent bei niedriger Urinosmolalität.",
      "B": "Fraktionelle Natriumexkretion unter 1 Prozent bei hoher Urinosmolalität.",
      "C": "Braune granulierte Zylinder im Sediment bei isoosmolarem Urin.",
      "D": "Erythrozytenzylinder und eine ausgeprägte Proteinurie im Urinstatus."
    },
    "answer": "B",
    "explanation": "Bei Volumenmangel hält die Niere Natrium und Wasser zurück: niedrige Natriumausscheidung, konzentrierter Urin. Eine erhöhte Natriumexkretion und granulierte Zylinder sprechen für eine tubuläre Schädigung, Erythrozytenzylinder für eine Glomerulonephritis.",
    "id": 336
  },
  {
    "domain": "ne_niere",
    "question": "Nach einer längeren Hypotonie zeigt das Urinsediment eines Patienten braune, granulierte Zylinder und die fraktionelle Natriumexkretion beträgt 3 Prozent. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Prärenale Azotämie durch reinen Volumenmangel ohne Gewebeschaden.",
      "B": "Rasch progrediente Glomerulonephritis mit Erythrozytenzylindern und Proteinurie.",
      "C": "Akute tubuläre Nekrose als renale Form des akuten Nierenversagens.",
      "D": "Postrenale Obstruktion durch eine Prostatavergrößerung mit Harnverhalt."
    },
    "answer": "C",
    "explanation": "Granulierte Zylinder und eine Natriumexkretion über 2 Prozent weisen auf einen Untergang tubulärer Zellen hin. Beim prärenalen Versagen bleibt die Tubulusfunktion erhalten und das Sediment ist unauffällig.",
    "id": 337
  },
  {
    "domain": "ne_niere",
    "question": "Welcher Parameter hilft im Labor, ein prärenales von einem intrinsisch renalen Nierenversagen abzugrenzen?",
    "options": {
      "A": "Ein erniedrigter Quotient aus Harnstoff und Kreatinin bei isoosmolarem Urin.",
      "B": "Ein deutlich erhöhter Urin-pH-Wert bei normaler Natriumausscheidung.",
      "C": "Eine erhöhte Leukozytenzahl im Blutbild bei normalem Urinstatus.",
      "D": "Ein erhöhter Quotient aus Harnstoff und Kreatinin im Serum bei hoher Urinosmolalität."
    },
    "answer": "D",
    "explanation": "Bei Volumenmangel wird vermehrt Harnstoff rückresorbiert, daher steigt der Harnstoff stärker als das Kreatinin, und der Urin ist konzentriert. Ein Hinweis auf Tubulusschäden wäre isoosmolarer Urin.",
    "id": 338
  },
  {
    "domain": "ne_niere",
    "question": "Eine 79-jährige Patientin hat seit zwei Tagen kaum Urin ausgeschieden, das Kreatinin steigt. Welche apparative Untersuchung gehört als erstes in die Diagnostik?",
    "options": {
      "A": "Sonografie von Nieren und Harnblase zum Ausschluss eines Harnstaus.",
      "B": "Computertomografie des Abdomens mit intravenösem Kontrastmittel.",
      "C": "Szintigrafie der Nieren mit Bestimmung der seitengetrennten Funktion.",
      "D": "Nierenbiopsie zur Klärung einer möglichen Glomerulonephritis."
    },
    "answer": "A",
    "explanation": "Die Sonografie ist schnell, ohne Strahlung und ohne Nephrotoxizität verfügbar und zeigt Harnstau, Nierengröße und Parenchymbreite. Kontrastmittel würden die Niere zusätzlich belasten, die Biopsie folgt erst bei unklarer Genese.",
    "id": 339
  },
  {
    "domain": "ne_niere",
    "question": "Ein 72-jähriger Mann hat einen Harnverhalt mit beidseitiger Hydronephrose im Ultraschall und ein Kreatinin von 4,5 mg/dl. Welche Sofortmaßnahme ist angezeigt?",
    "options": {
      "A": "Beginn einer Hämodialyse noch vor der Harnableitung.",
      "B": "Gabe von Furosemid hoch dosiert zur Steigerung der Urinmenge.",
      "C": "Anlage eines transurethralen Blasenkatheters zur Entlastung des Harntrakts.",
      "D": "Flüssigkeitsrestriktion und Kontrolle des Kreatinins in 48 Stunden."
    },
    "answer": "C",
    "explanation": "Bei postrenaler Ursache wird der Abfluss wiederhergestellt. Meist ist ein Katheter die schnellste Lösung. Nach Entlastung kann eine vorübergehende Polyurie auftreten, die Flüssigkeitsbilanz muss daher beobachtet werden.",
    "id": 340
  },
  {
    "domain": "ne_niere",
    "question": "Ein Patient mit Niereninsuffizienz hat ein Kalium von 7,8 mmol/l mit breiten QRS-Komplexen, trotz Calcium, Insulin-Glukose und Salbutamol bleibt der Wert hoch. Was ist das nächste Vorgehen?",
    "options": {
      "A": "Weitere Gabe von Kaliumbindern und Kontrolle am Folgetag, da die Therapie meist erst nach Stunden greift.",
      "B": "Absetzen aller Medikamente und abwartende Beobachtung auf der Normalstation.",
      "C": "Indikation zur notfallmäßigen Nierenersatztherapie bei therapierefraktärer Hyperkaliämie.",
      "D": "Gabe von Kaliumchlorid-Lösung zur Stabilisierung der Muskelzellen."
    },
    "answer": "C",
    "explanation": "Eine refraktäre Hyperkaliämie mit EKG-Veränderungen ist eine der klassischen Dialyseindikationen. Weitere sind therapieresistente Azidose, Überwässerung, Urämiezeichen und dialysable Vergiftungen.",
    "id": 341
  },
  {
    "domain": "ne_niere",
    "question": "Welche Situation ist eine klassische Indikation zur Dialyse bei akutem Nierenversagen?",
    "options": {
      "A": "Urämische Perikarditis oder urämische Enzephalopathie.",
      "B": "Ein isolierter Kreatininwert von 4 mg/dl ohne Symptome.",
      "C": "Eine leichte Hyponatriämie von 132 mmol/l ohne neurologische Zeichen.",
      "D": "Ein Harnstoffwert von 80 mg/dl bei gutem Allgemeinzustand."
    },
    "answer": "A",
    "explanation": "Komplikationen wie Perikarditis, Enzephalopathie, Blutungsneigung oder Überwässerung begründen die Dialyse. Ein Laborwert allein ohne Komplikation ist keine Indikation.",
    "id": 342
  },
  {
    "domain": "ne_niere",
    "question": "Wofür steht das Merkwort AEIOU im Zusammenhang mit der Dialyse?",
    "options": {
      "A": "Es nennt die Gründe: Azidose, Elektrolyte, Intoxikation, Überwässerung und Urämie.",
      "B": "Es nennt die Gründe: Anämie, Ernährung, Infektion, Oligurie und Ureterstein.",
      "C": "Es nennt die Gründe: Albuminurie, Embolie, Ischämie, Obstruktion und Untertemperatur.",
      "D": "Es nennt die Reihenfolge: Anamnese, Erstuntersuchung, Infusion, Overload und Ultraschall."
    },
    "answer": "A",
    "explanation": "Das Merkwort fasst die Notfallindikationen zusammen: refraktäre Azidose, refraktäre Elektrolytstörung (vor allem Kalium), dialysable Intoxikation, Volumenüberlastung und urämische Komplikationen.",
    "id": 343
  },
  {
    "domain": "ne_niere",
    "question": "Ab wann spricht man von einer chronischen Nierenkrankheit?",
    "options": {
      "A": "Wenn das Kreatinin an zwei aufeinanderfolgenden Tagen erhöht ist.",
      "B": "Wenn die Nierenfunktion innerhalb von sieben Tagen um die Hälfte sinkt.",
      "C": "Wenn der Patient dialysepflichtig geworden ist und Urin kaum noch ausscheidet.",
      "D": "Wenn die GFR oder andere Nierenschäden länger als drei Monate bestehen."
    },
    "answer": "D",
    "explanation": "Die Definition verlangt eine Dauer über drei Monate, also eine Abgrenzung vom akuten Geschehen. Dialysepflicht ist keine Voraussetzung, sondern ein spätes Stadium.",
    "id": 344
  },
  {
    "domain": "ne_niere",
    "question": "Ein Patient hat eine eGFR von 38 ml/min/1,73 m². In welches GFR-Stadium der chronischen Nierenkrankheit gehört er?",
    "options": {
      "A": "G3a, da die eGFR zwischen 30 und 59 liegt.",
      "B": "G4, da die eGFR bereits unter 45 liegt.",
      "C": "G3b, da die eGFR zwischen 30 und 44 liegt.",
      "D": "G2, da die Funktion noch über 30 liegt."
    },
    "answer": "C",
    "explanation": "G3a umfasst 45 bis 59, G3b 30 bis 44, G4 15 bis 29 und G5 unter 15 ml/min/1,73 m². Daher gehört 38 in G3b.",
    "id": 345
  },
  {
    "domain": "ne_niere",
    "question": "Eine eGFR von 22 ml/min/1,73 m² entspricht welchem Stadium?",
    "options": {
      "A": "G3b, eine mittelgradig bis hochgradig verminderte Funktion.",
      "B": "G4, eine hochgradig eingeschränkte Nierenfunktion.",
      "C": "G5, das terminale Nierenversagen.",
      "D": "G2, eine leicht eingeschränkte Funktion."
    },
    "answer": "B",
    "explanation": "G4 reicht von 15 bis 29 ml/min/1,73 m². G5 beginnt unter 15, G3b endet bei 30.",
    "id": 346
  },
  {
    "domain": "ne_niere",
    "question": "Welche Albuminurie-Kategorie liegt bei einem Albumin-Kreatinin-Quotienten von 120 mg/g vor?",
    "options": {
      "A": "A1, da ein Wert unter 300 mg/g als normal bis leicht erhöht gilt.",
      "B": "A2, also eine mäßig erhöhte Albuminausscheidung von 30 bis 300 mg/g.",
      "C": "A3, da bereits über 100 mg/g eine schwer erhöhte Ausscheidung vorliegt.",
      "D": "A4, da die Einteilung vier Kategorien mit steigender Eiweißmenge kennt."
    },
    "answer": "B",
    "explanation": "A1 ist unter 30 mg/g, A2 30 bis 300 mg/g, A3 über 300 mg/g. Es gibt nur drei Albuminurie-Kategorien.",
    "id": 347
  },
  {
    "domain": "ne_niere",
    "question": "Ein Patient mit eGFR 45 soll eine Kontrastmittel-CT erhalten. Welche Prophylaxe senkt das Risiko einer kontrastmittelinduzierten Nephropathie am besten?",
    "options": {
      "A": "Hydratation mit isotoner Kochsalzlösung und Absetzen nierenschädigender Begleitmedikation.",
      "B": "Gabe von Furosemid zur Steigerung der Urinausscheidung vor und nach der Untersuchung, damit das Kontrastmittel schnell ausgeschieden wird.",
      "C": "Trinkverbot am Vortag, damit das Kontrastmittel konzentrierter wirkt.",
      "D": "Gabe von Gentamicin, um mögliche Harnwegsinfekte vorzubeugen."
    },
    "answer": "A",
    "explanation": "Eine ausreichende intravaskuläre Füllung mit isotoner Lösung ist die am besten belegte Prophylaxe. Zusätzlich werden NSAR und andere Nephrotoxika pausiert. Diuretika können das Risiko steigern.",
    "id": 348
  },
  {
    "domain": "ne_niere",
    "question": "Eine Patientin mit Diabetes nimmt Metformin. Bei akuter Verschlechterung beträgt die eGFR 25 ml/min. Es ist eine Kontrastmittel-CT geplant. Wie wird mit Metformin verfahren?",
    "options": {
      "A": "Metformin wird verdoppelt, damit der Blutzucker unter dem Stress stabil bleibt.",
      "B": "Metformin wird unverändert weitergegeben, da Kontrastmittel den Metformin-Stoffwechsel nicht beeinflusst und der Blutzucker stabil bleiben soll.",
      "C": "Metformin wird pausiert und frühestens nach 48 Stunden bei ausreichender, stabiler Nierenfunktion fortgesetzt.",
      "D": "Metformin wird abgesetzt und durch ein Sulfonylharnstoffpräparat ersetzt."
    },
    "answer": "C",
    "explanation": "Bei eGFR unter 30 oder akutem Nierenversagen wird Metformin wegen des Risikos einer Laktatazidose pausiert. Es wird frühestens nach 48 Stunden und nur bei wieder ausreichender, stabiler Nierenfunktion neu angesetzt.",
    "id": 349
  },
  {
    "domain": "ne_niere",
    "question": "Wann nach intravaskulärer Kontrastmittelgabe steigt das Kreatinin bei einer kontrastmittelinduzierten Nephropathie typischerweise an?",
    "options": {
      "A": "Innerhalb von 30 Minuten mit Gipfel nach etwa zwei Stunden, danach rasche Normalisierung.",
      "B": "Innerhalb von 24 bis 48 Stunden mit Gipfel nach etwa drei bis fünf Tagen.",
      "C": "Erst nach zwei bis drei Wochen mit Gipfel nach einem Monat.",
      "D": "Innerhalb von 6 Stunden mit Gipfel am Ende der ersten Woche."
    },
    "answer": "B",
    "explanation": "Das Kreatinin steigt meist nach 24 bis 48 Stunden und erreicht den Höchstwert nach drei bis fünf Tagen. Deshalb wird eine Kontrolle nach 48 bis 72 Stunden empfohlen.",
    "id": 350
  },
  {
    "domain": "ne_niere",
    "question": "Welche Medikamentengruppe ist für ihre dosisabhängige tubuläre Nephrotoxizität bekannt und erfordert Spiegelkontrollen?",
    "options": {
      "A": "Makrolid-Antibiotika wie Azithromycin.",
      "B": "Betablocker wie Metoprolol.",
      "C": "Protonenpumpenhemmer wie Pantoprazol in Standarddosis.",
      "D": "Aminoglykosid-Antibiotika wie Gentamicin."
    },
    "answer": "D",
    "explanation": "Aminoglykoside reichern sich im proximalen Tubulus an und schädigen ihn, die Gabe wird nach Spiegeln und Nierenfunktion gesteuert. Betablocker und Makrolide sind nicht typisch tubulotoxisch.",
    "id": 351
  },
  {
    "domain": "ne_niere",
    "question": "Was versteht man unter der Kombination 'Triple Whammy' in der Nephrologie?",
    "options": {
      "A": "Gleichzeitige Gabe von Metformin, Insulin und einem Sulfonylharnstoff mit hohem Risiko für schwere Unterzuckerungen bei Älteren.",
      "B": "Dreifache Antikoagulation aus Acetylsalicylsäure, Clopidogrel und Heparin mit erhöhtem Blutungsrisiko.",
      "C": "Kombination aus Aminoglykosid, Makrolid und Betalaktam mit Risiko für Hörschäden und Gleichgewichtsstörungen.",
      "D": "ACE-Hemmer oder Sartan, Diuretikum und NSAR gleichzeitig, mit erhöhtem Risiko für akutes Nierenversagen."
    },
    "answer": "D",
    "explanation": "NSAR verengen die afferente Arteriole, ACE-Hemmer weiten die efferente, das Diuretikum senkt das Volumen. Zusammen sinkt der Filtrationsdruck deutlich. Das Bild ist besonders bei Älteren mit Durchfall gefährlich.",
    "id": 352
  },
  {
    "domain": "ne_niere",
    "question": "Nach Beginn eines ACE-Hemmers steigt bei einem Patienten mit beidseitiger Nierenarterienstenose das Kreatinin um 50 Prozent. Wie erklärt man das?",
    "options": {
      "A": "Der ACE-Hemmer ist direkt tubulotoxisch und zerstört die Tubuluszellen.",
      "B": "Der ACE-Hemmer erhöht den Blutdruck und überdehnt die Glomeruli.",
      "C": "Der ACE-Hemmer löst eine allergische interstitielle Nephritis aus.",
      "D": "Der Filtrationsdruck fällt, weil die efferente Arteriole nicht mehr verengt wird."
    },
    "answer": "D",
    "explanation": "Bei Nierenarterienstenose hält Angiotensin II den Filtrationsdruck über die efferente Konstriktion aufrecht. Der Hemmer hebt dies auf. Ein Anstieg bis 30 Prozent gilt als tolerabel, darüber wird abgesetzt.",
    "id": 353
  },
  {
    "domain": "ne_niere",
    "question": "Eine Patientin mit eGFR 25 benötigt eine Thromboseprophylaxe mit Enoxaparin. Was ist sinnvoll?",
    "options": {
      "A": "Dosisreduktion oder Wechsel auf unfraktioniertes Heparin wegen renaler Elimination.",
      "B": "Dosiserhöhung, da bei Niereninsuffizienz die Wirkung nachlässt.",
      "C": "Unveränderte Standarddosis, da Enoxaparin hepatisch eliminiert wird.",
      "D": "Verzicht auf die Prophylaxe, da Heparine bei Nierenschwäche verboten sind."
    },
    "answer": "A",
    "explanation": "Enoxaparin wird überwiegend renal ausgeschieden und kumuliert bei eingeschränkter Funktion. Dann wird die Dosis reduziert oder unfraktioniertes Heparin gewählt, das nicht renal eliminiert wird.",
    "id": 354
  },
  {
    "domain": "ne_niere",
    "question": "Warum ist Dabigatran bei einer Kreatinin-Clearance von 25 ml/min problematisch?",
    "options": {
      "A": "Es wird zu rund 80 Prozent renal eliminiert und würde kumulieren.",
      "B": "Es wird in der Leber zu einem toxischen Metaboliten umgewandelt.",
      "C": "Es verliert bei Niereninsuffizienz seine antikoagulatorische Wirkung.",
      "D": "Es bindet im Blut an Albumin und fällt bei Proteinurie aus."
    },
    "answer": "A",
    "explanation": "Dabigatran wird überwiegend über die Niere ausgeschieden. Bei einer Clearance unter 30 ml/min ist es kontraindiziert. Bei Niereninsuffizienz drohen Überdosierung und Blutungen.",
    "id": 355
  },
  {
    "domain": "ne_niere",
    "question": "Welche Größen gehen in die Cockcroft-Gault-Formel zur Abschätzung der Kreatinin-Clearance ein?",
    "options": {
      "A": "Alter, Körpergröße, Blutdruck und Harnstoff.",
      "B": "Körpergewicht, Albuminurie, Hämoglobin und Kalium.",
      "C": "Serumkreatinin, Cystatin C, Natrium und Urinvolumen.",
      "D": "Alter, Körpergewicht, Geschlecht und Serumkreatinin."
    },
    "answer": "D",
    "explanation": "Die Formel nutzt Alter, Gewicht, Geschlecht und Serumkreatinin. Sie wird in der Arzneimitteldosierung häufig verwendet, auch wenn die eGFR nach CKD-EPI daneben steht.",
    "id": 356
  },
  {
    "domain": "ne_niere",
    "question": "Warum kann eine bereits deutlich eingeschränkte GFR bei normalem Serumkreatinin vorliegen?",
    "options": {
      "A": "Das Kreatinin wird bei Niereninsuffizienz vermehrt in der Leber abgebaut.",
      "B": "Das Kreatinin wird durch Dialyse in der Praxis nicht gemessen.",
      "C": "Das Kreatinin steigt erst an, wenn die GFR etwa um die Hälfte gesunken ist.",
      "D": "Die GFR schwankt täglich um das Zehnfache, das Kreatinin bleibt gleich."
    },
    "answer": "C",
    "explanation": "Das Serumkreatinin ist ein später Marker, weil die verbleibenden Nephrone zunächst kompensieren. Bei geringer Muskelmasse bleibt es zusätzlich niedrig. Dann können Cystatin C oder die Clearance helfen.",
    "id": 357
  },
  {
    "domain": "ne_niere",
    "question": "Welche Befundkonstellation definiert das nephrotische Syndrom?",
    "options": {
      "A": "Mikrohämaturie mit Erythrozytenzylindern, Hypertonie und leichter Proteinurie.",
      "B": "Proteinurie über 3,5 g pro Tag, Hypalbuminämie, Ödeme und Hyperlipidämie.",
      "C": "Leukozyturie, Fieber, Flankenschmerz und positive Urinkultur.",
      "D": "Polyurie, Hypernatriämie und niedrige Urinosmolalität ohne Proteinurie."
    },
    "answer": "B",
    "explanation": "Beim nephrotischen Syndrom gehen große Eiweißmengen über die Glomeruli verloren. Das senkt das Albumin, es entstehen Ödeme und die Leber bildet vermehrt Lipoproteine.",
    "id": 358
  },
  {
    "domain": "ne_niere",
    "question": "Welche Komplikation droht Patienten mit ausgeprägtem nephrotischem Syndrom besonders?",
    "options": {
      "A": "Hyperkalzämie durch gesteigerte Aufnahme von Vitamin D über den Darm bei gleichzeitiger Eiweißarmut.",
      "B": "Thrombosen, etwa eine Nierenvenenthrombose, durch Verlust von Gerinnungshemmern im Urin.",
      "C": "Lungenfibrose durch Ablagerung von Eiweiß im Interstitium der Lunge bei chronischer Ödembildung.",
      "D": "Akute Pankreatitis durch eine ausgeprägte Hypertriglyzeridämie infolge der Hyperlipidämie."
    },
    "answer": "B",
    "explanation": "Mit dem Urin gehen Antithrombin und andere Gerinnungshemmer verloren, gleichzeitig steigen prokoagulatorische Faktoren. Das Thromboserisiko ist erhöht.",
    "id": 359
  },
  {
    "domain": "ne_niere",
    "question": "Im Urin einer Patientin finden sich dysmorphe Erythrozyten und Erythrozytenzylinder. Welches Syndrom liegt vor?",
    "options": {
      "A": "Ein nephrotisches Syndrom mit hochgradiger Albuminurie.",
      "B": "Eine prärenale Azotämie bei Volumenmangel.",
      "C": "Ein Harnwegsinfekt mit aufsteigender Pyelonephritis.",
      "D": "Ein nephritisches Syndrom mit glomerulärer Blutung."
    },
    "answer": "D",
    "explanation": "Dysmorphe Erythrozyten und Erythrozytenzylinder zeigen eine glomeruläre Blutung und damit ein nephritisches Syndrom. Eine Pyelonephritis macht Leukozytenzylinder, die Azotämie ein bland erscheinendes Sediment.",
    "id": 360
  },
  {
    "domain": "ne_niere",
    "question": "Ein 8-jähriges Kind hat zwei Wochen nach einer Streptokokken-Angina dunklen Urin, Ödeme um die Augen und Hypertonie. Welcher Laborbefund passt am besten zur Poststreptokokken-Glomerulonephritis?",
    "options": {
      "A": "Erhöhtes C3 im Serum bei normalem Antistreptolysin-Titer.",
      "B": "Stark erhöhte Leukozytenzahl im Urin mit positiver Urinkultur.",
      "C": "Eine Proteinurie über 10 g pro Tag bei normalem Blutbild.",
      "D": "Erniedrigtes C3 im Serum bei erhöhtem Antistreptolysin-Titer."
    },
    "answer": "D",
    "explanation": "Die Erkrankung tritt ein bis drei Wochen nach dem Infekt auf, das Komplement C3 ist vermindert und der ASL-Titer erhöht. Sie heilt bei Kindern meist spontan aus.",
    "id": 361
  },
  {
    "domain": "ne_niere",
    "question": "Welche Maßnahme verlangsamt bei einem Patienten mit diabetischer Nephropathie und Albuminurie das Fortschreiten am besten?",
    "options": {
      "A": "Regelmäßige Gabe eines NSAR gegen Schmerzen und Entzündung.",
      "B": "Eine eiweißreiche Ernährung zur Stärkung der Muskulatur.",
      "C": "Absetzen aller Blutdruckmedikamente, um die Durchblutung zu erhöhen.",
      "D": "Gabe eines ACE-Hemmers oder Sartans in Kombination mit einem SGLT2-Hemmer."
    },
    "answer": "D",
    "explanation": "RAAS-Blockade senkt den intraglomerulären Druck und die Albuminurie, SGLT2-Hemmer verlangsamen den Funktionsverlust zusätzlich. NSAR und hohe Eiweißzufuhr belasten die Niere.",
    "id": 362
  },
  {
    "domain": "ne_niere",
    "question": "Welcher Befund ist oft das früheste Zeichen einer diabetischen Nephropathie?",
    "options": {
      "A": "Eine Mikroalbuminurie, die in wiederholten Messungen nachweisbar ist.",
      "B": "Ein Kreatininanstieg über 3 mg/dl mit beginnender Urämie und Perikarditis.",
      "C": "Eine Makrohämaturie mit kolikartigen Flankenschmerzen und Fieber.",
      "D": "Ein ausgeprägtes Lungenödem mit Orthopnoe durch Überwässerung der Patienten."
    },
    "answer": "A",
    "explanation": "Zu Beginn zeigt sich eine leicht erhöhte Albuminausscheidung, lange bevor das Kreatinin steigt. Deshalb wird bei Diabetes jährlich der Albumin-Kreatinin-Quotient bestimmt.",
    "id": 363
  },
  {
    "domain": "ne_niere",
    "question": "Ein Patient mit chronischer Nierenkrankheit hat ein Hämoglobin von 8,5 g/dl, Eisenwerte sind normal. Was ist die wahrscheinlichste Ursache?",
    "options": {
      "A": "Verminderte Erythropoetinbildung in der geschädigten Niere.",
      "B": "Vitamin-B12-Mangel durch Magenatrophie.",
      "C": "Hämolyse durch Mangel an Glukose-6-Phosphat-Dehydrogenase.",
      "D": "Eine Thalassämie mit Targetzellen im Blutbild."
    },
    "answer": "A",
    "explanation": "Bei fortgeschrittener Niereninsuffizienz fehlt Erythropoetin, die Anämie ist normochrom und normozytär. Nach Eisenausgleich werden Erythropoese-stimulierende Substanzen eingesetzt.",
    "id": 364
  },
  {
    "domain": "ne_niere",
    "question": "Welche Laborveränderungen gehören typischerweise zur CKD-MBD, der Mineral- und Knochenstörung bei chronischer Nierenkrankheit?",
    "options": {
      "A": "Hypophosphatämie, Hyperkalzämie und supprimiertes Parathormon.",
      "B": "Hypokaliämie, Hypernatriämie und erhöhtes Calcitonin.",
      "C": "Hypermagnesiämie, Hypokaliämie und erniedrigtes Vitamin B12.",
      "D": "Hyperphosphatämie, Hypokalzämie und sekundärer Hyperparathyreoidismus."
    },
    "answer": "D",
    "explanation": "Die Niere scheidet weniger Phosphat aus und bildet weniger aktives Vitamin D. Calcium sinkt, Parathormon steigt kompensatorisch, und der Knochen wird umgebaut.",
    "id": 365
  },
  {
    "domain": "ne_niere",
    "question": "Wann sollen Phosphatbinder wie Sevelamer am sinnvollsten eingenommen werden?",
    "options": {
      "A": "Nüchtern am frühen Morgen, damit sie schnell resorbiert werden.",
      "B": "Vor dem Zubettgehen, damit sie über Nacht wirken.",
      "C": "Zu den Mahlzeiten, damit sie das Phosphat im Darm binden.",
      "D": "Eine Stunde nach der Dialyse zur Korrektur der Phosphatwerte."
    },
    "answer": "C",
    "explanation": "Binder wirken im Darmlumen und müssen gleichzeitig mit phosphathaltiger Nahrung vorliegen, sonst fehlt ihnen das Substrat.",
    "id": 366
  },
  {
    "domain": "ne_niere",
    "question": "Ein Patient mit Hyperkaliämie 6,9 mmol/l zeigt hohe T-Wellen und verbreiterten QRS-Komplex. Was geschieht zuerst?",
    "options": {
      "A": "Gabe von Kaliumbindern als einmalige Dosis und Verlaufskontrolle am Folgetag, ohne weitere Therapie.",
      "B": "Intravenöses Calciumgluconat zur Stabilisierung der Herzmembran unter Monitorüberwachung.",
      "C": "Infusion von Natriumchlorid 0,9 Prozent als Bolus ohne Monitor.",
      "D": "Gabe von Digitalis zur Stabilisierung des Rhythmus."
    },
    "answer": "B",
    "explanation": "Calcium wirkt innerhalb von Minuten membranstabilisierend, senkt das Kalium aber nicht. Danach folgen Insulin mit Glukose, Salbutamol und die Elimination des Kaliums.",
    "id": 367
  },
  {
    "domain": "ne_niere",
    "question": "Ein Bauarbeiter wird nach stundenlanger Verschüttung mit dunkelbraunem Urin aufgenommen, Urinstreifen stark positiv auf Blut, im Sediment kaum Erythrozyten. Welche Diagnose liegt nahe?",
    "options": {
      "A": "Akute Glomerulonephritis mit Erythrozytenzylindern und dysmorphen Erythrozyten im Sediment.",
      "B": "Nephrolithiasis mit obstruktiver Hämaturie.",
      "C": "Rhabdomyolyse mit Myoglobinurie und drohendem akutem Nierenversagen.",
      "D": "Chronische Pyelonephritis mit Papillennekrose."
    },
    "answer": "C",
    "explanation": "Der Urinstreifen reagiert auch auf Myoglobin, im Sediment fehlen aber Erythrozyten. Die CK ist stark erhöht. Therapie ist eine großzügige Volumengabe zur Ausschwemmung des Myoglobins.",
    "id": 368
  },
  {
    "domain": "ne_niere",
    "question": "Ein Patient mit Leberzirrhose und Aszites entwickelt unter Diuretika ein Kreatinin von 3,0 mg/dl, das Sediment ist unauffällig. Welche Therapie ist bei hepatorenalem Syndrom etabliert?",
    "options": {
      "A": "Hoch dosierte Schleifendiuretika zur Entwässerung.",
      "B": "Terlipressin in Kombination mit Albumin.",
      "C": "NSAR zur Senkung des portalen Drucks.",
      "D": "Aminoglykoside zur Therapie einer spontan bakteriellen Peritonitis."
    },
    "answer": "B",
    "explanation": "Beim hepatorenalen Syndrom ist die Nierendurchblutung durch Vasodilatation im Splanchnikusgebiet gestört. Terlipressin mit Albumin hebt den arteriellen Druck an. Diuretika und Nephrotoxika werden pausiert.",
    "id": 369
  },
  {
    "domain": "ne_niere",
    "question": "Ein Kind hat nach blutigem Durchfall mit EHEC Anämie, Thrombozytopenie und Nierenversagen. Welcher Befund stützt ein hämolytisch-urämisches Syndrom?",
    "options": {
      "A": "Fragmentozyten im Blutausstrich bei erhöhter LDH.",
      "B": "Erythrozytose mit erhöhtem Hämatokrit.",
      "C": "Hohe Leukozytenzahl mit Linksverschiebung bei normalen Thrombozyten.",
      "D": "Normaler Haptoglobinspiegel bei isoliertem Eisenmangel."
    },
    "answer": "A",
    "explanation": "Die Trias aus mikroangiopathischer hämolytischer Anämie, Thrombozytopenie und Niereninsuffizienz wird durch Fragmentozyten, erhöhte LDH und niedriges Haptoglobin belegt.",
    "id": 370
  },
  {
    "domain": "ne_niere",
    "question": "Ein Patient entwickelt unter Therapie mit Pantoprazol und Penicillin Fieber, Exanthem und einen Kreatininanstieg, im Urin Leukozyten und Eosinophile. Was ist die wahrscheinlichste Ursache?",
    "options": {
      "A": "Poststreptokokken-Glomerulonephritis mit erniedrigtem C3 nach einem Racheninfekt der Vorwochen.",
      "B": "Prostatahyperplasie mit Harnstau, der sich im Ultraschall als beidseitige Hydronephrose zeigt.",
      "C": "Nierenarterienstenose mit Reninüberproduktion und Blutdruckanstieg nach Beginn eines Antihypertensivums.",
      "D": "Akute interstitielle Nephritis als allergische Reaktion auf ein Medikament."
    },
    "answer": "D",
    "explanation": "Fieber, Exanthem, Eosinophilie und sterile Leukozyturie sind typisch für eine immunallergische interstitielle Nephritis. Das auslösende Medikament wird abgesetzt, bei Bedarf kommen Steroide dazu.",
    "id": 371
  },
  {
    "domain": "ne_niere",
    "question": "Ein Patient mit Dialysefistel am linken Unterarm kommt in die Notaufnahme. Was gilt für diesen Arm?",
    "options": {
      "A": "Dieser Arm wird bevorzugt für Blutentnahmen genutzt, weil die Venen gut gefüllt sind.",
      "B": "Keine Blutdruckmessung und keine Blutentnahme oder Infusion an diesem Arm.",
      "C": "Der Arm wird mit einer Staubinde fest abgebunden, um die Fistel offen zu halten.",
      "D": "Der Arm wird nach der Untersuchung für 24 Stunden ruhiggestellt und verbunden."
    },
    "answer": "B",
    "explanation": "Punktion und Kompression gefährden den Shunt und können ihn verschließen. Das typische Schwirren der Fistel wird täglich geprüft.",
    "id": 372
  },
  {
    "domain": "ne_niere",
    "question": "Ein Patient unter Peritonealdialyse hat Bauchschmerzen und trübes Dialysat. Welcher Befund bestätigt eine Peritonitis?",
    "options": {
      "A": "Weniger als 10 Leukozyten pro Mikroliter im Dialysat bei klarer Flüssigkeit.",
      "B": "Ein Kreatinin im Dialysat von unter 1 mg/dl.",
      "C": "Ein positiver Urinstreifen auf Nitrit im Urin des Patienten.",
      "D": "Mehr als 100 Leukozyten pro Mikroliter im Dialysat, davon über 50 Prozent Neutrophile."
    },
    "answer": "D",
    "explanation": "Trübes Effluat, Bauchschmerz und mehr als 100 Leukozyten pro Mikroliter mit überwiegend Neutrophilen sichern die Diagnose. Danach folgen Kulturen und eine intraperitoneale Antibiotikatherapie.",
    "id": 373
  },
  {
    "domain": "ne_niere",
    "question": "Eine 40-jährige Frau hat beidseits große Nierenzysten, ihr Vater erhielt mit 55 Jahren eine Dialyse. Welche Zusatzerkrankung muss bedacht werden?",
    "options": {
      "A": "Medulläres Schilddrüsenkarzinom mit Phäochromozytom bei familiärer Häufung endokriner Tumoren.",
      "B": "Intrakranielle Aneurysmen, daher Screening bei positiver Familienanamnese.",
      "C": "Lungenfibrose mit restriktiver Ventilationsstörung und Trommelschlägelfingern.",
      "D": "Chronische Pankreatitis mit Verkalkungen und Steatorrhö im Verlauf."
    },
    "answer": "B",
    "explanation": "Die autosomal-dominante polyzystische Nierenerkrankung ist mit Hirnbasisaneurysmen, Leberzysten und Hypertonie verbunden. Bei familiärer Häufung von Aneurysmen wird gezielt gesucht.",
    "id": 374
  },
  {
    "domain": "ne_niere",
    "question": "Welche Ernährungsempfehlung gilt für einen Patienten mit Hyperkaliämie unter ACE-Hemmer und eGFR 28?",
    "options": {
      "A": "Kaliumreiche Lebensmittel wie Bananen, Trockenobst und Kartoffeln reduzieren.",
      "B": "Zusätzlich Kaliumpräparate einnehmen, um die Muskelfunktion zu schützen.",
      "C": "Viel Kochsalzersatz auf Kaliumbasis verwenden.",
      "D": "Die Flüssigkeitszufuhr auf 5 Liter pro Tag steigern."
    },
    "answer": "A",
    "explanation": "Bei verminderter Ausscheidung sammelt sich Kalium an, ACE-Hemmer verstärken den Effekt. Salzersatzmittel enthalten oft Kaliumchlorid und sind ungeeignet.",
    "id": 375
  },
  {
    "domain": "ne_niere",
    "question": "Welche Symptome zählen zur Urämie bei fortgeschrittener Niereninsuffizienz?",
    "options": {
      "A": "Hautrötung, Tachykardie, Gewichtszunahme und Haarausfall durch eine begleitende Schilddrüsenüberfunktion.",
      "B": "Hustenreiz, Heiserkeit, Schluckstörung und Nachtschweiß mit Gewichtsverlust über Monate.",
      "C": "Gelenkschwellungen, Sehstörungen, Durchfall und Muskelkater nach körperlicher Belastung.",
      "D": "Pruritus, Übelkeit, Enzephalopathie, Perikarditis und gestörte Thrombozytenfunktion."
    },
    "answer": "D",
    "explanation": "Urämische Toxine wirken auf Haut, Magen-Darm-Trakt, Gehirn, Herzbeutel und Blutplättchen. Die Folge sind Juckreiz, Übelkeit, Verwirrtheit, Reibegeräusche und Blutungsneigung.",
    "id": 376
  },
  {
    "domain": "ne_niere",
    "question": "Ein nierentransplantierter Patient unter Tacrolimus zeigt ein steigendes Kreatinin. Was ist als Ursache zu bedenken?",
    "options": {
      "A": "Ein Vitamin-D-Mangel mit sekundärer Schädigung der Nierenkörperchen durch Kalziumablagerung.",
      "B": "Eine Tacrolimus-Nephrotoxizität, daher Spiegelbestimmung und Dosisanpassung.",
      "C": "Eine ausgeprägte Hypoglykämie unter der Kombination mit Kortikosteroiden.",
      "D": "Eine Eisenüberladung durch frühere Transfusionen mit Ablagerung im Nierenparenchym."
    },
    "answer": "B",
    "explanation": "Calcineurininhibitoren sind nephrotoxisch und haben ein enges therapeutisches Fenster, die Talspiegel werden kontrolliert. Eine Abstoßung gehört ebenfalls zur Differenzialdiagnose.",
    "id": 377
  },
  {
    "domain": "ne_niere",
    "question": "Ein 82-jähriger Patient hat nach drei Tagen Durchfall ein Kreatinin von 2,8 mg/dl, trockene Schleimhäute und Hypotonie. Wie lautet die Therapie der Wahl?",
    "options": {
      "A": "Flüssigkeitsrestriktion und Gabe von Furosemid zur Steigerung der Urinausscheidung innerhalb der ersten Stunden.",
      "B": "Volumengabe mit balancierter Kristalloidlösung und Pausieren nephrotoxischer Medikamente.",
      "C": "Sofortige Hämodialyse zur Entlastung der Niere, noch bevor das Volumendefizit ausgeglichen wird.",
      "D": "Gabe von Ibuprofen gegen die Bauchkrämpfe und Kontrolle des Kreatinins am Folgetag."
    },
    "answer": "B",
    "explanation": "Bei prärenaler Ursache wird die Perfusion durch Volumen wiederhergestellt. Schleifendiuretika würden das Defizit vergrößern, NSAR die Niere weiter belasten.",
    "id": 378
  },
  {
    "domain": "ne_niere",
    "question": "Ein Patient hat starke Koliken, im Ultraschall steht die einzige Niere gestaut, es besteht Anurie. Wie wird verfahren?",
    "options": {
      "A": "Mit Schmerzmitteln und Kontrolle in einer Woche, da Steine meist von selbst abgehen.",
      "B": "Mit Hämodialyse als alleinige Maßnahme.",
      "C": "Mit Flüssigkeitsrestriktion bis zum Abgang des Steins.",
      "D": "Als Notfall mit Harnableitung über Ureterschiene oder Nephrostomie."
    },
    "answer": "D",
    "explanation": "Ein Harnstau der Einzelniere mit Anurie bedroht die verbliebene Funktion. Die Drainage muss zeitnah erfolgen, der Stein wird später saniert.",
    "id": 379
  },
  {
    "domain": "ne_niere",
    "question": "Bei einem Kind mit nephrotischem Syndrom ohne Hämaturie und normalem Blutdruck wird eine Minimal-Change-Nephropathie vermutet. Welche Therapie ist zunächst üblich?",
    "options": {
      "A": "Glukokortikoide über mehrere Wochen.",
      "B": "Sofortige Nierenbiopsie mit Dialyse.",
      "C": "Antibiotika gegen Streptokokken über 10 Tage.",
      "D": "Hochdosierte Schleifendiuretika ohne weitere Therapie."
    },
    "answer": "A",
    "explanation": "Bei Kindern spricht die Minimal-Change-Erkrankung meist gut auf Steroide an, eine Biopsie ist erst bei untypischem Verlauf nötig.",
    "id": 380
  },
  {
    "domain": "ne_niere",
    "question": "Warum wird Cystatin C als Alternative zum Serumkreatinin bestimmt?",
    "options": {
      "A": "Es steigt bei akuter, nicht bei chronischer Niereninsuffizienz.",
      "B": "Es ist weitgehend unabhängig von Muskelmasse und Ernährung.",
      "C": "Es wird in der Leber gebildet.",
      "D": "Es fällt bei Dialyse auf Null ab und eignet sich daher zur Kontrolle."
    },
    "answer": "B",
    "explanation": "Cystatin C wird von allen kernhaltigen Zellen konstant gebildet und glomerulär filtriert. Bei sehr geringer oder hoher Muskelmasse liefert es oft ein genaueres Bild.",
    "id": 381
  },
  {
    "domain": "ne_niere",
    "question": "Ein Dialysepatient scheidet noch 500 ml Urin täglich aus. Wie hoch ist die empfohlene tägliche Trinkmenge etwa?",
    "options": {
      "A": "Etwa 3 Liter, um die Nieren zu spülen.",
      "B": "Etwa 250 ml, da kaum Flüssigkeit erlaubt ist.",
      "C": "Etwa 1 Liter, also Restdiurese plus etwa 500 ml.",
      "D": "Etwa 2 Liter plus die Menge des Dialysats."
    },
    "answer": "C",
    "explanation": "Als Faustregel gilt Restausscheidung plus 500 ml für die unmerklichen Verluste. Mehr Flüssigkeit führt zwischen den Dialysen zu Überwässerung.",
    "id": 382
  },
  {
    "domain": "ne_niere",
    "question": "Warum müssen Gabapentin oder Pregabalin bei Niereninsuffizienz dosisreduziert werden?",
    "options": {
      "A": "Sie werden zu toxischen Metaboliten umgebaut, die die Niere schädigen.",
      "B": "Sie werden renal eliminiert, bei Akkumulation drohen Sedierung und Verwirrtheit.",
      "C": "Sie verlieren bei Niereninsuffizienz ihre schmerzlindernde Wirkung.",
      "D": "Sie erhöhen das Kalium und lösen Herzrhythmusstörungen aus."
    },
    "answer": "B",
    "explanation": "Beide Substanzen werden unverändert über die Niere ausgeschieden. Eine verlängerte Halbwertszeit führt zu Schwindel, Somnolenz und Stürzen.",
    "id": 383
  },
  {
    "domain": "ne_niere",
    "question": "Unter Vancomycin steigt das Kreatinin eines Patienten an. Welche Kontrolle ist bei dieser Therapie routinemäßig sinnvoll?",
    "options": {
      "A": "Kontrolle des Cholesterins im Abstand von zwei Tagen, da Vancomycin den Fettstoffwechsel der Leber verändert.",
      "B": "Messung der Schilddrüsenwerte vor Beginn und bei Therapieende, weil Vancomycin die Hormonbildung stört.",
      "C": "Bestimmung von Talspiegeln beziehungsweise AUC und Verlaufskontrolle des Kreatinins.",
      "D": "Bestimmung des Vitamin-D-Spiegels vor Therapieende zur Beurteilung der Knochendichte."
    },
    "answer": "C",
    "explanation": "Vancomycin ist renal eliminiert und kann nephrotoxisch wirken, besonders in hoher Dosis oder mit anderen Nephrotoxika. Spiegel und Nierenwerte steuern die Dosis.",
    "id": 384
  },
  {
    "domain": "ne_niere",
    "question": "Welches Medikament ist bei chronischer Nierenkrankheit mit ausgeprägter Albuminurie und Hypertonie erste Wahl?",
    "options": {
      "A": "Ein Alpha-Agonist wie Clonidin als Monotherapie.",
      "B": "Ein kurz wirksames Dihydropyridin ohne weitere Kombination.",
      "C": "Ein ACE-Hemmer oder ein Angiotensin-Rezeptorblocker.",
      "D": "Ein kaliumsparendes Diuretikum in hoher Dosis."
    },
    "answer": "C",
    "explanation": "Hemmer des Renin-Angiotensin-Systems senken den Blutdruck und die glomeruläre Hyperfiltration und reduzieren die Proteinurie. Kalium und Kreatinin werden danach kontrolliert.",
    "id": 385
  },
  {
    "domain": "ne_niere",
    "question": "Unter einem neu begonnenen ACE-Hemmer steigt das Kreatinin eines Patienten an. Welcher Verlauf ist akzeptabel?",
    "options": {
      "A": "Ein Kreatininanstieg bis etwa 30 Prozent, der sich stabilisiert.",
      "B": "Ein Kreatininanstieg von 100 Prozent in der ersten Woche.",
      "C": "Ein Kaliumwert über 7 mmol/l bei normalem EKG.",
      "D": "Ein Abfall des Blutdrucks auf 60 mmHg systolisch."
    },
    "answer": "A",
    "explanation": "Ein moderater Kreatininanstieg spiegelt die hämodynamische Wirkung wider und ist tolerabel. Größere Anstiege oder Hyperkaliämie verlangen Dosisreduktion oder Absetzen.",
    "id": 386
  },
  {
    "domain": "ne_niere",
    "question": "Bei einem sehr harnstoffreichen Patienten wird erstmals dialysiert. Welche Komplikation droht bei zu rascher Harnstoffentfernung?",
    "options": {
      "A": "Eine Hyperglykämie mit ketoazidotischer Entgleisung durch Gabe von Glukose im Dialysat.",
      "B": "Eine Lungenembolie durch Gerinnselbildung im Dialysekatheter bei zu geringer Heparingabe.",
      "C": "Ein Dysäquilibrium-Syndrom mit Hirnödem, Kopfschmerz und Krampfanfällen.",
      "D": "Eine Hyperthermie mit Rhabdomyolyse durch Erwärmung des Dialysats."
    },
    "answer": "C",
    "explanation": "Fällt der Harnstoff im Blut schneller als im Gehirn, strömt Wasser ins Hirngewebe. Deshalb beginnt man mit kürzeren, milden Behandlungen.",
    "id": 387
  },
  {
    "domain": "ne_niere",
    "question": "Ein Patient mit eGFR 20 soll eine Gadolinium-MRT erhalten. Was ist zu beachten?",
    "options": {
      "A": "Es sollen stabile Kontrastmittel der Gruppe II verwendet werden, wegen des Risikos einer nephrogenen systemischen Fibrose.",
      "B": "Gadolinium ist bei eingeschränkter Nierenfunktion unabhängig vom Präparat unbedenklich und wird in Standarddosis verabreicht, weil es nicht über die Niere ausgeschieden wird.",
      "C": "Die Dosis wird verdreifacht, damit das Bild trotz Niereninsuffizienz scharf ist.",
      "D": "Ein jodhaltiges Kontrastmittel wird zusätzlich gegeben."
    },
    "answer": "A",
    "explanation": "Linear gebundene Gadoliniumpräparate wurden mit nephrogener systemischer Fibrose in Verbindung gebracht. Moderne makrozyklische Mittel sind sicherer.",
    "id": 388
  },
  {
    "domain": "ne_niere",
    "question": "Welche Maßnahme schützt unter Cisplatin-Therapie die Niere?",
    "options": {
      "A": "Flüssigkeitsrestriktion auf 500 ml am Tag, damit sich das Medikament im Tubulus anreichern kann.",
      "B": "Zusätzliche Gabe von Gentamicin gegen mögliche Infekte der ableitenden Harnwege.",
      "C": "Ausreichende Hydratation mit Kochsalzlösung und Kontrolle von Magnesium und Kreatinin.",
      "D": "Gabe von NSAR zur Schmerzlinderung bei Therapie und Kontrolle der Harnmenge."
    },
    "answer": "C",
    "explanation": "Cisplatin schädigt die proximalen Tubuli und führt zu Magnesium- und Kaliumverlust. Hydratation, Elektrolytausgleich und das Meiden weiterer Nephrotoxika senken das Risiko.",
    "id": 389
  },
  {
    "domain": "ne_niere",
    "question": "Welcher Urinbefund spricht beim Nierenversagen für eine prärenale Ursache?",
    "options": {
      "A": "Urinnatrium über 40 mmol/l bei isoosmolarem Urin.",
      "B": "Zahlreiche Leukozytenzylinder bei positiver Urinkultur.",
      "C": "Urinnatrium unter 20 mmol/l bei konzentriertem Urin.",
      "D": "Massive Proteinurie mit Fettkörperchen."
    },
    "answer": "C",
    "explanation": "Die Niere behält bei Minderperfusion Natrium und Wasser, daher niedriges Urinnatrium und konzentrierter Urin. Hohes Urinnatrium findet sich bei tubulärer Schädigung.",
    "id": 390
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Eine 68-jährige Frau nimmt seit drei Wochen Hydrochlorothiazid und kommt verwirrt in die Notaufnahme. Natrium 118 mmol/l, Urinosmolalität 340 mosm/kg, klinisch euvolämisch. Welche Ursache ist am wahrscheinlichsten?",
    "answer": "C",
    "explanation": "Thiazide hemmen die Verdünnungsfähigkeit der Niere und führen oft zu einer euvolämischen bis leicht hypovolämischen Hyponatriämie mit erhöhter Urinosmolalität. Bei primärer Polydipsie wäre der Urin maximal verdünnt, beim Diabetes insipidus wäre das Natrium erhöht.",
    "options": {
      "A": "Primäre Polydipsie mit maximal verdünntem Urin und niedrigem Natrium im Urin unter 10 mmol/l bei Euvolämie",
      "B": "Hypovolämie durch Schleifendiuretikum mit Urinosmolalität unter 100 mosm/kg",
      "C": "Thiaziddiuretikum-induzierte Hyponatriämie mit renalem Natriumverlust und ADH-Wirkung",
      "D": "Zentraler Diabetes insipidus mit Hypernatriämie und niedriger Urinosmolalität"
    },
    "id": 391
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient mit Natrium 112 mmol/l hat generalisierte Krampfanfälle. Welche Sofortmaßnahme ist angezeigt?",
    "answer": "C",
    "explanation": "Eine schwere symptomatische Hyponatriämie ist ein Notfall, der hypertone Kochsalzlösung als Bolus erfordert, um das Hirnödem rasch zu mindern. Restriktion und Tolvaptan wirken zu langsam, große Mengen isotoner Lösung können bei SIADH das Natrium sogar weiter senken.",
    "options": {
      "A": "Flüssigkeitsrestriktion auf 500 ml pro Tag und Kontrolle in 24 Stunden",
      "B": "Gabe von 1000 ml 0,9-prozentiger NaCl-Lösung als Schnellinfusion in 30 Minuten zur Volumenauffüllung",
      "C": "Bolus von 150 ml 3-prozentiger NaCl-Lösung über etwa 20 Minuten, bei Bedarf wiederholen",
      "D": "Gabe von Tolvaptan 15 mg oral mit ambulanter Verlaufskontrolle"
    },
    "id": 392
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Bei einem Patienten mit chronischer Hyponatriämie (Natrium 110 mmol/l) wird das Natrium innerhalb von 24 Stunden auf 128 mmol/l angehoben. Welche Komplikation droht?",
    "answer": "A",
    "explanation": "Eine zu rasche Korrektur einer chronischen Hyponatriämie (mehr als etwa 8 bis 10 mmol/l in 24 Stunden) kann zur Demyelinisierung in der Pons führen. Ein Hirnödem entsteht bei raschem Natriumabfall, nicht bei raschem Anstieg.",
    "options": {
      "A": "Osmotisches Demyelinisierungssyndrom mit Dysarthrie, Tetraparese und Bewusstseinsstörung",
      "B": "Hypernatriämisches Koma durch Überschreiten des Normbereichs der Osmolalität",
      "C": "Akutes Hirnödem mit Einklemmung durch zu schnelle Absenkung der Osmolalität",
      "D": "Zerebrales Salzverlustsyndrom mit Polyurie, Hypovolämie und Hirnödem innerhalb weniger Stunden"
    },
    "id": 393
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Kombination spricht für ein SIADH?",
    "answer": "D",
    "explanation": "Das SIADH zeigt eine hypoosmolare Hyponatriämie bei Euvolämie, einen inadäquat konzentrierten Urin und ein erhöhtes Urin-Natrium bei normaler Nieren-, Schilddrüsen- und Nebennierenfunktion. Die übrigen Konstellationen beschreiben Herzinsuffizienz, Volumenmangel oder Diabetes insipidus.",
    "options": {
      "A": "Hyponatriämie, orthostatische Hypotonie und Urin-Natrium unter 10 mmol/l bei Erbrechen",
      "B": "Hypernatriämie, trockene Schleimhäute, niedrige Urinosmolalität unter 100 mosm/kg und Polyurie über 3 Liter",
      "C": "Hyponatriämie, Ödeme, Aszites, Urin-Natrium unter 10 mmol/l und erhöhtes Plasmavolumen",
      "D": "Hyponatriämie, euvolämer Patient, Urinosmolalität über 100 mosm/kg und Urin-Natrium über 30 mmol/l"
    },
    "id": 394
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Eine 55-jährige Patientin mit kleinzelligem Bronchialkarzinom hat Natrium 121 mmol/l, ist symptomarm und euvolämisch. Welche Basismaßnahme ist zunächst sinnvoll?",
    "answer": "A",
    "explanation": "Beim paraneoplastischen SIADH steht die Behandlung des Tumors und die Begrenzung der freien Wasserzufuhr im Vordergrund. Große Volumina oder Desmopressin würden die Wasserretention verstärken.",
    "options": {
      "A": "Flüssigkeitszufuhr auf etwa 800 bis 1000 ml pro Tag begrenzen und die Ursache behandeln",
      "B": "Absetzen der Kochsalzzufuhr und Gabe von Desmopressin zur Wasserretention",
      "C": "Zügige Gabe von 2 Litern Vollelektrolytlösung über sechs Stunden zur Volumenauffüllung und Verdünnung",
      "D": "Gabe eines Schleifendiuretikums mit gleichzeitiger Wasserzufuhr zur Verdünnung"
    },
    "id": 395
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Wie berechnet sich die Serumosmolalität näherungsweise (in mmol/l)?",
    "answer": "B",
    "explanation": "Die Osmolalität ergibt sich aus der doppelten Natriumkonzentration (mit den begleitenden Anionen) plus Glukose und Harnstoff. Die Formel mit Natrium minus Chlorid minus Bikarbonat beschreibt dagegen die Anionenlücke.",
    "options": {
      "A": "Natrium minus Chlorid minus Bikarbonat in mmol/l",
      "B": "2 mal Natrium plus Glukose plus Harnstoff, jeweils in mmol/l",
      "C": "2 mal Kalium plus Glukose minus Harnstoff in mmol/l",
      "D": "Natrium plus Kalium plus Chlorid plus Bikarbonat, jeweils in mmol/l zusammengerechnet"
    },
    "id": 396
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient mit schwerer Hyperglykämie (Glukose 900 mg/dl) hat ein gemessenes Natrium von 126 mmol/l. Was erklärt den niedrigen Wert am ehesten?",
    "answer": "C",
    "explanation": "Glukose zieht Wasser in den Extrazellularraum und verdünnt das Natrium, pro 100 mg/dl Glukose über 100 sinkt es um etwa 1,6 mmol/l. Das korrigierte Natrium liegt hier deutlich höher als der Messwert.",
    "options": {
      "A": "Renale Natriumretention bei hyperglykämischer Nephropathie",
      "B": "Natriumverlust durch Hyperaldosteronismus mit begleitendem Kaliumabfall und Hypertonie",
      "C": "Verdünnung durch osmotischen Wassereinstrom aus den Zellen in den Extrazellularraum",
      "D": "Pseudohyponatriämie durch stark erhöhte Triglyzeride im Serum"
    },
    "id": 397
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welcher Befund spricht für eine Pseudohyponatriämie?",
    "answer": "C",
    "explanation": "Bei Hyperlipidämie oder Paraproteinämie sinkt nur der gemessene Natriumwert, weil der Wasseranteil des Plasmas kleiner ist; die Osmolalität bleibt normal. Alle anderen Konstellationen sind echte Störungen der Natriumbilanz.",
    "options": {
      "A": "Niedrige Serumosmolalität mit hoher Urinosmolalität bei euvolämen Patienten",
      "B": "Normales Natrium bei Wasserverlust",
      "C": "Normale gemessene Serumosmolalität trotz niedrigem Natrium bei stark erhöhtem Eiweiß oder Fett",
      "D": "Erhöhte Serumosmolalität trotz niedrigem Natrium bei stark erhöhter Glukose im Plasma"
    },
    "id": 398
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein 80-jähriger bettlägeriger Patient mit Fieber und trockenen Schleimhäuten hat Natrium 162 mmol/l. Wie sollte er behandelt werden?",
    "answer": "C",
    "explanation": "Eine Hypernatriämie durch Wasserdefizit wird mit freiem Wasser behandelt, wobei die Senkung langsam erfolgen muss, um ein Hirnödem zu vermeiden. Hypertone Lösungen würden die Störung verschlimmern.",
    "options": {
      "A": "Rasche Gabe von hypertoner Kochsalzlösung zur Stabilisierung des Kreislaufs in der ersten Stunde",
      "B": "Gabe von Furosemid zur Ausschwemmung des Natriumüberschusses über mehrere Stunden",
      "C": "Freies Wasser oral oder als Glukose 5 Prozent geben, Natrium um maximal 10 mmol/l in 24 Stunden senken",
      "D": "Gabe von Desmopressin und Flüssigkeitsrestriktion zur Konzentrierung des Urins"
    },
    "id": 399
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient (80 kg, Gesamtkörperwasser etwa 60 Prozent) hat Natrium 154 mmol/l. Wie groß ist das freie Wasserdefizit nach der Formel Defizit = KG mal 0,6 mal (Na/140 minus 1) etwa?",
    "answer": "D",
    "explanation": "Einsetzen ergibt 80 mal 0,6 mal (154/140 minus 1) = 48 mal 0,1 = 4,8 Liter. Das Defizit wird über 48 bis 72 Stunden ausgeglichen, nicht innerhalb von Stunden.",
    "options": {
      "A": "Etwa 2,3 Liter",
      "B": "Etwa 8,2 Liter",
      "C": "Etwa 1,5 Liter",
      "D": "Etwa 4,8 Liter"
    },
    "id": 400
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient mit Polyurie (6 Liter pro Tag), Urinosmolalität 90 mosm/kg und Natrium 152 mmol/l erhält Desmopressin; die Urinosmolalität steigt danach auf 420 mosm/kg. Welche Diagnose ist wahrscheinlich?",
    "answer": "A",
    "explanation": "Der Anstieg der Urinosmolalität nach Desmopressin zeigt, dass die Niere auf ADH anspricht, es also an der Hormonbildung fehlt. Beim nephrogenen Typ bliebe die Urinosmolalität niedrig.",
    "options": {
      "A": "Zentraler Diabetes insipidus mit fehlender ADH-Sekretion",
      "B": "Osmotische Diurese durch unbehandelten Diabetes mellitus",
      "C": "Primäre Polydipsie mit überhöhter Trinkmenge und Hyponatriämie",
      "D": "Nephrogener Diabetes insipidus mit Resistenz der Sammelrohre"
    },
    "id": 401
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Aussage zur Behandlung der hypovolämischen Hyponatriämie bei Erbrechen und Durchfall trifft zu?",
    "answer": "D",
    "explanation": "Bei echtem Volumenmangel fällt der ADH-Reiz nach Auffüllung weg, es folgt eine Wasserdiurese und das Natrium kann schneller steigen als geplant. Deshalb sind engmaschige Kontrollen nötig.",
    "options": {
      "A": "Eine Wasserrestriktion allein reicht zur Volumensubstitution und Natriumanhebung aus",
      "B": "Hypertone Kochsalzlösung ist Therapie der Wahl bei Volumenmangel mit Natrium über 120",
      "C": "Isotone Kochsalzlösung ist kontraindiziert, da sie das Natrium bei Hypovolämie weiter senkt",
      "D": "Isotone Kochsalzlösung ist Therapie der Wahl, danach kann das Natrium rasch überkorrigieren"
    },
    "id": 402
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient mit dekompensierter Leberzirrhose, Aszites und Natrium 124 mmol/l ist hypervolämisch. Was ist sinnvoll?",
    "answer": "A",
    "explanation": "Bei hypervolämischer Hyponatriämie liegt ein Gesamtkörper-Natriumüberschuss mit noch größerem Wasserüberschuss vor, deshalb helfen Restriktion und Diuretika. Zusätzliches Salz verstärkt den Aszites.",
    "options": {
      "A": "Natrium- und Flüssigkeitsrestriktion, Diuretika wie Spironolacton, Grunderkrankung behandeln",
      "B": "Rasche Gabe von 3-prozentiger NaCl-Lösung zur Normalisierung des Natriums",
      "C": "Gabe von 2 Litern isotoner Lösung pro Tag zur Auffüllung des intravasalen Volumens",
      "D": "Kochsalzzufuhr und freie Trinkmenge erhöhen, damit sich das Plasmavolumen stabilisiert und der Aszites abnimmt"
    },
    "id": 403
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Warum kann Alkohol-Exzess in Kombination mit viel Bier (Bier-Potomanie) eine Hyponatriämie auslösen?",
    "answer": "C",
    "explanation": "Die Nieren brauchen Solute, um Wasser auszuscheiden. Bei sehr geringer Eiweiß- und Salzzufuhr ist die Wasserausscheidung begrenzt, sodass große Trinkmengen verdünnend wirken.",
    "options": {
      "A": "Alkohol erhöht die Natriumresorption im proximalen Tubulus der Niere",
      "B": "Alkohol hemmt die Bildung von ADH stark und führt dadurch zu einem Wasserverlust über die Niere",
      "C": "Geringe Solutaufnahme begrenzt die renale Wasserausscheidung trotz niedriger ADH-Spiegel",
      "D": "Bier enthält große Natriummengen, die im Darm schlecht aufgenommen werden"
    },
    "id": 404
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Ursache einer Hypernatriämie geht typischerweise mit Hypervolämie einher?",
    "answer": "B",
    "explanation": "Eine Natriumüberladung führt zu Hypernatriämie bei erweitertem Extrazellularvolumen. Die anderen Ursachen verursachen Wasserverlust mit Hypovolämie.",
    "options": {
      "A": "Verbrennung mit starkem Wasserverlust über die Haut",
      "B": "Versehentliche Gabe großer Mengen hypertoner Kochsalzlösung",
      "C": "Schwere Diarrhö bei Gastroenteritis mit ausgeprägtem Flüssigkeitsverlust und Exsikkose",
      "D": "Zentraler Diabetes insipidus bei unzureichender Trinkmenge"
    },
    "id": 405
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Wie schnell darf das Natrium bei chronischer Hypernatriämie (länger als 48 Stunden) höchstens gesenkt werden?",
    "answer": "A",
    "explanation": "Bei langsam entstandener Hypernatriämie haben sich die Hirnzellen adaptiert; eine zu rasche Absenkung führt zum Hirnödem. Maximal etwa 10 mmol/l in 24 Stunden gelten als sicher.",
    "options": {
      "A": "Um etwa 10 mmol/l in 24 Stunden",
      "B": "Um 40 mmol/l in den ersten sechs Stunden",
      "C": "Um 25 mmol/l in 24 Stunden",
      "D": "Um 3 mmol/l pro Stunde bis zur Normalisierung"
    },
    "id": 406
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Wie viel steigt das Natrium ungefähr, wenn man 1 Liter 0,9-prozentige NaCl-Lösung (154 mmol/l) bei einem Patienten mit Natrium 120 mmol/l und 50 Litern Gesamtkörperwasser gibt?",
    "answer": "B",
    "explanation": "Nach der Adrogue-Madias-Formel gilt (154 minus 120) geteilt durch (50 plus 1), also etwa 0,67 mmol/l. Das zeigt, dass isotone Lösungen das Natrium nur gering anheben.",
    "options": {
      "A": "Um etwa 15 mmol/l",
      "B": "Um etwa 0,7 mmol/l",
      "C": "Um etwa 7 mmol/l",
      "D": "Um etwa 0,07 mmol/l"
    },
    "id": 407
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Medikamentengruppe verursacht häufig eine Hyponatriämie?",
    "answer": "D",
    "explanation": "SSRI und Carbamazepin begünstigen ein SIADH, Thiazide führen zu renalen Natriumverlusten. Die anderen Gruppen sind nicht typisch für eine Hyponatriämie.",
    "options": {
      "A": "Protonenpumpenhemmer, Metformin und niedrig dosierte Acetylsalicylsäure",
      "B": "Schleifendiuretika in niedriger Dosis, Sartane und HMG-CoA-Reduktasehemmer",
      "C": "Betablocker, Kalziumantagonisten und Nitrate bei Hypertonie",
      "D": "Selektive Serotonin-Wiederaufnahmehemmer, Carbamazepin und Thiaziddiuretika"
    },
    "id": 408
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein 30-jähriger Marathonläufer kollabiert nach dem Lauf mit Kopfschmerz, Erbrechen und Natrium 124 mmol/l, nachdem er große Mengen Wasser getrunken hat. Was ist die wahrscheinlichste Diagnose?",
    "answer": "A",
    "explanation": "Die Kombination aus hoher Trinkmenge, ADH-Ausschüttung durch Belastung und Salzverlust erzeugt eine verdünnungsbedingte Hyponatriämie. Bei Symptomen ist hypertone Kochsalzlösung nötig.",
    "options": {
      "A": "Belastungsassoziierte Hyponatriämie durch übermäßiges Trinken mit drohendem Hirnödem",
      "B": "Addison-Krise mit Hyperkaliämie als führendem Befund",
      "C": "Hypoglykämie bei Glykogenmangel nach Dauerbelastung",
      "D": "Hitzschlag mit Hypernatriämie und Hirnödem durch ausgeprägten Wasserverlust beim Lauf"
    },
    "id": 409
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Wirkung hat Tolvaptan?",
    "answer": "D",
    "explanation": "Tolvaptan ist ein Vasopressin-Antagonist (Vaptan) und führt zu einer Aquarese. Wegen der Gefahr der Überkorrektur wird es nur unter engmaschiger Natriumkontrolle eingesetzt.",
    "options": {
      "A": "Hemmung des Natrium-Chlorid-Cotransporters im distalen Tubulus mit Natriurese",
      "B": "Blockade der Aldosteronrezeptoren mit Kaliumretention",
      "C": "Stimulation der V2-Rezeptoren mit Wasserretention in den Sammelrohren",
      "D": "Selektive Blockade der V2-Rezeptoren mit Förderung der freien Wasserausscheidung"
    },
    "id": 410
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient hat Natrium 128 mmol/l, Serumosmolalität 310 mosm/kg und Glukose 650 mg/dl. Wie ist der Befund einzuordnen?",
    "answer": "D",
    "explanation": "Eine erhöhte Osmolalität bei niedrigem Natrium weist auf osmotisch wirksame Substanzen hin, hier die Glukose. Mit Insulin und Volumen normalisieren sich beide Werte.",
    "options": {
      "A": "Hypotone Hyponatriämie durch Herzinsuffizienz mit Diuretikatherapie",
      "B": "Isotone Hyponatriämie durch Pseudohyponatriämie bei Hypertriglyzeridämie",
      "C": "Hypotone Hyponatriämie durch SIADH, die Behandlung besteht in einer Flüssigkeitsrestriktion auf 800 ml",
      "D": "Hypertone Hyponatriämie durch Hyperglykämie, die Behandlung zielt auf die Glukose"
    },
    "id": 411
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Kontrollfrequenz ist bei Therapie einer schweren symptomatischen Hyponatriämie mit hypertoner Lösung sinnvoll?",
    "answer": "B",
    "explanation": "Wegen der Gefahr des osmotischen Demyelinisierungssyndroms ist eine engmaschige Kontrolle nötig, besonders in den ersten Stunden. Das Ziel ist ein Anstieg von etwa 5 mmol/l in der ersten Stunde, danach moderater.",
    "options": {
      "A": "Kontrolle einmal pro Woche im ambulanten Setting",
      "B": "Natriumkontrollen anfangs alle ein bis zwei Stunden, bis der Zielbereich erreicht ist",
      "C": "Eine Kontrolle am nächsten Morgen genügt bei stabilen Vitalzeichen und fehlender Symptomatik",
      "D": "Eine Kontrolle nach 72 Stunden bei fehlender Symptomatik"
    },
    "id": 412
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Aussage zur Hypotonie der Plasmaosmolalität und zum Hirnödem trifft zu?",
    "answer": "D",
    "explanation": "Die Adaptation der Hirnzellen durch Abgabe osmotisch wirksamer Teilchen dauert Stunden bis Tage. Bei rasch entstandener Hyponatriämie ist das Hirnödem deshalb besonders gefährlich.",
    "options": {
      "A": "Das Hirn passt sich an eine akute Hyponatriämie schon nach wenigen Minuten weitgehend an",
      "B": "Bei akutem Natriumabfall verlieren die Hirnzellen Wasser und schrumpfen, weil die Osmolalität fällt",
      "C": "Ein Hirnödem entsteht bei Hypernatriämie, nicht bei Hyponatriämie",
      "D": "Bei akutem Natriumabfall strömt Wasser in die Hirnzellen, weil Zeit zur Adaptation fehlt"
    },
    "id": 413
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient mit Natrium 116 mmol/l nach Koloskopievorbereitung ist wach, hat leichte Übelkeit und keine Krampfanfälle. Welches Vorgehen ist am besten?",
    "answer": "B",
    "explanation": "Bei sehr niedrigem Natrium ist auch ohne schwere Symptome eine stationäre Behandlung nötig, da sich die Lage verschlechtern kann. Eine schnelle Gabe hypertoner Lösung ist nur bei schweren Symptomen angezeigt.",
    "options": {
      "A": "Gabe von Furosemid und 3 Litern Wasser über 12 Stunden zur Verdünnung",
      "B": "Stationäre Überwachung, Ursache klären, vorsichtig therapieren und Natrium kurzfristig kontrollieren",
      "C": "Sofortige Gabe von 500 ml hypertoner Lösung als Schnellinfusion bei leichten Beschwerden",
      "D": "Entlassung nach Hause mit Hinweis auf vermehrte Trinkmenge"
    },
    "id": 414
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Dialysepatient hat Kalium 7,4 mmol/l, ein EKG zeigt verbreiterten QRS-Komplex und hohe, spitze T-Wellen. Welche Maßnahme steht an erster Stelle?",
    "answer": "B",
    "explanation": "Bei EKG-Veränderungen durch Hyperkaliämie schützt Kalzium die Herzmuskelzellen innerhalb von Minuten, senkt das Kalium aber nicht. Danach folgen Insulin mit Glukose, Salbutamol und Elimination. Digitalis würde bei Hyperkaliämie schaden.",
    "options": {
      "A": "Gabe von Digitalis zur Frequenzkontrolle bei breitem QRS-Komplex und Bradykardie",
      "B": "Kalziumglukonat 10 Prozent intravenös zur Membranstabilisierung des Herzens",
      "C": "Orale Gabe eines Kationenaustauschers als Sofortmaßnahme",
      "D": "Kaliumfreie Infusion über zwölf Stunden zur langsamen Verdünnung"
    },
    "id": 415
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Wie wirkt die Kombination aus 10 IE Altinsulin und 25 g Glukose bei Hyperkaliämie?",
    "answer": "A",
    "explanation": "Insulin aktiviert die Na-K-ATPase und fördert den Kaliumeinstrom in die Zelle (Umverteilung). Die Gesamtmenge im Körper bleibt gleich, deshalb muss die Elimination folgen.",
    "options": {
      "A": "Sie verschiebt Kalium in die Zellen und senkt den Serumspiegel innerhalb von etwa 30 Minuten",
      "B": "Sie bindet Kalium im Darm und führt zu dessen Ausscheidung im Stuhl",
      "C": "Sie fördert die renale Kaliumausscheidung durch Hemmung des Aldosterons in den Sammelrohren der Niere",
      "D": "Sie stabilisiert die Zellmembran, ohne den Kaliumspiegel zu verändern"
    },
    "id": 416
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche EKG-Veränderung gehört zur schweren Hypokaliämie?",
    "answer": "D",
    "explanation": "Hypokaliämie führt zu U-Wellen, ST-Senkung und verlängertem QT-U-Intervall mit Torsade-Risiko. Hohe spitze T-Wellen und sinusförmige Kurven sind typische Zeichen der Hyperkaliämie.",
    "options": {
      "A": "Fehlende P-Welle und sinusförmige Kurve",
      "B": "Hohe, zeltförmige T-Welle mit verkürztem QT-Intervall und flacher P-Welle",
      "C": "Gleichmäßige ST-Hebung in den Ableitungen mit Reziprokensenkung",
      "D": "Abgeflachte T-Welle, deutliche U-Welle und ST-Senkung"
    },
    "id": 417
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient auf der Intensivstation hat Kalium 2,6 mmol/l. Wie darf Kalium intravenös über einen zentralen Venenkatheter höchstens zugeführt werden?",
    "answer": "D",
    "explanation": "Zu schnelle Kaliumgabe kann zu Kammerflimmern führen. Üblich sind peripher etwa 10 mmol/h und zentral bis etwa 20 mmol/h mit Monitorüberwachung. Ein Bolus ist lebensgefährlich.",
    "options": {
      "A": "Bis etwa 2 mmol/h über einen peripheren Zugang",
      "B": "Bis etwa 60 mmol als Bolus innerhalb von fünf Minuten",
      "C": "Bis etwa 100 mmol/h als Kurzinfusion",
      "D": "Bis etwa 20 mmol/h unter EKG-Monitoring"
    },
    "id": 418
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Warum darf Kaliumchlorid-Konzentrat niemals unverdünnt als Bolus gespritzt werden?",
    "answer": "C",
    "explanation": "Eine schlagartige Erhöhung der extrazellulären Kaliumkonzentration depolarisiert den Herzmuskel und kann zum Herzstillstand führen. Kaliumlösungen werden verdünnt und per Pumpe verabreicht.",
    "options": {
      "A": "Es führt zu einer schweren Hyponatriämie mit Krampfanfällen",
      "B": "Es bildet im Blut Ausfällungen mit Kalzium, die Lungenembolien auslösen",
      "C": "Es kann zu Asystolie oder Kammerflimmern führen",
      "D": "Es verursacht starke Hypoglykämie durch Insulinfreisetzung"
    },
    "id": 419
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Medikamentenkombination begünstigt eine Hyperkaliämie besonders?",
    "answer": "C",
    "explanation": "ACE-Hemmer und Aldosteronantagonisten verringern die renale Kaliumausscheidung; bei Niereninsuffizienz steigt das Risiko erheblich. Schleifendiuretika und Thiazide senken eher das Kalium.",
    "options": {
      "A": "Protonenpumpenhemmer zusammen mit Metformin",
      "B": "Schleifendiuretikum zusammen mit Thiazid bei guter Nierenfunktion und ausreichender Trinkmenge",
      "C": "ACE-Hemmer zusammen mit Spironolacton bei eingeschränkter Nierenfunktion",
      "D": "Betablocker zusammen mit Statin bei normaler Nierenfunktion"
    },
    "id": 420
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient hat Kalium 6,8 mmol/l bei einer hämolytischen Blutprobe, EKG unauffällig. Was ist als Nächstes sinnvoll?",
    "answer": "C",
    "explanation": "Hämolyse in der Probe setzt Kalium aus den Erythrozyten frei und täuscht eine Hyperkaliämie vor (Pseudohyperkaliämie). Bei unauffälligem EKG und fehlenden Risikofaktoren ist zuerst eine Kontrolle nötig.",
    "options": {
      "A": "Notfallmäßige Dialyse bei dem gemessenen Wert",
      "B": "Gabe von 50 mmol Kaliumchlorid über zwei Stunden zum Ausgleich des vermuteten Defizits",
      "C": "Kontrollmessung mit frischer, nicht gestauter Blutentnahme, bevor therapiert wird",
      "D": "Gabe von Digoxin zur Stabilisierung der Herzfrequenz"
    },
    "id": 421
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Ursache einer Hypokaliämie geht mit metabolischer Alkalose einher?",
    "answer": "D",
    "explanation": "Erbrechen führt zu Verlust von H+ und Chlorid, die Niere scheidet dann vermehrt Kalium aus. Bei Ketoazidose und Rhabdomyolyse ist das Kalium initial eher hoch oder normal.",
    "options": {
      "A": "Akutes Nierenversagen mit Oligurie",
      "B": "Rhabdomyolyse mit Zellzerfall",
      "C": "Diabetische Ketoazidose mit Insulinmangel und Dehydratation",
      "D": "Anhaltendes Erbrechen mit Magensäureverlust"
    },
    "id": 422
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Aussage zur Hypokaliämie bei Diuretikatherapie trifft zu?",
    "answer": "B",
    "explanation": "Bei Magnesiummangel sind Kaliumkanäle in der Niere vermehrt offen, sodass Kalium weiter verloren geht. Eine refraktäre Hypokaliämie ist daher ein Hinweis, auch Magnesium zu ersetzen.",
    "options": {
      "A": "Magnesium wird unter Diuretikatherapie renal zurückgehalten und ist deshalb meist erhöht, eine Gabe wäre schädlich",
      "B": "Magnesium sollte mitkontrolliert und bei Mangel ersetzt werden, sonst bleibt die Kaliumgabe wirkungslos",
      "C": "Magnesium senkt das Kalium zusätzlich, sodass eine Gabe unnötig wäre",
      "D": "Magnesium spielt für die Kaliumbilanz keine Rolle und muss nicht bestimmt werden"
    },
    "id": 423
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Wie wirkt Salbutamol bei Hyperkaliämie?",
    "answer": "D",
    "explanation": "Beta-2-Agonisten aktivieren die Na-K-ATPase; inhalativ oder intravenös verabreicht, senken sie das Kalium um etwa 0,5 bis 1 mmol/l. Die Wirkung ist vorübergehend.",
    "options": {
      "A": "Es hemmt die renale Kaliumresorption im proximalen Tubulus und fördert so die Ausscheidung im Urin",
      "B": "Es bindet Kalium im Darmlumen und senkt die Resorption",
      "C": "Es erhöht die Kaliumausscheidung über die Galle",
      "D": "Es fördert über beta-2-Rezeptoren den Einstrom von Kalium in die Zellen"
    },
    "id": 424
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient mit Kalium 5,9 mmol/l hat unauffälliges EKG, keine Symptome, eGFR 25 ml/min und nimmt Ramipril. Welches Vorgehen ist am besten?",
    "answer": "D",
    "explanation": "Bei leichter Hyperkaliämie ohne EKG-Veränderungen genügen Absetzen des auslösenden Medikaments, Diät und Kaliumbinder. Notfallmaßnahmen sind für schwere Hyperkaliämie mit EKG-Zeichen vorgesehen.",
    "options": {
      "A": "Sofortige Gabe von Kalziumglukonat mit anschließender Notfalldialyse bei asymptomatischem Patienten",
      "B": "Ramipril verdoppeln, um die Nierenfunktion zu verbessern",
      "C": "Zufuhr von zusätzlichem Kalium zur Gegenregulation der Niereninsuffizienz",
      "D": "Ramipril pausieren, Ernährung prüfen, Schleifendiuretikum oder Kaliumbinder erwägen, bald kontrollieren"
    },
    "id": 425
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ab welchem Serumkalium spricht man üblicherweise von einer Hyperkaliämie?",
    "answer": "D",
    "explanation": "Der Normbereich liegt bei 3,5 bis 5,0 mmol/l. Werte über 6,5 mmol/l gelten als schwer und erfordern meist eine Notfallbehandlung.",
    "options": {
      "A": "Über 6,5 mmol/l",
      "B": "Über 3,5 mmol/l",
      "C": "Über 4,0 mmol/l",
      "D": "Über 5,0 mmol/l"
    },
    "id": 426
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Maßnahme eliminiert Kalium aus dem Körper bei lebensbedrohlicher Hyperkaliämie und Anurie am zuverlässigsten?",
    "answer": "C",
    "explanation": "Insulin, Salbutamol und Kalzium verschieben oder maskieren die Wirkung, entfernen aber kein Kalium. Bei anurischen Patienten ist die Dialyse die definitive Therapie.",
    "options": {
      "A": "Gabe von Insulin und Glukose",
      "B": "Inhalation von Salbutamol",
      "C": "Hämodialyse",
      "D": "Gabe von Kalziumglukonat"
    },
    "id": 427
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Wie wirkt eine Azidose auf das Serumkalium?",
    "answer": "B",
    "explanation": "Bei Azidose tauscht die Zelle H+ gegen K+, sodass das Serumkalium ansteigt. Bei Alkalose ist es umgekehrt, was die Hypokaliämie verstärkt.",
    "options": {
      "A": "Der pH-Wert hat keinen Einfluss auf die Verteilung von Kalium",
      "B": "Wasserstoffionen strömen in die Zellen, Kalium wird nach außen verschoben, der Serumspiegel steigt",
      "C": "Kalium wird bei Azidose vermehrt in die Zellen aufgenommen",
      "D": "Wasserstoffionen bleiben im Extrazellularraum, das Kalium sinkt durch gesteigerte renale Ausscheidung"
    },
    "id": 428
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Bei einem Patienten mit Rhabdomyolyse sind Kalium 6,9 mmol/l, Kreatinkinase 80.000 U/l und Urin tiefbraun. Welche Therapie hat Priorität?",
    "answer": "C",
    "explanation": "Der Zellzerfall setzt Kalium und Myoglobin frei; Volumengabe schützt die Niere, die Hyperkaliämie wird wie üblich behandelt. NSAR wären nephrotoxisch.",
    "options": {
      "A": "Flüssigkeitsrestriktion zur Entlastung der Nieren und Abwarten der Kreatinkinase",
      "B": "Gabe von nichtsteroidalen Antirheumatika gegen die Schmerzen",
      "C": "Kalzium geben, Kalium senken, viel Flüssigkeit zuführen und die Niere überwachen",
      "D": "Gabe von Kaliumchlorid zur Substitution bei Muskelschäden"
    },
    "id": 429
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Herzrhythmusstörung kann bei schwerer Hypokaliämie auftreten?",
    "answer": "A",
    "explanation": "Hypokaliämie verlängert die Repolarisation und begünstigt ventrikuläre Arrhythmien wie Torsade de pointes, besonders bei gleichzeitigem Magnesiummangel oder QT-verlängernden Medikamenten.",
    "options": {
      "A": "Torsade de pointes bei verlängertem QT-Intervall",
      "B": "Vorhofflattern mit 2:1-Überleitung ohne Begleitursache",
      "C": "Totaler AV-Block als einzige Folge",
      "D": "Sinusarrest durch Sinusknotenüberleitung ohne QT-Verlängerung"
    },
    "id": 430
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welcher Mechanismus erklärt eine Hypokaliämie unter Insulintherapie bei diabetischer Ketoazidose?",
    "answer": "C",
    "explanation": "Bei DKA ist das Serumkalium anfangs oft normal bis hoch, der Gesamtbestand aber erniedrigt. Nach Beginn der Insulingabe fällt es deutlich ab, weshalb eine Substitution nötig wird.",
    "options": {
      "A": "Insulin steigert die renale Kaliumresorption und senkt die Gesamtmenge im Körper erheblich",
      "B": "Insulin hemmt die Aldosteronwirkung und fördert die Kaliurese",
      "C": "Insulin verschiebt Kalium in die Zellen, während der Körperbestand durch Diurese bereits erniedrigt ist",
      "D": "Insulin bindet Kalium im Plasma an Albumin"
    },
    "id": 431
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ab welchem Kaliumwert sollte bei diabetischer Ketoazidose die Insulingabe verschoben werden, bis Kalium substituiert wurde?",
    "answer": "A",
    "explanation": "Insulin senkt das Kalium weiter und kann bei bereits niedrigem Wert Arrhythmien auslösen. Zuerst wird Kalium ersetzt, dann beginnt die Insulintherapie.",
    "options": {
      "A": "Bei Kalium unter etwa 3,3 mmol/l",
      "B": "Bei Kalium über 6,0 mmol/l",
      "C": "Bei Kalium unter 4,5 mmol/l",
      "D": "Bei Kalium über 5,5 mmol/l"
    },
    "id": 432
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Aussage zu Patiromer oder Natriumzirkoniumcyclosilicat trifft zu?",
    "answer": "A",
    "explanation": "Moderne Kaliumbinder wirken im Gastrointestinaltrakt und ermöglichen die Fortführung von RAAS-Hemmern bei Hyperkaliämie. Sie wirken langsamer als Insulin und Salbutamol.",
    "options": {
      "A": "Es sind Kaliumbinder, die im Darm Kalium binden und die Ausscheidung im Stuhl erhöhen",
      "B": "Es sind Schleifendiuretika mit renaler Kaliumausscheidung",
      "C": "Es sind Kaliumzusätze zur Therapie der Hypokaliämie bei Herzinsuffizienz und Diuretikagabe",
      "D": "Es sind Hemmer der Na-K-ATPase mit Kaliumretention"
    },
    "id": 433
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Folge hat eine Hyperkaliämie über 8 mmol/l unbehandelt am wahrscheinlichsten?",
    "answer": "C",
    "explanation": "Extrem hohe Kaliumwerte depolarisieren die Herzmuskelzellen so stark, dass die Erregungsbildung zusammenbricht. Das EKG zeigt zuvor eine Sinuswellenform.",
    "options": {
      "A": "Diabetische Ketoazidose",
      "B": "Anhaltende Bradypnoe mit Hypoxämie ohne Herzbeteiligung",
      "C": "Kammerflimmern oder Asystolie",
      "D": "Hypertensive Krise mit Hirnblutung"
    },
    "id": 434
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient bekommt Trimethoprim-Sulfamethoxazol und entwickelt Hyperkaliämie. Welcher Mechanismus liegt zugrunde?",
    "answer": "B",
    "explanation": "Trimethoprim wirkt kaliumsparend, vor allem bei höheren Dosen und bei Niereninsuffizienz. Die Kombination mit ACE-Hemmern erhöht das Risiko.",
    "options": {
      "A": "Trimethoprim hemmt die Na-K-ATPase im Herzmuskel",
      "B": "Trimethoprim blockiert epitheliale Natriumkanäle im Sammelrohr wie Amilorid",
      "C": "Das Präparat verursacht Zellzerfall durch Hämolyse",
      "D": "Sulfamethoxazol fördert die Aldosteronsynthese in der Nebennierenrinde und erhöht den Kaliumspiegel"
    },
    "id": 435
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein 45-jähriger Mann nimmt Laxanzien in hoher Dosis und hat Kalium 2,9 mmol/l, Bikarbonat 16 mmol/l. Welche Störung liegt wahrscheinlich vor?",
    "answer": "C",
    "explanation": "Durchfall führt zu Verlust von Bikarbonat und Kalium, sodass eine hyperchlorämische metabolische Azidose mit normaler Anionenlücke entsteht.",
    "options": {
      "A": "Hyperkaliämie mit Alkalose durch Aldosteronexzess",
      "B": "Hypokaliämie mit erhöhter Anionenlücke durch Laktat im Rahmen eines Schockzustands",
      "C": "Hypokaliämie mit normaler Anionenlücke durch Bikarbonat- und Kaliumverlust über den Darm",
      "D": "Normokaliämie mit respiratorischer Alkalose bei Hyperventilation"
    },
    "id": 436
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Substitutionsform ist bei leichter Hypokaliämie ohne Symptome bevorzugt?",
    "answer": "B",
    "explanation": "Die orale Therapie ist sicher und ausreichend, wenn keine Arrhythmie oder schwere Verminderung besteht. Intravenöse Gabe ist schweren Fällen vorbehalten.",
    "options": {
      "A": "Schnelle intravenöse Gabe von 40 mmol in 10 Minuten",
      "B": "Orale Gabe von Kaliumchlorid oder kaliumreiche Ernährung",
      "C": "Gabe von Kaliumchlorid-Konzentrat ohne Verdünnung",
      "D": "Gabe eines kaliumsparenden Diuretikums bei Hypokaliämie ohne Ursache"
    },
    "id": 437
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Eine Patientin hat Gesamtkalzium 2,0 mmol/l bei Albumin 25 g/l. Wie hoch ist das korrigierte Kalzium nach der Formel Ca + 0,02 mal (40 minus Albumin)?",
    "answer": "A",
    "explanation": "Einsetzen ergibt 2,0 + 0,02 mal 15 = 2,3 mmol/l. Bei Hypoalbuminämie ist das Gesamtkalzium zu niedrig gemessen und täuscht eine Hypokalzämie vor, das korrigierte Kalzium liegt im Normbereich.",
    "options": {
      "A": "Etwa 2,3 mmol/l",
      "B": "Etwa 2,0 mmol/l",
      "C": "Etwa 1,7 mmol/l",
      "D": "Etwa 2,9 mmol/l"
    },
    "id": 438
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient hat Kalzium 3,6 mmol/l, ist exsikkiert und somnolent. Welche Erstmaßnahme ist richtig?",
    "answer": "A",
    "explanation": "Bei hyperkalzämer Krise besteht fast immer ein Volumenmangel; Volumen verbessert die renale Kalziumausscheidung. Danach folgen Bisphosphonate oder Calcitonin. Thiazide erhöhen das Kalzium.",
    "options": {
      "A": "Großzügige Gabe isotoner Kochsalzlösung zur Rehydratation und Förderung der Kalziurese",
      "B": "Gabe von Kalziumglukonat zur Stabilisierung der Muskulatur bei erhöhtem Spiegel",
      "C": "Gabe von Thiaziddiuretika zur Senkung des Kalziums",
      "D": "Flüssigkeitsrestriktion zur Konzentrierung des Urins"
    },
    "id": 439
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche zwei Ursachen erklären zusammen den Großteil der Hyperkalzämien?",
    "answer": "A",
    "explanation": "Beim ambulanten Patienten überwiegt der primäre Hyperparathyreoidismus, bei stationären Patienten die tumorassoziierte Hyperkalzämie. Vitamin-D-Mangel und Hypoparathyreoidismus führen zur Hypokalzämie.",
    "options": {
      "A": "Primärer Hyperparathyreoidismus und maligne Erkrankungen",
      "B": "Hypothyreose und Morbus Addison mit Kalziumretention",
      "C": "Hypoparathyreoidismus und Hypomagnesiämie bei Dialyse",
      "D": "Vitamin-D-Mangel und chronische Niereninsuffizienz"
    },
    "id": 440
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Eine Patientin nach Thyreoidektomie hat Kribbeln um den Mund und Muskelkrämpfe. Beim Beklopfen des Gesichtsnervs zuckt die Gesichtsmuskulatur. Wie heißt dieses Zeichen?",
    "answer": "B",
    "explanation": "Das Chvostek-Zeichen zeigt die neuromuskuläre Übererregbarkeit bei Hypokalzämie, beispielsweise nach Entfernung der Nebenschilddrüsen. Beim Trousseau-Zeichen krampft die Hand bei Manschettenstau.",
    "options": {
      "A": "Lasègue-Zeichen als Hinweis auf Hypernatriämie",
      "B": "Chvostek-Zeichen als Hinweis auf Hypokalzämie",
      "C": "Trousseau-Zeichen als Hinweis auf Hyperkaliämie",
      "D": "Babinski-Zeichen als Hinweis auf Hypomagnesiämie"
    },
    "id": 441
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Therapie ist bei symptomatischer Hypokalzämie mit Tetanie angezeigt?",
    "answer": "A",
    "explanation": "Kalziumglukonat behebt die Tetanie rasch, muss aber langsam gegeben werden, besonders bei Digitalistherapie. Schleifendiuretika würden das Kalzium weiter senken.",
    "options": {
      "A": "Langsame intravenöse Gabe von Kalziumglukonat unter EKG-Überwachung",
      "B": "Gabe von Digoxin zur Frequenzkontrolle bei Tachykardie",
      "C": "Schnelle Gabe von Natriumbikarbonat als Bolus mit anschließender Kaliumkontrolle",
      "D": "Gabe von Furosemid zur Kalziumausscheidung über die Niere"
    },
    "id": 442
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche EKG-Veränderung passt zu einer Hyperkalzämie?",
    "answer": "C",
    "explanation": "Hyperkalzämie verkürzt die Plateauphase des Aktionspotenzials und damit die QT-Zeit. Hypokalzämie verlängert dagegen das QT-Intervall.",
    "options": {
      "A": "ST-Hebung in den Ableitungen V1 bis V4",
      "B": "Verlängertes QT-Intervall mit U-Welle",
      "C": "Verkürztes QT-Intervall",
      "D": "Verbreiterter QRS-Komplex mit hohen T-Wellen"
    },
    "id": 443
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient mit Hypokaliämie unter Schleifendiuretikum bleibt trotz mehrfacher Kaliumgabe hypokaliäm. Welcher weitere Wert sollte kontrolliert werden?",
    "answer": "D",
    "explanation": "Magnesiummangel führt zu anhaltendem renalen Kaliumverlust. Der Ersatz von Magnesium ist deshalb Teil der Therapie einer refraktären Hypokaliämie.",
    "options": {
      "A": "Phosphat im Urin",
      "B": "Troponin im Serum",
      "C": "Ammoniak im Plasma",
      "D": "Magnesium im Serum"
    },
    "id": 444
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Eine Patientin mit Torsade de pointes hat ein QT-Intervall von 540 ms. Welche Sofortmaßnahme gehört zur Therapie?",
    "answer": "B",
    "explanation": "Magnesium stabilisiert die Zellmembran und beendet Torsade-Rhythmen häufig, auch bei normalem Serumspiegel. Amiodaron und Sotalol verlängern das QT-Intervall weiter und sind kontraindiziert.",
    "options": {
      "A": "Gabe von Kalziumglukonat 10 Prozent als Bolus",
      "B": "Magnesiumsulfat 2 g intravenös über wenige Minuten",
      "C": "Gabe von Sotalol zur Rhythmuskontrolle",
      "D": "Gabe von Amiodaron als Kurzinfusion zur Rhythmuskontrolle"
    },
    "id": 445
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient mit Eklampsie-Prophylaxe erhält hochdosiert Magnesiumsulfat. Welches klinische Zeichen warnt zuerst vor einer Überdosierung?",
    "answer": "B",
    "explanation": "Zuerst erlöschen die Muskeleigenreflexe, dann folgen Atemdepression und Herzstillstand. Als Antidot dient Kalziumglukonat.",
    "options": {
      "A": "Auftreten einer Tachykardie über 140 pro Minute",
      "B": "Verlust der Patellarsehnenreflexe",
      "C": "Anstieg der Körpertemperatur auf 39 Grad",
      "D": "Erweiterte Pupillen mit Lichtreaktion"
    },
    "id": 446
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Bei einem unterernährten Patienten sinkt das Phosphat nach Beginn einer Ernährungstherapie auf 0,3 mmol/l, außerdem Kalium und Magnesium. Wie nennt man das Krankheitsbild?",
    "answer": "B",
    "explanation": "Bei Nahrungszufuhr verschiebt Insulin Phosphat, Kalium und Magnesium in die Zellen; die Serumspiegel fallen und können Herzrhythmusstörungen auslösen. Thiamin sollte vor Beginn gegeben werden.",
    "options": {
      "A": "Tumorlysesyndrom",
      "B": "Refeeding-Syndrom",
      "C": "Hungerketoazidose",
      "D": "Wernicke-Enzephalopathie als Alleindiagnose"
    },
    "id": 447
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Laborkonstellation ist typisch für ein Tumorlysesyndrom?",
    "answer": "D",
    "explanation": "Der Zerfall von Tumorzellen setzt Kalium, Phosphat und Harnsäure frei; Phosphat bindet Kalzium, sodass dieses sinkt. Prophylaxe: Hydrierung und Rasburicase oder Allopurinol.",
    "options": {
      "A": "Hypernatriämie, Hypomagnesiämie, Hypokaliämie und Hyperkalzämie",
      "B": "Hypokaliämie, Hypophosphatämie, Hypourikämie und Hyperkalzämie als Zeichen des Zellzerfalls",
      "C": "Hyponatriämie, Hypochlorämie, Hyperkalzämie und Hypoglykämie",
      "D": "Hyperkaliämie, Hyperphosphatämie, Hyperurikämie und Hypokalzämie"
    },
    "id": 448
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche arterielle Blutgasanalyse passt zu einer unkompensierten metabolischen Azidose? (pH, pCO2, HCO3)",
    "answer": "C",
    "explanation": "Bei metabolischer Azidose sind pH und Bikarbonat erniedrigt, der pCO2 ist zunächst normal. Eine respiratorische Azidose zeigt dagegen einen erhöhten pCO2, eine metabolische Alkalose einen hohen pH mit hohem Bikarbonat und eine respiratorische Alkalose einen hohen pH mit niedrigem pCO2.",
    "options": {
      "A": "pH 7,20, pCO2 70 mmHg, HCO3 26 mmol/l, Natrium 140 mmol/l",
      "B": "pH 7,52, pCO2 40 mmHg, HCO3 34 mmol/l",
      "C": "pH 7,20, pCO2 38 mmHg, HCO3 14 mmol/l",
      "D": "pH 7,56, pCO2 25 mmHg, HCO3 22 mmol/l"
    },
    "id": 449
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Wie berechnet sich die Anionenlücke ohne Kalium?",
    "answer": "B",
    "explanation": "Normal sind etwa 8 bis 12 mmol/l. Eine erhöhte Anionenlücke zeigt unbekannte Anionen wie Laktat, Ketone oder Toxine an.",
    "options": {
      "A": "Natrium plus Chlorid plus Bikarbonat",
      "B": "Natrium minus Chlorid minus Bikarbonat",
      "C": "Kalium minus Natrium plus Chlorid",
      "D": "Natrium minus Kalium minus Kalzium"
    },
    "id": 450
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient hat Natrium 140, Chlorid 100, Bikarbonat 12 mmol/l und pH 7,18. Wie hoch ist die Anionenlücke und was bedeutet sie?",
    "answer": "C",
    "explanation": "140 minus 100 minus 12 ergibt 28 mmol/l. Das spricht für eine Azidose durch gebildete Säuren, nicht für einen Bikarbonatverlust.",
    "options": {
      "A": "28 mmol/l, normale Anionenlücke, z. B. durch Durchfall",
      "B": "52 mmol/l, erhöhte Anionenlücke, z. B. durch Bikarbonatverlust",
      "C": "28 mmol/l, erhöhte Anionenlücke, z. B. durch Laktat oder Ketone",
      "D": "12 mmol/l, normale Anionenlücke, z. B. durch Nierentubulusazidose"
    },
    "id": 451
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Ursache führt zu einer metabolischen Azidose mit normaler Anionenlücke?",
    "answer": "A",
    "explanation": "Bei Durchfall wird Bikarbonat verloren, Chlorid steigt kompensatorisch an (hyperchlorämische Azidose). Ketone, Methanolmetabolite und Laktat vergrößern die Anionenlücke.",
    "options": {
      "A": "Schwere Durchfallerkrankung mit Bikarbonatverlust",
      "B": "Diabetische Ketoazidose mit Ketonkörpern",
      "C": "Laktatazidose bei Schock",
      "D": "Methanolvergiftung mit Formiatbildung"
    },
    "id": 452
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient mit COPD hat pH 7,28, pCO2 75 mmHg und HCO3 34 mmol/l. Welche Störung liegt am ehesten vor?",
    "answer": "B",
    "explanation": "Der erhöhte pCO2 senkt den pH, das erhöhte Bikarbonat zeigt die renale Retention als Kompensation. Bei akuter Störung wäre das Bikarbonat kaum erhöht.",
    "options": {
      "A": "Metabolische Alkalose ohne Kompensation",
      "B": "Respiratorische Azidose mit renaler Teilkompensation",
      "C": "Metabolische Azidose mit respiratorischer Kompensation durch Hyperventilation und Bikarbonatabfall",
      "D": "Respiratorische Alkalose mit metabolischer Kompensation"
    },
    "id": 453
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Ursache hat eine respiratorische Alkalose?",
    "answer": "A",
    "explanation": "Vermehrte Abatmung von CO2 senkt den pCO2 und hebt den pH. Opioide und COPD führen zu CO2-Retention.",
    "options": {
      "A": "Hyperventilation bei Angst oder Schmerz",
      "B": "Opioidüberdosierung mit Atemdepression",
      "C": "Diabetische Ketoazidose ohne Kompensation",
      "D": "Schwere COPD-Exazerbation"
    },
    "id": 454
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient mit anhaltendem Erbrechen hat pH 7,55, HCO3 38 mmol/l, Chlorid 78 mmol/l und Kalium 2,8 mmol/l. Welche Therapie ist am besten?",
    "answer": "B",
    "explanation": "Es handelt sich um eine chloridsensitive metabolische Alkalose mit Volumenmangel; Chlorid und Kalium korrigieren sie. Bikarbonat würde die Alkalose verstärken.",
    "options": {
      "A": "Gabe von Natriumbikarbonat zur Pufferung",
      "B": "Isotone Kochsalzlösung mit Kaliumsubstitution, bis Volumen und Chlorid aufgefüllt sind",
      "C": "Rückatmung in eine Tüte zur Anhebung des pCO2 als alleinige Maßnahme bei Erbrechen",
      "D": "Gabe von Acetazolamid als Dauertherapie ohne Volumenersatz"
    },
    "id": 455
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Wie lautet die Faustformel (Winter) für den erwarteten pCO2 bei metabolischer Azidose?",
    "answer": "D",
    "explanation": "Bei Bikarbonat 12 erwartet man etwa 26 mmHg. Liegt der gemessene pCO2 deutlich darüber, besteht zusätzlich eine respiratorische Azidose.",
    "options": {
      "A": "pCO2 = Bikarbonat geteilt durch 2 + 40",
      "B": "pCO2 = Bikarbonat + 15, plus oder minus 10",
      "C": "pCO2 = 40 minus Bikarbonat",
      "D": "pCO2 = 1,5 mal Bikarbonat + 8, plus oder minus 2"
    },
    "id": 456
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Welche Vergiftung führt zu einer metabolischen Azidose mit erhöhter Anionenlücke und osmolarer Lücke?",
    "answer": "D",
    "explanation": "Die Alkohole werden zu Säuren verstoffwechselt (Glykolsäure, Oxalsäure, Ameisensäure) und erhöhen sowohl die Anionenlücke als auch die Osmolalität. Therapie: Fomepizol und Dialyse.",
    "options": {
      "A": "Vergiftung mit Kohlenmonoxid ohne Laktat",
      "B": "Barbituratvergiftung ohne Hypoventilation",
      "C": "Digitalisintoxikation",
      "D": "Ethylenglykol- oder Methanolintoxikation"
    },
    "id": 457
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Wann ist die Gabe von Natriumbikarbonat bei metabolischer Azidose am ehesten gerechtfertigt?",
    "answer": "A",
    "explanation": "Bikarbonat bringt bei leichter bis mäßiger Azidose keinen Nutzen und kann Hypokaliämie, Hypernatriämie und intrazelluläre Azidose verursachen. Die Ursache muss behandelt werden.",
    "options": {
      "A": "Bei schwerer Azidose mit pH unter 7,1 und akutem Nierenversagen oder Vergiftung",
      "B": "Bei Laktatazidose mit pH unter 7,35 zur Vorbeugung",
      "C": "Bei respiratorischer Azidose zur raschen Normalisierung",
      "D": "Bei diabetischer Ketoazidose mit pH 7,25 zur schnellen Normalisierung des Blutes"
    },
    "id": 458
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Ein Patient nimmt Acetylsalicylsäure in toxischer Dosis ein. Welche Blutgasveränderung ist früh typisch?",
    "answer": "A",
    "explanation": "Salicylate stimulieren das Atemzentrum und entkoppeln die Atmungskette. Alkalisierung des Urins und Dialyse sind die Therapie bei schwerer Vergiftung.",
    "options": {
      "A": "Respiratorische Alkalose, später metabolische Azidose mit erhöhter Anionenlücke",
      "B": "Isolierte respiratorische Azidose von Beginn an mit Hyperkapnie und Atemdepression",
      "C": "Isolierte metabolische Alkalose mit Hypokaliämie",
      "D": "Normale Blutgase mit Hyperkaliämie"
    },
    "id": 459
  },
  {
    "domain": "ne_elektrolyte_sbh",
    "question": "Wie verändert sich das Bikarbonat bei akuter respiratorischer Azidose mit einem pCO2-Anstieg um 10 mmHg ungefähr?",
    "answer": "B",
    "explanation": "Bei akuter Retention puffert nur das Gewebe, deshalb steigt das Bikarbonat gering (etwa 1 mmol/l pro 10 mmHg). Bei chronischer Störung sind es etwa 3,5 bis 4 mmol/l.",
    "options": {
      "A": "Es bleibt unverändert und der pH normalisiert sich",
      "B": "Es steigt um etwa 1 mmol/l",
      "C": "Es sinkt um etwa 2 mmol/l",
      "D": "Es steigt um etwa 10 mmol/l"
    },
    "id": 460
  },
  {
    "domain": "en_diabetes",
    "question": "Ein 54-jähriger Mann hat bei zwei Terminen an verschiedenen Tagen eine Nüchternplasmaglukose von 131 und 128 mg/dl; der HbA1c liegt bei 6,2 Prozent. Welche Diagnose trifft zu?",
    "options": {
      "A": "Normalbefund, da Nüchternwerte bis 140 mg/dl noch als unauffällig gelten",
      "B": "Gestörte Nüchternglukose, da der HbA1c unter dem Grenzwert von 6,5 Prozent liegt",
      "C": "Diabetes mellitus, da zweimal ein Nüchternwert von mindestens 126 mg/dl vorliegt",
      "D": "Diabetes erst nach zusätzlicher Bestätigung durch einen oralen Glukosetoleranztest"
    },
    "answer": "C",
    "explanation": "Zwei Nüchternwerte von mindestens 126 mg/dl (7,0 mmol/l) sichern die Diagnose, der HbA1c muss nicht zusätzlich erhöht sein. Die gestörte Nüchternglukose umfasst 100 bis 125 mg/dl. Ein oGTT ist bei eindeutigen Nüchternwerten nicht erforderlich.",
    "id": 461
  },
  {
    "domain": "en_diabetes",
    "question": "Bei einer 47-jährigen Frau beträgt die Nüchternglukose 98 mg/dl, der 2-Stunden-Wert im 75-g-oGTT 165 mg/dl. Wie lautet die Einordnung?",
    "options": {
      "A": "Normale Glukosetoleranz, weil der 2-Stunden-Wert unter 200 mg/dl bleibt",
      "B": "Manifester Diabetes mellitus, weil der 2-Stunden-Wert über 140 mg/dl liegt",
      "C": "Gestörte Glukosetoleranz, ein Prädiabetes-Zustand",
      "D": "Gestörte Nüchternglukose, weil der Nüchternwert unter 100 mg/dl liegt"
    },
    "answer": "C",
    "explanation": "Ein 2-Stunden-Wert von 140 bis 199 mg/dl bei Nüchternwert unter 126 mg/dl ist eine gestörte Glukosetoleranz. Ein Diabetes würde erst ab 200 mg/dl vorliegen. Die Nüchternglukose ist hier normal und erlaubt keine Einordnung als gestörte Nüchternglukose.",
    "id": 462
  },
  {
    "domain": "en_diabetes",
    "question": "Ein beschwerdefreier 61-Jähriger hat bei der Vorsorge einen HbA1c von 6,8 Prozent. Wie gehen Sie vor?",
    "options": {
      "A": "Mit einer zweiten Messung bestätigen, etwa durch erneuten HbA1c oder Nüchternglukose",
      "B": "Die Diagnose Diabetes ist gesichert, eine Insulintherapie sollte sofort beginnen",
      "C": "Es liegt ein Prädiabetes vor, weil der Grenzwert für Diabetes bei 7,0 Prozent liegt",
      "D": "Der Wert ist unauffällig, ein Screening wird erst in fünf Jahren wiederholt"
    },
    "answer": "A",
    "explanation": "Der Grenzwert für Diabetes beträgt 6,5 Prozent (48 mmol/mol). Ohne Symptome sollte der auffällige Wert durch eine zweite Messung bestätigt werden. Eine sofortige Insulintherapie ist bei einem beschwerdefreien Typ-2-Verdacht nicht indiziert.",
    "id": 463
  },
  {
    "domain": "en_diabetes",
    "question": "Eine 35-Jährige klagt über Durst, Polyurie und einen Gewichtsverlust von 5 kg. Die zufällig gemessene Plasmaglukose beträgt 260 mg/dl. Was folgt daraus?",
    "options": {
      "A": "Die Diagnose ist erst nach drei Messungen an verschiedenen Tagen zulässig",
      "B": "Es braucht zuerst einen oGTT, weil Gelegenheitswerte diagnostisch nicht verwertbar sind",
      "C": "Der Wert ist als Prädiabetes zu werten, solange der HbA1c nicht bekannt ist",
      "D": "Die Diagnose Diabetes mellitus ist gestellt, eine weitere Bestätigung ist nicht nötig"
    },
    "answer": "D",
    "explanation": "Ein Gelegenheitswert von mindestens 200 mg/dl zusammen mit klassischen Symptomen wie Polyurie, Polydipsie und Gewichtsverlust genügt zur Diagnose. Ein oGTT wäre bei dieser Konstellation überflüssig und verzögert die Therapie.",
    "id": 464
  },
  {
    "domain": "en_diabetes",
    "question": "Eine Patientin mit hämolytischer Anämie hat einen HbA1c von 5,0 Prozent, ihre Nüchternglukosen liegen jedoch wiederholt bei 150 mg/dl. Wie erklären Sie die Diskrepanz?",
    "options": {
      "A": "Die verkürzte Lebensdauer der Erythrozyten täuscht einen zu niedrigen HbA1c vor",
      "B": "Der HbA1c spiegelt nur die letzten drei Tage wider und ist daher unzuverlässig",
      "C": "Der HbA1c steigt bei Anämie, hier muss ein Laborfehler vorliegen",
      "D": "Die Nüchternwerte sind falsch hoch, weil Hämolyse die Glukosemessung verfälscht"
    },
    "answer": "A",
    "explanation": "Der HbA1c bildet etwa acht bis zwölf Wochen ab. Bei hämolytischer Anämie oder Blutverlust ist die Erythrozytenlebensdauer verkürzt, und der Wert fällt falsch niedrig aus. Dann sind Glukosemessungen oder Fructosamin aussagekräftiger.",
    "id": 465
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Labor meldet eine Nüchternglukose von 7,0 mmol/l. Welchem Wert in mg/dl entspricht das ungefähr?",
    "options": {
      "A": "Etwa 100 mg/dl",
      "B": "Etwa 126 mg/dl",
      "C": "Etwa 180 mg/dl",
      "D": "Etwa 70 mg/dl"
    },
    "answer": "B",
    "explanation": "Zur Umrechnung wird der Wert in mmol/l mit etwa 18 multipliziert. 7,0 mal 18 ergibt rund 126 mg/dl, den diagnostischen Grenzwert der Nüchternglukose.",
    "id": 466
  },
  {
    "domain": "en_diabetes",
    "question": "Ein 19-jähriger, schlanker Mann verliert in sechs Wochen 8 kg, trinkt viel und hat eine Glukose von 480 mg/dl mit Ketonen im Urin. Welche Untersuchung stützt den Verdacht auf Typ-1-Diabetes am besten?",
    "options": {
      "A": "Sonografie des Pankreas zur Suche nach Konkrementen",
      "B": "Bestimmung des Lipidprofils und des Lipoprotein(a)",
      "C": "Inselautoantikörper (GAD, IA-2, ZnT8) und C-Peptid",
      "D": "Oraler Glukosetoleranztest mit 75 g Glukose"
    },
    "answer": "C",
    "explanation": "Beim Typ-1-Diabetes finden sich meist Autoantikörper gegen Inselantigene und ein niedriges C-Peptid als Zeichen des Insulinmangels. Ein oGTT ist bei dieser ausgeprägten Hyperglykämie nicht nötig und potenziell gefährlich.",
    "id": 467
  },
  {
    "domain": "en_diabetes",
    "question": "Ein 72-Jähriger nimmt dreimal täglich 1000 mg Metformin, die aktuelle eGFR beträgt 28 ml/min. Was ist zu tun?",
    "options": {
      "A": "Nur auf die Retardform wechseln, die Dosis aber beibehalten",
      "B": "Metformin auf 3 mal 1500 mg steigern, um die Wirkung zu erhalten",
      "C": "Metformin absetzen und eine alternative Therapie wählen",
      "D": "Metformin in unveränderter Dosis weitergeben und die Nierenwerte in einem Jahr kontrollieren"
    },
    "answer": "C",
    "explanation": "Unter einer eGFR von 30 ml/min ist Metformin wegen der Gefahr einer Laktatazidose kontraindiziert. Bei eGFR zwischen 30 und 44 wird die Dosis reduziert. Eine Retardform ändert die Kontraindikation nicht.",
    "id": 468
  },
  {
    "domain": "en_diabetes",
    "question": "Eine 66-Jährige mit Typ-2-Diabetes erhält 2000 mg Metformin täglich; die eGFR fällt auf 40 ml/min. Wie reagieren Sie?",
    "options": {
      "A": "Metformin sofort absetzen, da die Grenze bei 60 ml/min liegt",
      "B": "Die Dosis belassen, weil erst unter 15 ml/min eingegriffen wird",
      "C": "Die Tagesdosis auf höchstens 1000 mg reduzieren",
      "D": "Die Dosis auf 3000 mg erhöhen, um die Wirkung zu erhalten"
    },
    "answer": "C",
    "explanation": "Bei einer eGFR von 30 bis 44 ml/min wird die Metformindosis reduziert, meist auf höchstens 1000 mg täglich. Eine Kontraindikation besteht erst unter 30 ml/min. Eine Dosissteigerung würde das Laktatazidoserisiko erhöhen.",
    "id": 469
  },
  {
    "domain": "en_diabetes",
    "question": "Bei einem Patienten mit Metformintherapie und akutem Nierenversagen (eGFR 24 ml/min) steht eine CT mit jodhaltigem Kontrastmittel an. Was ist richtig?",
    "options": {
      "A": "Die Untersuchung ohne Anpassung durchführen, da Metformin Kontrastmittel neutralisiert",
      "B": "Metformin weitergeben und zusätzlich die Dosis am Untersuchungstag verdoppeln",
      "C": "Metformin nur eine Stunde vor der Gabe weglassen und danach wieder starten",
      "D": "Metformin pausieren und die Nierenfunktion nach der Untersuchung kontrollieren"
    },
    "answer": "D",
    "explanation": "Bei stark eingeschränkter Nierenfunktion droht nach Kontrastmittel eine weitere Verschlechterung, und Metformin kann sich anreichern. Es wird pausiert, bis die Nierenfunktion stabil ist. Eine Dosisverdopplung wäre gefährlich.",
    "id": 470
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Patient nimmt seit zehn Jahren Metformin und hat zunehmend Missempfindungen in den Füßen sowie eine makrozytäre Anämie. Welche Ursache sollten Sie prüfen?",
    "options": {
      "A": "Vitamin-B12-Mangel als Folge der Langzeittherapie mit Metformin",
      "B": "Hypothyreose als typische Nebenwirkung von Metformin",
      "C": "Folsäureüberschuss durch die Dauermedikation",
      "D": "Eisenüberladung durch verminderte Ausscheidung"
    },
    "answer": "A",
    "explanation": "Metformin kann bei langer Anwendung die Vitamin-B12-Aufnahme im Ileum verringern. Folgen sind makrozytäre Anämie und Neuropathie. Der Spiegel sollte kontrolliert und bei Mangel substituiert werden.",
    "id": 471
  },
  {
    "domain": "en_diabetes",
    "question": "Welche Situation erfordert bei einem Patienten unter Metformin das vorübergehende Absetzen?",
    "options": {
      "A": "Eine stabile arterielle Hypertonie unter Ramipril und Amlodipin",
      "B": "Eine Gewichtsabnahme von 3 kg in drei Monaten unter Diät",
      "C": "Ein leichter HbA1c-Anstieg von 7,0 auf 7,4 Prozent unter Therapie",
      "D": "Schwere Dehydratation durch Erbrechen und Durchfall mit Kreatininanstieg"
    },
    "answer": "D",
    "explanation": "Bei Dehydratation mit Nierenfunktionsverschlechterung, Sepsis oder Hypoxie steigt das Laktatazidoserisiko, daher wird Metformin vorübergehend pausiert. Ein leichter HbA1c-Anstieg oder eine kontrollierte Hypertonie sind dafür kein Grund.",
    "id": 472
  },
  {
    "domain": "en_diabetes",
    "question": "Eine 60-Jährige unter Metformin und Empagliflozin klagt über Juckreiz und Brennen im Genitalbereich. Es zeigt sich ein weißlicher Belag. Was ist die wahrscheinliche Ursache und das Vorgehen?",
    "options": {
      "A": "Genitalmykose durch die Glukosurie; lokale Antimykotika, Therapie meist fortführbar",
      "B": "Bakterielle Sepsis; Notaufnahme und intravenöse Antibiose",
      "C": "Allergie gegen Metformin; sofortiges Absetzen und Kortison systemisch",
      "D": "Hypoglykämie-Folge; Dosisverdopplung des SGLT2-Hemmers"
    },
    "answer": "A",
    "explanation": "SGLT2-Hemmer führen zu Glukosurie und begünstigen Genitalmykosen. Meist genügen lokale Antimykotika und Hygieneberatung. Ein Abbruch der Therapie ist nur bei wiederholten oder schweren Infektionen nötig.",
    "id": 473
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Typ-2-Diabetiker unter Dapagliflozin kommt mit Übelkeit, Bauchschmerzen und Tachypnoe. Die Glukose beträgt 190 mg/dl, der pH 7,15, Ketone sind stark positiv. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Laktatazidose durch Metformin allein bei normalem Laktat",
      "B": "Hypoglykämie mit kompensatorischer Hyperventilation",
      "C": "Euglykämische diabetische Ketoazidose unter SGLT2-Hemmer",
      "D": "Hyperosmolares hyperglykämisches Syndrom"
    },
    "answer": "C",
    "explanation": "SGLT2-Hemmer können eine Ketoazidose auslösen, die wegen der Glukosurie nur mäßig erhöhte Glukosewerte zeigt. Ein HHS hat kaum Ketone und eine viel höhere Glukose. Das Präparat muss abgesetzt und die Ketoazidose behandelt werden.",
    "id": 474
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Patient mit Typ-2-Diabetes unter Empagliflozin soll in fünf Tagen elektiv operiert werden. Was empfehlen Sie?",
    "options": {
      "A": "Die Einnahme bis zur Narkoseeinleitung unverändert fortsetzen",
      "B": "Den SGLT2-Hemmer mehrere Tage vor dem Eingriff pausieren, um eine Ketoazidose zu vermeiden",
      "C": "Ihn gegen ein Sulfonylharnstoffpräparat in hoher Dosis austauschen",
      "D": "Die Dosis am Operationstag verdoppeln, um die Stoffwechsellage zu stabilisieren"
    },
    "answer": "B",
    "explanation": "Vor Operationen mit Nüchternphase und Stress steigt das Risiko einer Ketoazidose. SGLT2-Hemmer werden daher einige Tage vorher pausiert. Eine Dosisverdopplung wäre falsch.",
    "id": 475
  },
  {
    "domain": "en_diabetes",
    "question": "Ein 68-Jähriger mit Typ-2-Diabetes und Herzinsuffizienz (EF 30 Prozent) hat einen HbA1c von 7,0 Prozent. Welche Ergänzung ist besonders sinnvoll?",
    "options": {
      "A": "Ein SGLT2-Hemmer wegen des Nutzens bei Herzinsuffizienz",
      "B": "Ein Sulfonylharnstoff zur stärkeren Glukosesenkung",
      "C": "Pioglitazon wegen der Verbesserung der Insulinempfindlichkeit",
      "D": "Ein Glitazon in Kombination mit Insulin"
    },
    "answer": "A",
    "explanation": "SGLT2-Hemmer senken Krankenhausaufnahmen und Mortalität bei Herzinsuffizienz, auch bei Patienten mit Diabetes. Pioglitazon fördert Ödeme und ist bei Herzinsuffizienz kontraindiziert.",
    "id": 476
  },
  {
    "domain": "en_diabetes",
    "question": "Welche Vorerkrankung in der Familie ist eine Kontraindikation für ein GLP-1-Rezeptoragonist wie Semaglutid?",
    "options": {
      "A": "Hashimoto-Thyreoiditis ohne Funktionsstörung, TPO-positiv",
      "B": "Medulläres Schilddrüsenkarzinom oder multiple endokrine Neoplasie Typ 2",
      "C": "Typ-1-Diabetes bei einem Geschwister mit frühem Krankheitsbeginn",
      "D": "Rheumatoide Arthritis bei der Mutter mit Methotrexat-Therapie"
    },
    "answer": "B",
    "explanation": "GLP-1-Agonisten sind bei medullärem Schilddrüsenkarzinom und MEN 2 in der Eigen- oder Familienanamnese kontraindiziert. Die anderen Erkrankungen sind kein Ausschlussgrund.",
    "id": 477
  },
  {
    "domain": "en_diabetes",
    "question": "Eine 58-Jährige erhält seit zwei Monaten Semaglutid und entwickelt kolikartige Oberbauchschmerzen mit Gürtelschmerz; die Lipase ist auf das Sechsfache erhöht. Was tun Sie?",
    "options": {
      "A": "Die Dosis halbieren und ambulant weiter beobachten",
      "B": "Auf einen Sulfonylharnstoff wechseln und die Lipase nach vier Wochen prüfen",
      "C": "Die Beschwerden als harmlose Nebenwirkung der Anfangsphase deuten",
      "D": "Semaglutid absetzen und eine akute Pankreatitis stationär behandeln"
    },
    "answer": "D",
    "explanation": "Eine Lipase über dem Dreifachen der Norm mit typischen Schmerzen spricht für eine akute Pankreatitis, ein seltenes Risiko der GLP-1-Therapie. Das Präparat wird abgesetzt, und es erfolgt eine stationäre Behandlung.",
    "id": 478
  },
  {
    "domain": "en_diabetes",
    "question": "Ein 80-jähriger Patient mit Niereninsuffizienz nimmt Glimepirid. Er wird somnolent aufgefunden, die Glukose beträgt 38 mg/dl. Nach i.v.-Glukose erwacht er. Warum ist eine stationäre Überwachung nötig?",
    "options": {
      "A": "Sulfonylharnstoffe wirken bei Niereninsuffizienz verlängert, die Hypoglykämie kann erneut auftreten",
      "B": "Glukose i.v. verursacht verzögert eine Ketoazidose",
      "C": "Glimepirid hemmt die Glukoneogenese erst nach 72 Stunden",
      "D": "Das Erwachen beweist, dass kein Rückfall droht, die Überwachung dient der Formalität"
    },
    "answer": "A",
    "explanation": "Sulfonylharnstoffe stimulieren die Insulinfreisetzung, und ihre Metabolite reichern sich bei Niereninsuffizienz an. Die Hypoglykämie kann Stunden bis Tage wiederkehren, daher sind Überwachung und wiederholte Glukosekontrollen nötig.",
    "id": 479
  },
  {
    "domain": "en_diabetes",
    "question": "Bei welchem Patienten ist Pioglitazon kontraindiziert?",
    "options": {
      "A": "Bei einem Patienten mit leicht erhöhtem LDL-Cholesterin",
      "B": "Bei einem Patienten mit Adipositas und Insulinresistenz",
      "C": "Bei einem Patienten mit Gicht in der Vorgeschichte",
      "D": "Bei einem Patienten mit Herzinsuffizienz im Stadium NYHA III"
    },
    "answer": "D",
    "explanation": "Glitazone führen zu Natrium- und Wasserretention und können eine Herzinsuffizienz verschlechtern. Sie sind daher bei Herzinsuffizienz kontraindiziert. Adipositas oder Insulinresistenz sind eher der Anlass für den Einsatz.",
    "id": 480
  },
  {
    "domain": "en_diabetes",
    "question": "Welche Eigenschaft trifft für DPP-4-Hemmer wie Sitagliptin zu?",
    "options": {
      "A": "Sie verursachen häufig schwere Hypoglykämien auch ohne Kombination",
      "B": "Sie führen zu einer ausgeprägten Gewichtsabnahme von mehreren Kilogramm",
      "C": "Sie sind bei fortgeschrittener Herzinsuffizienz die Therapie der ersten Wahl",
      "D": "Sie sind gewichtsneutral und verursachen allein selten eine Hypoglykämie"
    },
    "answer": "D",
    "explanation": "DPP-4-Hemmer erhöhen glukoseabhängig die Insulinfreisetzung, sind gewichtsneutral und lösen allein selten Unterzuckerungen aus. Der Gewichtsverlust ist ein Merkmal der GLP-1-Agonisten.",
    "id": 481
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Patient unter Acarbose bekommt eine symptomatische Hypoglykämie. Welche Maßnahme ist korrekt?",
    "options": {
      "A": "Ein Stück Vollkornbrot essen lassen, weil Ballaststoffe die Aufnahme beschleunigen",
      "B": "Traubenzucker (Glukose) geben, da normaler Haushaltszucker nur verzögert aufgenommen wird",
      "C": "Haushaltszucker in Wasser auflösen und trinken lassen",
      "D": "Acarbose-Dosis sofort verdoppeln, um den Abbau zu fördern"
    },
    "answer": "B",
    "explanation": "Acarbose hemmt die alpha-Glukosidasen und verzögert die Spaltung von Disacchariden wie Haushaltszucker. Bei Hypoglykämie wirkt daher nur reine Glukose rasch. Brot wirkt zu langsam.",
    "id": 482
  },
  {
    "domain": "en_diabetes",
    "question": "Ein 63-jähriger Mann mit Typ-2-Diabetes und bekannter koronarer Herzkrankheit hat unter Metformin einen HbA1c von 7,8 Prozent. Welche Ergänzung ist nach aktuellen Empfehlungen sinnvoll?",
    "options": {
      "A": "Metformin absetzen und zunächst die Ernährungstherapie intensivieren",
      "B": "Ein Sulfonylharnstoff als bevorzugte Ergänzung wegen guter Wirkung bei KHK",
      "C": "Ein Glitazon zur Steigerung der Insulinwirkung im peripheren Gewebe",
      "D": "Ein SGLT2-Hemmer oder GLP-1-Agonist mit nachgewiesenem kardiovaskulärem Nutzen"
    },
    "answer": "D",
    "explanation": "Bei Typ-2-Diabetes mit atherosklerotischer Erkrankung werden Substanzen mit belegtem kardiovaskulärem Nutzen bevorzugt, also bestimmte SGLT2-Hemmer oder GLP-1-Agonisten. Sulfonylharnstoffe haben dafür keinen Vorteil und bergen Hypoglykämierisiken.",
    "id": 483
  },
  {
    "domain": "en_diabetes",
    "question": "Ein 59-Jähriger mit Typ-2-Diabetes hat eine eGFR von 40 ml/min und eine Albuminurie von 300 mg/g. Welche Therapie gehört zusätzlich zur Blutzuckertherapie?",
    "options": {
      "A": "Ein nichtsteroidales Antirheumatikum zur Schmerzprophylaxe",
      "B": "Ein ACE-Hemmer oder AT1-Blocker sowie ein SGLT2-Hemmer zum Nierenschutz",
      "C": "Eine kaliumreiche Diät zur Stabilisierung der Nierenfunktion",
      "D": "Ein Schleifendiuretikum als Standardtherapie der Albuminurie"
    },
    "answer": "B",
    "explanation": "Bei diabetischer Nephropathie mit Albuminurie verzögern RAAS-Blocker und SGLT2-Hemmer das Fortschreiten. NSAR schaden der Niere.",
    "id": 484
  },
  {
    "domain": "en_diabetes",
    "question": "Eine 62-Jährige mit Typ-2-Diabetes soll mit Insulin beginnen. Was ist ein übliches Vorgehen?",
    "options": {
      "A": "Eine feste Mischinsulin-Dosis von 100 IE ohne Kontrolle",
      "B": "Basalinsulin abends, etwa 10 IE, und Titration nach den Nüchternblutzuckern",
      "C": "Sofort eine Basis-Bolus-Therapie mit fünf Injektionen täglich",
      "D": "Nur kurzwirksames Insulin vor dem Schlafen"
    },
    "answer": "B",
    "explanation": "Der Einstieg erfolgt oft mit Basalinsulin (etwa 10 IE oder 0,1 bis 0,2 IE/kg), das nach dem Nüchternblutzucker angepasst wird. Das ist einfach und hypoglykämiearm. Kurzwirksames Insulin vor dem Schlafen erhöht das Risiko nächtlicher Hypoglykämien.",
    "id": 485
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Typ-1-Diabetiker spritzt um 22 Uhr NPH-Insulin und hat regelmäßig gegen 3 Uhr morgens eine Hypoglykämie. Was erklärt das?",
    "options": {
      "A": "Der Wirkgipfel von NPH-Insulin liegt etwa vier bis sechs Stunden nach der Injektion",
      "B": "NPH-Insulin wirkt gleichmäßig ohne ausgeprägten Wirkgipfel über 24 Stunden, daher andere Ursache",
      "C": "NPH-Insulin beginnt erst nach zehn Stunden zu wirken und führt deshalb zu Werten am Morgen",
      "D": "Die Hypoglykämie entsteht durch Glukagonausschüttung am Morgen bei zu viel Insulin"
    },
    "answer": "A",
    "explanation": "NPH-Insulin ist ein Verzögerungsinsulin mit ausgeprägtem Wirkgipfel nach vier bis sechs Stunden. Bei Gabe zur Nacht fällt dieser in die frühen Morgenstunden. Glargin oder Degludec wirken gleichmäßiger.",
    "id": 486
  },
  {
    "domain": "en_diabetes",
    "question": "Welches Vorgehen gilt für Normalinsulin (Humaninsulin) im Vergleich zu schnellen Insulinanaloga?",
    "options": {
      "A": "Humaninsulin wird direkt nach dem Essen gespritzt, Analoga eine Stunde vorher, damit der Wirkbeginn zum Glukoseanstieg passt",
      "B": "Humaninsulin wirkt sofort, Analoga erst nach 60 Minuten, weshalb Analoga vor dem Essen gespritzt werden",
      "C": "Beide benötigen einen Abstand von zwei Stunden vor dem Essen, weil die Resorption aus dem Fettgewebe verzögert ist",
      "D": "Humaninsulin braucht einen Spritz-Ess-Abstand von etwa 20 bis 30 Minuten, Analoga werden direkt zur Mahlzeit gespritzt"
    },
    "answer": "D",
    "explanation": "Humaninsulin setzt langsamer ein und benötigt einen Spritz-Ess-Abstand. Schnelle Analoga wie Lispro oder Aspart wirken innerhalb weniger Minuten und werden unmittelbar zum Essen gegeben.",
    "id": 487
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Patient mit intensivierter Insulintherapie plant eine Mahlzeit mit 60 g Kohlenhydraten. Sein Faktor beträgt 1 IE pro 10 g, der Blutzucker liegt bei 220 mg/dl, Ziel ist 120 mg/dl, und 1 IE senkt ihn um 40 mg/dl. Wie viele IE spritzt er insgesamt?",
    "options": {
      "A": "6 IE, die Korrektur ist bei dem Wert nicht nötig",
      "B": "2,5 IE, weil nur die Korrektur zählt",
      "C": "10,5 IE (6 IE für das Essen plus 4,5 IE zur Korrektur)",
      "D": "8,5 IE (6 IE für das Essen plus 2,5 IE zur Korrektur)"
    },
    "answer": "D",
    "explanation": "Das Essen erfordert 60 g geteilt durch 10 g, also 6 IE. Die Korrektur beträgt (220 minus 120) geteilt durch 40, also 2,5 IE. Zusammen ergeben sich 8,5 IE.",
    "id": 488
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Typ-1-Diabetiker spritzt täglich insgesamt 36 IE eines schnellen Analogons und Basalinsulin zusammen. Nach der 1800er-Regel: Um wie viel senkt 1 IE schnelles Insulin den Blutzucker ungefähr?",
    "options": {
      "A": "Um etwa 5 mg/dl",
      "B": "Um etwa 100 mg/dl",
      "C": "Um etwa 50 mg/dl",
      "D": "Um etwa 18 mg/dl"
    },
    "answer": "C",
    "explanation": "Die 1800er-Regel teilt 1800 durch die Tagesgesamtdosis. 1800 geteilt durch 36 ergibt 50, also senkt 1 IE den Blutzucker um rund 50 mg/dl. Die Regel gilt als grobe Orientierung und wird individuell angepasst.",
    "id": 489
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Typ-1-Diabetiker hat morgens um 7 Uhr 210 mg/dl, obwohl er um 3 Uhr nachts 105 mg/dl hatte. Welches Phänomen ist die wahrscheinliche Ursache?",
    "options": {
      "A": "Ein Messfehler durch kalte Fingerkuppen und zu wenig Blut auf dem Teststreifen, Kontrolle mit Venenblut",
      "B": "Verzögerte Resorption durch Lipohypertrophie am Bauch mit Spätwirkung des Basalinsulins",
      "C": "Dawn-Phänomen durch Anstieg von Cortisol und Wachstumshormon in den frühen Morgenstunden",
      "D": "Hypoglykämie mit Gegenregulation durch Adrenalin um 3 Uhr (Somogyi-Effekt) und reaktivem Anstieg am Morgen"
    },
    "answer": "C",
    "explanation": "Das Dawn-Phänomen beschreibt einen morgendlichen Anstieg durch Gegenregulationshormone bei stabil niedrigen Werten in der Nacht. Die Basalinsulin-Dosierung oder der Gabezeitpunkt wird angepasst.",
    "id": 490
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Patient spritzt seit Jahren stets an dieselbe Stelle des Bauchs; dort tastet er Knoten. Die Blutzuckerwerte schwanken stark. Was ist die wahrscheinliche Ursache?",
    "options": {
      "A": "Lymphödem durch Lymphabflussstörung; Insulin künftig in eine oberflächliche Vene spritzen",
      "B": "Chronische Pankreatitis mit Insulinmangel; Insulindosis deutlich erhöhen",
      "C": "Lipohypertrophie mit unregelmäßiger Insulinresorption; Injektionsstellen wechseln",
      "D": "Allergische Reaktion auf Insulin; auf Metformin als Ersatz wechseln"
    },
    "answer": "C",
    "explanation": "Wiederholte Injektionen an derselben Stelle führen zu Fettgewebsverdickungen, in denen Insulin unberechenbar aufgenommen wird. Die Injektionsstellen müssen gewechselt werden, die Dosis wird danach oft reduziert.",
    "id": 491
  },
  {
    "domain": "en_diabetes",
    "question": "Bei einem Typ-1-Diabetiker mit Insulinpumpe fällt die Pumpe unbemerkt aus; er hat Übelkeit, die Glukose steigt auf 380 mg/dl. Warum entwickelt sich rasch eine Ketoazidose?",
    "options": {
      "A": "Kurzwirksames Insulin wirkt noch bis zu 48 Stunden nach dem Ausfall der Pumpe im Gewebe nach",
      "B": "Die Pumpe setzt bei Ausfall zusätzlich Glukagon frei, welches die Lipolyse und Ketonbildung anregt",
      "C": "Nach Ausfall sinkt der Glukosespiegel zunächst auf Normalwerte ab, später entsteht eine Ketose",
      "D": "Die Pumpe gibt nur kurzwirksames Insulin ab und es gibt kein Depot, daher entsteht rasch ein Insulinmangel"
    },
    "answer": "D",
    "explanation": "Pumpen geben ein schnelles Insulin ab, ein Depot besteht kaum. Bei Ausfall droht schon nach wenigen Stunden ein absoluter Insulinmangel mit Ketoazidose. Sofort wird mit dem Pen gespritzt und die Ketone werden geprüft.",
    "id": 492
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Typ-1-Diabetiker hat eine fieberhafte Gastroenteritis, isst kaum und fragt, ob er sein Basalinsulin weglassen soll. Was raten Sie?",
    "options": {
      "A": "Metformin hinzunehmen und das Basalinsulin zu halbieren, weil bei Fieber der Bedarf sinkt",
      "B": "Basalinsulin weitergeben, Blutzucker und Ketone häufiger messen und Flüssigkeit trinken",
      "C": "Mahlzeiteninsulin nach Bedarf spritzen und das Basalinsulin pausieren",
      "D": "Das gesamte Insulin für 24 Stunden pausieren, da kaum gegessen wird und Hypoglykämien drohen"
    },
    "answer": "B",
    "explanation": "Bei Typ-1-Diabetes besteht ein absoluter Insulinmangel, deshalb darf das Basalinsulin auch bei Krankheit nicht fehlen. Infekte erhöhen den Bedarf. Häufigere Kontrollen von Zucker und Ketonen und ausreichende Flüssigkeit sind wichtig.",
    "id": 493
  },
  {
    "domain": "en_diabetes",
    "question": "Ab welchem Wert spricht man bei Menschen mit Diabetes von einer Hypoglykämie des Levels 1 und wann von einer schweren Hypoglykämie?",
    "options": {
      "A": "Unter 54 mg/dl; schwer ist sie nur bei Krampfanfall",
      "B": "Unter 40 mg/dl; schwer ist sie bei jedem Absinken unter 50 mg/dl",
      "C": "Unter 100 mg/dl; schwer ist sie ab 90 mg/dl",
      "D": "Unter 70 mg/dl; schwer ist sie, wenn Fremdhilfe zur Behandlung nötig ist"
    },
    "answer": "D",
    "explanation": "Als Alarmwert gilt ein Glukosewert unter 70 mg/dl (3,9 mmol/l). Eine schwere Hypoglykämie ist durch kognitive Einschränkung definiert, bei der Fremdhilfe nötig ist, unabhängig vom genauen Messwert.",
    "id": 494
  },
  {
    "domain": "en_diabetes",
    "question": "Ein wacher, kooperativer Patient mit Typ-1-Diabetes hat 55 mg/dl und zittert. Was ist die richtige Erstmaßnahme?",
    "options": {
      "A": "Intramuskuläres Glukagon, auch bei erhaltenem Bewusstsein zur raschen Anhebung des Blutzuckers",
      "B": "Zusätzliches Insulin, um die Gegenregulation zu stoppen und den Blutzucker zu stabilisieren",
      "C": "Eine Tafel Schokolade, da Fett die Aufnahme beschleunigt, und Kontrolle nach einer Stunde",
      "D": "15 bis 20 g schnell resorbierbare Kohlenhydrate, etwa Traubenzucker, und Kontrolle nach 15 Minuten"
    },
    "answer": "D",
    "explanation": "Bei erhaltenem Bewusstsein werden rasch verfügbare Kohlenhydrate in einer Menge von 15 bis 20 g gegeben. Fett verzögert die Aufnahme. Glukagon ist für Patienten gedacht, die nicht schlucken können.",
    "id": 495
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Typ-1-Diabetiker liegt bewusstlos am Boden, die Glukose beträgt 28 mg/dl, ein venöser Zugang ist nicht möglich. Was ist die beste Maßnahme?",
    "options": {
      "A": "Hydrocortison 100 mg oral",
      "B": "Traubenzucker in den Mund geben und warten",
      "C": "Normalinsulin subkutan zur Stabilisierung",
      "D": "1 mg Glukagon intramuskulär oder subkutan"
    },
    "answer": "D",
    "explanation": "Bei Bewusstlosigkeit darf nichts oral gegeben werden, wegen der Aspirationsgefahr. Ohne i.v.-Zugang ist Glukagon intramuskulär oder subkutan die Alternative. Es mobilisiert Glykogen aus der Leber.",
    "id": 496
  },
  {
    "domain": "en_diabetes",
    "question": "Ein bewusstloser Patient mit Hypoglykämie hat einen sicheren venösen Zugang. Welche Therapie ist richtig?",
    "options": {
      "A": "Kaliumchlorid-Kurzinfusion zur Gegenregulation bei Insulinüberhang",
      "B": "Kristalloide Vollelektrolytlösung als Bolus, 1000 ml in einer Stunde, zur Kreislaufstabilisierung",
      "C": "Glukoselösung intravenös, zum Beispiel 20 bis 40 ml einer 40-prozentigen Lösung",
      "D": "Glukose 5 Prozent als Bolus mit 500 ml innerhalb von zehn Minuten"
    },
    "answer": "C",
    "explanation": "Eine konzentrierte Glukoselösung steigert den Blutzucker schnell, die Dosis wird nach Wirkung wiederholt. Eine isotone 5-prozentige Lösung ist als Bolus zu schwach, Kristalloide allein liefern keine ausreichende Glukose.",
    "id": 497
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Patient mit Typ-2-Diabetes unter Insulin hat nach einer Feier mit viel Alkohol eine schwere Hypoglykämie. Warum ist Alkohol hier gefährlich?",
    "options": {
      "A": "Alkohol hemmt die Insulinwirkung an den Muskelzellen und erhöht den Blutzucker",
      "B": "Alkohol hemmt die Glukoneogenese in der Leber, besonders bei leerem Glykogenspeicher",
      "C": "Alkohol steigert die Insulinresistenz der Leber und erhöht die Glukose",
      "D": "Alkohol aktiviert die Glukagonausschüttung und hebt den Blutzucker an"
    },
    "answer": "B",
    "explanation": "Alkohol blockiert die hepatische Glukoneogenese. Zusammen mit Insulin, Fasten oder Sulfonylharnstoffen kann das auch Stunden später zu schweren Unterzuckerungen führen. Typische Symptome werden zudem maskiert.",
    "id": 498
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Patient mit Typ-1-Diabetes erkennt Unterzuckerungen seit Jahren nicht mehr (Hypoglykämiewahrnehmungsstörung). Was ist die sinnvollste Maßnahme?",
    "options": {
      "A": "Betablocker zur Besserung der Wahrnehmung verschreiben, da sie die Gegenregulation verstärken",
      "B": "Die Insulindosis erhöhen, um den Langzeitwert zu verbessern und Spätschäden vorzubeugen",
      "C": "Zielwerte vorübergehend anheben, Hypoglykämien strikt vermeiden und Schulung sowie Sensoren einsetzen",
      "D": "Auf Blutzuckermessungen verzichten, um den Tagesablauf zu entlasten und Stress zu vermeiden"
    },
    "answer": "C",
    "explanation": "Wenige Wochen strikte Vermeidung von Hypoglykämien können die Wahrnehmung teilweise wiederherstellen. Dazu dienen höhere Zielwerte, Schulung und kontinuierliche Glukosemessung mit Alarm. Betablocker maskieren Warnzeichen zusätzlich.",
    "id": 499
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Mann mit Insulintherapie plant eine Autofahrt. Sein Messwert vor der Abfahrt beträgt 78 mg/dl. Was ist richtig?",
    "options": {
      "A": "Zuerst Kohlenhydrate essen und nach Anstieg über etwa 90 mg/dl losfahren",
      "B": "Sofort losfahren, da Werte über 70 mg/dl unproblematisch sind",
      "C": "Die Fahrt antreten und bei Beschwerden anhalten",
      "D": "Zusätzlich Insulin spritzen, um die Konzentration zu verbessern"
    },
    "answer": "A",
    "explanation": "Vor Fahrtantritt wird bei insulinpflichtigen Patienten gemessen. Bei Werten unter etwa 90 mg/dl sollten zuerst Kohlenhydrate zugeführt werden, da sonst ein Absinken während der Fahrt droht. Zusätzliches Insulin wäre gefährlich.",
    "id": 500
  },
  {
    "domain": "en_diabetes",
    "question": "Ein 22-jähriger Typ-1-Diabetiker kommt mit Übelkeit, Bauchschmerzen und tiefer, schneller Atmung; Azetongeruch. Glukose 420 mg/dl, pH 7,12, Bikarbonat 8 mmol/l, Ketone im Serum stark positiv. Welche Diagnose?",
    "options": {
      "A": "Hypoglykämischer Schock mit Gegenregulation",
      "B": "Lungenembolie mit respiratorischer Alkalose",
      "C": "Diabetische Ketoazidose mit Kussmaul-Atmung",
      "D": "Hyperosmolares hyperglykämisches Syndrom mit Osmolalität über 320"
    },
    "answer": "C",
    "explanation": "Die Kombination aus Hyperglykämie, Azidose (pH unter 7,3, Bikarbonat unter 18 mmol/l) und Ketonämie definiert die Ketoazidose. Die Kussmaul-Atmung ist die respiratorische Kompensation. Beim HHS fehlt die relevante Ketose.",
    "id": 501
  },
  {
    "domain": "en_diabetes",
    "question": "Welche Maßnahme steht bei der diabetischen Ketoazidose an erster Stelle?",
    "options": {
      "A": "Volumentherapie mit isotoner Kochsalz- oder balancierter Vollelektrolytlösung",
      "B": "Gabe von Glukose 40 Prozent zur Azidosekorrektur und Senkung des Kaliums",
      "C": "Hochdosierter Insulinbolus von 20 IE ohne Infusion zur Glukosesenkung",
      "D": "Bikarbonatgabe bei einem pH unter 7,3 zur Korrektur der Azidose"
    },
    "answer": "A",
    "explanation": "Die Patienten haben ein Flüssigkeitsdefizit von mehreren Litern. Zuerst wird Volumen gegeben, meist 1000 bis 1500 ml in der ersten Stunde. Bikarbonat ist nur bei sehr niedrigem pH erwägenswert.",
    "id": 502
  },
  {
    "domain": "en_diabetes",
    "question": "Bei einer DKA beträgt das Serumkalium 2,9 mmol/l. Wie gehen Sie vor?",
    "options": {
      "A": "Kalium ersetzen und die Insulingabe erst beginnen, wenn das Kalium über 3,3 mmol/l liegt",
      "B": "Nur Bikarbonat geben, um das Kalium in die Zellen zu verschieben",
      "C": "Insulin sofort starten, Kalium entfällt, da es sich selbst normalisiert",
      "D": "Kaliumgabe vermeiden, weil bei Azidose immer ein Überschuss besteht"
    },
    "answer": "A",
    "explanation": "Insulin verschiebt Kalium in die Zellen und kann bei bestehender Hypokaliämie gefährliche Rhythmusstörungen auslösen. Daher wird zuerst substituiert, bis das Kalium über 3,3 mmol/l liegt.",
    "id": 503
  },
  {
    "domain": "en_diabetes",
    "question": "Bei einem Patienten mit DKA liegt das Kalium bei 4,6 mmol/l, die Volumengabe läuft. Was folgt?",
    "options": {
      "A": "Insulin erst nach vollständiger Normalisierung des pH",
      "B": "Subkutanes Langzeitinsulin als einzige Gabe",
      "C": "Insulinperfusor mit etwa 0,1 IE/kg/h und Kaliumzusatz zur Infusion",
      "D": "Kaliumgabe unterlassen, bis es über 6 mmol/l steigt"
    },
    "answer": "C",
    "explanation": "Bei Kalium zwischen 3,3 und 5,3 mmol/l wird mit der Insulininfusion begonnen und Kalium zugesetzt, da das Serumkalium unter Insulin rasch fällt. Der Gesamtkörperbestand ist trotz normaler Serumwerte erniedrigt.",
    "id": 504
  },
  {
    "domain": "en_diabetes",
    "question": "Warum kann das Serumkalium bei Aufnahme einer DKA normal oder erhöht sein, obwohl der Körperbestand erniedrigt ist?",
    "options": {
      "A": "Die Niere hält bei Hyperglykämie Kalium durch Rückresorption zurück",
      "B": "Azidose und Insulinmangel verlagern Kalium aus den Zellen nach extrazellulär",
      "C": "Kalium wird durch den Abbau von Ketonkörpern im Plasma gebildet",
      "D": "Das Labor misst bei starker Ketose durch Störsubstanzen falsch hohe Werte"
    },
    "answer": "B",
    "explanation": "Insulinmangel und Azidose verschieben Kalium aus den Zellen ins Blut. Durch die osmotische Diurese gehen gleichzeitig große Mengen verloren. Unter Insulintherapie fällt der Serumwert schnell ab.",
    "id": 505
  },
  {
    "domain": "en_diabetes",
    "question": "Bei einer DKA liegt der pH bei 6,8, die Patientin ist hämodynamisch instabil. Was gilt für Bikarbonat?",
    "options": {
      "A": "Bikarbonat ist bei jeder DKA Standardtherapie",
      "B": "Bikarbonat wird erst bei pH über 7,2 gegeben",
      "C": "Bikarbonat kann bei einem pH unter 6,9 erwogen werden",
      "D": "Bikarbonat ist bei Ketoazidose kontraindiziert"
    },
    "answer": "C",
    "explanation": "Routinemäßig wird Bikarbonat bei DKA nicht empfohlen, da sich die Azidose unter Volumen und Insulin bessert. Nur bei sehr schwerer Azidose (pH unter 6,9) ist die Gabe zu erwägen.",
    "id": 506
  },
  {
    "domain": "en_diabetes",
    "question": "Während einer DKA-Therapie fällt die Glukose auf 220 mg/dl, der pH liegt noch bei 7,18, Ketone sind positiv. Was tun Sie?",
    "options": {
      "A": "Insulin beenden, weil die Glukose bereits gesenkt wurde und die Azidose ausheilt, danach oral ernähren",
      "B": "Glukosehaltige Infusion ergänzen und Insulin weiterführen, bis die Ketose beseitigt ist",
      "C": "Die Insulindosis verdoppeln, bis die Glukose unter 100 mg/dl liegt, und die Infusion beibehalten",
      "D": "Die Volumentherapie stoppen und oral ernähren, sobald die Glukose deutlich gefallen ist"
    },
    "answer": "B",
    "explanation": "Die Ketoazidose wird durch Insulin beseitigt, nicht allein durch die Glukosesenkung. Wenn die Glukose etwa 200 bis 250 mg/dl erreicht, wird Glukose zugegeben, damit Insulin weitergegeben werden kann.",
    "id": 507
  },
  {
    "domain": "en_diabetes",
    "question": "Ein 9-jähriges Kind mit DKA wird rehydriert und klagt nach einigen Stunden über zunehmende Kopfschmerzen, wird somnolent und bradykard. Was ist zu vermuten?",
    "options": {
      "A": "Zerebralödem als gefürchtete Komplikation; Infusion verlangsamen und osmotische Therapie erwägen",
      "B": "Meningitis ohne Bezug zur DKA; Lumbalpunktion durchführen und Antibiotika einleiten",
      "C": "Hyperthyreose als Begleiterkrankung; Thyreostatika beginnen und Betablocker geben",
      "D": "Hypoglykämie durch die Rehydrierung; Glukose geben und die Insulininfusion stoppen"
    },
    "answer": "A",
    "explanation": "Bei Kindern kann es unter Therapie der DKA zum Hirnödem kommen. Kopfschmerz, Bewusstseinsminderung und Bradykardie sind Warnzeichen. Man reduziert die Infusionsgeschwindigkeit und gibt Mannitol oder hypertone Kochsalzlösung.",
    "id": 508
  },
  {
    "domain": "en_diabetes",
    "question": "Welche Ursache sollten Sie bei einer DKA bei einem bekannten Typ-1-Diabetiker aktiv suchen?",
    "options": {
      "A": "Infekt, ausgelassene Insulingaben, aber auch Myokardinfarkt als Auslöser",
      "B": "Eine Überdosierung von Insulin als Auslöser der Entgleisung",
      "C": "Eine Vitaminüberdosierung durch Nahrungsergänzung mit Azidose",
      "D": "Eine Hypothyreose als häufigste Ursache der Entgleisung"
    },
    "answer": "A",
    "explanation": "Häufige Auslöser sind Infektionen, ausgelassenes Insulin, Neumanifestation und gelegentlich Myokardinfarkt oder Pankreatitis. Die Suche nach dem Auslöser ist Teil der Behandlung. Eine Insulinüberdosierung führt zur Hypoglykämie.",
    "id": 509
  },
  {
    "domain": "en_diabetes",
    "question": "Bei einer DKA sind Natrium 136 mmol/l, Chlorid 100 mmol/l und Bikarbonat 10 mmol/l. Wie groß ist die Anionenlücke, und was bedeutet das?",
    "options": {
      "A": "26 mmol/l, erhöht, passend zu Ketoanionen als nicht gemessenen Säuren",
      "B": "26 mmol/l, erniedrigt, passend zu Bikarbonatverlust über den Darm",
      "C": "36 mmol/l, normal, passend zu einer Hyperchlorämie",
      "D": "10 mmol/l, normal, passend zu Diarrhö"
    },
    "answer": "A",
    "explanation": "Die Anionenlücke ergibt sich aus Natrium minus Chlorid minus Bikarbonat, hier 136 minus 100 minus 10 gleich 26. Die erhöhte Lücke zeigt Ketoanionen an. Eine normale Lücke fände sich bei Durchfall oder Hyperchlorämie.",
    "id": 510
  },
  {
    "domain": "en_diabetes",
    "question": "Ein 78-Jähriger mit Typ-2-Diabetes ist verwirrt und exsikkiert. Glukose 780 mg/dl, pH 7,32, Serumosmolalität 340 mosm/kg, Ketone negativ. Welche Diagnose?",
    "options": {
      "A": "Hypoglykämische Enzephalopathie bei Insulinüberdosierung",
      "B": "Hyperosmolares hyperglykämisches Syndrom",
      "C": "Laktatazidose unter Metformintherapie",
      "D": "Diabetische Ketoazidose bei Insulinmangel"
    },
    "answer": "B",
    "explanation": "Das HHS zeigt Glukose über 600 mg/dl, Osmolalität über 320 mosm/kg und kaum Ketone bei pH über 7,3. Die ausgeprägte Exsikkose steht im Vordergrund.",
    "id": 511
  },
  {
    "domain": "en_diabetes",
    "question": "Wie lautet die wichtigste Maßnahme beim HHS?",
    "options": {
      "A": "Großzügige Rehydratation, Insulin erst später und niedriger dosiert, Thromboseprophylaxe",
      "B": "Bikarbonat als Standardtherapie zur raschen Azidosekorrektur und zur Senkung der Osmolalität",
      "C": "Dauerhafte Flüssigkeitsrestriktion wegen Hyperosmolalität und Gefahr der Überwässerung des Gehirns",
      "D": "Sofortiger hochdosierter Insulinbolus ohne vorherige Flüssigkeit, um die Glukose rasch zu senken"
    },
    "answer": "A",
    "explanation": "Beim HHS bestehen oft Flüssigkeitsdefizite von 8 bis 12 Litern, die Rehydratation steht im Vordergrund. Insulin wird danach niedriger dosiert gegeben. Wegen der erhöhten Viskosität besteht ein Thromboserisiko.",
    "id": 512
  },
  {
    "domain": "en_diabetes",
    "question": "Berechnen Sie die effektive Serumosmolalität nach 2 mal Natrium plus Glukose geteilt durch 18, bei Natrium 150 mmol/l und Glukose 900 mg/dl.",
    "options": {
      "A": "400 mosm/kg",
      "B": "300 mosm/kg",
      "C": "350 mosm/kg",
      "D": "250 mosm/kg"
    },
    "answer": "C",
    "explanation": "Zwei mal 150 ergibt 300, 900 geteilt durch 18 ergibt 50. Die Summe beträgt 350 mosm/kg und liegt deutlich über der Schwelle von 320 für das HHS.",
    "id": 513
  },
  {
    "domain": "en_diabetes",
    "question": "Bei einem Patienten mit schwerer Hyperglykämie (700 mg/dl) misst das Labor ein Natrium von 128 mmol/l. Welches Natrium ergibt die Korrektur um 1,6 mmol/l je 100 mg/dl Glukose über 100?",
    "options": {
      "A": "Etwa 128 mmol/l",
      "B": "Etwa 148 mmol/l",
      "C": "Etwa 120 mmol/l",
      "D": "Etwa 138 mmol/l"
    },
    "answer": "D",
    "explanation": "Die Glukose liegt 600 mg/dl über 100, das sind sechs Einheiten zu 100 mg/dl. Sechs mal 1,6 ergibt etwa 9,6 mmol/l, also korrigiert rund 138 mmol/l. Die Hyponatriämie ist größtenteils durch die Hyperglykämie verursacht.",
    "id": 514
  },
  {
    "domain": "en_diabetes",
    "question": "Welches Merkmal spricht bei einem diabetischen Fußulkus für eine überwiegend neuropathische Genese?",
    "options": {
      "A": "Livide Verfärbung mit Ulkus an der Zehenspitze, Claudicatio und fehlenden Fußpulsen",
      "B": "Warmer, trockener Fuß mit tastbaren Pulsen und plantarem Ulkus an Druckstellen, oft schmerzlos",
      "C": "Plötzliche Schwellung der Wade mit Überwärmung und Schmerz bei Dorsalflexion",
      "D": "Kalter, blasser Fuß mit fehlenden Pulsen und Ruheschmerz, der beim Tieflagern nachlässt"
    },
    "answer": "B",
    "explanation": "Beim neuropathischen Fuß sind Durchblutung und Pulse erhalten, aber Sensibilität, Schweißsekretion und Schmerzempfinden gestört. Ulzera entstehen an Druckpunkten. Kalte, pulslose Füße sprechen für die ischämische Form.",
    "id": 515
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Patient mit Diabetes hat einen kalten, blassen Fuß, fehlende Fußpulse und nächtliche Ruheschmerzen. Welche Untersuchung bestätigt die Verdachtsdiagnose am besten?",
    "options": {
      "A": "Blutkulturen zur Suche nach einer Endokarditis",
      "B": "Knöchel-Arm-Index und Duplexsonografie der Beinarterien",
      "C": "Monofilamenttest der Fußsohle",
      "D": "Röntgenaufnahme des Fußes zur Beurteilung der Knochen"
    },
    "answer": "B",
    "explanation": "Kalter, pulsloser Fuß mit Ruheschmerz weist auf eine periphere arterielle Verschlusskrankheit hin. Ein ABI unter 0,9 und die Duplexsonografie sichern sie. Das Monofilament prüft die Sensibilität, nicht die Durchblutung.",
    "id": 516
  },
  {
    "domain": "en_diabetes",
    "question": "Bei einem Diabetiker mit Fußulkus ergibt die Knöchel-Arm-Index-Messung 1,5. Wie ist das zu deuten?",
    "options": {
      "A": "Schwere Ischämie mit kritischer Minderperfusion, daher unmittelbar Amputation des Fußes einplanen",
      "B": "Mediasklerose mit unzuverlässig hohem Wert; weitere Diagnostik wie Zehendruck oder Duplex",
      "C": "Venöse Insuffizienz mit Stauung, daher Kompressionstherapie mit Kurzzugbinden beginnen",
      "D": "Normalbefund, die Durchblutung ist ausgezeichnet und eine weitere Abklärung erübrigt sich"
    },
    "answer": "B",
    "explanation": "Werte über 1,3 sprechen für eine Mediasklerose, bei der die Gefäße nicht komprimierbar sind. Der ABI täuscht dann normale Perfusion vor. Zehendruck, Duplexsonografie oder Pulswellenanalyse klären die Durchblutung.",
    "id": 517
  },
  {
    "domain": "en_diabetes",
    "question": "Wie wird die Sensibilitätsprüfung beim jährlichen Fußscreening durchgeführt?",
    "options": {
      "A": "Mit Elektrokardiogramm und Belastungstest zur Beurteilung der peripheren Durchblutung",
      "B": "Mit einem Ultraschallgerät über der Fußsohle, Messung der Hautdicke und Bewertung der Nervenleitgeschwindigkeit",
      "C": "Mit einer Gelenkpunktion des Sprunggelenks und anschließender Untersuchung der Synovialflüssigkeit",
      "D": "Mit einem 10-g-Monofilament an mehreren Stellen der Fußsohle plus Stimmgabel zur Vibrationsprüfung"
    },
    "answer": "D",
    "explanation": "Verlust der Schutzempfindung wird mit dem 10-g-Monofilament und der Stimmgabel geprüft. Dazu gehören Inspektion, Pulsstatus und Schuhkontrolle. Die Untersuchung wird mindestens jährlich durchgeführt.",
    "id": 518
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Diabetiker hat ein Fußulkus, in dem die Sonde bis auf den Knochen reicht; der Knochen ist rau tastbar. Was ist zu vermuten?",
    "options": {
      "A": "Harmlose Hautatrophie; Salbenverband und Entlastung",
      "B": "Beinvenenthrombose; Antikoagulation und Kompression",
      "C": "Osteomyelitis; MRT und möglichst Knochenbiopsie veranlassen",
      "D": "Gicht-Tophus; Colchicin und Harnsäurekontrolle"
    },
    "answer": "C",
    "explanation": "Ein positiver Probe-to-bone-Test macht eine Osteomyelitis sehr wahrscheinlich. Ergänzend sind Bildgebung, bevorzugt MRT, und Knochenbiopsie sinnvoll. Es folgt eine gezielte Antibiotikatherapie, oft mit Débridement.",
    "id": 519
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Diabetiker mit Neuropathie hat einen warmen, geschwollenen, schmerzarmen Fuß. Das Röntgenbild ist zunächst unauffällig. Welche Verdachtsdiagnose und Maßnahme gelten?",
    "options": {
      "A": "Beinvenenthrombose; Thrombolyse",
      "B": "Akute Charcot-Arthropathie; konsequente Entlastung mit Ruhigstellung",
      "C": "Erysipel; sofortige Vollbelastung zur Aktivierung der Durchblutung",
      "D": "Rheumatoide Arthritis; Methotrexat"
    },
    "answer": "B",
    "explanation": "Der warme, geschwollene Fuß bei Neuropathie spricht für eine akute Charcot-Arthropathie. Frühe Röntgenbilder sind oft normal. Entlastung, etwa mit Total-Contact-Cast, verhindert Deformitäten.",
    "id": 520
  },
  {
    "domain": "en_diabetes",
    "question": "Wie wird eine Albuminurie bei Diabetes zuverlässig erfasst?",
    "options": {
      "A": "Eine einmalige Eiweißmessung im Teststreifen genügt zur Diagnose einer frühen diabetischen Nephropathie",
      "B": "24-Stunden-Urin auf Glukose zur Beurteilung der Nierenschädigung und der Stoffwechsellage",
      "C": "Albumin-Kreatinin-Quotient im Spontanurin, Wert über 30 mg/g in zwei von drei Proben pathologisch",
      "D": "Sonografie der Nieren bei normalem Urin, da sie Frühveränderungen der Glomeruli zeigt"
    },
    "answer": "C",
    "explanation": "Der Albumin-Kreatinin-Quotient im Spontanurin wird einmal jährlich bestimmt. Werte über 30 mg/g sind auffällig, die Diagnose wird durch weitere Proben bestätigt. Fieber, Infekte und starke Anstrengung können falsch positive Werte verursachen.",
    "id": 521
  },
  {
    "domain": "en_diabetes",
    "question": "Welche Aussage zur Netzhautuntersuchung bei Typ-2-Diabetes trifft zu?",
    "options": {
      "A": "Beim Diagnosezeitpunkt Augenhintergrund prüfen, danach je nach Befund in ein- bis zweijährigen Abständen",
      "B": "Der Augenarzt wird bei Typ-2-Diabetes erst bei einer spürbaren Sehverschlechterung oder Sehstörung aufgesucht",
      "C": "Eine Kontrolle erfolgt erst bei Insulinbeginn, weil dann das Risiko einer Retinopathie ansteigt",
      "D": "Eine Untersuchung ist erst nach 20 Jahren Krankheitsdauer nötig, da die Retinopathie vorher kaum auftritt"
    },
    "answer": "A",
    "explanation": "Weil der Typ-2-Diabetes oft lange unerkannt besteht, kann schon bei Diagnose eine Retinopathie vorhanden sein. Daher erfolgt eine Untersuchung bei Diagnosestellung und danach in regelmäßigen Abständen. Symptome treten spät auf.",
    "id": 522
  },
  {
    "domain": "en_diabetes",
    "question": "Ein 50-jähriger Diabetiker hat Ruhetachykardie, Schwindel beim Aufstehen und früh sättigendes Völlegefühl mit Erbrechen unverdauter Nahrung. Woran ist zu denken?",
    "options": {
      "A": "Akuter Hinterwandinfarkt mit Magenreizung und reflektorischem Erbrechen",
      "B": "Autonome diabetische Neuropathie mit orthostatischer Hypotonie und Gastroparese",
      "C": "Zöliakie als Folge der Metformintherapie mit Malabsorption",
      "D": "Hyperthyreose durch die Insulintherapie mit Tachykardie und Erbrechen"
    },
    "answer": "B",
    "explanation": "Die autonome Neuropathie betrifft Herz-Kreislauf-System, Magen und Blase. Typische Zeichen sind Ruhetachykardie, orthostatischer Blutdruckabfall und verzögerte Magenentleerung. Prokinetika und gute Einstellung helfen.",
    "id": 523
  },
  {
    "domain": "en_diabetes",
    "question": "Bei einer 31-jährigen Schwangeren wird in der 26. Woche ein 75-g-oGTT durchgeführt: nüchtern 95 mg/dl, nach 1 Stunde 150, nach 2 Stunden 130 mg/dl. Wie lautet die Beurteilung?",
    "options": {
      "A": "Gestationsdiabetes, da der Nüchternwert von 92 mg/dl erreicht ist",
      "B": "Normalbefund, da der 2-Stunden-Wert unter 153 mg/dl bleibt",
      "C": "Typ-2-Diabetes, da der Nüchternwert über 90 liegt",
      "D": "Kein Befund, da Gestationsdiabetes erst ab 200 mg/dl vorliegt"
    },
    "answer": "A",
    "explanation": "Für den Gestationsdiabetes gelten Grenzwerte von 92 mg/dl nüchtern, 180 nach einer Stunde und 153 nach zwei Stunden. Schon ein erreichter oder überschrittener Wert genügt.",
    "id": 524
  },
  {
    "domain": "en_diabetes",
    "question": "Eine Frau mit Gestationsdiabetes erreicht trotz Ernährungsumstellung und Bewegung nach zwei Wochen die Zielwerte nicht. Welche Therapie folgt?",
    "options": {
      "A": "SGLT2-Hemmer wegen guter Verträglichkeit in der Schwangerschaft",
      "B": "Insulintherapie, bei der die Mutter wie auch das Kind gut geschützt sind",
      "C": "Sulfonylharnstoff der ersten Wahl",
      "D": "Fortsetzen der Ernährungsberatung ohne weitere Maßnahmen"
    },
    "answer": "B",
    "explanation": "Wenn Lebensstilmaßnahmen nicht ausreichen, ist Insulin die Standardtherapie. Es passiert die Plazenta nicht. Orale Antidiabetika wie SGLT2-Hemmer werden in der Schwangerschaft in der Regel nicht eingesetzt.",
    "id": 525
  },
  {
    "domain": "en_diabetes",
    "question": "Ein 28-Jähriger hat einen leicht erhöhten Nüchternzucker, keine Autoantikörper, und der Diabetes tritt in drei Generationen autosomal dominant auf. Woran denken Sie?",
    "options": {
      "A": "Sekundärer Diabetes durch Hämochromatose",
      "B": "Gestationsdiabetes in der Vorgeschichte",
      "C": "Typ-1-Diabetes im klassischen Verlauf",
      "D": "MODY, eine monogene Diabetesform"
    },
    "answer": "D",
    "explanation": "MODY ist durch frühen Beginn, autosomal dominante Vererbung und fehlende Autoantikörper gekennzeichnet. Bestimmte Formen sprechen sehr gut auf Sulfonylharnstoffe an. Eine genetische Diagnostik sichert die Diagnose.",
    "id": 526
  },
  {
    "domain": "en_diabetes",
    "question": "Ein stationärer Patient mit Typ-2-Diabetes erhält wegen Hirnödems Dexamethason morgens und hat nachmittags Werte über 300 mg/dl bei normalen Nüchternwerten. Welche Anpassung ist sinnvoll?",
    "options": {
      "A": "Metformin in doppelter Dosis zur Nacht, um die Glukose am Nachmittag zu senken",
      "B": "Verzicht auf Insulin, weil der Nüchternwert normal ist und die Spitzen sinken",
      "C": "Basalinsulin abends in doppelter Dosis zur Abdeckung der Nachmittagsspitzen",
      "D": "NPH-Insulin am Morgen oder ein Mahlzeitenbolus, passend zum Wirkprofil des Steroids"
    },
    "answer": "D",
    "explanation": "Steroide erhöhen vor allem die postprandialen Werte nachmittags und abends. NPH morgens deckt dieses Muster ab. Die Nüchternwerte bleiben oft normal, ein Basalinsulin abends würde nachts zur Hypoglykämie führen.",
    "id": 527
  },
  {
    "domain": "en_diabetes",
    "question": "Welcher Blutzuckerbereich wird bei stationär behandelten Patienten auf der Intensivstation üblicherweise angestrebt?",
    "options": {
      "A": "Etwa 140 bis 180 mg/dl",
      "B": "Etwa 200 bis 250 mg/dl",
      "C": "Etwa 60 bis 80 mg/dl",
      "D": "Etwa 80 bis 110 mg/dl"
    },
    "answer": "A",
    "explanation": "Ein moderater Zielbereich von 140 bis 180 mg/dl hat sich bewährt. Zu strikte Kontrolle erhöht die Hypoglykämierate und damit die Sterblichkeit.",
    "id": 528
  },
  {
    "domain": "en_diabetes",
    "question": "Bei einem Patienten sinkt der Zeitanteil im Zielbereich (70 bis 180 mg/dl) laut Sensor auf 45 Prozent. Welcher Zielwert gilt üblicherweise für die Time in Range?",
    "options": {
      "A": "Mehr als 70 Prozent der Zeit im Zielbereich",
      "B": "Mehr als 95 Prozent der Zeit im Zielbereich",
      "C": "Mehr als 50 Prozent bei gleichzeitig 20 Prozent unter 70 mg/dl",
      "D": "Mehr als 30 Prozent der Zeit im Zielbereich"
    },
    "answer": "A",
    "explanation": "Als Ziel für die meisten Erwachsenen mit Diabetes gilt eine Time in Range von mehr als 70 Prozent, mit möglichst wenig Zeit unter 70 mg/dl. Der Patient liegt mit 45 Prozent weit darunter.",
    "id": 529
  },
  {
    "domain": "en_diabetes",
    "question": "Ein Patient mit Typ-1-Diabetes nimmt Metoprolol. Warum ist das hinsichtlich einer Hypoglykämie bedeutsam?",
    "options": {
      "A": "Betablocker verstärken das Schwitzen als einziges Warnzeichen",
      "B": "Betablocker können Warnzeichen wie Herzklopfen und Zittern abschwächen",
      "C": "Betablocker lösen die Hypoglykämie unmittelbar aus",
      "D": "Betablocker verhindern die Insulinausschüttung"
    },
    "answer": "B",
    "explanation": "Betablocker dämpfen adrenerge Symptome wie Tachykardie und Zittern. Das Schwitzen bleibt meist erhalten. Hypoglykämien können dadurch später bemerkt werden, und Patienten sollten darauf hingewiesen werden.",
    "id": 530
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Eine 32-jährige Frau hat Gewichtsverlust, Tremor, Palpitationen und Exophthalmus. TSH ist supprimiert, fT4 erhöht. Welcher Befund sichert die wahrscheinlichste Diagnose?",
    "options": {
      "A": "Nachweis von TSH-Rezeptor-Antikörpern mit diffus vermehrter Speicherung in der Szintigrafie",
      "B": "Deutlich erhöhte Blutsenkung bei fehlender Speicherung der Schilddrüse",
      "C": "Nachweis von Thyreoperoxidase-Antikörpern bei verminderter Speicherung im Schilddrüsenszintigramm",
      "D": "Ein einzelner heißer Knoten mit supprimierter Speicherung im übrigen Gewebe"
    },
    "answer": "A",
    "explanation": "Die Kombination aus Hyperthyreose und endokriner Orbitopathie spricht für Morbus Basedow. Typisch sind TRAK und eine diffuse Mehrspeicherung. Eine Autonomie zeigt umschriebene Herde, die subakute Thyreoiditis zeigt keine Speicherung.",
    "id": 531
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Bei einem 68-Jährigen mit Vorhofflimmern ist das TSH supprimiert, im Szintigramm zeigt sich ein umschriebener Bezirk mit starker Speicherung. Was liegt vor?",
    "options": {
      "A": "Hashimoto-Thyreoiditis in der Hyperthyreosephase, Therapie mit Levothyroxin in niedriger Dosis",
      "B": "Subakute Thyreoiditis, Therapie mit Antibiotika",
      "C": "Morbus Basedow, Therapie mit Rituximab",
      "D": "Unifokale Schilddrüsenautonomie, Therapieoptionen sind Radiojod oder Operation"
    },
    "answer": "D",
    "explanation": "Ein heißer Knoten setzt autonom Hormon frei und unterdrückt das übrige Gewebe. Die definitive Therapie ist Radiojodtherapie oder Operation, Thyreostatika dienen der Vorbereitung.",
    "id": 532
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Unter Thiamazol entwickelt eine Patientin Fieber, Halsschmerzen und Schüttelfrost. Welche Maßnahme ist richtig?",
    "options": {
      "A": "Auf Levothyroxin wechseln, da die Beschwerden Zeichen einer Unterfunktion sind",
      "B": "Sofort Blutbild kontrollieren und Thiamazol absetzen, da eine Agranulozytose droht",
      "C": "Dosis von Thiamazol verdoppeln, um die Hyperthyreose zu bremsen",
      "D": "Thiamazol weitergeben und Antibiotikum verschreiben, das Blutbild nach einer Woche kontrollieren"
    },
    "answer": "B",
    "explanation": "Die Agranulozytose ist eine seltene, aber gefährliche Nebenwirkung der Thyreostatika. Bei Fieber oder Angina unter Therapie sofort Blutbild und Absetzen, Patienten werden vorab aufgeklärt.",
    "id": 533
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Eine Frau mit Morbus Basedow ist im ersten Trimenon schwanger. Welches Thyreostatikum wird gewählt?",
    "options": {
      "A": "Perchlorat als Dauertherapie bis zur Entbindung",
      "B": "Propylthiouracil im ersten Trimenon, später meist Umstellung auf Thiamazol",
      "C": "Radiojodtherapie zur raschen Heilung vor der Geburt",
      "D": "Thiamazol in voller Dosis während der gesamten Schwangerschaft bis zur Entbindung"
    },
    "answer": "B",
    "explanation": "Thiamazol kann im ersten Trimenon Fehlbildungen verursachen (Embryopathie), daher Propylthiouracil. Wegen der Lebertoxizität wird später meist gewechselt. Radiojod ist in der Schwangerschaft kontraindiziert.",
    "id": 534
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein Patient mit Hyperthyreose entwickelt nach einer Pneumonie Fieber 40 Grad, Tachykardie 170/min, Agitation und Erbrechen. Welche Therapie ist angezeigt?",
    "options": {
      "A": "Radiojodtherapie am nächsten Tag, um die Hormonproduktion der Schilddrüse rasch zu beenden",
      "B": "Levothyroxin intravenös zur Stabilisierung des Hormonhaushalts bei drohender Dekompensation",
      "C": "Intensivtherapie mit hochdosiertem Thyreostatikum intravenös, Betablocker, Glukokortikoid und Flüssigkeit",
      "D": "Acetylsalicylsäure zur Fiebersenkung, danach Jodgabe vor dem Thyreostatikum und Beginn einer Kortisontherapie"
    },
    "answer": "C",
    "explanation": "Eine thyreotoxische Krise ist lebensbedrohlich. Behandelt werden mit Thyreostatika, Propranolol, Glukokortikoiden (hemmen die T4-zu-T3-Konversion), Volumen und Kühlung. Fieber wird mit Paracetamol gesenkt, da Salicylate Hormon aus der Bindung verdrängen.",
    "id": 535
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Wann darf bei einer thyreotoxischen Krise Jod zur Hemmung der Hormonfreisetzung gegeben werden?",
    "options": {
      "A": "Erst nach dem Thyreostatikum, damit Jod nicht zur Hormonsynthese genutzt wird",
      "B": "Zusammen mit Levothyroxin, um die Wirkung zu verstärken",
      "C": "Vor dem Thyreostatikum, da es die schnellste Wirkung hat und die Hormonfreisetzung sofort stoppt",
      "D": "Jodgabe ist bei einer Krise kontraindiziert"
    },
    "answer": "A",
    "explanation": "Jod hemmt in hoher Dosis die Hormonfreisetzung (Wolff-Chaikoff-Effekt), kann aber als Substrat die Synthese steigern. Daher zuerst das Thyreostatikum.",
    "id": 536
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein 74-Jähriger mit multinodulärer Struma und supprimiertem TSH soll eine Koronarangiografie mit jodhaltigem Kontrastmittel erhalten. Was ist zu beachten?",
    "options": {
      "A": "Jod führt bei Autonomie zur Unterfunktion, daher Levothyroxin vor der Untersuchung",
      "B": "Die Untersuchung muss abgelehnt werden, da jodhaltige Mittel bei Autonomie eine Krise auslösen müssen",
      "C": "Das Risiko einer jodinduzierten Hyperthyreose, gegebenenfalls Prophylaxe mit Thiamazol und Perchlorat",
      "D": "Kontrastmittel sind bei Schilddrüsenautonomie ohne Risiko"
    },
    "answer": "C",
    "explanation": "Bei Schilddrüsenautonomie kann die Jodzufuhr eine Hyperthyreose bis zur Krise auslösen. Bei Risiko wird vorher das TSH bestimmt und eine Prophylaxe erwogen.",
    "id": 537
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein Patient unter Amiodaron entwickelt Tachykardie, Gewichtsverlust und niedriges TSH. Welche Aussage trifft zu?",
    "options": {
      "A": "Amiodaron beeinflusst die Schilddrüse nicht, die Symptome sind Zeichen einer dekompensierten Herzinsuffizienz bei Tachykardie",
      "B": "Amiodaron führt zu einer Hypothyreose, daher ist das Labor nicht plausibel",
      "C": "Die Symptome beruhen auf einer Nebenniereninsuffizienz durch Amiodaron",
      "D": "Amiodaron kann durch den hohen Jodgehalt eine Hyperthyreose oder durch direkte Toxizität eine Thyreoiditis auslösen"
    },
    "answer": "D",
    "explanation": "Amiodaron enthält etwa 37 Prozent Jod und hemmt die Umwandlung von T4 in T3. Es kann sowohl Hypo- als auch Hyperthyreose verursachen.",
    "id": 538
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Eine 45-jährige Frau ist müde, friert und hat Gewichtszunahme, TSH 18 mU/l, fT4 erniedrigt, TPO-Antikörper stark positiv. Was ist die wahrscheinlichste Diagnose und Therapie?",
    "options": {
      "A": "Subakute Thyreoiditis, Therapie mit Prednisolon",
      "B": "Morbus Basedow, Therapie mit Thiamazol",
      "C": "Hashimoto-Thyreoiditis, Substitution mit Levothyroxin",
      "D": "Hypophysenvorderlappeninsuffizienz, Therapie mit Hydrocortison"
    },
    "answer": "C",
    "explanation": "Hohes TSH und niedriges fT4 weisen auf eine primäre Hypothyreose. Positive TPO-Antikörper sprechen für Hashimoto. Therapie ist lebenslang Levothyroxin.",
    "id": 539
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein 80-Jähriger mit koronarer Herzkrankheit und Hypothyreose soll Levothyroxin erhalten. Wie wird begonnen?",
    "options": {
      "A": "Erst nach Herzkatheter, vorher ist Levothyroxin bei koronarer Herzkrankheit kontraindiziert",
      "B": "Volle Dosis von 1,6 µg pro kg Körpergewicht ab dem ersten Tag",
      "C": "Hochdosiert intravenös, damit die Angina sofort besser wird",
      "D": "Niedrig dosiert (12,5 bis 25 µg) und langsame Steigerung unter klinischer Kontrolle"
    },
    "answer": "D",
    "explanation": "Bei älteren Patienten und KHK kann eine rasche Anhebung der Hormonspiegel Angina und Rhythmusstörungen auslösen. Daher niedrig starten und langsam steigern.",
    "id": 540
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Wie wird Levothyroxin korrekt eingenommen?",
    "options": {
      "A": "Morgens nüchtern mit Wasser, 30 bis 60 Minuten vor dem Frühstück",
      "B": "Gemeinsam mit Eisen und Antazida zur Magenschonung",
      "C": "Zusammen mit dem Frühstück und Kalziumpräparat, damit die Aufnahme besser wird",
      "D": "Abends direkt nach einer eiweißreichen Mahlzeit"
    },
    "answer": "A",
    "explanation": "Nahrung, Kalzium, Eisen, Antazida und Protonenpumpenhemmer vermindern die Aufnahme. Ein Abstand von etwa vier Stunden zu Kalzium und Eisen ist sinnvoll.",
    "id": 541
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Eine 78-jährige Frau wird komatös mit Hypothermie 33 Grad, Bradykardie, Hyponatriämie und Hypoventilation gefunden, bekannte Hypothyreose, Tabletten abgesetzt. Welche Therapie ist richtig?",
    "options": {
      "A": "Rasche aktive Erwärmung mit Wärmedecken und orales Levothyroxin in doppelter Dosis, Beginn auf Station",
      "B": "Großzügige Flüssigkeitszufuhr mit physiologischer Kochsalzlösung und rasche Korrektur der Hyponatriämie",
      "C": "Intensivtherapie mit intravenösem Levothyroxin und Hydrocortison, langsame Erwärmung und Beatmung bei Bedarf",
      "D": "Thiamazol zur Dämpfung der Stoffwechsellage und Gabe von Propranolol zur Frequenzkontrolle"
    },
    "answer": "C",
    "explanation": "Das Myxödemkoma hat hohe Sterblichkeit. Hydrocortison wird vorsorglich mitgegeben, da eine begleitende Nebenniereninsuffizienz möglich ist. Zu rasche Erwärmung kann Kreislaufkollaps auslösen.",
    "id": 542
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein Patient hat TSH 7 mU/l bei normalem fT4 und keine Beschwerden. Was ist die angemessene Maßnahme?",
    "options": {
      "A": "Kontrolle nach einigen Wochen, Therapie meist erst bei TSH über 10 mU/l oder bei Beschwerden und Schwangerschaftswunsch",
      "B": "Thyreostatische Therapie mit Thiamazol, da der TSH-Wert oberhalb der Norm liegt und eine Überfunktion anzeigt",
      "C": "Szintigrafie zur Suche nach einem autonomen Knoten und anschließende Radiojodtherapie bei Befund",
      "D": "Sofortiger Beginn einer hochdosierten Levothyroxintherapie mit Zielwert TSH unter 0,1 mU/l"
    },
    "answer": "A",
    "explanation": "Die subklinische Hypothyreose wird kontrolliert, behandelt wird bei TSH über 10, Symptomen, TPO-Antikörpern mit Risikofaktoren oder Kinderwunsch.",
    "id": 543
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Bei einer 50-Jährigen wird ein 2 cm großer Schilddrüsenknoten gefunden. Welcher Schritt kommt zuerst?",
    "options": {
      "A": "Sofortige Thyreoidektomie ohne weitere Diagnostik",
      "B": "Radiojodtherapie ohne Szintigrafie",
      "C": "Feinnadelpunktion bei jedem Knoten, auch bei supprimiertem TSH und heißem Befund",
      "D": "TSH-Bestimmung und Sonografie, bei niedrigem TSH Szintigrafie"
    },
    "answer": "D",
    "explanation": "Bei supprimiertem TSH wird der Knoten szintigrafisch auf Autonomie geprüft. Bei normalem TSH entscheiden sonografische Kriterien über die Feinnadelpunktion.",
    "id": 544
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Eine Patientin hat einen derben Schilddrüsenknoten, erhöhtes Calcitonin und eine familiäre Häufung. Worauf muss vor der Operation unbedingt untersucht werden?",
    "options": {
      "A": "Phäochromozytom mit Metanephrinen, da ein medulläres Karzinom im Rahmen einer MEN 2 auftreten kann",
      "B": "Nebennierenrindeninsuffizienz mit ACTH-Test, da eine Operation sonst eine akute Addison-Krise auslösen kann",
      "C": "Hypophysenadenom mit Prolaktin als wichtigster Untersuchung, da Calcitonin hypophysär gebildet wird",
      "D": "Hyperthyreose mit TRAK-Bestimmung, da ein Knoten mit Calcitonin einen Morbus Basedow anzeigt"
    },
    "answer": "A",
    "explanation": "Das medulläre Karzinom geht von C-Zellen aus und setzt Calcitonin frei. Bei MEN 2 (RET-Mutation) tritt es mit Phäochromozytom und Hyperparathyreoidismus auf. Das Phäochromozytom muss vor der OP behandelt werden.",
    "id": 545
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein papilläres Schilddrüsenkarzinom wurde operativ entfernt. Welcher Marker eignet sich zur Nachsorge?",
    "options": {
      "A": "Alpha-Fetoprotein als Tumormarker der Schilddrüse bei Verlaufskontrollen nach der Operation",
      "B": "Calcitonin, da es C-Zellen markiert",
      "C": "CA 19-9 zur Verlaufskontrolle",
      "D": "Thyreoglobulin, nach totaler Thyreoidektomie und Radiojodtherapie"
    },
    "answer": "D",
    "explanation": "Thyreoglobulin wird nur von Schilddrüsenzellen gebildet und sollte nach totaler Entfernung nicht nachweisbar sein. Calcitonin dient der Nachsorge des medullären Karzinoms.",
    "id": 546
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Eine 40-Jährige hat zwei Wochen nach einem grippalen Infekt einen druckschmerzhaften Hals, Fieber und eine stark erhöhte Blutsenkung. Im Szintigramm fehlt die Speicherung. Welche Therapie ist richtig?",
    "options": {
      "A": "Subakute Thyreoiditis de Quervain: Nichtsteroidale Antirheumatika, bei starkem Verlauf Prednisolon",
      "B": "Thyreostatika in hoher Dosis wegen der Hyperthyreose, bis sich Blutsenkung und Schmerzen normalisiert haben",
      "C": "Radiojodtherapie zur Zerstörung des entzündeten Gewebes und zur Beendigung der Überfunktion",
      "D": "Antibiotikatherapie mit Cefuroxim für zehn Tage wegen der bakteriellen Halsentzündung"
    },
    "answer": "A",
    "explanation": "Bei der de-Quervain-Thyreoiditis sind die Hormone vorübergehend durch Zerstörung erhöht, nicht durch Überproduktion, deshalb helfen Thyreostatika nicht. Die Erkrankung heilt meist aus.",
    "id": 547
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Nach einer Schilddrüsenoperation hat eine Patientin Kribbeln um den Mund und Krämpfe der Hände, Chvostek-Zeichen positiv. Was ist wahrscheinlich?",
    "options": {
      "A": "Rekurrensparese, Therapie mit logopädischer Übung",
      "B": "Hypokalzämie durch Hypoparathyreoidismus, Therapie mit Kalziumglukonat intravenös",
      "C": "Hyperthyreose durch Hormonfreisetzung, Therapie mit Betablocker und Thyreostatikum",
      "D": "Hyperkaliämie, Therapie mit Insulin und Glukose"
    },
    "answer": "B",
    "explanation": "Nach Operation kann eine Schädigung oder Entfernung der Nebenschilddrüsen eine Hypokalzämie mit Tetanie auslösen. Akut wird Kalzium intravenös gegeben, später Calcitriol und Kalzium oral.",
    "id": 548
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Welche Komplikation der Schilddrüsenoperation äußert sich durch Heiserkeit?",
    "options": {
      "A": "Schädigung des Nervus laryngeus recurrens",
      "B": "Schädigung des Nervus phrenicus mit Zwerchfellhochstand",
      "C": "Schädigung des Nervus vagus mit Bradykardie",
      "D": "Schädigung des Nervus accessorius mit Schulterschwäche"
    },
    "answer": "A",
    "explanation": "Der Rekurrens versorgt die Stimmlippenmuskeln. Eine einseitige Lähmung führt zu Heiserkeit, eine beidseitige zu Atemnot und Stridor.",
    "id": 549
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Warum ist die Radiojodtherapie in der Schwangerschaft kontraindiziert?",
    "options": {
      "A": "Radiojod führt zu einer Hyperkalzämie der Mutter",
      "B": "Radiojod erhöht die Gefahr einer Plazentalösung",
      "C": "Radiojod hemmt die mütterliche Milchbildung ohne Folgen für den Fetus",
      "D": "Radiojod passiert die Plazenta und zerstört die fetale Schilddrüse"
    },
    "answer": "D",
    "explanation": "Ab etwa der 10. Schwangerschaftswoche nimmt die fetale Schilddrüse Jod auf. Radiojod würde sie zerstören. Zudem soll nach der Therapie einige Zeit nicht abgestillt oder schwanger werden.",
    "id": 550
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Bei einer Patientin mit Morbus Basedow und aktiver Orbitopathie wird eine Therapie geplant. Welche Maßnahme ist besonders wichtig?",
    "options": {
      "A": "Radiojodtherapie ohne Begleitmedikation, da sie die Orbitopathie bessert",
      "B": "Hochdosiertes Jod zur Besserung der Augenveränderungen",
      "C": "Rauchstopp, Euthyreose und bei aktiver Orbitopathie Glukokortikoide",
      "D": "Beginn mit Levothyroxin, um die Immunreaktion zu dämpfen"
    },
    "answer": "C",
    "explanation": "Rauchen verschlechtert die Orbitopathie. Radiojod kann sie verstärken, daher Prophylaxe mit Prednisolon. Bei schweren Formen werden Steroidpulse oder Orbitadekompression erwogen.",
    "id": 551
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein 35-Jähriger mit Müdigkeit, Gewichtsverlust, Hyperpigmentierung der Handfalten, Blutdruck 90/60 mmHg, Natrium 128 und Kalium 5,8 mmol/l. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Sekundäre Nebennierenrindeninsuffizienz durch Hypophysenadenom",
      "B": "Primäre Nebennierenrindeninsuffizienz (Morbus Addison)",
      "C": "Phäochromozytom mit Katecholaminüberschuss",
      "D": "Primärer Hyperaldosteronismus (Morbus Conn)"
    },
    "answer": "B",
    "explanation": "Hyperpigmentierung durch hohes ACTH, Hyponatriämie und Hyperkaliämie durch Aldosteronmangel sprechen für Morbus Addison, meist autoimmun. Bei sekundärer Form bleibt das Kalium normal und die Haut blass.",
    "id": 552
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein Patient mit bekanntem Morbus Addison kommt mit Erbrechen, Durchfall, Blutdruck 70/40 mmHg und Hypoglykämie. Welche Erstmaßnahme ist richtig?",
    "options": {
      "A": "Dexamethason 4 mg intravenös als Therapie, da es die geringste mineralokortikoide Wirkung hat",
      "B": "Hydrocortison 100 mg intravenös und Infusion mit isotoner Kochsalzlösung, gegebenenfalls Glukose",
      "C": "Levothyroxin intravenös zur Kreislaufstabilisierung bei begleitender Hypothyreose und Bradykardie",
      "D": "Fludrocortison 0,1 mg oral und Beobachtung auf Station, da der Mineralokortikoidmangel die Ursache ist"
    },
    "answer": "B",
    "explanation": "Die Addison-Krise ist lebensbedrohlich und wird ohne Verzögerung durch Laborwerte behandelt. Hydrocortison deckt Gluco- und Mineralocorticoidwirkung ab, dazu Volumen und Glukose.",
    "id": 553
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein Patient mit Morbus Addison bekommt Fieber durch einen Infekt. Wie ist die Hydrocortison-Dosis anzupassen?",
    "options": {
      "A": "Verdoppelung bis Verdreifachung der Tagesdosis für die Dauer des Infekts",
      "B": "Absetzen des Hydrocortisons, bis das Fieber sinkt",
      "C": "Umstellung auf Fludrocortison in doppelter Dosis",
      "D": "Die Dosis bleibt unverändert, da sie bereits ausreichend ist und der Infekt keinen Einfluss hat"
    },
    "answer": "A",
    "explanation": "Bei Stress steigt der Cortisolbedarf, die Stressdosis verhindert eine Krise. Patienten erhalten einen Notfallausweis und lernen die Dosisanpassung.",
    "id": 554
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Eine Patientin nimmt seit Jahren Prednisolon 10 mg täglich bei rheumatoider Arthritis und möchte das Medikament von einem Tag auf den anderen absetzen. Was ist richtig?",
    "options": {
      "A": "Ausschleichen ist nötig, da die Nebennierenrinde supprimiert sein kann und eine Insuffizienz droht",
      "B": "Das Absetzen löst eine thyreotoxische Krise aus",
      "C": "Abruptes Absetzen ist ohne Risiko, da die Nebenniere sofort wieder ausreichend Cortisol bildet und kein Ausschleichen nötig ist",
      "D": "Es genügt, die Dosis zu verdoppeln und dann zu stoppen"
    },
    "answer": "A",
    "explanation": "Langzeit-Glukokortikoide unterdrücken die ACTH-Achse, es entsteht eine tertiäre Nebennierenrindeninsuffizienz. Ein plötzliches Absetzen kann eine Krise mit Hypotonie und Hypoglykämie auslösen.",
    "id": 555
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Welcher Test eignet sich als Screening bei Verdacht auf ein Cushing-Syndrom?",
    "options": {
      "A": "Metanephrinbestimmung im Plasma, bei erhöhtem Wert ist der Verdacht auf Cushing-Syndrom erhärtet",
      "B": "ACTH-Stimulationstest zur Messung der Cortisolreserve, ein fehlender Cortisolanstieg bestätigt ein Cushing-Syndrom",
      "C": "Aldosteron-Renin-Quotient im Liegen, ein erhöhter Quotient spricht für Hypercortisolismus",
      "D": "1-mg-Dexamethason-Kurztest, bei fehlender Suppression des morgendlichen Cortisols ist der Verdacht erhärtet"
    },
    "answer": "D",
    "explanation": "Beim Dexamethason-Hemmtest erhält der Patient abends 1 mg Dexamethason. Gesunde unterdrücken das morgendliche Cortisol unter 1,8 µg/dl. Weitere Screeningtests sind nächtliches Speichelcortisol und freies Cortisol im 24-Stunden-Urin.",
    "id": 556
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Eine 40-Jährige hat Stammfettsucht, Vollmondgesicht, Striae rubrae, Hypertonie und neu aufgetretenen Diabetes. Welche Befundkonstellation spricht für ein Nebennierenadenom als Ursache?",
    "options": {
      "A": "Niedriges Cortisol bei niedrigem ACTH und Hypoglykämie",
      "B": "Niedriges ACTH bei erhöhtem Cortisol, keine Suppression im Dexamethasontest",
      "C": "Hohes ACTH bei erhöhtem Cortisol und Suppression im hochdosierten Dexamethasontest",
      "D": "Hohes ACTH bei niedrigem Cortisol und Hyperpigmentierung"
    },
    "answer": "B",
    "explanation": "Ein ACTH-unabhängiges Cushing-Syndrom (Nebennierenadenom) zeigt supprimiertes ACTH. Hohes ACTH spricht für Hypophysenadenom oder ektope Produktion.",
    "id": 557
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein 45-Jähriger hat therapieresistente Hypertonie und ein Kalium von 2,9 mmol/l. Welcher Test dient dem Screening auf primären Hyperaldosteronismus?",
    "options": {
      "A": "Aldosteron-Renin-Quotient",
      "B": "Dexamethason-Hemmtest mit 1 mg",
      "C": "Calcitonin nach Pentagastrinstimulation",
      "D": "Metanephrine im 24-Stunden-Urin"
    },
    "answer": "A",
    "explanation": "Beim Conn-Syndrom ist Aldosteron hoch, Renin supprimiert. Typisch sind Hypertonie, Hypokaliämie und metabolische Alkalose. Therapie eines Adenoms ist die laparoskopische Adrenalektomie, bei bilateraler Hyperplasie Spironolacton.",
    "id": 558
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein 38-Jähriger hat anfallsweise Kopfschmerzen, Schwitzen, Herzklopfen und Blutdruckspitzen. Welcher Laborparameter ist zur Diagnose am besten geeignet?",
    "options": {
      "A": "Basales Prolaktin",
      "B": "Metanephrine im Plasma oder im 24-Stunden-Urin",
      "C": "Aldosteron-Renin-Quotient nach morgendlicher Blutentnahme im Liegen",
      "D": "Serum-Calcitonin"
    },
    "answer": "B",
    "explanation": "Die klassische Trias bei Phäochromozytom sind Kopfschmerz, Schwitzen und Palpitationen. Metanephrine als Abbauprodukte der Katecholamine haben die beste Sensitivität.",
    "id": 559
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Bei einem Patienten mit Phäochromozytom soll eine Operation vorbereitet werden. Welche Reihenfolge der medikamentösen Vorbehandlung ist richtig?",
    "options": {
      "A": "Kalziumantagonist zur kurzfristigen Absenkung ohne Alphablockade",
      "B": "Zuerst Betablocker, danach Alphablocker",
      "C": "Betablocker, da er die Tachykardie beseitigt",
      "D": "Zuerst Alphablocker, danach bei Bedarf Betablocker"
    },
    "answer": "D",
    "explanation": "Ein Betablocker ohne vorherige Alphablockade blockiert die vasodilatierende Beta-2-Wirkung, die Alpha-Vasokonstriktion bleibt unopponiert und kann eine hypertensive Krise auslösen.",
    "id": 560
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Bei einer Patientin wird im CT zufällig ein 3 cm großer, homogener Nebennierentumor mit 5 Hounsfield-Einheiten ohne Beschwerden entdeckt. Wie ist das Vorgehen?",
    "options": {
      "A": "Hormonelle Abklärung auf Cortisol-Autonomie und bei Hypertonie auf Aldosteron und Metanephrine, Verlaufskontrolle",
      "B": "Sofortige Operation ohne Hormondiagnostik, da ein Nebennierentumor über drei Zentimeter meist bösartig ist und entfernt werden muss",
      "C": "Keine weitere Diagnostik, da das Bild bei 5 Hounsfield-Einheiten gutartig aussieht und kontrolliert wird",
      "D": "Radiojodtherapie des Tumors, um die Hormonbildung zu bremsen und eine Operation zu vermeiden"
    },
    "answer": "A",
    "explanation": "Inzidentalome mit unter 10 HE sind meist lipidreiche Adenome. Dennoch müssen hormonelle Aktivität (Cushing, Phäochromozytom, Conn) ausgeschlossen werden.",
    "id": 561
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Eine 28-Jährige hat Amenorrhö und Milchfluss, Prolaktin 280 ng/ml, in der MRT ein Mikroadenom der Hypophyse. Welche Therapie ist erste Wahl?",
    "options": {
      "A": "Transsphenoidale Operation als primäre Therapie",
      "B": "Thiamazol zur Senkung des Prolaktins",
      "C": "Dopaminagonist wie Cabergolin",
      "D": "Hydrocortison zur Substitution"
    },
    "answer": "C",
    "explanation": "Prolaktinome sprechen gut auf Dopaminagonisten an, die Prolaktin senken und den Tumor verkleinern. Operation ist bei Therapieversagen oder Unverträglichkeit nötig.",
    "id": 562
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein 45-Jähriger hat vergrößerte Hände und Füße, Kopfschmerzen und Schlafapnoe. Welcher Test sichert die Akromegalie?",
    "options": {
      "A": "ACTH-Stimulationstest mit Synacthen zur Prüfung der Nebennierenrindenreserve bei Hypophysenadenom",
      "B": "Durstversuch mit Desmopressin zur Unterscheidung von zentralem und renalem Diabetes insipidus",
      "C": "Dexamethason-Hemmtest mit Cortisolbestimmung zum Nachweis einer autonomen Cortisolproduktion",
      "D": "Fehlende Suppression von Wachstumshormon im oralen Glukosetoleranztest bei erhöhtem IGF-1"
    },
    "answer": "D",
    "explanation": "IGF-1 ist erhöht, Glukose supprimiert Wachstumshormon beim Gesunden, bei Akromegalie nicht. Therapie der Wahl ist die transsphenoidale Operation.",
    "id": 563
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein Patient hat bitemporale Hemianopsie und Kopfschmerzen. Wo liegt die Läsion am wahrscheinlichsten?",
    "options": {
      "A": "Im Bereich des Okzipitallappens beidseits durch einen Posteriorinfarkt",
      "B": "Im Bereich des rechten Nervus opticus",
      "C": "Am Chiasma opticum, etwa durch ein Hypophysenadenom",
      "D": "Im Bereich des Tractus opticus links"
    },
    "answer": "C",
    "explanation": "Ein Tumor der Hypophyse drückt auf die kreuzenden nasalen Fasern des Chiasmas. Dadurch fallen die temporalen Gesichtsfelder beider Augen aus.",
    "id": 564
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Eine 35-jährige Frau konnte nach einer postpartalen Blutung mit Schock nicht stillen, hat Amenorrhö, Müdigkeit und Kälteempfindlichkeit. Welche Diagnose liegt nahe?",
    "options": {
      "A": "Morbus Cushing mit ACTH-Überschuss",
      "B": "Primärer Hyperaldosteronismus",
      "C": "Sheehan-Syndrom mit Hypophysenvorderlappeninsuffizienz",
      "D": "Diabetes insipidus centralis durch ein Hirnödem nach der Entbindung"
    },
    "answer": "C",
    "explanation": "Die Hypophyse vergrößert sich in der Schwangerschaft und ist bei Blutungsschock ischämiegefährdet. Folge ist der Ausfall mehrerer Achsen.",
    "id": 565
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein Patient mit Hypophysenadenom hat plötzlich schwersten Kopfschmerz, Sehstörung und Hypotonie. Was ist richtig?",
    "options": {
      "A": "Hypophysenapoplexie, Hydrocortison intravenös und rasche neurochirurgische Beurteilung",
      "B": "Subakute Thyreoiditis mit Halsschmerz, Gabe von Prednisolon und Beobachtung",
      "C": "Migräneattacke mit Aura, Gabe von Triptan und Beobachtung zu Hause",
      "D": "Akutes Glaukom mit Visusverlust, Gabe von Pilocarpin und Augeninnendruckmessung"
    },
    "answer": "A",
    "explanation": "Die Einblutung in ein Adenom verursacht Druck auf Chiasma und Hypophyse. Wegen akuter ACTH-Insuffizienz ist sofort Hydrocortison nötig.",
    "id": 566
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein Patient mit Hypophysenvorderlappeninsuffizienz hat Cortisol- und Schilddrüsenhormonmangel. Welche Reihenfolge der Substitution ist richtig?",
    "options": {
      "A": "Beide Hormone gleichzeitig am gleichen Tag, die Reihenfolge ist unerheblich",
      "B": "Zuerst Hydrocortison, dann Levothyroxin",
      "C": "Zuerst Levothyroxin, dann Hydrocortison",
      "D": "Levothyroxin, da Hydrocortison nicht nötig ist"
    },
    "answer": "B",
    "explanation": "Levothyroxin steigert den Cortisolabbau und den Cortisolbedarf. Ohne vorherige Hydrocortisongabe kann eine Nebennierenkrise ausgelöst werden.",
    "id": 567
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein Patient mit Schädel-Hirn-Trauma scheidet 8 Liter verdünnten Urin täglich aus, das Serumnatrium steigt auf 150 mmol/l. Welche Diagnose und Therapie passen?",
    "options": {
      "A": "Primärer Hyperaldosteronismus, Spironolacton",
      "B": "SIADH, Flüssigkeitsrestriktion",
      "C": "Diabetes mellitus, Insulintherapie",
      "D": "Zentraler Diabetes insipidus, Desmopressin"
    },
    "answer": "D",
    "explanation": "Mangel an ADH führt zu hoher Wasserausscheidung mit hypotonem Urin und Hypernatriämie. Beim Durstversuch konzentriert sich der Urin nach Desmopressin.",
    "id": 568
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein Patient mit kleinzelligem Bronchialkarzinom hat Natrium 118 mmol/l, Serumosmolalität niedrig, Urinosmolalität hoch, normales Volumen. Was liegt vor und was ist die Basistherapie?",
    "options": {
      "A": "Hypothyreose, Levothyroxin",
      "B": "Zentraler Diabetes insipidus, Desmopressin",
      "C": "Morbus Addison, Hydrocortison",
      "D": "SIADH, Flüssigkeitsrestriktion"
    },
    "answer": "D",
    "explanation": "Bei SIADH wird zu viel ADH freigesetzt, es kommt zu euvolämischer Hyponatriämie mit konzentriertem Urin. Die Therapie ist die Behandlung der Ursache und Flüssigkeitsrestriktion.",
    "id": 569
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Welcher Laborbefund passt zu einer primären Hypothyreose?",
    "options": {
      "A": "TSH erniedrigt und freies T4 erniedrigt bei Hypophysenerkrankung",
      "B": "TSH erhöht und freies T4 erniedrigt",
      "C": "TSH erniedrigt und freies T4 erhöht",
      "D": "TSH erhöht und freies T4 erhöht bei TSH-Adenom"
    },
    "answer": "B",
    "explanation": "Bei primärer Erkrankung der Schilddrüse steigt TSH durch fehlende negative Rückkopplung. Bei sekundärer Hypothyreose sind beide Werte niedrig.",
    "id": 570
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein Intensivpatient mit Sepsis hat niedriges T3, TSH im Normbereich und niedriges fT3. Wie ist dies einzuordnen?",
    "options": {
      "A": "Thyreotoxische Krise, Beginn mit Thiamazol",
      "B": "Morbus Basedow, Beginn mit Radiojod",
      "C": "Low-T3-Syndrom bei schwerer Erkrankung, eine Hormontherapie ist nicht indiziert",
      "D": "Manifeste Hypothyreose, Beginn mit hochdosiertem Levothyroxin intravenös ab dem ersten Behandlungstag"
    },
    "answer": "C",
    "explanation": "Schwere Erkrankungen hemmen die Umwandlung von T4 in T3. Es handelt sich um eine Anpassung, die nach Erholung verschwindet.",
    "id": 571
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Mit welchen Erkrankungen tritt die Hashimoto-Thyreoiditis gehäuft auf?",
    "options": {
      "A": "Asthma, COPD und Lungenfibrose",
      "B": "Diabetes mellitus Typ 1, Zöliakie und Vitiligo als weitere Autoimmunerkrankungen",
      "C": "Hämochromatose, Morbus Wilson und Porphyrie",
      "D": "Akromegalie, Cushing-Syndrom und Conn-Syndrom als typische Begleiterkrankungen der Hashimoto-Thyreoiditis"
    },
    "answer": "B",
    "explanation": "Autoimmunerkrankungen häufen sich bei denselben Patienten (autoimmunes polyglanduläres Syndrom). Daher ist bei neuer Diagnose die Suche nach weiteren Erkrankungen sinnvoll.",
    "id": 572
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein Patient mit Hyperthyreose hat Tachykardie von 120/min, Tremor und Schwitzen. Welche symptomatische Therapie wird bis zum Wirkungseintritt des Thyreostatikums gegeben?",
    "options": {
      "A": "Verapamil zur Senkung der Hormonspiegel",
      "B": "Digoxin zur Frequenzkontrolle als Mittel der ersten Wahl, danach Betablocker bei Bedarf",
      "C": "Levothyroxin in niedriger Dosis zur Stabilisierung",
      "D": "Propranolol, ein Betablocker, der zusätzlich die Umwandlung von T4 zu T3 hemmt"
    },
    "answer": "D",
    "explanation": "Betablocker lindern adrenerge Symptome. Propranolol hemmt in höherer Dosis zusätzlich die periphere Konversion von T4 zu T3.",
    "id": 573
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Eine Patientin mit Morbus Addison erhält Hydrocortison. Wozu dient zusätzlich Fludrocortison?",
    "options": {
      "A": "Es senkt den Blutzucker bei Hypoglykämie",
      "B": "Es ersetzt das fehlende ACTH der Hypophyse",
      "C": "Es ersetzt das fehlende Aldosteron und stabilisiert Natrium, Kalium und Blutdruck",
      "D": "Es hemmt die Cortisolsynthese in der Nebenniere und senkt dadurch den Cortisolspiegel im Blut"
    },
    "answer": "C",
    "explanation": "Bei primärer Nebennierenrindeninsuffizienz fehlen Cortisol und Aldosteron. Fludrocortison wirkt mineralocorticoid. Bei sekundärer Insuffizienz ist Aldosteron intakt.",
    "id": 574
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein Patient mit Morbus Addison soll operiert werden. Was ist perioperativ zu beachten?",
    "options": {
      "A": "Die Therapie bleibt unverändert, da auch kleine bis mittlere Eingriffe keinen Mehrbedarf an Cortisol haben",
      "B": "Stressdosis Hydrocortison, zum Beispiel 100 mg intravenös zur Narkoseeinleitung, danach Fortführung",
      "C": "Gabe von Levothyroxin zur Narkoseeinleitung",
      "D": "Hydrocortison wird am Operationstag abgesetzt"
    },
    "answer": "B",
    "explanation": "Eine Operation ist körperlicher Stress. Ohne Anpassung droht eine Addison-Krise mit Kreislaufversagen.",
    "id": 575
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein 30-Jähriger hat einen Schilddrüsenknoten, familiär bestehen medulläre Karzinome und Phäochromozytome. Welches Syndrom liegt nahe?",
    "options": {
      "A": "Polyglanduläres Autoimmunsyndrom Typ 2",
      "B": "Multiple endokrine Neoplasie Typ 2, bedingt durch eine RET-Mutation",
      "C": "Von-Hippel-Lindau-Syndrom mit Nierenzellkarzinom und Hämangioblastomen",
      "D": "Multiple endokrine Neoplasie Typ 1 mit Hypophysenadenom und Pankreastumor"
    },
    "answer": "B",
    "explanation": "MEN 2 verbindet medulläres Schilddrüsenkarzinom, Phäochromozytom und bei Typ 2A Hyperparathyreoidismus. MEN 1 betrifft Nebenschilddrüsen, Hypophyse und Pankreas.",
    "id": 576
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Welcher Befund passt zu einer sekundären Nebennierenrindeninsuffizienz im Vergleich zur primären?",
    "options": {
      "A": "Hohes ACTH und niedriges Cortisol",
      "B": "Normales Kalium und fehlende Hyperpigmentierung, da die Aldosteronsynthese erhalten bleibt",
      "C": "Hohe Renin- und niedrige Aldosteronwerte",
      "D": "Hohes Kalium und ausgeprägte Hyperpigmentierung der Haut bei erhöhtem ACTH-Spiegel im Serum"
    },
    "answer": "B",
    "explanation": "Bei sekundärer Form fehlt ACTH, Aldosteron wird durch das Renin-Angiotensin-System geregelt. Hyperpigmentierung entsteht nur bei hohem ACTH.",
    "id": 577
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Nach einer Strumektomie besteht der Verdacht auf eine Hypokalzämie. Welches Zeichen weist auf eine latente Tetanie hin?",
    "options": {
      "A": "Zahnradphänomen der Arme bei Parkinson",
      "B": "Positives Babinski-Zeichen beim Bestreichen der Fußsohle bei Läsion der Pyramidenbahn",
      "C": "Pfötchenstellung der Hand beim Anlegen einer Blutdruckmanschette (Trousseau-Zeichen)",
      "D": "Hyperreflexie der Achillessehne bei Hyperthyreose"
    },
    "answer": "C",
    "explanation": "Das Trousseau-Zeichen und das Chvostek-Zeichen (Zucken der Gesichtsmuskeln beim Beklopfen des Nervus facialis) weisen auf eine Hypokalzämie hin.",
    "id": 578
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Welche Aussage zur Substitutionstherapie mit Hydrocortison bei Nebenniereninsuffizienz ist richtig?",
    "options": {
      "A": "Die Tagesdosis liegt meist bei 15 bis 25 mg, verteilt auf zwei bis drei Gaben mit der größten Dosis morgens",
      "B": "Die Gabe erfolgt einmal wöchentlich als Depot",
      "C": "Die Dosis wird in der Nacht verdoppelt, um den natürlichen Tagesrhythmus der Cortisolfreisetzung zu imitieren",
      "D": "Die Tagesdosis liegt bei 100 bis 200 mg, einmal abends gegeben"
    },
    "answer": "A",
    "explanation": "Die Verteilung folgt dem physiologischen Rhythmus mit höchstem Cortisol am Morgen. Überdosierung führt zu Cushing-Zeichen, Unterdosierung zu Müdigkeit und Krisengefahr.",
    "id": 579
  },
  {
    "domain": "en_schilddruese_nebenniere",
    "question": "Ein Patient hat einen Nebennierentumor mit Hypertonie, Hypokaliämie, supprimiertem Renin und hohem Aldosteron. Welche Therapie ist bei einem einseitigen Adenom am besten?",
    "options": {
      "A": "Radiojodtherapie der Nebenniere",
      "B": "Dauertherapie mit Furosemid zur Kaliumsenkung",
      "C": "Laparoskopische Adrenalektomie",
      "D": "Dauertherapie mit Hydrocortison"
    },
    "answer": "C",
    "explanation": "Beim einseitigen Aldosteron-produzierenden Adenom ist die Adrenalektomie kurativ. Bei bilateraler Hyperplasie werden Mineralocorticoid-Rezeptor-Antagonisten wie Spironolacton gegeben.",
    "id": 580
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Eine 82-jährige Frau stürzt zu Hause. Das rechte Bein ist verkürzt und außenrotiert, sie kann es nicht anheben. Welche Verletzung liegt am wahrscheinlichsten vor?",
    "options": {
      "A": "Hüftgelenkluxation nach vorne mit Innenrotation",
      "B": "Schenkelhalsfraktur oder pertrochantäre Femurfraktur",
      "C": "Fraktur des Beckenrings ohne Beteiligung des Femurs",
      "D": "Distale Femurfraktur mit Abduktionsstellung"
    },
    "answer": "B",
    "explanation": "Verkürzung und Außenrotation sind klassisch für Frakturen des proximalen Femurs. Bei der hinteren Hüftluxation steht das Bein dagegen verkürzt und innenrotiert.",
    "id": 581
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Bei einem 85-jährigen Patienten wird eine dislozierte mediale Schenkelhalsfraktur (Garden IV) diagnostiziert. Welches Vorgehen ist üblich?",
    "options": {
      "A": "Konservative Behandlung mit Bettruhe für sechs Wochen",
      "B": "Gipsverband mit Teilbelastung für drei Monate",
      "C": "Extensionsbehandlung mit Gewichtszug bis zur Konsolidierung",
      "D": "Endoprothese, möglichst innerhalb von 24 Stunden nach Aufnahme"
    },
    "answer": "D",
    "explanation": "Beim alten Patienten wird die dislozierte Schenkelhalsfraktur meist mit einer Endoprothese versorgt, um frühe Mobilisation zu ermöglichen. Eine frühe Operation senkt Komplikationen und Sterblichkeit.",
    "id": 582
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welche Komplikation droht besonders bei einer dislozierten Schenkelhalsfraktur des jüngeren Erwachsenen?",
    "options": {
      "A": "Karpaltunnelsyndrom durch Druck auf den Nervus medianus",
      "B": "Hüftkopfnekrose durch Unterbrechung der Blutversorgung",
      "C": "Kompartmentsyndrom des Oberarms",
      "D": "Radialisparese mit Fallhand"
    },
    "answer": "B",
    "explanation": "Der Hüftkopf wird über Gefäße entlang des Schenkelhalses versorgt, bei Dislokation drohen Nekrose und Pseudarthrose. Deshalb erfolgt bei jüngeren Patienten die Versorgung dringlich.",
    "id": 583
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Wie heißt die Fehlstellung der distalen Radiusfraktur vom Extensionstyp (Colles)?",
    "options": {
      "A": "Volarverkippung des Fragments mit Gewehrkolbenstellung",
      "B": "Dorsalverkippung des Fragments mit Bajonettstellung",
      "C": "Ulnare Abduktion mit Klaviertastenphänomen",
      "D": "Radiale Verschiebung mit Krallenstellung"
    },
    "answer": "B",
    "explanation": "Beim Sturz auf die dorsal extendierte Hand verkippt das distale Fragment nach dorsal (Bajonettstellung). Die Flexionsfraktur nach Smith verkippt nach volar.",
    "id": 584
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein junger Mann stürzt auf die dorsalflektierte Hand, hat Druckschmerz in der Tabatière und ein unauffälliges Röntgenbild. Welche Maßnahme ist richtig?",
    "options": {
      "A": "Elastische Binde und freie Belastung bei unauffälligem Röntgenbild, Kontrolle bei Beschwerdezunahme",
      "B": "Sofortige Operation ohne weitere Bildgebung",
      "C": "Abwarten bis Beschwerdefreiheit ohne Ruhigstellung",
      "D": "Ruhigstellung im Gips und Zusatzdiagnostik mit MRT oder CT bei Verdacht auf Skaphoidfraktur"
    },
    "answer": "D",
    "explanation": "Eine Skaphoidfraktur ist initial oft im Röntgenbild nicht sichtbar. Wegen des Risikos der Pseudarthrose und der Nekrose des proximalen Pols wird bei Verdacht ruhiggestellt und weiter abgeklärt.",
    "id": 585
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welche Kombination beschreibt die Monteggia-Fraktur?",
    "options": {
      "A": "Radiusschaftfraktur mit Luxation im distalen Radioulnargelenk",
      "B": "Ulnaschaftfraktur mit Luxation des Radiusköpfchens",
      "C": "Fraktur des Olekranons mit Zerreißung der Trizepssehne",
      "D": "Fraktur beider Unterarmknochen in Schaftmitte"
    },
    "answer": "B",
    "explanation": "Bei der Monteggia-Fraktur ist die Ulna gebrochen und das Radiusköpfchen luxiert. Die Galeazzi-Fraktur ist das Gegenstück mit Radiusschaftfraktur und Luxation des distalen Radioulnargelenks.",
    "id": 586
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welche Einteilung verwendet man zur Beurteilung der Sprunggelenkfraktur in Abhängigkeit von der Höhe der Fibulafraktur zur Syndesmose?",
    "options": {
      "A": "Garden-Klassifikation (I bis IV)",
      "B": "Neer-Klassifikation (ein bis vier Segmente)",
      "C": "Weber-Klassifikation (A, B, C)",
      "D": "Salter-Harris-Klassifikation (I bis V)"
    },
    "answer": "C",
    "explanation": "Weber A liegt unterhalb, B auf Höhe und C oberhalb der Syndesmose. Bei Weber C ist die Syndesmose verletzt und muss meist operativ stabilisiert werden.",
    "id": 587
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein 30-jähriger Mann knickt beim Joggen um. Er kann nach dem Unfall nur zwei Schritte gehen, es besteht Druckschmerz über dem Außenknöchel. Was gilt nach den Ottawa Ankle Rules?",
    "options": {
      "A": "Röntgen ist wegen Knochendruckschmerz am Außenknöchel und fehlender Gehfähigkeit indiziert",
      "B": "Röntgen ist bei Schwellung des Knöchels ohne Druckschmerz indiziert",
      "C": "Röntgen ist erst nach zwei Wochen Beschwerden indiziert",
      "D": "Röntgen ist bei jungen Patienten ohne Begleitverletzung und mit erhaltener Belastbarkeit des Beines entbehrlich"
    },
    "answer": "A",
    "explanation": "Die Ottawa-Regeln dienen der Entscheidung zum Röntgen: Knochendruckschmerz am Malleolus oder Unfähigkeit, vier Schritte zu gehen, verlangen eine Aufnahme. Das senkt unnötige Strahlenbelastung.",
    "id": 588
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Bei einem frischen Supinationstrauma zeigt das Röntgenbild keine Fraktur, die Außenbänder sind teilrupturiert. Welche Therapie ist Standard?",
    "options": {
      "A": "Funktionelle Behandlung mit Orthese und früher Belastung",
      "B": "Sofortige operative Bandnaht mit Gipsruhigstellung für zwölf Wochen",
      "C": "Ruhigstellung im Oberschenkelgips für sechs Wochen",
      "D": "Strikte Entlastung mit Unterarmgehstützen für drei Monate"
    },
    "answer": "A",
    "explanation": "Außenbandverletzungen des oberen Sprunggelenks werden meist funktionell mit Stabilisierungsorthese behandelt. Ein operatives Vorgehen ist Ausnahmefällen vorbehalten.",
    "id": 589
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein Patient hat eine offene Unterschenkelfraktur mit 2 cm Hautwunde, die Wunde ist nicht verschmutzt. Was gehört zur Erstversorgung?",
    "options": {
      "A": "Wundverschluss durch Naht in der Notaufnahme, Antibiotika erst nach dem Ergebnis des Wundabstrichs",
      "B": "Reposition ohne Abdeckung und Gips direkt auf die Wunde",
      "C": "Sterile Abdeckung, frühe Antibiotikagabe, Tetanusschutz und operatives Débridement",
      "D": "Antibiotika erst nach Ergebnis der Wundabstriche"
    },
    "answer": "C",
    "explanation": "Offene Frakturen werden steril abgedeckt, bekommen frühzeitig Antibiotika, Tetanusprophylaxe nach Impfstatus und rasch operative Wundreinigung. Ein primärer Wundverschluss in der Notaufnahme erfolgt nicht.",
    "id": 590
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welche Einteilung wird für offene Frakturen verwendet?",
    "options": {
      "A": "Lauge-Hansen-Klassifikation",
      "B": "Danis-Weber-Klassifikation",
      "C": "Pauwels-Klassifikation",
      "D": "Gustilo-Anderson-Klassifikation"
    },
    "answer": "D",
    "explanation": "Die Gustilo-Anderson-Einteilung berücksichtigt Wundgröße, Weichteilschaden und Kontamination und bestimmt Antibiotikatherapie und Prognose.",
    "id": 591
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein Patient hat nach Unterschenkelfraktur zunehmende, mit Analgetika nicht beherrschbare Schmerzen, die Wade ist prall, passive Dehnung der Zehen verstärkt den Schmerz. Pulse sind tastbar. Welche Diagnose und welches Vorgehen?",
    "options": {
      "A": "Tiefe Beinvenenthrombose, Therapie mit Heparin und Kompression",
      "B": "Arterieller Verschluss, Therapie mit Lyse",
      "C": "Kompartmentsyndrom, Notfall-Fasziotomie",
      "D": "Phlegmone, Therapie mit oralen Antibiotika"
    },
    "answer": "C",
    "explanation": "Kennzeichen sind Schmerz außer Verhältnis, pralle Schwellung und Schmerz bei passiver Dehnung. Tastbare Pulse schließen das Syndrom nicht aus. Die Therapie ist die Spaltung der Faszien.",
    "id": 592
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welche Druckdifferenz wird als Hinweis auf ein Kompartmentsyndrom gewertet?",
    "options": {
      "A": "Differenz zwischen systolischem Blutdruck und Kompartmentdruck über 100 mmHg",
      "B": "Kompartmentdruck unter 10 mmHg bei intaktem Blutdruck",
      "C": "Kompartmentdruck zwischen 5 und 15 mmHg",
      "D": "Differenz zwischen diastolischem Blutdruck und Kompartmentdruck unter 30 mmHg"
    },
    "answer": "D",
    "explanation": "Eine Perfusionsstörung droht, wenn die Differenz aus diastolischem Druck und Kompartmentdruck unter 30 mmHg fällt. Normale Kompartmentdrücke liegen unter 10 bis 12 mmHg.",
    "id": 593
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein 25-jähriger Mann entwickelt zwei Tage nach einer Femurschaftfraktur Dyspnoe, Verwirrtheit und punktförmige Hautblutungen an Achseln und Brust. Welche Komplikation ist wahrscheinlich?",
    "options": {
      "A": "Lungenembolie durch Beckenvenenthrombose",
      "B": "Fettembolie-Syndrom",
      "C": "Anaphylaxie durch Schmerzmittel",
      "D": "Spannungspneumothorax nach Rippenfraktur"
    },
    "answer": "B",
    "explanation": "Das Fettembolie-Syndrom tritt meist ein bis drei Tage nach Frakturen langer Röhrenknochen auf und zeigt die Trias aus Atemnot, neurologischen Zeichen und Petechien.",
    "id": 594
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Nach einem Sturz hat ein Patient eine ausgeprägte Schmerzhaftigkeit der Schulter, der Arm wird in leichter Abduktion gehalten, die Schulterkontur ist abgeflacht. Welche Verletzung liegt vor?",
    "options": {
      "A": "Vordere Schultergelenksluxation",
      "B": "Fraktur des Humerusschafts mit Radialisparese",
      "C": "Rotatorenmanschettenruptur mit Painful-Arc-Zeichen",
      "D": "Akromioklavikulargelenksprengung Tossy III"
    },
    "answer": "A",
    "explanation": "Die vordere Schulterluxation ist am häufigsten, der Arm wird federnd fixiert in Abduktion gehalten. Vor und nach Reposition werden Durchblutung, Motorik, Sensibilität und Röntgenbild kontrolliert.",
    "id": 595
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welcher Nerv ist bei der Schulterluxation besonders gefährdet und wird durch einen Sensibilitätsausfall am lateralen Oberarm erkennbar?",
    "options": {
      "A": "Nervus axillaris",
      "B": "Nervus radialis",
      "C": "Nervus ulnaris",
      "D": "Nervus medianus"
    },
    "answer": "A",
    "explanation": "Der Axillarisnerv zieht um das Collum chirurgicum humeri und versorgt den Deltamuskel und die Haut über der Schulter. Ein Ausfall zeigt sich durch Sensibilitätsstörung am lateralen Oberarm.",
    "id": 596
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Eine Hill-Sachs-Läsion nach Schulterluxation beschreibt welchen Befund?",
    "options": {
      "A": "Abriss des vorderen unteren Labrum glenoidale",
      "B": "Fraktur der Klavikula im mittleren Drittel",
      "C": "Impressionsfraktur am hinteren oberen Humeruskopf",
      "D": "Zerreißung der langen Bizepssehne"
    },
    "answer": "C",
    "explanation": "Die Hill-Sachs-Läsion ist ein Knochendefekt am Humeruskopf durch Anschlagen am Pfannenrand. Die Bankart-Läsion ist der Labrumabriss an der Pfanne.",
    "id": 597
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Nach einem Verkehrsunfall liegt ein Patient mit verkürztem, innenrotiertem, adduziertem Bein. Welche Verletzung ist am wahrscheinlichsten, und wie dringlich ist die Behandlung?",
    "options": {
      "A": "Vordere Hüftluxation, Reposition nach Abschluss der Diagnostik in zwei Tagen",
      "B": "Schenkelhalsfraktur, konservative Behandlung",
      "C": "Beckenringfraktur, Gips für sechs Wochen",
      "D": "Hintere Hüftluxation, Reposition als Notfall innerhalb weniger Stunden"
    },
    "answer": "D",
    "explanation": "Die hintere Hüftluxation ist die häufigste Hüftluxation, oft beim Dashboard-Trauma. Wegen der Gefahr der Hüftkopfnekrose und Ischiasschädigung wird möglichst bald reponiert.",
    "id": 598
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Bei einem Patienten wird nach Sportunfall ein positiver Lachman-Test mit vermehrter vorderer Schublade festgestellt. Welche Struktur ist verletzt?",
    "options": {
      "A": "Hinteres Kreuzband",
      "B": "Innenmeniskus",
      "C": "Vorderes Kreuzband",
      "D": "Seitenband am Außenknöchel"
    },
    "answer": "C",
    "explanation": "Lachman-Test und vordere Schublade prüfen das vordere Kreuzband. Das hintere Kreuzband zeigt eine hintere Schublade.",
    "id": 599
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welche Kombination beschreibt die Unhappy Triad des Knies?",
    "options": {
      "A": "Vorderes Kreuzband, Innenband und Innenmeniskus",
      "B": "Hinteres Kreuzband, Außenband und Außenmeniskus",
      "C": "Patellasehne, Quadrizepssehne und Kniescheibe",
      "D": "Vorderes Kreuzband, Außenband und Gelenkknorpel"
    },
    "answer": "A",
    "explanation": "Bei der Unhappy Triad nach Valgus- und Rotationstrauma sind das vordere Kreuzband, das mediale Seitenband und der Innenmeniskus betroffen.",
    "id": 600
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein Patient hat nach Drehtrauma Knieschmerz medial, ein Einklemmungsphänomen und ein positives McMurray-Zeichen. Woran ist zu denken?",
    "options": {
      "A": "Patellaluxation",
      "B": "Meniskusläsion",
      "C": "Quadrizepssehnenruptur",
      "D": "Bursitis praepatellaris"
    },
    "answer": "B",
    "explanation": "Das McMurray-Zeichen und Einklemmungsbeschwerden sprechen für einen Meniskusriss. Die Diagnose wird mittels MRT bestätigt.",
    "id": 601
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welche Aussage zur Patellaluxation trifft zu?",
    "options": {
      "A": "Sie erfolgt meist nach medial und braucht nach der Reposition eine operative Stabilisierung mit Bandplastik",
      "B": "Sie führt zum Ausfall der Beugung im Kniegelenk",
      "C": "Sie ist am häufigsten bei älteren Männern",
      "D": "Sie erfolgt meist nach lateral, die Patella ist nach der Reposition häufig instabil"
    },
    "answer": "D",
    "explanation": "Die Patella luxiert fast immer nach lateral, am häufigsten bei jungen Frauen mit Prädisposition. Nach Reposition sind Rezidive häufig.",
    "id": 602
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welcher T-Wert in der Knochendichtemessung (DXA) definiert nach WHO die Osteoporose?",
    "options": {
      "A": "T-Wert von minus 2,5 oder darunter",
      "B": "T-Wert zwischen minus 1,0 und minus 2,5",
      "C": "T-Wert von minus 1,0 oder höher",
      "D": "T-Wert von minus 4,0 oder darunter bei Fraktur"
    },
    "answer": "A",
    "explanation": "Die WHO definiert Osteoporose bei einem T-Wert von minus 2,5 oder niedriger, Osteopenie liegt zwischen minus 1 und minus 2,5.",
    "id": 603
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welche Basistherapie erhält eine Patientin mit Osteoporose zusätzlich zur spezifischen medikamentösen Therapie?",
    "options": {
      "A": "Hohe Dosen von Vitamin A und Eisen",
      "B": "Ausreichende Zufuhr von Kalzium und Vitamin D",
      "C": "Magnesiumhaltige Präparate zur Prävention von Wirbelbrüchen",
      "D": "Natriumreiche Kost zur Stabilisierung der Knochen"
    },
    "answer": "B",
    "explanation": "Kalzium und Vitamin D sind Grundlage der Osteoporosetherapie. Ergänzend werden Bisphosphonate, Denosumab oder andere Substanzen eingesetzt.",
    "id": 604
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welche Nebenwirkung ist von Bisphosphonaten bekannt und erfordert vor Therapiebeginn eine zahnärztliche Abklärung?",
    "options": {
      "A": "Hyperkalzämie mit Nephrolithiasis",
      "B": "Gingivahyperplasie",
      "C": "Aplastische Anämie",
      "D": "Kiefernekrose"
    },
    "answer": "D",
    "explanation": "Bisphosphonate können selten eine Osteonekrose des Kiefers verursachen, besonders nach Zahneingriffen. Vorher sollte der Zahnstatus saniert werden.",
    "id": 605
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Eine Gelenkpunktion des Kniegelenks ergibt trübe Flüssigkeit mit 80.000 Leukozyten/µl. Welche Verdachtsdiagnose hat Vorrang?",
    "options": {
      "A": "Septische Arthritis, Notfall mit Gelenkspülung und Antibiotika",
      "B": "Aktivierte Gonarthrose, konservative Behandlung",
      "C": "Hämarthros nach Kreuzbandriss mit Therapie durch Kühlung und Entlastung",
      "D": "Pseudogicht, Behandlung mit NSAR"
    },
    "answer": "A",
    "explanation": "Hohe Leukozytenzahl und trübe Flüssigkeit sprechen für eine bakterielle Arthritis. Erforderlich sind Erregernachweis, operative Spülung und Antibiotika. Zuvor sollten Blutkulturen entnommen werden.",
    "id": 606
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Im Punktat eines akut geschwollenen Großzehengrundgelenks finden sich nadelförmige, negativ doppelbrechende Kristalle. Welche Diagnose trifft zu?",
    "options": {
      "A": "Pseudogicht mit Kalziumpyrophosphatkristallen",
      "B": "Septische Arthritis mit Eiter",
      "C": "Gicht mit Uratkristallen",
      "D": "Rheumatoide Arthritis mit Rheumafaktor"
    },
    "answer": "C",
    "explanation": "Uratkristalle sind nadelförmig und negativ doppelbrechend. Kalziumpyrophosphatkristalle sind rhomboid und positiv doppelbrechend.",
    "id": 607
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welche Therapie ist beim akuten Gichtanfall geeignet?",
    "options": {
      "A": "NSAR, Colchicin oder Glukokortikoid, Harnsäuresenker erst nach dem Anfall beginnen",
      "B": "Allopurinol hochdosiert zur raschen Beendigung des Anfalls, ergänzt durch Vitamin-C-Gabe",
      "C": "Antibiotika intravenös als Standardtherapie",
      "D": "Gelenkpunktion mit Injektion von Hyaluronsäure"
    },
    "answer": "A",
    "explanation": "Der akute Anfall wird mit entzündungshemmenden Medikamenten behandelt. Eine harnsäuresenkende Therapie wird nach Abklingen begonnen, da der Beginn im Anfall einen weiteren Schub auslösen kann.",
    "id": 608
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein 6-jähriges Kind fällt auf den ausgestreckten Arm, der Ellenbogen ist geschwollen, die Hand kalt, der Radialispuls fehlt. Welche Verletzung liegt vor und was droht?",
    "options": {
      "A": "Klavikulafraktur, Gefahr der Pseudarthrose",
      "B": "Unterarmschaftfraktur, Gefahr der Wachstumsstörung und der Achsenfehlstellung am Handgelenk",
      "C": "Suprakondyläre Humerusfraktur, Gefäßverletzung mit Volkmann-Kontraktur",
      "D": "Skaphoidfraktur, Gefahr der Nekrose"
    },
    "answer": "C",
    "explanation": "Die suprakondyläre Fraktur ist die häufigste Ellenbogenfraktur beim Kind. Bei Pulsverlust droht die ischämische Kontraktur nach Volkmann, daher ist rasche Reposition notwendig.",
    "id": 609
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein 45-jähriger Freizeitsportler hört beim Sprint einen Knall in der Ferse, er kann nicht mehr auf den Zehenspitzen stehen. Beim Wadendrücken bleibt die Plantarflexion des Fußes aus. Welche Verletzung liegt vor?",
    "options": {
      "A": "Abriss der Quadrizepssehne mit Streckdefizit",
      "B": "Plantarfasziitis mit Fersensporn",
      "C": "Achillessehnenruptur mit positivem Thompson-Test",
      "D": "Fraktur des Kalkaneus mit Verbreiterung der Ferse"
    },
    "answer": "C",
    "explanation": "Der Thompson-Test ist positiv, wenn beim Zusammendrücken der Wade die Plantarflexion ausbleibt. Typisch sind Knall, tastbare Delle und Kraftverlust beim Zehenstand.",
    "id": 610
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein 70-jähriger Patient stürzt auf die Schulter, die Röntgenaufnahme zeigt eine Humeruskopffraktur mit vier Fragmenten. Welche Klassifikation wird dafür verwendet?",
    "options": {
      "A": "Weber-Klassifikation",
      "B": "Garden-Klassifikation",
      "C": "Gustilo-Klassifikation",
      "D": "Neer-Klassifikation"
    },
    "answer": "D",
    "explanation": "Die Neer-Einteilung beschreibt proximale Humerusfrakturen nach der Zahl der verschobenen Fragmente. Garden gilt für den Schenkelhals, Weber für das Sprunggelenk.",
    "id": 611
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Nach einer Humerusschaftfraktur kann der Patient die Hand nicht mehr strecken (Fallhand) und hat Sensibilitätsausfall am Handrücken. Welcher Nerv ist betroffen?",
    "options": {
      "A": "Nervus ulnaris",
      "B": "Nervus radialis",
      "C": "Nervus medianus",
      "D": "Nervus musculocutaneus"
    },
    "answer": "B",
    "explanation": "Der Radialisnerv liegt im Sulcus nervi radialis eng am Humerusschaft und wird bei Frakturen dort häufig geschädigt. Ausfall der Handgelenkstrecker führt zur Fallhand.",
    "id": 612
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein 4-jähriges Kind hat nach einem Sturz eine Auftreibung des Unterarms, im Röntgenbild ist die Kortikalis einseitig geknickt, die Gegenseite ist intakt. Wie heißt diese Fraktur?",
    "options": {
      "A": "Grünholzfraktur",
      "B": "Querfraktur mit Dislokation",
      "C": "Spiralfraktur bei Drehtrauma",
      "D": "Trümmerfraktur mit Weichteilschaden"
    },
    "answer": "A",
    "explanation": "Bei Kindern ist das Periost stark, der Knochen biegt sich und bricht nur teilweise: die Grünholzfraktur.",
    "id": 613
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welche Salter-Harris-Einteilung wird bei Verletzungen der kindlichen Wachstumsfuge verwendet, und was bedeutet Typ II?",
    "options": {
      "A": "Fraktur in der Metaphyse ohne Fugenbeteiligung",
      "B": "Fraktur durch die Fuge mit Ausbruch eines metaphysären Keils",
      "C": "Kompressionsverletzung der Wachstumsfuge ohne sichtbare Frakturlinie im Röntgenbild",
      "D": "Fraktur durch Epiphyse und Fuge in das Gelenk"
    },
    "answer": "B",
    "explanation": "Salter-Harris Typ II verläuft durch die Wachstumsfuge und tritt in der Metaphyse aus. Er ist der häufigste Typ. Typ III und IV erreichen das Gelenk.",
    "id": 614
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein 12-jähriger adipöser Junge klagt über Knieschmerzen, hinkt und kann das Hüftgelenk beim Beugen nur außenrotiert bewegen (Drehmann-Zeichen). Welche Diagnose ist wahrscheinlich?",
    "options": {
      "A": "Morbus Perthes mit Hüftkopfnekrose bei Kleinkindern",
      "B": "Epiphyseolysis capitis femoris",
      "C": "Patellaluxation mit Instabilität",
      "D": "Osgood-Schlatter-Krankheit am Schienbein"
    },
    "answer": "B",
    "explanation": "Die Epiphyseolysis capitis femoris betrifft Jugendliche in der Pubertät, oft übergewichtig, mit Knieschmerz als Ausstrahlung. Die Therapie ist die operative Fixierung.",
    "id": 615
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein Patient fällt aus 3 m Höhe auf die Füße und hat Fersenschmerz. Welche Verletzung ist auszuschließen?",
    "options": {
      "A": "Kalkaneusfraktur mit begleitender Fraktur der Lendenwirbelsäule",
      "B": "Humerusschaftfraktur mit Radialisparese",
      "C": "Klavikulafraktur mit Pneumothorax",
      "D": "Fraktur des Os capitatum bei Sturz auf die Hand mit Karpaltunnelsyndrom"
    },
    "answer": "A",
    "explanation": "Der Sturz aus Höhe führt zu axialer Stauchung, daher sind Kalkaneusfrakturen häufig mit Wirbelsäulen- und Beckenverletzungen verbunden.",
    "id": 616
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Wie wird eine unverschobene Klavikulaschaftfraktur beim Erwachsenen in der Regel behandelt?",
    "options": {
      "A": "Operative Plattenosteosynthese bei unverschobener Fraktur",
      "B": "Gipsfixation des Arms für zwölf Wochen",
      "C": "Konservativ mit Schlinge oder Rucksackverband und früher Bewegung",
      "D": "Extension mit Gewichten für drei Wochen"
    },
    "answer": "C",
    "explanation": "Die meisten Klavikulafrakturen heilen konservativ. Eine Operation ist bei starker Verschiebung, offenen Frakturen oder Gefäß-Nerven-Verletzung nötig.",
    "id": 617
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welche Untersuchung weist auf eine Supraspinatusläsion hin?",
    "options": {
      "A": "Lachman-Test mit vorderer Schublade",
      "B": "Thompson-Test mit fehlender Plantarflexion beim Zusammendrücken der Wadenmuskulatur",
      "C": "Jobe-Test mit Schmerz oder Schwäche bei Abduktion in 90 Grad mit Innenrotation",
      "D": "Phalen-Test mit Kribbelparästhesien"
    },
    "answer": "C",
    "explanation": "Der Jobe-Test (Empty-Can-Test) prüft den M. supraspinatus. Er ist Teil der Rotatorenmanschette und häufig bei Impingement verletzt.",
    "id": 618
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein Patient mit Schulterschmerz hat zwischen 60 und 120 Grad Abduktion einen deutlichen Schmerz (Painful arc). Was ist am wahrscheinlichsten?",
    "options": {
      "A": "Subakromiales Impingement-Syndrom",
      "B": "Akromioklavikulargelenkluxation Typ III",
      "C": "Frozen Shoulder mit aufgehobener Außenrotation",
      "D": "Humerusschaftfraktur"
    },
    "answer": "A",
    "explanation": "Ein Painful arc zwischen etwa 60 und 120 Grad ist typisch für ein subakromiales Impingement. Die Frozen Shoulder zeigt dagegen eine globale Bewegungseinschränkung.",
    "id": 619
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein Patient hat nach einer distalen Radiusfraktur zunehmende Schmerzen, Schwellung, Überwärmung und Bewegungseinschränkung der Hand ohne Infekt. Welche Komplikation ist zu bedenken?",
    "options": {
      "A": "Septische Arthritis des Handgelenks",
      "B": "Komplexes regionales Schmerzsyndrom (Morbus Sudeck)",
      "C": "Dupuytren-Kontraktur der Palmaraponeurose mit Beugekontraktur der Finger",
      "D": "Gichtanfall im Handgelenk"
    },
    "answer": "B",
    "explanation": "Das komplexe regionale Schmerzsyndrom tritt nach Frakturen oder Operationen mit Schmerz, Schwellung, Trophik- und Temperaturveränderungen auf. Frühe Mobilisation und Schmerztherapie sind wichtig.",
    "id": 620
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Nach einer distalen Radiusfraktur klagt der Patient über nächtliche Kribbelparästhesien in Daumen, Zeige- und Mittelfinger. Welcher Nerv ist am ehesten komprimiert?",
    "options": {
      "A": "Nervus medianus im Karpaltunnel",
      "B": "Nervus ulnaris im Sulcus ulnaris",
      "C": "Nervus radialis im Supinatorkanal",
      "D": "Nervus axillaris am Collum chirurgicum"
    },
    "answer": "A",
    "explanation": "Eine Schwellung oder Fehlstellung nach Radiusfraktur kann den Nervus medianus im Karpaltunnel komprimieren und ein akutes Karpaltunnelsyndrom verursachen.",
    "id": 621
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein Patient hat bei einem Skiunfall eine Fraktur der Tibiakopfes mit Verschiebung der Gelenkfläche. Welches Prinzip gilt für die Versorgung?",
    "options": {
      "A": "Ruhigstellung im Oberschenkelgips für vierzehn Wochen ohne Reposition der Gelenkfläche",
      "B": "Belassen der Gelenkstufe, da Knorpel nachwächst",
      "C": "Behandlung mit Extension",
      "D": "Anatomische Reposition der Gelenkfläche mit stabiler Osteosynthese"
    },
    "answer": "D",
    "explanation": "Gelenknahe Frakturen mit Stufenbildung erfordern die genaue Wiederherstellung der Gelenkfläche, sonst droht eine frühe Arthrose.",
    "id": 622
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welche Frakturheilung zeigt sich bei stabiler Osteosynthese mit Kompression?",
    "options": {
      "A": "Primäre Knochenheilung ohne sichtbaren Kallus",
      "B": "Sekundäre Heilung mit reichlich Kallus und Überbrückung des Spalts",
      "C": "Pseudarthrose mit Bindegewebe",
      "D": "Heilung durch Myositis ossificans"
    },
    "answer": "A",
    "explanation": "Bei absoluter Stabilität und Kompression heilt der Knochen direkt, ohne Kallusbildung. Bei relativer Stabilität entsteht Kallus.",
    "id": 623
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Nach sechs Monaten ist eine Unterschenkelfraktur nicht verheilt, im Röntgenbild zeigt sich ein Spalt ohne Kallus. Wie heißt der Zustand?",
    "options": {
      "A": "Verzögerte Heilung",
      "B": "Pseudarthrose",
      "C": "Myositis ossificans",
      "D": "Osteomyelitis"
    },
    "answer": "B",
    "explanation": "Bleibt die knöcherne Überbrückung über mindestens sechs Monate aus, spricht man von einer Pseudarthrose.",
    "id": 624
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein 68-jähriger Patient mit Oberschenkelschaftfraktur hat Blutdruck 85/50 mmHg und Puls 120/min. Was ist die wahrscheinlichste Ursache?",
    "options": {
      "A": "Kardiogener Schock durch Myokardinfarkt",
      "B": "Neurogener Schock durch Rückenmarkverletzung mit Sympathikusausfall",
      "C": "Hämorrhagischer Schock durch Blutverlust in den Oberschenkel",
      "D": "Anaphylaktischer Schock durch Schmerzmittel"
    },
    "answer": "C",
    "explanation": "In den Oberschenkel können 1 bis 1,5 Liter Blut verloren gehen. Der Patient benötigt Volumentherapie und rasche Stabilisierung.",
    "id": 625
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welcher Mechanismus führt bei der Patellafraktur typischerweise zur Versorgung durch eine Zuggurtungsosteosynthese?",
    "options": {
      "A": "Der Druck der Gelenkflüssigkeit verschiebt das Fragment nach lateral",
      "B": "Der Zug der Hamstrings verschiebt die Fragmente",
      "C": "Die Gewichtsbelastung presst die Fragmente zusammen",
      "D": "Der Zug des Streckapparats lässt die Fragmente auseinanderweichen"
    },
    "answer": "D",
    "explanation": "Der Quadrizeps zieht an der Patella und trennt die Bruchstücke, die Zuggurtung wandelt den Zug in Kompression um.",
    "id": 626
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welches Schmerzmittel passt in Stufe 1 des WHO-Stufenschemas?",
    "options": {
      "A": "Morphin oral retardiert",
      "B": "Ibuprofen oder Paracetamol",
      "C": "Fentanyl transdermal",
      "D": "Tramadol als Tropfen"
    },
    "answer": "B",
    "explanation": "Stufe 1 enthält Nichtopioide wie NSAR, Paracetamol und Metamizol. Schwache Opioide bilden Stufe 2, starke Opioide Stufe 3.",
    "id": 627
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein Patient mit Beinimmobilisation im Gips nach Unterschenkelfraktur soll antikoaguliert werden. Welche Maßnahme ist üblich?",
    "options": {
      "A": "Acetylsalicylsäure als Schutz vor Thrombose",
      "B": "Vitamin-K-Antagonist mit Ziel-INR von 4",
      "C": "Niedermolekulares Heparin subkutan als Thromboseprophylaxe",
      "D": "Keine Prophylaxe, da das Bein nicht belastet wird"
    },
    "answer": "C",
    "explanation": "Immobilisation und Trauma erhöhen das Thromboserisiko. Niedermolekulares Heparin ist üblich, solange die Immobilisation besteht.",
    "id": 628
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Wie sind bei Röntgenaufnahmen von Frakturen die Ebenen zu wählen?",
    "options": {
      "A": "In zwei Ebenen, mit Einschluss des benachbarten Gelenks",
      "B": "In einer Ebene, wenn die Fraktur gut sichtbar ist",
      "C": "In einer Ebene mit Gegenseitenvergleich",
      "D": "In zwei Ebenen ohne angrenzendes Gelenk"
    },
    "answer": "A",
    "explanation": "Röntgen in zwei Ebenen ist Standard, bei Schaftfrakturen werden die benachbarten Gelenke mit abgebildet, um Zusatzverletzungen zu erkennen.",
    "id": 629
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Eine Patientin mit dislozierter Fibulaköpfchenfraktur kann den Fuß nicht mehr heben und hat Sensibilitätsstörung am Fußrücken. Welcher Nerv ist verletzt?",
    "options": {
      "A": "Nervus tibialis",
      "B": "Nervus femoralis",
      "C": "Nervus ischiadicus am Gesäß",
      "D": "Nervus peroneus communis"
    },
    "answer": "D",
    "explanation": "Der Peroneusnerv zieht um das Fibulaköpfchen und wird bei Frakturen oder Druck verletzt. Es resultiert Fußheberschwäche.",
    "id": 630
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein Patient mit Weber-C-Fraktur hat eine instabile Syndesmose. Was wird gemacht?",
    "options": {
      "A": "Ruhigstellung im Gips für drei Wochen ohne Operation und Belastungsaufbau danach",
      "B": "Bandagierung und früher Sport",
      "C": "Operative Versorgung mit Stellschraube oder Naht der Syndesmose",
      "D": "Entfernung des Außenknöchels"
    },
    "answer": "C",
    "explanation": "Weber C liegt oberhalb der Syndesmose, die Syndesmose ist verletzt. Zur Wiederherstellung der Gabelstabilität ist meist operative Fixierung nötig.",
    "id": 631
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein Patient erleidet eine Unterarmschnittverletzung mit Verschmutzung. Der Impfstatus ist unbekannt. Was ist zur Tetanusprophylaxe zu tun?",
    "options": {
      "A": "Td-Impfung ohne Immunglobulin",
      "B": "Antibiotikagabe als Ersatz für die Impfung und Wundrevision mit Naht",
      "C": "Keine Maßnahme, da Tetanus selten ist",
      "D": "Td-Impfung und Tetanus-Immunglobulin bei verschmutzter Wunde"
    },
    "answer": "D",
    "explanation": "Bei verschmutzter Wunde und unbekanntem oder fehlendem Impfschutz wird aktiv und passiv immunisiert: Impfstoff und Immunglobulin an getrennten Stellen.",
    "id": 632
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein Patient mit Hüft-TEP über hinteren Zugang soll sein Verhalten anpassen. Was ist zu vermeiden?",
    "options": {
      "A": "Abduktion und Außenrotation des Beins in Rückenlage mit Kissen",
      "B": "Gehen mit Unterarmgehstützen",
      "C": "Beugung über 90 Grad, Adduktion und Innenrotation",
      "D": "Leichte Streckung im Liegen"
    },
    "answer": "C",
    "explanation": "Bei hinterem Zugang ist die Luxationsgefahr bei starker Beugung, Adduktion und Innenrotation erhöht, daher werden diese Bewegungen in der Frühphase vermieden.",
    "id": 633
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein Patient mit rheumatoider Arthritis hat Morgensteifigkeit von mehr als einer Stunde. Welche Gelenkgruppen sind typischerweise betroffen?",
    "options": {
      "A": "Asymmetrisch Fingerendgelenke",
      "B": "Symmetrisch Fingergrundgelenke und Handgelenke",
      "C": "Einseitig das Großzehengrundgelenk mit akuten Schmerzattacken",
      "D": "Einseitig das Kniegelenk"
    },
    "answer": "B",
    "explanation": "Die rheumatoide Arthritis befällt symmetrisch Fingergrund- und -mittelgelenke sowie Handgelenke und spart die Endgelenke aus.",
    "id": 634
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein Patient soll eine diagnostische Gelenkpunktion des Knies erhalten. Wie wird sie durchgeführt, um das Infektionsrisiko zu minimieren?",
    "options": {
      "A": "Ohne Handschuhe, da Kleinstmengen entnommen werden",
      "B": "Durch infizierte Haut, wenn der Erguss groß ist",
      "C": "Mit intraartikulärer Kortisoninjektion zum Schutz vor Infektion und ohne Hautdesinfektion",
      "D": "Unter streng aseptischen Bedingungen mit Hautdesinfektion und sterilen Handschuhen"
    },
    "answer": "D",
    "explanation": "Die Punktion erfolgt steril, nicht durch infizierte Haut. Die Injektion von Kortikoiden bei Verdacht auf Infektion ist kontraindiziert.",
    "id": 635
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein Patient klagt über plötzlichen Rückenschmerz nach Husten, er hat eine langjährige Prednisolontherapie. Im Röntgenbild zeigt sich ein keilförmiger Wirbelkörper. Was ist die wahrscheinlichste Ursache?",
    "options": {
      "A": "Osteoporotische Wirbelkörperfraktur durch Glukokortikoide",
      "B": "Pathologische Fraktur durch Wirbelkörpermetastase eines Prostatakarzinoms",
      "C": "Bandscheibenvorfall mit Wurzelkompression",
      "D": "Spondylodiszitis durch Staphylococcus aureus"
    },
    "answer": "A",
    "explanation": "Glukokortikoide über längere Zeit führen zu sekundärer Osteoporose mit Sinterungsfrakturen. Metastasen und Infekte sind Differenzialdiagnosen.",
    "id": 636
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Ein 60-jähriger Patient hat Kniebeschwerden mit Anlaufschmerz, Krepitation und Gelenkspaltverschmälerung im Röntgenbild. Welche Therapie steht zunächst im Vordergrund?",
    "options": {
      "A": "Sofortige Totalendoprothese",
      "B": "Physiotherapie, Gewichtsreduktion und Analgetika wie NSAR",
      "C": "Intraartikuläre Kortisoninjektionen im Monatsabstand",
      "D": "Gipsfixation für vier Wochen"
    },
    "answer": "B",
    "explanation": "Bei beginnender Gonarthrose werden konservative Maßnahmen ausgeschöpft: Bewegung, Gewichtsabnahme, Schmerztherapie. Endoprothese erst bei Versagen und hohem Leidensdruck.",
    "id": 637
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Eine Patientin hat nach Sturz auf die Schulter eine Schmerzhaftigkeit am Akromioklavikulargelenk, im Röntgenbild steht das laterale Klavikulaende hoch. Welches Phänomen ist typisch?",
    "options": {
      "A": "Schubladenphänomen bei Kreuzbandruptur",
      "B": "Zahnradphänomen bei Parkinson",
      "C": "Trendelenburg-Zeichen bei Glutealschwäche und Hüftgelenkarthrose",
      "D": "Klaviertastenphänomen bei Akromioklavikulargelenksprengung"
    },
    "answer": "D",
    "explanation": "Bei der Schultergelenkssprengung lässt sich das hochstehende laterale Klavikulaende wie eine Klaviertaste herunterdrücken.",
    "id": 638
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Welche Fraktur gehört zu den typischen Osteoporose-assoziierten Frakturen?",
    "options": {
      "A": "Fraktur des Mittelfußknochens, Klavikulafraktur und Skaphoidfraktur",
      "B": "Schädelfraktur, Rippenfraktur und Beckenfraktur",
      "C": "Distale Radiusfraktur, Wirbelkörperfraktur und proximale Femurfraktur",
      "D": "Fraktur des Fersenbeins, Kniescheibenfraktur und Sprunggelenkfraktur"
    },
    "answer": "C",
    "explanation": "Typische osteoporotische Frakturen betreffen Wirbelkörper, distalen Radius und proximalen Femur.",
    "id": 639
  },
  {
    "domain": "tr_frakturen_ortho",
    "question": "Beim Gelenkerguss des Knies nach Trauma zeigt die Punktion blutige Flüssigkeit mit Fetttröpfchen. Welche Schlussfolgerung ist richtig?",
    "options": {
      "A": "Hinweis auf septische Arthritis",
      "B": "Hinweis auf Gicht",
      "C": "Hinweis auf rheumatoide Arthritis",
      "D": "Hinweis auf intraartikuläre Fraktur"
    },
    "answer": "D",
    "explanation": "Fetttröpfchen im blutigen Gelenkerguss (lipohämarthros) stammen aus dem Knochenmark und beweisen eine intraartikuläre Fraktur.",
    "id": 640
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein 30-jähriger Motorradfahrer wird nach Sturz mit hoher Geschwindigkeit im Schockraum aufgenommen. In welcher Reihenfolge wird nach dem ABCDE-Schema vorgegangen?",
    "options": {
      "A": "Neurologie mit GCS, Atemweg, Kreislauf, Atmung, Entkleiden und Wärmeerhalt",
      "B": "Atemweg mit HWS-Schutz, Atmung, Kreislauf mit Blutungskontrolle, Neurologie, Entkleiden und Wärmeerhalt",
      "C": "Atmung, Atemweg, Neurologie, Kreislauf mit Blutungskontrolle, Wärmeerhalt und Entkleiden",
      "D": "Kreislauf, Atemweg mit HWS-Schutz, Atmung, Entkleiden, Neurologie mit Pupillenprüfung"
    },
    "answer": "B",
    "explanation": "Das ABCDE-Schema folgt der unmittelbaren Lebensbedrohung: Airway mit Schutz der Halswirbelsäule, Breathing, Circulation mit Blutungskontrolle, Disability (Neurologie) und Exposure mit Wärmeerhalt. Lebensbedrohliche Probleme werden jeweils sofort behandelt, bevor der nächste Schritt folgt.",
    "id": 641
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Aussage zur Berechnung des Glasgow Coma Scale (GCS) trifft zu?",
    "options": {
      "A": "Der Minimalwert beträgt 1 Punkt, der Maximalwert 12 Punkte",
      "B": "Der Minimalwert beträgt 3 Punkte, der Maximalwert 18 Punkte",
      "C": "Der Minimalwert beträgt 0 Punkte, der Maximalwert 15 Punkte in der Summe",
      "D": "Der Minimalwert beträgt 3 Punkte, der Maximalwert 15 Punkte"
    },
    "answer": "D",
    "explanation": "Der GCS summiert Augenöffnung (1 bis 4), verbale Antwort (1 bis 5) und motorische Antwort (1 bis 6), also 3 bis 15 Punkte. Ein Wert von 0 existiert nicht.",
    "id": 642
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein Patient öffnet die Augen nur auf Schmerzreiz, äußert unverständliche Laute und beugt auf Schmerzreiz den Arm zurück (Wegziehen). Wie hoch ist der GCS?",
    "options": {
      "A": "6 Punkte",
      "B": "8 Punkte",
      "C": "10 Punkte",
      "D": "12 Punkte"
    },
    "answer": "B",
    "explanation": "Augenöffnung auf Schmerz gibt 2 Punkte, unverständliche Laute 2 Punkte und Wegziehen als motorische Antwort 4 Punkte, zusammen 8. Bei GCS 8 oder weniger ist in der Regel die Atemwegssicherung nötig.",
    "id": 643
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ab welchem GCS-Wert wird ein Schädel-Hirn-Trauma als schwer eingestuft?",
    "options": {
      "A": "GCS von 13 oder weniger",
      "B": "GCS von 8 oder weniger",
      "C": "GCS von 12 oder weniger",
      "D": "GCS von 3 bis 5"
    },
    "answer": "B",
    "explanation": "Leichtes SHT: 13 bis 15, mittelschweres SHT: 9 bis 12, schweres SHT: 8 oder weniger. Bei GCS 8 und niedriger ist eine Atemwegssicherung in der Regel erforderlich.",
    "id": 644
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein 25-jähriger Patient hatte nach einem Schlag gegen die Schläfe kurzzeitig das Bewusstsein verloren, war danach klar und wird dann zunehmend somnolent mit weiter Pupille links. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Subdurales Hämatom durch Einriss der Brückenvenen mit Mittellinienverlagerung",
      "B": "Diffuse axonale Schädigung ohne Raumforderung",
      "C": "Subarachnoidalblutung durch Aneurysmaruptur",
      "D": "Epidurales Hämatom durch Verletzung der Arteria meningea media"
    },
    "answer": "D",
    "explanation": "Freies Intervall nach einer Schläfenverletzung und rasche Verschlechterung mit Pupillenerweiterung sind typisch für das arterielle epidurale Hämatom, im CT linsenförmig. Das subdurale Hämatom ist sichelförmig und häufig venös.",
    "id": 645
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Beschreibung entspricht dem akuten subduralen Hämatom im CT?",
    "options": {
      "A": "Linsenförmige Blutung, die an Schädelnähten haltmacht",
      "B": "Sichelförmige Blutung, die der Hirnoberfläche anliegt und Nahtlinien überschreitet",
      "C": "Rundliche Blutung in den Stammganglien mit Hirnödem",
      "D": "Verstreute Einblutungen in den Basalzisternen mit Beteiligung der Ventrikel und Hydrozephalus"
    },
    "answer": "B",
    "explanation": "Das subdurale Hämatom entsteht meist durch Brückenvenenriss und breitet sich sichelförmig aus, wobei es Schädelnähte überschreiten kann. Das epidurale Hämatom bleibt an den Nähten begrenzt und ist linsenförmig.",
    "id": 646
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein 78-jähriger Patient unter Phenprocoumon stürzt und hat im CT eine intrakranielle Blutung. Welche Maßnahme ist zur Antagonisierung vorrangig?",
    "options": {
      "A": "Gabe von Protamin intravenös",
      "B": "Transfusion von Thrombozytenkonzentrat",
      "C": "Gabe von Prothrombinkomplex-Konzentrat und Vitamin K",
      "D": "Gabe von Tranexamsäure als alleinige Therapie bis zum Operationstermin"
    },
    "answer": "C",
    "explanation": "Vitamin-K-Antagonisten wie Phenprocoumon werden bei lebensbedrohlicher Blutung durch Prothrombinkomplex-Konzentrat und Vitamin K antagonisiert. Protamin neutralisiert Heparin.",
    "id": 647
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welches Zeichen spricht für eine Schädelbasisfraktur?",
    "options": {
      "A": "Monokel- oder Brillenhämatom, Hämatotympanon und Liquorrhoe",
      "B": "Rötung der Wange mit Schwellung des Jochbeins",
      "C": "Heiserkeit mit Dysphagie nach Schlag gegen den Hals",
      "D": "Rötung der Wange mit Schwellung des Jochbeins und Druckschmerz am Orbitarand"
    },
    "answer": "A",
    "explanation": "Periorbitale Hämatome ohne direktes Augentrauma, Einblutung hinter das Trommelfell, Liquoraustritt aus Nase oder Ohr und Zeichen am Warzenfortsatz deuten auf eine Schädelbasisfraktur. Dabei ist die nasale Intubation oder Magensonde zu vermeiden.",
    "id": 648
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche der folgenden Kombinationen entspricht der Cushing-Trias bei erhöhtem Hirndruck?",
    "options": {
      "A": "Hypertonie, Bradykardie und unregelmäßige Atmung",
      "B": "Hypotonie, Tachykardie und Hyperventilation bei erhöhtem Hirndruck",
      "C": "Hypertonie, Tachykardie und Fieber",
      "D": "Hypotonie, Bradykardie und Zyanose"
    },
    "answer": "A",
    "explanation": "Bei Hirndruckanstieg steigt der Blutdruck, um den Perfusionsdruck zu halten, die Herzfrequenz fällt, die Atmung wird unregelmäßig. Hypotonie und Tachykardie sprechen eher für Blutungsschock.",
    "id": 649
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein Patient hat einen intrakraniellen Druck von 25 mmHg und einen mittleren arteriellen Druck von 90 mmHg. Wie hoch ist der zerebrale Perfusionsdruck?",
    "options": {
      "A": "75 mmHg",
      "B": "115 mmHg",
      "C": "65 mmHg",
      "D": "25 mmHg"
    },
    "answer": "C",
    "explanation": "Der zerebrale Perfusionsdruck ergibt sich aus MAP minus ICP: 90 minus 25 gleich 65 mmHg. Üblich ist ein Zielbereich von etwa 60 bis 70 mmHg.",
    "id": 650
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Zielgröße gilt für die Beatmung bei schwerem SHT ohne Herniationszeichen?",
    "options": {
      "A": "Normoventilation ist unwichtig, solange die Sauerstoffsättigung über 95 Prozent liegt und der Blutdruck stabil ist",
      "B": "Dauerhafte Hyperventilation mit pCO2 von 20 mmHg",
      "C": "Hypoventilation mit pCO2 von 55 mmHg zur Vermeidung von Alkalose",
      "D": "Normoventilation mit pCO2 im Bereich von 35 bis 40 mmHg"
    },
    "answer": "D",
    "explanation": "Ein hoher pCO2 erweitert Hirngefäße und erhöht den Hirndruck, ein sehr niedriger pCO2 verursacht Ischämie. Daher wird Normoventilation angestrebt, Hyperventilation nur kurzzeitig bei Einklemmung.",
    "id": 651
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Patienten mit SHT sollten nach der Canadian CT Head Rule ein CT erhalten?",
    "options": {
      "A": "Patienten mit Kopfschmerz nach einem Sturz, auch ohne weitere Risikofaktoren und mit normalem GCS",
      "B": "Patienten mit kleiner Kopfplatzwunde, unauffälligem Verhalten und GCS 15 zwei Stunden nach dem Anprall",
      "C": "Patienten mit mehr als einmaligem Erbrechen oder Alter von 65 Jahren und mehr",
      "D": "Patienten, die nach dem Unfall nach 30 Minuten wieder fit sind"
    },
    "answer": "C",
    "explanation": "Zu den Hochrisikokriterien zählen GCS unter 15 nach 2 Stunden, Verdacht auf offene oder Impressionsfraktur, Zeichen einer Schädelbasisfraktur, Erbrechen mindestens zweimal und Alter ab 65 Jahren. Mittleres Risiko: Amnesie über 30 Minuten, gefährlicher Mechanismus.",
    "id": 652
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Gabe wird bei Polytrauma mit Blutung innerhalb der ersten 3 Stunden empfohlen?",
    "options": {
      "A": "Vitamin K 10 mg intravenös als Kurzinfusion",
      "B": "Desmopressin 0,3 µg/kg als Kurzinfusion",
      "C": "Protamin 50 mg intravenös zur Gegensteuerung der Blutung nach Verkehrsunfall",
      "D": "Tranexamsäure 1 g über 10 Minuten, danach 1 g über 8 Stunden"
    },
    "answer": "D",
    "explanation": "Die CRASH-2-Studie zeigte eine geringere Sterblichkeit durch Tranexamsäure, wenn sie innerhalb von drei Stunden begonnen wird. Vitamin K, Desmopressin und Protamin sind bei Traumablutung ohne entsprechende Vorbehandlung nicht Standard.",
    "id": 653
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein Patient hat nach einem Verkehrsunfall eine Herzfrequenz von 132/min, einen systolischen Blutdruck von 85 mmHg, eine Atemfrequenz von 32/min und ist verwirrt. Welcher Blutverlust nach ATLS-Klassifikation ist am wahrscheinlichsten?",
    "options": {
      "A": "Klasse I mit weniger als 15 Prozent Blutverlust",
      "B": "Klasse III mit etwa 30 bis 40 Prozent Blutverlust",
      "C": "Klasse IV mit mehr als 60 Prozent Blutverlust",
      "D": "Klasse II mit etwa 15 bis 30 Prozent Blutverlust und leichter Tachykardie"
    },
    "answer": "B",
    "explanation": "Eine Hypotonie, Tachykardie über 120/min, Tachypnoe und Verwirrtheit entsprechen der Klasse III mit 30 bis 40 Prozent Verlust. In Klasse I und II bleibt der Blutdruck meist noch erhalten.",
    "id": 654
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Strategie gilt bei penetrierendem Torsotrauma mit Schock, aber ohne Schädel-Hirn-Trauma, vor der chirurgischen Blutstillung?",
    "options": {
      "A": "Permissive Hypotension mit systolischem Zielwert von etwa 80 bis 90 mmHg",
      "B": "Dauerhafte Hypotension mit mittlerem Druck von 40 mmHg",
      "C": "Aggressive Volumengabe mit Kristalloiden bis zu einem systolischen Wert von 140 mmHg",
      "D": "Gabe von Vasopressoren ohne Volumen zur Normalisierung des Blutdrucks"
    },
    "answer": "A",
    "explanation": "Bei unkontrollierter Blutung vermeidet man einen starken Druckanstieg, damit das Gerinnsel nicht ausgeschwemmt wird. Bei SHT dagegen soll der Druck höher gehalten werden.",
    "id": 655
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Was versteht man unter der letalen Trias des Traumapatienten?",
    "options": {
      "A": "Hypothermie, Azidose und Koagulopathie",
      "B": "Hypoxie, Hypotonie und Hyperglykämie",
      "C": "Azidose, Hypernatriämie und Fieber",
      "D": "Hypovolämie, Hypokaliämie und Hyperthermie"
    },
    "answer": "A",
    "explanation": "Hypothermie, metabolische Azidose und Gerinnungsstörung verstärken sich gegenseitig und erhöhen die Sterblichkeit. Daher sind Wärmeerhalt, Gerinnungstherapie und Blutstillung zentral.",
    "id": 656
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein Patient mit Polytrauma benötigt eine Massivtransfusion. In welchem Verhältnis werden Erythrozyten, Plasma und Thrombozyten ungefähr gegeben?",
    "options": {
      "A": "Etwa 1 zu 5 zu 5",
      "B": "Etwa 10 zu 1 zu 1 nach Bedarf",
      "C": "Etwa 1 zu 1 zu 1",
      "D": "Etwa 2 zu 10 zu 1"
    },
    "answer": "C",
    "explanation": "Beim Massivtransfusionsprotokoll werden Erythrozyten, Plasma und Thrombozyten in einem ausgewogenen Verhältnis gegeben, um Verdünnungskoagulopathie zu vermeiden. Ein hoher Anteil Erythrozyten allein verschlimmert die Gerinnungsstörung.",
    "id": 657
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welches Verfahren wird bei einem instabilen Patienten mit Beckenringfraktur und Schock zur provisorischen Stabilisierung genutzt?",
    "options": {
      "A": "Lagerung auf der Seite mit angezogenen Beinen",
      "B": "Beckengurt in Höhe der Beckenkämme",
      "C": "Abdominelle Kompression mit elastischer Binde",
      "D": "Beckengurt in Höhe der Trochanter major"
    },
    "answer": "D",
    "explanation": "Der Beckengurt wird über den Trochanteren angelegt, damit er das Becken schließt. In Höhe der Beckenkämme ist er unwirksam, er kann den Beckenring sogar weiter öffnen.",
    "id": 658
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein Patient mit Beckenfraktur hat Blut am Meatus urethrae externus. Was gilt für die Harnableitung?",
    "options": {
      "A": "Zuerst Kalium und Kreatinin bestimmen und Katheter ohne weitere Abklärung legen",
      "B": "Auf jegliche Harnableitung für 48 Stunden verzichten",
      "C": "Transurethraler Katheter vermeiden und zunächst Urethrographie oder suprapubische Ableitung erwägen",
      "D": "Transurethralen Dauerkatheter legen zur Messung der Urinmenge und zur Bilanzierung"
    },
    "answer": "C",
    "explanation": "Blut am Meatus weist auf eine Harnröhrenverletzung hin, ein Katheter kann diese verschlimmern. Vorab wird ein retrogrades Urethrogramm erwogen, alternativ suprapubisch drainiert.",
    "id": 659
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Untersuchung ist beim instabilen Traumapatienten zum Nachweis freier Flüssigkeit im Bauchraum geeignet?",
    "options": {
      "A": "FAST-Sonografie mit Perikard, Morison-Raum, Milzloge und kleinem Becken",
      "B": "MRT des Abdomens mit Kontrastmittel und diffusionsgewichteter Sequenz im Schockraum",
      "C": "Endoskopie mit Magenspiegelung",
      "D": "MRT des Abdomens mit Kontrastmittel"
    },
    "answer": "A",
    "explanation": "Die FAST-Untersuchung ist schnell, mobil und erkennt freie Flüssigkeit in Perikard und Peritonealraum. Bei Instabilität ist keine zeitaufwendige Bildgebung im Scanner möglich.",
    "id": 660
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Bei einem Patienten mit Polytrauma ist die FAST positiv und der Kreislauf trotz Volumengabe instabil. Was ist der nächste Schritt?",
    "options": {
      "A": "Gabe von Antibiotika und abwartendes Vorgehen",
      "B": "Notfalllaparotomie zur Blutungskontrolle",
      "C": "Ganzkörper-CT mit Kontrastmittel vor der Blutstillung",
      "D": "Beobachtung auf der Normalstation mit Kontrolle nach 24 Stunden"
    },
    "answer": "B",
    "explanation": "Bei hämodynamischer Instabilität und nachweisbarer intraabdomineller Flüssigkeit ist die Blutung chirurgisch zu stillen. Das CT bleibt stabilen Patienten vorbehalten.",
    "id": 661
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein stabiler polytraumatisierter Patient wird in den Schockraum gebracht. Welche Bildgebung wird in der S3-Leitlinie zur Diagnostik empfohlen?",
    "options": {
      "A": "MRT des Schädels und der Wirbelsäule als Erstuntersuchung",
      "B": "Röntgen des Thorax und des Beckens als alleinige Bildgebung",
      "C": "Sonografie des Abdomens als einzige Untersuchung",
      "D": "Ganzkörper-Computertomografie mit Kontrastmittel"
    },
    "answer": "D",
    "explanation": "Bei stabilem Polytrauma ist die Traumaspirale die Standardbildgebung, da sie in kurzer Zeit alle Körperregionen erfasst. Das MRT dauert zu lange.",
    "id": 662
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein Patient hat Atemnot, gestaute Halsvenen, einseitig fehlendes Atemgeräusch und fallenden Blutdruck nach Thoraxtrauma. Wie lautet die Sofortmaßnahme?",
    "options": {
      "A": "Entlastung des Spannungspneumothorax durch Nadeldekompression oder Thorakostomie",
      "B": "Perikardpunktion unter Ultraschallkontrolle bei Verdacht auf Tamponade",
      "C": "Röntgen des Thorax zur Bestätigung der Diagnose vor der Entlastung",
      "D": "Gabe von Diuretika zur Senkung des Zentralvenendrucks und Entlastung"
    },
    "answer": "A",
    "explanation": "Der Spannungspneumothorax ist eine klinische Diagnose, die ohne Verzögerung entlastet wird, sonst droht der Kreislaufstillstand. Die Bildgebung würde wertvolle Zeit kosten.",
    "id": 663
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Beschreibung passt zur Beck-Trias bei Herzbeuteltamponade?",
    "options": {
      "A": "Hustenreiz, Tachypnoe und Zyanose",
      "B": "Hypotonie, gestaute Halsvenen und leise Herztöne",
      "C": "Hypertonie, Bradykardie und Atemstörung mit gestauten Halsvenen",
      "D": "Fieber, Husten und Pleuraschmerz"
    },
    "answer": "B",
    "explanation": "Blutdruckabfall, erhöhter Venendruck und abgeschwächte Herztöne kennzeichnen die Tamponade. Die Therapie ist die Entlastung des Herzbeutels.",
    "id": 664
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein Patient hat nach einem Sturz paradoxe Thoraxbewegungen bei Bruch von je drei Rippen an zwei Stellen. Welche Hauptgefahr besteht?",
    "options": {
      "A": "Aortendissektion durch direkte Kompression der Brustwand mit Druckdifferenz",
      "B": "Perikarditis durch Rippenfragmente",
      "C": "Chronische Osteomyelitis der Rippen",
      "D": "Respiratorische Insuffizienz durch Lungenkontusion und Schmerz"
    },
    "answer": "D",
    "explanation": "Beim Rippenserienbruch mit instabilem Thorax steht die zugrunde liegende Lungenkontusion im Vordergrund. Wichtig sind Schmerztherapie, auch regional, und gegebenenfalls Beatmung.",
    "id": 665
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Röntgenzeichen sprechen für eine Aortenruptur nach Dezelerationstrauma?",
    "options": {
      "A": "Verbreitertes Mediastinum und verstrichener Aortenknopf",
      "B": "Isolierter Pleuraerguss ohne Mediastinalveränderung und ohne Zwerchfellhochstand",
      "C": "Zwerchfellhochstand mit Plattenatelektase",
      "D": "Randständige Kalzifikation der Pleura"
    },
    "answer": "A",
    "explanation": "Ein verbreitertes Mediastinum mit verstrichenem Aortenknopf kann auf eine Ruptur am Isthmus der Aorta hinweisen. Die Diagnose wird mit einem CT-Angiogramm gesichert.",
    "id": 666
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein Patient hat AIS Kopf 4, Thorax 3 und Extremitäten 3. Wie hoch ist der Injury Severity Score (ISS)?",
    "options": {
      "A": "40",
      "B": "27",
      "C": "34",
      "D": "10"
    },
    "answer": "C",
    "explanation": "Der ISS ist die Summe der Quadrate der drei höchsten AIS-Werte aus verschiedenen Körperregionen: 4 zum Quadrat, 3 zum Quadrat und 3 zum Quadrat ergibt 16 plus 9 plus 9 gleich 34. Ein Wert von 16 oder mehr gilt als schwer.",
    "id": 667
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Warum werden Patienten im Schockraum aktiv gewärmt?",
    "options": {
      "A": "Hypothermie verschlechtert die Blutgerinnung und verstärkt die Azidose",
      "B": "Kälte führt zu Hyperkaliämie durch Zellaufnahme",
      "C": "Wärme senkt den Hirndruck bei SHT",
      "D": "Wärme erhöht den Blutdruck durch Vasokonstriktion und senkt den Laktatspiegel"
    },
    "answer": "A",
    "explanation": "Kälte hemmt die Gerinnungsenzyme und Thrombozytenfunktion und fördert die Azidose. Warme Infusionen, Decken und warme Räume gehören zur Standardbehandlung.",
    "id": 668
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein Traumapatient wird intubiert. Was ist beim Atemwegsmanagement besonders zu beachten?",
    "options": {
      "A": "Nasotracheale Intubation bei Verdacht auf Schädelbasisfraktur, um die Halswirbelsäule ruhig zu halten",
      "B": "Verzicht auf Muskelrelaxanzien wegen des Aspirationsrisikos und der erschwerten Beatmung",
      "C": "Manuelle In-line-Stabilisierung der Halswirbelsäule und Narkoseeinleitung als Ileuseinleitung",
      "D": "Starke Reklination des Kopfes zur besseren Sicht auf die Stimmritze und schnelleren Intubation"
    },
    "answer": "C",
    "explanation": "Bei Verdacht auf Halswirbelsäulenverletzung wird der Kopf in der Mittelstellung gehalten. Wegen des vollen Magens erfolgt eine Rapid Sequence Induction. Nasale Intubation ist bei Schädelbasisfraktur zu vermeiden.",
    "id": 669
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Kriterien sprechen für ein hohes Risiko einer schweren Verletzung nach Unfallmechanismus?",
    "options": {
      "A": "Leichter Auffahrunfall mit Tempo 10 ohne Verformung",
      "B": "Umknicken auf unebenem Boden mit Schwellung des Sprunggelenks ohne Gewalteinwirkung",
      "C": "Sturz aus mehr als 3 Metern, Ausschleudern aus dem Fahrzeug oder Tod eines Insassen",
      "D": "Sturz aus dem Stand auf den Teppich bei einem 20-Jährigen"
    },
    "answer": "C",
    "explanation": "Hochrasanztrauma-Kriterien sind unter anderem Sturz aus großer Höhe, Ausschleudern, Tod im selben Fahrzeug und starke Deformierung. Sie führen zur Aktivierung des Schockraums.",
    "id": 670
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein Patient unter Dabigatran erleidet eine lebensbedrohliche Blutung. Welches Antidot steht zur Verfügung?",
    "options": {
      "A": "Vitamin K",
      "B": "Flumazenil",
      "C": "Protamin",
      "D": "Idarucizumab"
    },
    "answer": "D",
    "explanation": "Idarucizumab bindet Dabigatran spezifisch und hebt die Wirkung auf. Protamin neutralisiert Heparin, Vitamin K wirkt bei Vitamin-K-Antagonisten und Flumazenil bei Benzodiazepinen.",
    "id": 671
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welches Kriterium ist Teil der NEXUS-Kriterien zum Ausschluss einer Halswirbelsäulenverletzung ohne Bildgebung?",
    "options": {
      "A": "Fehlende Verletzung des Kopfes mit normalem Blutdruck und normaler Pupillenreaktion",
      "B": "Keine Druckschmerzhaftigkeit der dorsalen Mittellinie der Halswirbelsäule",
      "C": "Seit mehr als 6 Stunden bestehende Nackenschmerzen ohne Ausstrahlung in die Arme",
      "D": "Alter unter 40 Jahren ohne weitere Kriterien bei einem wachen Patienten"
    },
    "answer": "B",
    "explanation": "NEXUS verlangt: keine mediane Dornfortsatz-Druckschmerzhaftigkeit, kein fokales neurologisches Defizit, normale Wachheit, keine Intoxikation und keine ablenkende Verletzung. Alle fünf müssen erfüllt sein.",
    "id": 672
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein bewusstloser Motorradfahrer trägt einen Integralhelm. Wie wird der Helm im Rettungsdienst abgenommen?",
    "options": {
      "A": "Zu zweit mit Stabilisierung des Kopfes, um die Halswirbelsäule in Neutralstellung zu halten",
      "B": "Durch kräftiges Abziehen nach oben durch eine Person",
      "C": "Durch Aufschneiden der Halswirbelsäule mit einer Säge",
      "D": "Der Helm bleibt wegen möglicher Verletzungen aufgesetzt, bis die Klinik erreicht ist"
    },
    "answer": "A",
    "explanation": "Die Helmabnahme erfolgt, wenn sie für Atemweg oder Untersuchung nötig ist, mit zwei Helfern: Einer stabilisiert den Kopf, der andere zieht den Helm ab. Dabei darf die Halswirbelsäule nicht bewegt werden.",
    "id": 673
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein Patient mit Querschnittlähmung unterhalb von C6 zeigt Blutdruck 80/40 mmHg, Herzfrequenz 48/min und warme, gut durchblutete Extremitäten. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Kardiogener Schock bei Myokardinfarkt",
      "B": "Neurogener Schock durch Ausfall des Sympathikus",
      "C": "Anaphylaktischer Schock mit Urtikaria",
      "D": "Hämorrhagischer Schock mit Tachykardie und kalter Haut"
    },
    "answer": "B",
    "explanation": "Bei hoher Rückenmarksläsion fehlt der Sympathikustonus, es kommt zu Vasodilatation und Bradykardie bei warmer Haut. Ein Blutungsschock zeigt dagegen Tachykardie und kalte Haut.",
    "id": 674
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Therapie ist beim neurogenen Schock nach Volumengabe angezeigt?",
    "options": {
      "A": "Gabe von Diuretika zur Entlastung des Kreislaufs",
      "B": "Gabe von Vasopressoren wie Noradrenalin, bei Bradykardie auch Atropin",
      "C": "Gabe von Betablockern zur Senkung der Herzfrequenz bei Tachyarrhythmie",
      "D": "Gabe von Nitroglycerin zur Vorlastsenkung"
    },
    "answer": "B",
    "explanation": "Die Vasodilatation erfordert Vasopressoren, meist Noradrenalin, ein Volumenbolus allein reicht nicht. Bei symptomatischer Bradykardie kann Atropin helfen.",
    "id": 675
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein Patient hat nach einem Sturz Ausfall von Schmerz- und Temperaturempfinden auf der linken Körperseite unterhalb von T10 und Lähmung des rechten Beins. Welche Rückenmarkläsion liegt vor?",
    "options": {
      "A": "Brown-Séquard-Syndrom mit Halbseitenläsion rechts",
      "B": "Kaudasyndrom mit Reithosenanästhesie",
      "C": "Zentrales Rückenmarksyndrom mit Betonung der Arme",
      "D": "Anteriores Rückenmarksyndrom mit erhaltener Tiefensensibilität"
    },
    "answer": "A",
    "explanation": "Bei der Halbseitenläsion fallen auf der Läsionsseite Motorik und Tiefensensibilität aus, auf der Gegenseite Schmerz und Temperatur, da diese Bahnen kreuzen. Hier ist die rechte Seite verletzt.",
    "id": 676
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Eine 70-jährige Patientin mit zervikaler Stenose stürzt auf das Gesicht (Hyperextension). Beide Arme sind stark geschwächt, die Beine weniger. Wie lautet die Diagnose?",
    "options": {
      "A": "Akute Guillain-Barré-Polyneuropathie",
      "B": "Brown-Séquard-Syndrom mit gekreuzten Ausfällen und Halbseitenläsion",
      "C": "Zentrales Rückenmarksyndrom (Central-Cord-Syndrom)",
      "D": "Kaudasyndrom mit Blasenlähmung"
    },
    "answer": "C",
    "explanation": "Das Central-Cord-Syndrom tritt häufig bei älteren Patienten mit Stenose nach Hyperextension auf und führt zu stärkerer Armschwäche als Beinschwäche, weil die zentral gelegenen Armfasern stärker betroffen sind.",
    "id": 677
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welcher Patient mit Bandscheibenvorfall im Lendenbereich braucht eine notfallmäßige MRT-Diagnostik und Operation?",
    "options": {
      "A": "Patient mit Rückenschmerz bei Husten und negativem Lasègue",
      "B": "Patient mit morgendlicher Steifigkeit unter 30 Minuten",
      "C": "Patient mit Reithosenanästhesie, Harnverhalt und Schwäche beider Beine",
      "D": "Patient mit einseitigem Ischiasschmerz ohne Ausfälle seit drei Wochen und gutem Ansprechen"
    },
    "answer": "C",
    "explanation": "Reithosenanästhesie, Blasen-Mastdarm-Störung und beidseitige Schwäche sind Zeichen des Kaudasyndroms. Es erfordert zeitnah Bildgebung und Dekompression, da sonst bleibende Schäden drohen.",
    "id": 678
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Funktion prüft die Kennmuskulatur L4?",
    "options": {
      "A": "Dorsalextension des Fußes (M. tibialis anterior)",
      "B": "Hüftbeugung (M. iliopsoas)",
      "C": "Streckung der Großzehe (M. extensor hallucis longus)",
      "D": "Plantarflexion des Fußes (M. gastrocnemius)"
    },
    "answer": "A",
    "explanation": "L4 entspricht der Fußhebung durch den M. tibialis anterior. L5 ist die Großzehenhebung, S1 die Plantarflexion, L2 die Hüftbeugung.",
    "id": 679
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welches Dermatom befindet sich in Höhe des Nabels?",
    "options": {
      "A": "Th6 (Schwertfortsatz)",
      "B": "Th10",
      "C": "Th4 (Mamillenhöhe)",
      "D": "L1 (Leistenregion)"
    },
    "answer": "B",
    "explanation": "Der Nabel liegt im Dermatom Th10, die Mamillen entsprechen Th4, die Leiste L1 und der Rippenbogen etwa Th6. Dieses Wissen hilft, die Höhe einer Läsion festzulegen.",
    "id": 680
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein Patient hat nach einem Sturz auf den Kopf eine Fraktur des Atlas mit Bruch beider Bögen (Jefferson-Fraktur). Welcher Unfallmechanismus ist typisch?",
    "options": {
      "A": "Axiale Stauchung mit Kopf voran",
      "B": "Hyperflexion mit Rotation",
      "C": "Hyperextension bei Auffahrunfall",
      "D": "Seitlicher Scherstress mit Dezeleration"
    },
    "answer": "A",
    "explanation": "Die Jefferson-Fraktur entsteht durch eine axiale Kompression, zum Beispiel beim Kopfsprung in flaches Wasser. Die Fraktur des zweiten Halswirbels (Hangman-Fraktur) entsteht dagegen durch Hyperextension mit Distraktion.",
    "id": 681
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Typisierung der Dens-Fraktur nach Anderson und D'Alonzo ist am häufigsten und neigt zu Pseudarthrosen?",
    "options": {
      "A": "Typ IV mit Fraktur des Atlasbogens",
      "B": "Typ I mit Fraktur an der Spitze",
      "C": "Typ III mit Fraktur im Wirbelkörper des Axis",
      "D": "Typ II mit Fraktur an der Basis des Dens"
    },
    "answer": "D",
    "explanation": "Die Dens-Fraktur Typ II liegt an der Basis des Dens, ist die häufigste und hat durch schlechte Durchblutung ein hohes Pseudarthroserisiko. Typ III verläuft im Wirbelkörper und heilt meist besser.",
    "id": 682
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein angeschnallter Autofahrer hat nach Frontalkollision eine Flexions-Distraktions-Verletzung der Lendenwirbelsäule und Prellmarken des Gurtes am Bauch. Welche Begleitverletzung ist zu suchen?",
    "options": {
      "A": "Darmverletzung, die bei einer Chance-Fraktur häufig begleitet",
      "B": "Verletzung des Fußes durch das Pedal",
      "C": "Pneumothorax links durch Rippenfraktur an der unteren Thoraxapertur",
      "D": "Schädel-Hirn-Trauma durch Anprall des Kopfes am Lenkrad"
    },
    "answer": "A",
    "explanation": "Die Chance-Fraktur entsteht durch Flexions-Distraktion des Beckengurts und geht häufig mit Verletzungen von Darm und Mesenterium einher. Daher wird intraabdominell gesucht.",
    "id": 683
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "An welcher Stelle der Wirbelsäule treten Frakturen am häufigsten auf?",
    "options": {
      "A": "Im Bereich des Kreuzbeins S3 bis S5",
      "B": "Am thorakolumbalen Übergang (Th12 bis L2)",
      "C": "Im mittleren Brustwirbelbereich Th4 bis Th6",
      "D": "Im unteren Halswirbelbereich C7 bis Th1"
    },
    "answer": "B",
    "explanation": "Der Übergang zwischen starrer Brustwirbelsäule und beweglicher Lendenwirbelsäule ist mechanisch besonders belastet, deshalb sind Frakturen dort am häufigsten.",
    "id": 684
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein Patient hat eine Berstungsfraktur von L1 mit Hinterkantenbeteiligung und neurologischen Ausfällen. Welche Bildgebung zeigt die Einengung des Spinalkanals am besten?",
    "options": {
      "A": "Konventionelles Röntgen im Liegen als alleinige Untersuchung bei neurologischen Ausfällen",
      "B": "Sonografie der Lendenwirbelsäule",
      "C": "Computertomografie, bei neurologischen Ausfällen ergänzt durch MRT",
      "D": "Szintigrafie mit Technetium"
    },
    "answer": "C",
    "explanation": "Das CT stellt knöcherne Verletzungen und Hinterkantenfragmente genau dar, das MRT zeigt Rückenmark, Bandscheiben und Bänder. Röntgen allein ist zu unsicher.",
    "id": 685
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Was bedeutet die Einstufung ASIA A bei einer Rückenmarkverletzung?",
    "options": {
      "A": "Inkomplette Läsion mit nutzbarer Kraft im Kennmuskel von mindestens Grad 3",
      "B": "Inkomplette Läsion mit erhaltener Sensibilität unterhalb des Niveaus",
      "C": "Normale Funktion bei vorübergehender Beschwerdesymptomatik der Wirbelsäule",
      "D": "Komplette Läsion ohne motorische oder sensible Funktion in den sakralen Segmenten S4 bis S5"
    },
    "answer": "D",
    "explanation": "ASIA A bedeutet vollständige Läsion ohne Funktion in S4 und S5. AIS B erhält Sensibilität, AIS C hat motorische Funktion mit Kraftgrad unter 3, AIS D mit Kraftgrad von mindestens 3 und AIS E ist normal.",
    "id": 686
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein Patient mit Tetraplegie auf Höhe C5 hat einen hohen Blutdruck, Kopfschmerzen und eine Bradykardie. Die Harnblase ist prall gefüllt. Welche Diagnose trifft zu?",
    "options": {
      "A": "Spinaler Schock mit schlaffer Lähmung",
      "B": "Autonome Dysreflexie, ausgelöst durch einen Reiz unterhalb der Läsion",
      "C": "Neurogener Schock mit Hypotonie",
      "D": "Neurogener Schock mit Hypotonie und warmer Haut nach Gabe von Volumen"
    },
    "answer": "B",
    "explanation": "Bei Läsionen oberhalb von Th6 löst ein Reiz wie eine volle Blase eine überschießende sympathische Reaktion mit Hypertonie aus, die Herzfrequenz sinkt reflektorisch. Therapie: aufrichten, Auslöser beseitigen, Blase katheterisieren.",
    "id": 687
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Maßnahme ist bei Rückenmarkverletzung zur Aufrechterhaltung der spinalen Perfusion empfohlen?",
    "options": {
      "A": "Flachlagerung mit Kopftieflage bei Tetraplegie und Hypotonie",
      "B": "Hochdosiertes Methylprednisolon als Routinebehandlung bei Verletzungen der Halswirbelsäule",
      "C": "Anhebung des mittleren arteriellen Drucks auf Werte von etwa 85 mmHg in den ersten Tagen",
      "D": "Absenkung des Blutdrucks auf unter 100 mmHg systolisch zur Entlastung des Rückenmarks"
    },
    "answer": "C",
    "explanation": "Ein ausreichender Perfusionsdruck schützt das verletzte Rückenmark vor Sekundärschäden. Methylprednisolon wird nach der deutschen Leitlinie nicht routinemäßig empfohlen.",
    "id": 688
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Lagerung ist beim Transport eines Patienten mit Verdacht auf Wirbelsäulenverletzung geeignet?",
    "options": {
      "A": "Vakuummatratze mit achsengerechter Lagerung und Halswirbelsäulenstütze",
      "B": "Seitenlage mit starkem Anwinkeln der Beine",
      "C": "Bauchlage mit Überstreckung des Kopfes",
      "D": "Sitzende Position auf der Trage zur Entlastung der Wirbelsäule und der Atemwege"
    },
    "answer": "A",
    "explanation": "Die achsengerechte Immobilisation verhindert zusätzliche Verschiebungen. Hierfür eignen sich Vakuummatratze, Schaufeltrage und HWS-Orthese. Beugungen und Drehungen sind zu vermeiden.",
    "id": 689
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein 5-jähriges Kind stürzt vom Klettergerüst, ist wach und hat einen GCS von 15, aber einmal erbrochen. Was ist laut Leitlinien der sinnvolle Ansatz?",
    "options": {
      "A": "Gabe von Beruhigungsmitteln zur Vermeidung des Erbrechens, danach Entlassung",
      "B": "Sofortige Entlassung ohne Hinweis auf Warnzeichen, da der GCS normal ist",
      "C": "Ganzkörper-CT als Routine bei Kopfanprall im Kindesalter wegen der Sturzhöhe",
      "D": "Stationäre Beobachtung oder CT je nach Risikokonstellation, nicht automatisch Entlassung"
    },
    "answer": "D",
    "explanation": "Bei Kindern wird die Entscheidung zum CT nach definierten Risikoregeln getroffen, Erbrechen ist ein Warnzeichen, weshalb zumindest Beobachtung erfolgt. Strahlenbelastung wird abgewogen.",
    "id": 690
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Information ist bei Übergabe eines Traumapatienten im Schockraum standardisiert zu nennen?",
    "options": {
      "A": "Familiengeschichte der letzten drei Generationen und Berufsausbildung des Patienten",
      "B": "Krankenkasse und frühere Reiseziele",
      "C": "Unfallmechanismus, Verletzungen, Zeichen und bisherige Therapie (Schema MIST)",
      "D": "Lieblingsmedikamente und Essgewohnheiten"
    },
    "answer": "C",
    "explanation": "Das MIST-Schema fasst Mechanismus, Injuries, Signs und Treatment zusammen und sorgt für eine knappe, strukturierte Übergabe. Andere Angaben sind für die Akutversorgung nicht prioritär.",
    "id": 691
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein Patient mit Beckenfraktur und instabilem Kreislauf wird nach Beckengurt weiterhin hypotensiv. Welche Maßnahme kommt als nächstes in Betracht?",
    "options": {
      "A": "Zusätzliche Gabe von Kristalloiden bis zum Blutdruck von 160 mmHg",
      "B": "Verzicht auf weitere Maßnahmen bis zur Stabilisierung am nächsten Tag",
      "C": "Belastungsstabile Mobilisation mit physiotherapeutischer Begleitung",
      "D": "Präperitoneales Packing, Angioembolisation oder Notfall-Beckenzwinge"
    },
    "answer": "D",
    "explanation": "Bei anhaltender Blutung aus dem Becken sind kombinierte Verfahren wie Packing, Embolisation und äußere Fixation erforderlich. Reine Volumengabe verschlechtert die Blutung.",
    "id": 692
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welches Zeichen spricht für eine intraabdominelle Milzruptur nach stumpfem Bauchtrauma?",
    "options": {
      "A": "Epigastrischer Schmerz nach Nahrungsaufnahme",
      "B": "Rückenschmerz mit Ausstrahlung in den Hoden",
      "C": "Schmerz im linken Oberbauch mit Schulterschmerz links (Kehr-Zeichen)",
      "D": "Schmerz im rechten Unterbauch mit Loslassschmerz im McBurney-Punkt bei Gegendruck"
    },
    "answer": "C",
    "explanation": "Reizung des Zwerchfells durch Blut im linken Oberbauch kann in die linke Schulter ausstrahlen. Instabile Patienten werden operiert, stabile oft beobachtet oder embolisiert.",
    "id": 693
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Ein 35-jähriger Patient hat Trauma-bedingte Hypotonie, Laktat 6 mmol/l und Base Excess von minus 9. Was bedeutet das?",
    "options": {
      "A": "Normalbefund bei Stress und Angst",
      "B": "Hinweis auf Gewebehypoperfusion und höhere Transfusionswahrscheinlichkeit",
      "C": "Zeichen einer Alkalose durch Hyperventilation",
      "D": "Normalbefund bei Stress und Angst mit kurzfristigem Laktatanstieg ohne Krankheitswert"
    },
    "answer": "B",
    "explanation": "Ein hoher Laktatwert und ein stark negativer Base Excess zeigen anaerobe Stoffwechselvorgänge bei Minderperfusion und gelten als Prädiktoren für Blutungsschock und Transfusionsbedarf.",
    "id": 694
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Maßnahme gehört zur Versorgung einer offenen Fraktur nach Polytrauma im ersten Schritt?",
    "options": {
      "A": "Feuchte Abdeckung mit hochprozentigem Alkohol und Reposition am Unfallort mit Zug",
      "B": "Wundverschluss mit Hautnaht im Rettungswagen",
      "C": "Zurückschieben freiliegender Knochenenden in die Wunde",
      "D": "Sterile Abdeckung, Antibiotikagabe innerhalb einer Stunde und Tetanusprophylaxe"
    },
    "answer": "D",
    "explanation": "Offene Frakturen werden steril abgedeckt, früh antibiotisch behandelt und gegen Tetanus geschützt, die Wundrevision erfolgt operativ. Ein Verschluss im Rettungsdienst und Zurückschieben sind falsch.",
    "id": 695
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Schmerztherapie ist bei hypovolämischem Traumapatienten zur Analgesie gut geeignet?",
    "options": {
      "A": "Ketamin oder Fentanyl in titrierter Dosis",
      "B": "Morphin in hoher Bolusgabe ohne Monitoring",
      "C": "Hochdosiertes Diclofenac intravenös",
      "D": "Paracetamol als alleiniges Schmerzmittel bei starkem Schmerz"
    },
    "answer": "A",
    "explanation": "Ketamin und Fentanyl wirken schnell und beeinträchtigen den Kreislauf weniger. NSAR erhöhen das Blutungsrisiko, Paracetamol allein genügt bei starkem Schmerz nicht.",
    "id": 696
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Beobachtung beim Abtasten des Beckens soll im Schockraum vermieden werden?",
    "options": {
      "A": "Prüfung der Fußpulse und der Durchblutung, Motorik und Sensibilität der Beine",
      "B": "Wiederholtes Kompressions- und Distraktionsmanöver, das Gerinnsel lösen kann",
      "C": "Einmalige Inspektion auf Prellmarken und Hämatome sowie vorsichtige Beurteilung des Beckens",
      "D": "Dokumentation der Beinlängendifferenz und der Beinrotation im Seitenvergleich"
    },
    "answer": "B",
    "explanation": "Wiederholtes Wippen des Beckens kann Blutgerinnsel lösen und die Blutung verstärken. Es genügt eine einmalige Beurteilung, danach wird das Becken stabilisiert.",
    "id": 697
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Information bietet das FAST-Fenster rechts subkostal hinsichtlich der Leber und Niere?",
    "options": {
      "A": "Aufstau im Nierenbecken links mit Erweiterung des Hohlsystems",
      "B": "Steinschatten in der Gallenblase mit verdickter Wand",
      "C": "Perikarderguss hinter dem Herzen",
      "D": "Freie Flüssigkeit im Morison-Raum zwischen Leber und rechter Niere"
    },
    "answer": "D",
    "explanation": "Der Morison-Raum, auch hepatorenaler Recessus, ist ein tiefster Punkt bei liegendem Patienten. Freie Flüssigkeit dort weist auf Blutung hin.",
    "id": 698
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welche Maßnahme zählt zur tertiary survey eines Polytraumas?",
    "options": {
      "A": "Entlassungsgespräch am Unfalltag",
      "B": "Erste Beurteilung der Atemwege am Unfallort",
      "C": "Erneute vollständige Untersuchung nach 24 Stunden zum Erkennen übersehener Verletzungen",
      "D": "Dokumentation nach dem Eintreffen im Schockraum ohne klinische Untersuchung"
    },
    "answer": "C",
    "explanation": "Die tertiary survey ist die wiederholte Untersuchung nach Stabilisierung, meist nach 24 Stunden, zum Aufdecken zunächst übersehener Verletzungen. Primary und secondary survey erfolgen früher.",
    "id": 699
  },
  {
    "domain": "tr_polytrauma_wirbelsaeule",
    "question": "Welcher Befund auf CT-Bildern ohne Blutung, aber bei schwerer Bewusstseinsstörung nach Rotationstrauma, spricht für eine diffuse axonale Schädigung?",
    "options": {
      "A": "Sichelförmige Blutansammlung über der Hemisphäre mit Mittellinienverlagerung und Hirndruckzeichen",
      "B": "Hirnabszess mit Kontrastmittelring und perifokalem Ödem nach vorausgegangenem Infekt",
      "C": "Linsenförmige Blutung an der Schläfe nach Fraktur mit Verletzung der Arteria meningea media",
      "D": "Punktförmige Einblutungen im Marklager und Corpus callosum, besser im MRT sichtbar"
    },
    "answer": "D",
    "explanation": "Scherkräfte zerreißen Axone und führen zu kleinen Einblutungen, die im CT oft fehlen und im MRT sichtbar werden. Die klinische Schwere ist dennoch hoch.",
    "id": 700
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient nach Magenblutung ist blass, kalthändig, tachykard, die Halsvenen sind kollabiert. Welche Hämodynamik passt zu diesem Schock?",
    "options": {
      "A": "Hohe Vorlast, erniedrigtes Herzzeitvolumen und erniedrigter peripherer Widerstand.",
      "B": "Normale Vorlast, erhöhtes Herzzeitvolumen und erniedrigter peripherer Widerstand.",
      "C": "Niedrige Vorlast, erniedrigtes Herzzeitvolumen und erhöhter peripherer Widerstand.",
      "D": "Hohe Vorlast, erhöhtes Herzzeitvolumen und normaler peripherer Widerstand."
    },
    "answer": "C",
    "explanation": "Beim hypovolämischen Schock fehlt Volumen, der Füllungsdruck sinkt, das Herzzeitvolumen fällt, und die Gefäße verengen sich reflektorisch. Die Haut ist kühl und blass.",
    "id": 701
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient mit Vorderwandinfarkt ist hypotensiv, kaltschweißig, hat gestaute Halsvenen und feuchte Rasselgeräusche über beiden Lungen. Welcher Schocktyp liegt vor?",
    "options": {
      "A": "Hypovolämischer Schock durch Blutverlust.",
      "B": "Anaphylaktischer Schock durch Mediatorfreisetzung.",
      "C": "Neurogener Schock durch Sympathikusausfall.",
      "D": "Kardiogener Schock durch Pumpversagen."
    },
    "answer": "D",
    "explanation": "Gestaute Halsvenen und Lungenstauung bei Hypotonie nach Infarkt zeigen, dass das Herz das Blut nicht auswirft. Beim Volumenmangel wären die Halsvenen flach.",
    "id": 702
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welches Bild ist für den frühen septischen Schock im Sinne eines Verteilungsschocks typisch?",
    "options": {
      "A": "Kalte Haut, hoher peripherer Widerstand und stark erniedrigtes Herzzeitvolumen.",
      "B": "Warme Haut, niedriger peripherer Widerstand und anfangs normales bis hohes Herzzeitvolumen.",
      "C": "Gestaute Halsvenen, Lungenödem und hoher Füllungsdruck.",
      "D": "Bradykardie, Hypothermie und trockene Schleimhäute ohne Fieber."
    },
    "answer": "B",
    "explanation": "Mediatoren erweitern die Gefäße, der Widerstand fällt, und die Haut bleibt anfangs warm. Das Herzzeitvolumen ist zunächst hoch, später kann es durch septische Kardiomyopathie sinken.",
    "id": 703
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Eine junge Frau nach Verkehrsunfall ist atemnötig, hypotensiv, die rechte Thoraxseite ist hypersonor, das Atemgeräusch rechts fehlt, die Halsvenen sind gestaut. Welche Diagnose ist am wahrscheinlichsten?",
    "options": {
      "A": "Massive Lungenembolie ohne Zeichen eines Thoraxtraumas und mit seitengleichem Atemgeräusch.",
      "B": "Spannungspneumothorax als Ursache eines obstruktiven Schocks.",
      "C": "Hämatothorax mit kollabierten Halsvenen.",
      "D": "Neurogener Schock nach Wirbelsäulenverletzung."
    },
    "answer": "B",
    "explanation": "Hypersonorer Klopfschall, fehlendes Atemgeräusch und gestaute Halsvenen bei Hypotonie sind klassisch. Beim Hämatothorax wäre der Klopfschall gedämpft und die Halsvenen wären flach.",
    "id": 704
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient nach Herzoperation hat Hypotonie, gedämpfte Herztöne und gestaute Halsvenen. Welche Trias beschreibt die Herzbeuteltamponade?",
    "options": {
      "A": "Fieber, Tachypnoe und Husten mit Auswurf (Charcot-Trias).",
      "B": "Bradykardie, Hypertonie und unregelmäßige Atmung (Cushing-Trias).",
      "C": "Ikterus, Fieber und rechtsseitiger Oberbauchschmerz (Reynolds-Pentade).",
      "D": "Hypotonie, gedämpfte Herztöne und gestaute Halsvenen (Beck-Trias)."
    },
    "answer": "D",
    "explanation": "Die Beck-Trias besteht aus fallendem Blutdruck, leisen Herztönen und erhöhtem Venendruck. Die Therapie ist die Entlastung durch Perikardpunktion oder chirurgisch.",
    "id": 705
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein 30-jähriger Mann hat nach einem Sturz von einem Gerüst eine Querschnittlähmung ab Th4, der Blutdruck beträgt 80/40 mmHg und der Puls 44/min. Die Haut ist warm. Welcher Schock liegt vor?",
    "options": {
      "A": "Neurogener Schock durch Ausfall des Sympathikus.",
      "B": "Hypovolämischer Schock durch innere Blutung.",
      "C": "Septischer Schock durch Wundinfektion.",
      "D": "Kardiogener Schock durch Myokardkontusion."
    },
    "answer": "A",
    "explanation": "Bradykardie und warme Haut bei Hypotonie sprechen gegen Volumenmangel, bei dem der Puls steigt. Der Sympathikus fällt aus, die Gefäße weiten sich und das Herz schlägt langsam.",
    "id": 706
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient hat eine Herzfrequenz von 120/min und einen systolischen Blutdruck von 90 mmHg. Wie hoch ist der Schockindex und wie ist er zu bewerten?",
    "options": {
      "A": "Etwa 0,75, ein Wert unter 1 ist unauffällig.",
      "B": "Etwa 1,3, ein Wert über 1 spricht für einen Schock.",
      "C": "Etwa 0,5, der Normalbereich des Gesunden.",
      "D": "Etwa 3,3, ein Wert über 3 bedeutet drohenden Herzstillstand."
    },
    "answer": "B",
    "explanation": "Der Schockindex ist Herzfrequenz geteilt durch systolischen Druck: 120 durch 90 sind etwa 1,3. Normal sind 0,5 bis 0,7, ein Wert über 1 gilt als Warnzeichen.",
    "id": 707
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient hat nach einem Unfall einen Blutverlust von etwa 1.800 ml, Herzfrequenz 130/min, verminderten Pulsdruck und ist verwirrt. Welcher ATLS-Klasse entspricht das?",
    "options": {
      "A": "Klasse II mit einem Verlust von 15 bis 30 Prozent und noch normalem Blutdruck.",
      "B": "Klasse III mit einem Verlust von 30 bis 40 Prozent des Blutvolumens.",
      "C": "Klasse I mit einem Verlust von unter 15 Prozent des Blutvolumens ohne Veränderung der Vitalzeichen.",
      "D": "Klasse IV mit einem Verlust von über 50 Prozent."
    },
    "answer": "B",
    "explanation": "Klasse III entspricht etwa 1.500 bis 2.000 ml, mit Tachykardie über 120/min, Blutdruckabfall und Verwirrtheit. Klasse II hat meist noch einen normalen Blutdruck.",
    "id": 708
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Wie viel Blutverlust ist in der ATLS-Klasse IV zu erwarten, und welches Zeichen gehört dazu?",
    "options": {
      "A": "Weniger als 15 Prozent, mit normalem Puls, normalem Blutdruck und fehlenden Zeichen einer Minderperfusion.",
      "B": "Mehr als 40 Prozent, mit Hypotonie, schwacher Bewusstseinslage und kaum messbarem Pulsdruck.",
      "C": "15 bis 30 Prozent, mit leichter Tachykardie und Unruhe.",
      "D": "30 bis 40 Prozent, mit unauffälligem Bewusstsein und warmen Händen."
    },
    "answer": "B",
    "explanation": "Klasse IV bedeutet einen Verlust von über 2.000 ml und ist lebensbedrohlich. Die Betroffenen sind lethargisch und zeigen eine ausgeprägte Hypotonie.",
    "id": 709
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein schwerverletzter Patient blutet aus dem Beckenbereich. Welche Medikation soll nach Möglichkeit innerhalb von drei Stunden begonnen werden?",
    "options": {
      "A": "Tranexamsäure als intravenöse Kurzinfusion nach dem Standardschema.",
      "B": "Heparin als Bolus zur Verhinderung von Mikrothromben in der Beckenstrombahn.",
      "C": "Acetylsalicylsäure zur Thromboseprophylaxe bei langer Immobilisation.",
      "D": "Furosemid zur Entlastung des Kreislaufs bei drohender Überwässerung."
    },
    "answer": "A",
    "explanation": "Tranexamsäure senkt die Sterblichkeit bei Traumablutung, wenn sie früh gegeben wird, möglichst innerhalb von drei Stunden. Gerinnungshemmer würden die Blutung verstärken.",
    "id": 710
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "In welchem Verhältnis werden bei einer Massivtransfusion Erythrozytenkonzentrate, Plasma und Thrombozyten angestrebt?",
    "options": {
      "A": "Fünf Erythrozytenkonzentrate auf ein Plasma ohne Thrombozytenkonzentrat.",
      "B": "Zehn Plasmen auf ein Erythrozytenkonzentrat.",
      "C": "Ausgewogen in etwa 1:1:1, um eine Verdünnungskoagulopathie zu vermeiden.",
      "D": "Erythrozytenkonzentrate mit begleitender Kristalloidgabe als alleiniger Ersatz."
    },
    "answer": "C",
    "explanation": "Ein ausgewogenes Verhältnis ersetzt auch Gerinnungsfaktoren und Plättchen. Zu viele Kristalloide oder reine Erythrozytengabe verdünnen und verschlechtern die Gerinnung.",
    "id": 711
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient mit unkontrollierter Blutung nach Stichverletzung des Rumpfes ist ansprechbar, der systolische Druck liegt bei 85 mmHg, kein Schädel-Hirn-Trauma. Welches Prinzip gilt bis zur chirurgischen Blutstillung?",
    "options": {
      "A": "Rasche Volumengabe bis zu einem systolischen Druck von 140 mmHg.",
      "B": "Permissive Hypotonie mit systolischem Zieldruck von etwa 80 bis 90 mmHg.",
      "C": "Gabe von Vasopressoren statt Volumen, um den Druck anzuheben.",
      "D": "Beinhochlagerung mit Trendelenburg-Position als alleinige Maßnahme."
    },
    "answer": "B",
    "explanation": "Ein zu hoher Druck sprengt Gerinnsel und verstärkt die Blutung. Daher wird bis zur Blutstillung ein niedriger Zieldruck toleriert. Bei Schädel-Hirn-Trauma gilt dies nicht.",
    "id": 712
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient im kardiogenen Schock nach Hinterwandinfarkt ist hypoton, hat eine Lungenstauung und kaltschweißige Haut. Welche Maßnahme steht im Vordergrund?",
    "options": {
      "A": "Rasche Gabe von 2 Litern Kristalloidlösung, um den Füllungsdruck zu erhöhen und das Herzzeitvolumen zu steigern.",
      "B": "Hoch dosierte Betablocker zur Senkung der Herzfrequenz.",
      "C": "Abwarten und tägliche Kontrolle der Herzenzyme.",
      "D": "Akute Koronarintervention zur Wiedereröffnung des verschlossenen Gefäßes."
    },
    "answer": "D",
    "explanation": "Beim Pumpversagen durch Infarkt ist die Revaskularisation die entscheidende Therapie. Große Volumenmengen verschlechtern das Lungenödem, Betablocker senken die Pumpleistung weiter.",
    "id": 713
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Wie lautet die Definition der Sepsis nach Sepsis-3?",
    "options": {
      "A": "Systemisches Entzündungssyndrom mit mindestens zwei SIRS-Kriterien bei Nachweis oder Verdacht auf eine Infektion, auch ohne Organbeteiligung, laut Sepsis-1-Definition.",
      "B": "Nachweis von Bakterien im Blut in zwei getrennten Blutkulturen.",
      "C": "Lebensbedrohliche Organdysfunktion durch eine fehlregulierte Wirtsantwort auf eine Infektion, SOFA-Anstieg um mindestens 2 Punkte.",
      "D": "Fieber über 38 Grad mit Leukozytose und Tachykardie ohne Organbeteiligung."
    },
    "answer": "C",
    "explanation": "Sepsis-3 verlangt eine Organdysfunktion, gemessen am SOFA-Score. SIRS-Kriterien und Bakteriämie allein definieren die Sepsis nicht mehr.",
    "id": 714
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welche Kriterien gehören zum qSOFA-Score?",
    "options": {
      "A": "Temperatur über 38 Grad, Herzfrequenz über 90/min, Atemfrequenz über 20/min und Leukozyten über 12.000 pro Mikroliter.",
      "B": "Laktat über 2 mmol/l, Kreatinin über 2 mg/dl und Bilirubin über 2 mg/dl.",
      "C": "Atemfrequenz von mindestens 22/min, veränderte Bewusstseinslage und systolischer Druck von höchstens 100 mmHg.",
      "D": "Blutdruck unter 90 mmHg, Urinmenge unter 30 ml/h und Fieber über 39 Grad."
    },
    "answer": "C",
    "explanation": "Der qSOFA nutzt drei Bedside-Kriterien: Tachypnoe, veränderte Vigilanz und niedrigen systolischen Druck. Zwei oder mehr Punkte weisen auf ein erhöhtes Risiko hin.",
    "id": 715
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient mit Pneumonie hat eine Atemfrequenz von 24/min, einen Blutdruck von 96/60 mmHg und ist voll orientiert. Wie viele qSOFA-Punkte hat er?",
    "options": {
      "A": "Null Punkte, da die Werte noch im Normalbereich liegen und der Patient bei klarem Bewusstsein ist.",
      "B": "Zwei Punkte, da Atemfrequenz und systolischer Druck die Schwellen erfüllen.",
      "C": "Ein Punkt, da die Atemfrequenz als einziges Kriterium zählt.",
      "D": "Drei Punkte, da die Orientierung nicht berücksichtigt wird."
    },
    "answer": "B",
    "explanation": "Atemfrequenz von mindestens 22/min und systolischer Druck von höchstens 100 mmHg geben je einen Punkt. Die Orientierung ist normal und ergibt keinen. Bei zwei Punkten ist weitere Diagnostik nötig.",
    "id": 716
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Wie ist der septische Schock nach Sepsis-3 definiert?",
    "options": {
      "A": "Sepsis mit Vasopressorbedarf für einen MAP von mindestens 65 mmHg und Laktat über 2 mmol/l trotz ausreichender Volumengabe.",
      "B": "Sepsis mit einem systolischen Druck unter 90 mmHg bereits bei der Aufnahme, unabhängig davon, ob die Gabe von Volumen anspricht.",
      "C": "Sepsis mit positivem Nachweis von gramnegativen Erregern in der Blutkultur.",
      "D": "Sepsis mit Fieber über 40 Grad und Schüttelfrost."
    },
    "answer": "A",
    "explanation": "Der septische Schock ist durch den Bedarf an Vasopressoren und erhöhtes Laktat trotz Volumentherapie gekennzeichnet. Er ist mit deutlich höherer Sterblichkeit verbunden.",
    "id": 717
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein 80 kg schwerer Patient im septischen Schock hat ein Laktat von 5 mmol/l. Welche initiale Kristalloidmenge empfehlen die Leitlinien?",
    "options": {
      "A": "5 ml/kg, also etwa 400 ml, innerhalb von 24 Stunden.",
      "B": "100 ml/kg, also etwa 8 Liter, innerhalb der ersten Stunde.",
      "C": "30 ml/kg, also etwa 2.400 ml, innerhalb der ersten drei Stunden.",
      "D": "10 ml/kg, also etwa 800 ml, bei Bedarf wiederholt."
    },
    "answer": "C",
    "explanation": "Die Surviving Sepsis Campaign schlägt bei sepsisinduzierter Hypoperfusion mindestens 30 ml/kg Kristalloid in den ersten drei Stunden vor. Danach richtet sich die weitere Gabe nach der Volumenreagibilität.",
    "id": 718
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Innerhalb welcher Zeit sollen bei Verdacht auf septischen Schock Antibiotika gegeben werden?",
    "options": {
      "A": "Innerhalb von 12 Stunden nach Aufnahme.",
      "B": "Erst nach Vorliegen des Antibiogramms nach 48 Stunden.",
      "C": "Innerhalb von 24 Stunden, sobald der Erreger bekannt ist.",
      "D": "Innerhalb von einer Stunde nach Erkennung."
    },
    "answer": "D",
    "explanation": "Beim Schock zählt jede Stunde Verzögerung. Die kalkulierte Breitspektrumtherapie beginnt sofort. Blutkulturen werden vorher abgenommen, wenn dies ohne wesentliche Verzögerung möglich ist.",
    "id": 719
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welche Reihenfolge gilt für Blutkulturen und Antibiotika bei Verdacht auf Sepsis?",
    "options": {
      "A": "Antibiotika zuerst und Blutkulturen erst nach drei Tagen Therapie, wenn der Patient weiter fiebert und nicht anspricht.",
      "B": "Zwei Paare Blutkulturen vor der ersten Antibiotikagabe, sofern dadurch kein relevanter Zeitverlust entsteht.",
      "C": "Eine einzige Blutkultur genügt und wird bei Fieberspitze abgenommen.",
      "D": "Blutkulturen sind bei Antibiotikagabe überflüssig."
    },
    "answer": "B",
    "explanation": "Kulturen vor Antibiotika erhöhen die Ausbeute für den Erregernachweis. Die Abnahme darf die Therapie aber nicht um mehr als etwa 45 Minuten verzögern.",
    "id": 720
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welches Vasopressor ist beim septischen Schock Mittel der ersten Wahl, und welcher MAP wird angestrebt?",
    "options": {
      "A": "Dopamin in niedriger Dosis mit einem Ziel-MAP von 100 mmHg.",
      "B": "Adrenalin als Dauerinfusion mit Ziel-MAP von 120 mmHg.",
      "C": "Noradrenalin mit einem Ziel-MAP von mindestens 65 mmHg.",
      "D": "Phenylephrin in hoher Dosis ohne Zielwert."
    },
    "answer": "C",
    "explanation": "Noradrenalin ist der Vasopressor der ersten Wahl. Ein MAP von 65 mmHg gilt als Mindestziel, höhere Zielwerte brachten keinen Vorteil.",
    "id": 721
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Bei einem Patienten im septischen Schock steigt der Noradrenalinbedarf weiter an. Welche Ergänzung ist sinnvoll?",
    "options": {
      "A": "Zusätzliche Gabe von Atropin zur Anhebung der Herzfrequenz.",
      "B": "Umstellung auf Furosemid zur Gewichtsabnahme.",
      "C": "Zusätzliche Gabe von Vasopressin, um die Noradrenalindosis zu begrenzen.",
      "D": "Absetzen der Antibiotika wegen Verdacht auf Resistenz."
    },
    "answer": "C",
    "explanation": "Vasopressin wirkt über einen anderen Rezeptor und spart Noradrenalin ein. Bei weiterem Bedarf können Hydrocortison oder Adrenalin folgen.",
    "id": 722
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Wann ist Hydrocortison beim septischen Schock indiziert?",
    "options": {
      "A": "Bei fortbestehendem Vasopressorbedarf trotz Volumen und Noradrenalin, etwa 200 mg pro Tag.",
      "B": "Zur Routineprophylaxe bei Patienten mit Sepsis, um den Übergang in den Schock von vornherein zu verhindern.",
      "C": "Als Einmalgabe von 2 g zur Immunsuppression.",
      "D": "Zur Senkung des Fiebers vor Antibiotikagabe."
    },
    "answer": "A",
    "explanation": "Steroide werden bei anhaltendem Schock mit hohem Vasopressorbedarf erwogen, üblicherweise 200 mg Hydrocortison täglich. Eine Routinegabe bei jeder Sepsis ist nicht empfohlen.",
    "id": 723
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welche Infusionslösung wird zur Volumentherapie bei Sepsis bevorzugt?",
    "options": {
      "A": "Hydroxyethylstärke als Mittel der ersten Wahl, weil sie länger im Gefäßsystem verbleibt als Kristalloide.",
      "B": "Balancierte kristalloide Lösungen anstelle von Hydroxyethylstärke.",
      "C": "Reine Glukoselösung 5 Prozent.",
      "D": "Gelatinelösungen in hoher Dosis."
    },
    "answer": "B",
    "explanation": "Balancierte Kristalloide sind Standard, Hydroxyethylstärke erhöht das Risiko für Nierenschäden und wird bei Sepsis nicht empfohlen. Glukose 5 Prozent bleibt nicht im Gefäßsystem.",
    "id": 724
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Bei einem Patienten mit Sepsis wird ein Laktat von 3,8 mmol/l gemessen. Was folgt?",
    "options": {
      "A": "Eine weitere Messung ist unnötig, da der Erstwert maßgeblich ist.",
      "B": "Sofortige Gabe von Natriumbikarbonat zur Senkung des Laktats.",
      "C": "Erneute Laktatmessung zur Kontrolle, bis sich der Wert normalisiert.",
      "D": "Beendigung der Volumentherapie, da der Wert unter 4 liegt."
    },
    "answer": "C",
    "explanation": "Ein erhöhtes Laktat zeigt eine Gewebehypoxie an, der Verlauf dient als Maß für den Therapieerfolg. Bikarbonat behebt die Ursache nicht.",
    "id": 725
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient mit Urosepsis hat eine Harnstauung durch einen eingeklemmten Stein. Welche Maßnahme ist zusätzlich zur Antibiotikatherapie entscheidend?",
    "options": {
      "A": "Rasche Entlastung des Harntrakts, etwa durch Ureterschiene oder Nephrostomie.",
      "B": "Gabe eines Spasmolytikums und Entlassung nach Hause mit Kontrolle beim Hausarzt in einer Woche.",
      "C": "Abwarten, bis das Antibiogramm vorliegt.",
      "D": "Verzicht auf Bildgebung, um die Niere zu schonen."
    },
    "answer": "A",
    "explanation": "Ein infizierter Harnstau erfordert eine Fokussanierung, sonst bleibt die Therapie unwirksam. Antibiotika erreichen den gestauten Bereich kaum.",
    "id": 726
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Mann bemerkt nach einem Wespenstich Atemnot, Quaddeln am ganzen Körper und Schwindel, der Blutdruck beträgt 70/40 mmHg. Welche Erstmaßnahme folgt?",
    "options": {
      "A": "Orales Antihistaminikum und Beobachtung zu Hause, da der Blutdruck unter Ruhe von selbst ansteigt.",
      "B": "Prednisolon intravenös als alleinige Therapie.",
      "C": "Adrenalin 5 mg intravenös als Bolus.",
      "D": "Adrenalin 0,3 bis 0,5 mg intramuskulär in den lateralen Oberschenkel."
    },
    "answer": "D",
    "explanation": "Bei anaphylaktischem Schock ist intramuskuläres Adrenalin Mittel der ersten Wahl. Antihistaminika und Steroide wirken zu langsam und folgen erst danach.",
    "id": 727
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein 20 kg schweres Kind erleidet eine schwere Anaphylaxie. Welche intramuskuläre Adrenalindosis ist angemessen?",
    "options": {
      "A": "0,01 mg/kg, also 0,2 mg.",
      "B": "0,1 mg/kg, also 2 mg.",
      "C": "0,5 mg/kg, also 10 mg.",
      "D": "0,001 mg/kg, also 0,02 mg."
    },
    "answer": "A",
    "explanation": "Die intramuskuläre Dosis beträgt 0,01 mg pro Kilogramm, maximal 0,5 mg. Zehnfach höhere Dosierungen wären gefährlich, deutlich geringere wirkungslos.",
    "id": 728
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welche Lagerung ist bei Anaphylaxie mit Kreislaufschock sinnvoll?",
    "options": {
      "A": "Sitzende Position mit herabhängenden Beinen bei Hypotonie.",
      "B": "Bauchlage mit erhöhtem Kopf zur Verbesserung der Atmung.",
      "C": "Flachlagerung mit hochgelagerten Beinen, bei Atemnot Oberkörper erhöht.",
      "D": "Linksseitenlage mit angezogenen Knien bei Anaphylaxie."
    },
    "answer": "C",
    "explanation": "Bei Hypotonie hilft Beinhochlagerung die Vorlast zu erhöhen. Bei Atemnot oder Erbrechen wird eine halbsitzende Position gewählt.",
    "id": 729
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welche Folgemaßnahmen gehören nach Adrenalin zur Behandlung der Anaphylaxie?",
    "options": {
      "A": "Entlassung nach 15 Minuten ohne weitere Überwachung, weil die Symptome nach der Adrenalingabe abgeklungen sind und eine Wiederkehr nicht zu erwarten ist, wie die Erfahrung zeigt.",
      "B": "Gabe von Betablockern zur Senkung der Herzfrequenz.",
      "C": "Volumengabe, Sauerstoff, H1-Blocker und Glukokortikoid sowie Beobachtung wegen möglicher biphasischer Verläufe.",
      "D": "Flüssigkeitsrestriktion und Diuretika zur Senkung der Vorlast."
    },
    "answer": "C",
    "explanation": "Adrenalin ist die lebensrettende Maßnahme, die Begleittherapie lindert Symptome. Wegen eines möglichen Zweitgipfels erfolgt eine mehrstündige Überwachung.",
    "id": 730
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Wann sollte bei Verdacht auf eine anaphylaktische Reaktion die Tryptase im Serum abgenommen werden?",
    "options": {
      "A": "Direkt nach dem Auftreten der ersten Quaddel innerhalb von Sekunden.",
      "B": "Am dritten Tag nach der Reaktion.",
      "C": "Erst nach vier Wochen im beschwerdefreien Intervall.",
      "D": "Etwa 1 bis 2 Stunden nach Beginn der Symptome."
    },
    "answer": "D",
    "explanation": "Die Tryptase erreicht ihren Höchstwert etwa ein bis zwei Stunden nach Beginn der Mastzellaktivierung. Ein Verlaufswert erleichtert die Abgrenzung.",
    "id": 731
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welche Symptomkonstellation entspricht einer Anaphylaxie Grad III nach Ring und Messmer?",
    "options": {
      "A": "Flush, Urtikaria und leichter Juckreiz ohne Kreislaufveränderung.",
      "B": "Bronchospasmus, Schock oder Bewusstseinsverlust als lebensbedrohliche Reaktion.",
      "C": "Leichte Tachykardie, Übelkeit und Kopfschmerz ohne Atemnot.",
      "D": "Atem- und Kreislaufstillstand mit Reanimationspflicht."
    },
    "answer": "B",
    "explanation": "Grad I zeigt Hautzeichen, Grad II leichte systemische Reaktionen, Grad III lebensbedrohliche mit Schock und Bronchospasmus, Grad IV den Stillstand.",
    "id": 732
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein 19-jähriger Student hat Fieber, Kopfschmerz, Nackensteifigkeit und rasch sich ausbreitende Petechien, Blutdruck 75/40 mmHg. Was ist die Notfalltherapie?",
    "options": {
      "A": "Sofort Ceftriaxon intravenös und Volumentherapie, ohne den Befund der Lumbalpunktion abzuwarten.",
      "B": "Zuerst eine Lumbalpunktion und Antibiotika erst nach dem Liquorbefund, um den Erreger sicher nachzuweisen.",
      "C": "Abwarten und Fiebersenkung mit Paracetamol über 24 Stunden.",
      "D": "Orales Amoxicillin und Kontrolle in der Praxis am nächsten Tag."
    },
    "answer": "A",
    "explanation": "Das Bild einer Meningokokkensepsis kann binnen Stunden tödlich enden. Antibiotika und Volumen dürfen nicht durch die Lumbalpunktion verzögert werden.",
    "id": 733
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Diabetiker hat eine stark schmerzhafte, schnell fortschreitende Rötung am Bein mit Blasen und Septikämie. Was ist entscheidend?",
    "options": {
      "A": "Abwarten unter Kühlung und Kontrolle in zwei Tagen, da die Rötung zunächst konservativ mit Antibiotika behandelt werden kann.",
      "B": "Alleinige Gabe von Penicillin oral.",
      "C": "Dringliche chirurgische Revision mit Débridement zusätzlich zur Breitspektrumtherapie, etwa mit Clindamycin.",
      "D": "Verzicht auf Operation, solange sich ein Abszess nicht tasten lässt."
    },
    "answer": "C",
    "explanation": "Bei nekrotisierender Fasziitis entscheidet die frühe chirurgische Sanierung über das Überleben. Clindamycin hemmt die Toxinbildung. Schmerzen, die den Befund übersteigen, sind ein Warnzeichen.",
    "id": 734
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient unter Chemotherapie hat Fieber von 39 Grad, 200 Neutrophile pro Mikroliter und Hypotonie. Welche Behandlung ist angezeigt?",
    "options": {
      "A": "Abwarten bis zum Erregernachweis nach 48 Stunden, weil Antibiotika vorher die Diagnostik stören würden.",
      "B": "Orale Gabe eines Makrolids und häusliche Kontrolle.",
      "C": "Gabe von Fiebersenkern und Neubeurteilung am nächsten Tag.",
      "D": "Sofortige intravenöse Antibiotikagabe mit antipseudomonaler Wirkung innerhalb einer Stunde."
    },
    "answer": "D",
    "explanation": "Neutropenisches Fieber mit Kreislaufzeichen ist ein Notfall. Die empirische Therapie deckt Pseudomonas ab und beginnt ohne Verzögerung.",
    "id": 735
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient hat kalte, marmorierte Haut, die Rekapillarisierungszeit beträgt 5 Sekunden. Wofür spricht das?",
    "options": {
      "A": "Für eine gestörte periphere Perfusion, wie sie bei Schock mit Zentralisation auftritt.",
      "B": "Für einen gesunden Kreislauf mit guter Mikrozirkulation bei einem Patienten, der lediglich unterkühlt ist.",
      "C": "Für einen Vitamin-B12-Mangel mit Polyneuropathie.",
      "D": "Für eine isolierte Hyperthermie ohne Kreislaufbeteiligung."
    },
    "answer": "A",
    "explanation": "Die normale Rekapillarisierungszeit liegt unter 2 Sekunden. Eine verlängerte Zeit und marmorierte Haut zeigen eine Zentralisation.",
    "id": 736
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Bei einem 80 kg schweren Patienten im Schock wird die Urinausscheidung überwacht. Welche Stundenmenge gilt als Mindestziel?",
    "options": {
      "A": "Etwa 0,5 ml/kg/h, also etwa 40 ml pro Stunde.",
      "B": "Etwa 5 ml/kg/h, also etwa 400 ml pro Stunde.",
      "C": "Etwa 0,05 ml/kg/h, also etwa 4 ml pro Stunde.",
      "D": "Etwa 2 ml/kg/h, also etwa 160 ml pro Stunde."
    },
    "answer": "A",
    "explanation": "Eine Ausscheidung von mindestens 0,5 ml pro Kilogramm und Stunde weist auf ausreichende Nierenperfusion hin. Darunter spricht man von Oligurie.",
    "id": 737
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welche Methode prüft, ob ein Patient auf Volumengabe mit einem Anstieg des Herzzeitvolumens reagiert?",
    "options": {
      "A": "Passives Anheben der Beine mit Messung der Änderung des Herzzeitvolumens.",
      "B": "Messung des Körpergewichts vor und nach dem Schlaf zur Beurteilung der Flüssigkeitsbilanz.",
      "C": "Bestimmung des Cholesterins im Serum.",
      "D": "Palpation der Schilddrüse im Stehen."
    },
    "answer": "A",
    "explanation": "Beim passiven Beinheben werden etwa 300 ml Blut in den Kreislauf verschoben. Steigt das Herzzeitvolumen um mehr als etwa 10 Prozent, ist der Patient volumenreagibel.",
    "id": 738
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Bei einem Patienten mit Hypotonie von 90/50 mmHg ist der mittlere arterielle Druck zu berechnen. Wie groß ist er ungefähr, und wie ist er zu bewerten?",
    "options": {
      "A": "Etwa 63 mmHg, also knapp unter dem Mindestziel von 65 mmHg.",
      "B": "Etwa 70 mmHg, also im Zielbereich und ohne Anpassung der Therapie erforderlich.",
      "C": "Etwa 90 mmHg, also normal.",
      "D": "Etwa 50 mmHg, also leicht erniedrigt."
    },
    "answer": "A",
    "explanation": "Der MAP ergibt sich aus (systolisch plus zweimal diastolisch) geteilt durch drei: (90 plus 100) durch 3 sind etwa 63 mmHg. Das liegt unter 65 mmHg.",
    "id": 739
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient mit akuter Lungenembolie ist hypoton und hat eine rechtsventrikuläre Dilatation in der Echokardiografie. Welche Therapie ist bei dieser Hochrisiko-Konstellation vorgesehen?",
    "options": {
      "A": "Alleinige Gabe von Acetylsalicylsäure.",
      "B": "Beginn einer oralen Antikoagulation mit Entlassung am gleichen Tag.",
      "C": "Hochdosierte Flüssigkeitsgabe über mehrere Liter.",
      "D": "Systemische Thrombolyse, sofern keine Kontraindikation besteht."
    },
    "answer": "D",
    "explanation": "Eine Lungenembolie mit Schock erfordert eine Reperfusion. Die Lyse ist Standard, bei Kontraindikation kommen Katheter- oder chirurgische Verfahren in Frage. Große Volumenmengen überdehnen den rechten Ventrikel.",
    "id": 740
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient mit Morbus Addison hat nach einer Magen-Darm-Infektion Hypotonie, Erbrechen und Hyponatriämie. Welche Therapie ist unverzüglich nötig?",
    "options": {
      "A": "Alleinige Gabe von Kaliumchlorid.",
      "B": "Orale Gabe von Fludrocortison in Tablettenform.",
      "C": "Insulin und Glukose zur Senkung des Kaliums.",
      "D": "Hydrocortison 100 mg intravenös und Kochsalzinfusion."
    },
    "answer": "D",
    "explanation": "Die Addison-Krise ist ein Glukokortikoidmangel mit Volumenmangel und verlangt sofortigen Ersatz plus Flüssigkeit. Beides rettet Leben, eine Verzögerung für Diagnostik ist nicht vertretbar.",
    "id": 741
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welche Transfusionsstrategie gilt für einen hämodynamisch stabilen Intensivpatienten ohne Herzerkrankung?",
    "options": {
      "A": "Liberal mit Transfusion bei Hämoglobin unter 12 g/dl.",
      "B": "Restriktiv mit Transfusion bei Hämoglobin unter etwa 7 g/dl.",
      "C": "Transfusion bei jedem Hämoglobin unter 14 g/dl.",
      "D": "Verzicht auf Transfusionen, auch bei lebensbedrohlicher Blutung."
    },
    "answer": "B",
    "explanation": "Studien zeigten, dass eine restriktive Strategie bei stabilen Patienten gleichwertig und sicherer ist. Bei aktiver Blutung oder koronarer Herzkrankheit gelten andere Schwellen.",
    "id": 742
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein 12 kg schweres Kleinkind ist durch Durchfall hypovolämisch und tachykard. Welche initiale Bolusmenge ist üblich?",
    "options": {
      "A": "100 ml/kg als Schnellinfusion über 5 Minuten, damit der Kreislauf unmittelbar stabilisiert wird und die Organe versorgt sind.",
      "B": "1 ml/kg in 24 Stunden als langsame Dauerinfusion zur schonenden Rehydrierung des Kleinkindes.",
      "C": "10 bis 20 ml/kg isotoner Kristalloidlösung, also etwa 120 bis 240 ml, mit anschließender Reevaluation.",
      "D": "50 ml/kg Glukose 40 Prozent als Bolus über eine Stunde zur schnellen Volumengabe."
    },
    "answer": "C",
    "explanation": "Kinder bekommen Boli von 10 bis 20 ml pro Kilogramm und werden nach jedem Bolus neu beurteilt, da Überwässerung ebenfalls gefährlich ist.",
    "id": 743
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Wann wird Dobutamin im septischen Schock zusätzlich zum Noradrenalin erwogen?",
    "options": {
      "A": "Bei persistierend niedrigem Herzzeitvolumen oder Zeichen einer septischen Kardiomyopathie trotz ausreichendem MAP.",
      "B": "Bei hohem Herzzeitvolumen mit sehr warmer Haut, um den peripheren Widerstand weiter zu senken und die Perfusion zu steigern.",
      "C": "Zur Senkung der Körpertemperatur bei Fieber über 40 Grad, wenn Paracetamol nicht ausreichend wirkt.",
      "D": "Bei Sepsis als Routinegabe zusammen mit der ersten Antibiotikadosis, ohne das Herzzeitvolumen zu messen."
    },
    "answer": "A",
    "explanation": "Dobutamin steigert die Kontraktilität. Es kommt in Betracht, wenn trotz Volumen und Vasopressor ein Pumpdefizit besteht. Der Effekt wird am Herzzeitvolumen überprüft.",
    "id": 744
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welche Aussage zum Procalcitonin in der Sepsisdiagnostik trifft zu?",
    "options": {
      "A": "Es beweist eine Sepsis bei einem Wert über 0,1 ng/ml und rechtfertigt Antibiotika ohne weitere klinische Beurteilung.",
      "B": "Es schließt eine bakterielle Infektion bei niedrigem Wert sicher aus.",
      "C": "Es dient zur Beurteilung der Nierenfunktion.",
      "D": "Es unterstützt die Beurteilung bakterieller Infektionen, ersetzt aber nicht die klinische Entscheidung."
    },
    "answer": "D",
    "explanation": "Procalcitonin steigt bei bakteriellen Infektionen früh an und kann Therapiedauer und Deeskalation unterstützen. Alleine entscheidet der Wert nicht über Beginn oder Ende der Antibiotika.",
    "id": 745
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient im septischen Schock hat noch keinen zentralen Zugang. Was ist beim Start von Noradrenalin vertretbar?",
    "options": {
      "A": "Abwarten, bis der zentrale Zugang gelegt ist, auch wenn dies mehrere Stunden dauert, da Noradrenalin zu gefährlich ist.",
      "B": "Kurzfristiger Start über eine gut sitzende periphere Venenverweilkanüle, bis ein zentraler Zugang liegt.",
      "C": "Gabe als intramuskuläre Injektion in den Oberschenkel.",
      "D": "Verzicht auf Katecholamine bei Hypotonie."
    },
    "answer": "B",
    "explanation": "Eine verzögerte Vasopressorgabe verschlechtert die Prognose. Kurzzeitig ist ein großlumiger peripherer Zugang akzeptabel, sofern die Einstichstelle überwacht wird.",
    "id": 746
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Bei einem schwer verletzten Patienten gelingt innerhalb von 90 Sekunden kein venöser Zugang. Welche Alternative ist im Notfall etabliert?",
    "options": {
      "A": "Intramuskulärer Zugang am Gesäß mit Verabreichung von Flüssigkeit über eine kräftige Kanüle.",
      "B": "Subkutane Infusion am Bauch.",
      "C": "Intraossärer Zugang, zum Beispiel an der proximalen Tibia oder am Humerus.",
      "D": "Orale Flüssigkeit über eine Magensonde als Erstmaßnahme."
    },
    "answer": "C",
    "explanation": "Der intraossäre Zugang erlaubt Flüssigkeit, Medikamente und Blutprodukte mit hoher Geschwindigkeit. Er ist bei Kindern und Erwachsenen Teil des Notfallalgorithmus.",
    "id": 747
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welche Gruppe fasst die Formen des Verteilungsschocks zusammen?",
    "options": {
      "A": "Hämorrhagischer, kardiogener und obstruktiver Schock.",
      "B": "Septischer, anaphylaktischer und neurogener Schock.",
      "C": "Kardiogener, hypovolämischer und neurogener Schock.",
      "D": "Obstruktiver, hämorrhagischer und septischer Schock."
    },
    "answer": "B",
    "explanation": "Beim Verteilungsschock sind die Gefäße weit gestellt, das Volumen verteilt sich um. Das gilt für Sepsis, Anaphylaxie und Rückenmarkverletzung.",
    "id": 748
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient mit Herzbeuteltamponade ist hypoton und dyspnoisch. Welche kausale Therapie ist vorgesehen?",
    "options": {
      "A": "Gabe von Diuretika zur Senkung der Vorlast bei Atemnot.",
      "B": "Gabe von Nitroglyzerin zur Senkung der Nachlast des Herzens.",
      "C": "Entlastung durch Perikardpunktion oder operative Drainage.",
      "D": "Sauerstoffgabe und abwartendes Beobachten ohne Maßnahme am Herzbeutel."
    },
    "answer": "C",
    "explanation": "Bei Tamponade behindert die Flüssigkeit die Füllung. Vorlastsenker würden das Herzzeitvolumen weiter reduzieren. Die Drainage behebt die Ursache.",
    "id": 749
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient mit Verdacht auf Spannungspneumothorax verschlechtert sich rasch. Wie wird verfahren?",
    "options": {
      "A": "Zuerst Röntgenaufnahme des Thorax und Befundung durch die Radiologie abwarten, bevor eine Entlastung erwogen wird.",
      "B": "Sofortige Entlastung durch Nadeldekompression oder Thoraxdrainage, ohne vorher zu röntgen.",
      "C": "Reine Sauerstoffgabe mit Beobachtung über Stunden.",
      "D": "Sofortige Intubation ohne Entlastung."
    },
    "answer": "B",
    "explanation": "Die Diagnose wird klinisch gestellt, eine Verzögerung kostet Leben. Die Entlastung erfolgt im 4. bis 5. Interkostalraum der vorderen Axillarlinie, alternativ im 2. Interkostalraum medioklavikulär. Eine Überdruckbeatmung ohne Entlastung verschlimmert den Zustand.",
    "id": 750
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welche Gerinnungskonstellation passt zu einer Verbrauchskoagulopathie bei Sepsis?",
    "options": {
      "A": "Erhöhte Thrombozyten, erhöhtes Fibrinogen und verkürzte Gerinnungszeit.",
      "B": "Normale Thrombozyten, normale D-Dimere und niedriges Calcium.",
      "C": "Erhöhter Quick-Wert bei erniedrigter Hämoglobinkonzentration.",
      "D": "Abfallende Thrombozyten und Fibrinogen, verlängerte Gerinnungszeit und erhöhte D-Dimere."
    },
    "answer": "D",
    "explanation": "Bei DIC werden Plättchen und Gerinnungsfaktoren verbraucht, gleichzeitig wird Fibrin abgebaut. Daher sinken Thrombozyten und Fibrinogen, die D-Dimere steigen.",
    "id": 751
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welche Aussage zum qSOFA ist zutreffend?",
    "options": {
      "A": "Er bestätigt eine Sepsis bereits bei einem erfüllten Kriterium und macht damit eine weitere Organdiagnostik im Labor überflüssig.",
      "B": "Er misst die Nierenfunktion anhand des Kreatinins.",
      "C": "Er wird bei Neugeborenen zur Risikoabschätzung verwendet.",
      "D": "Er ist ein Schnelltest zur Risikoerkennung außerhalb der Intensivstation und ersetzt keine Organdiagnostik."
    },
    "answer": "D",
    "explanation": "Der qSOFA hat begrenzte Sensitivität und dient als Warnzeichen. Die Diagnose stützt sich auf den SOFA-Score und das klinische Bild.",
    "id": 752
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welche Ursache einer Laktaterhöhung hat keine Gewebehypoxie als Grundlage?",
    "options": {
      "A": "Eine Metformin-assoziierte Laktatazidose bei Niereninsuffizienz.",
      "B": "Ein hämorrhagischer Schock mit niedrigem Herzzeitvolumen.",
      "C": "Ein kardiogener Schock mit Lungenödem.",
      "D": "Eine Verlegung der Atemwege mit Hypoxie."
    },
    "answer": "A",
    "explanation": "Metformin hemmt die Gluconeogenese und kumuliert bei Niereninsuffizienz, ohne dass ein Sauerstoffmangel bestehen muss. Bei den anderen Beispielen liegt eine Minderversorgung vor.",
    "id": 753
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welche Maßnahme hat bei Sepsis aus einem Bauchabszess neben der Antibiotikatherapie hohen Stellenwert?",
    "options": {
      "A": "Verzicht auf Sanierung bis zum Abklingen des Fiebers, da Antibiotika den Abszess von selbst auflösen.",
      "B": "Gabe von Immunglobulinen bei Sepsis als Routine.",
      "C": "Absetzen aller Antibiotika nach zwei Tagen.",
      "D": "Herdsanierung durch Drainage oder Operation, sobald medizinisch möglich."
    },
    "answer": "D",
    "explanation": "Ohne Beseitigung des Infektionsherdes bleibt die Therapie unvollständig. Eine rasche Kontrolle der Quelle wird innerhalb weniger Stunden angestrebt.",
    "id": 754
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient im hämorrhagischen Schock erhält große Mengen kalter Kristalloide. Welche Folge ist zu befürchten?",
    "options": {
      "A": "Die Trias aus Hypothermie, Azidose und Gerinnungsstörung mit zunehmender Blutung.",
      "B": "Eine arterielle Hypertonie mit Nasenbluten und Kopfschmerz infolge der Verdünnung des Blutes.",
      "C": "Eine Polyglobulie mit erhöhtem Hämatokrit.",
      "D": "Eine Hyperkalzämie mit Verkürzung der QT-Zeit."
    },
    "answer": "A",
    "explanation": "Kalte Infusionen und Verdünnung verschlechtern die Gerinnung, es entsteht ein Teufelskreis. Daher werden Blut und Gerinnungsprodukte erwärmt gegeben.",
    "id": 755
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welche Auswirkung hat die Kombination von ZVD, Herzzeitvolumen und Gefäßwiderstand beim obstruktiven Schock?",
    "options": {
      "A": "Der ZVD ist niedrig, das Herzzeitvolumen hoch und der Widerstand niedrig.",
      "B": "Der ZVD ist normal, das Herzzeitvolumen hoch und der Widerstand normal.",
      "C": "Der ZVD ist niedrig, das Herzzeitvolumen niedrig und der Widerstand niedrig.",
      "D": "Der ZVD ist hoch, das Herzzeitvolumen niedrig und der periphere Widerstand erhöht."
    },
    "answer": "D",
    "explanation": "Beim obstruktiven Schock behindert eine mechanische Ursache Füllung oder Auswurf, das Blut staut sich vor dem Hindernis zurück. Das gleicht dem kardiogenen Bild.",
    "id": 756
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welches Merkmal unterscheidet den hypovolämischen vom kardiogenen Schock klinisch am besten?",
    "options": {
      "A": "Beim hypovolämischen Schock ist die Haut warm, beim kardiogenen kalt.",
      "B": "Beim hypovolämischen Schock sind die Halsvenen kollabiert, beim kardiogenen gestaut.",
      "C": "Beim hypovolämischen Schock besteht eine Bradykardie, beim kardiogenen eine Tachykardie.",
      "D": "Beim hypovolämischen Schock zeigt sich ein Lungenödem, beim kardiogenen nicht."
    },
    "answer": "B",
    "explanation": "Bei Volumenmangel ist die Vorlast niedrig, daher flache Halsvenen. Beim Pumpversagen staut sich das Blut zurück, und es entstehen gestaute Halsvenen und Lungenödem.",
    "id": 757
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Ein Patient im septischen Schock zeigt trotz Volumen und Noradrenalin ein ScvO2 von 50 Prozent. Was bedeutet das?",
    "options": {
      "A": "Das Sauerstoffangebot ist übermäßig hoch und die Gewebe nehmen daher kaum Sauerstoff aus dem Blut auf.",
      "B": "Der Patient hat eine Kohlenmonoxidvergiftung.",
      "C": "Die Messung ist wertlos und wird nicht berücksichtigt.",
      "D": "Die Sauerstoffausschöpfung ist erhöht, was für ein unzureichendes Sauerstoffangebot spricht."
    },
    "answer": "D",
    "explanation": "Ein niedriger zentralvenöser Sauerstoffwert zeigt, dass die Gewebe dem Blut viel Sauerstoff entziehen. Die Ursachen sind niedriges Herzzeitvolumen, Anämie oder Hypoxie.",
    "id": 758
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Welche Zeichen weisen auf eine Verbrauchskoagulopathie und Mikrozirkulationsstörung bei Meningokokkensepsis hin?",
    "options": {
      "A": "Petechien und Ekchymosen mit Schock, möglicherweise Nebennierenblutung (Waterhouse-Friderichsen-Syndrom).",
      "B": "Isoliertes Fieber ohne Hautveränderungen, das auf Paracetamol und Flüssigkeit anspricht und eine Intensivtherapie entbehrlich macht.",
      "C": "Erythema migrans mit Gelenkschmerzen und Fieber nach einem Zeckenstich vor einigen Wochen.",
      "D": "Schmetterlingserythem im Gesicht mit Gelenkschmerzen und Nierenbeteiligung bei Lupus."
    },
    "answer": "A",
    "explanation": "Bei fulminanter Meningokokkensepsis kommt es zu Hautblutungen und Kreislaufversagen, teils mit Einblutung in die Nebennieren. Das erfordert sofortige Antibiotika und Intensivtherapie.",
    "id": 759
  },
  {
    "domain": "sh_schock_sepsis",
    "question": "Bei einem Patienten mit Herzinfarkt werden Hypotonie, kalte Haut und Zeichen einer Minderperfusion festgestellt. Welcher Killip-Klasse entspricht der kardiogene Schock?",
    "options": {
      "A": "Killip I ohne Zeichen einer Herzinsuffizienz bei normaler Perfusion und normalem Blutdruck.",
      "B": "Killip II mit feuchten Rasselgeräuschen über den unteren Lungenabschnitten und drittem Herzton.",
      "C": "Killip IV mit Hypotonie und peripherer Minderperfusion.",
      "D": "Killip III mit manifestem Lungenödem bei erhaltenem Blutdruck und warmer Haut."
    },
    "answer": "C",
    "explanation": "Die Killip-Klassifikation reicht von I (keine Herzinsuffizienz) über II (leichte Stauung) und III (Lungenödem) bis IV (kardiogener Schock). Entscheidend sind Hypotonie und Minderperfusion.",
    "id": 760
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Ein 58-jähriger Mann bricht im Wartezimmer zusammen, reagiert nicht und atmet nicht normal. Welche Kompressionsfrequenz und Drucktiefe gelten für die Herzdruckmassage beim Erwachsenen?",
    "options": {
      "A": "80 bis 100 Kompressionen pro Minute bei einer Tiefe von 3 bis 4 cm",
      "B": "120 bis 140 Kompressionen pro Minute bei einer Tiefe von 7 bis 8 cm",
      "C": "100 bis 120 Kompressionen pro Minute bei einer Tiefe von 5 bis 6 cm",
      "D": "60 bis 80 Kompressionen pro Minute bei einer Tiefe von 5 bis 6 cm"
    },
    "answer": "C",
    "explanation": "Die ERC-Leitlinie fordert 100 bis 120 Kompressionen pro Minute und 5 bis 6 cm Tiefe mit vollständiger Entlastung. Zu flache oder zu langsame Kompressionen liefern keinen ausreichenden Koronarfluss.",
    "id": 761
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welches Verhältnis von Kompressionen zu Beatmungen gilt für die Reanimation eines Erwachsenen mit Beutel-Masken-Beatmung ohne gesicherten Atemweg?",
    "options": {
      "A": "15 Kompressionen zu 2 Beatmungen",
      "B": "30 Kompressionen zu 5 Beatmungen",
      "C": "5 Kompressionen zu 1 Beatmung",
      "D": "30 Kompressionen zu 2 Beatmungen"
    },
    "answer": "D",
    "explanation": "Beim Erwachsenen gilt 30:2. Das Verhältnis 15:2 ist für Kinder mit zwei Helfern vorgesehen. Nach Intubation wird kontinuierlich komprimiert und mit etwa 10 Atemzügen pro Minute beatmet.",
    "id": 762
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Das Monitor-EKG eines reanimierten Patienten zeigt Kammerflimmern. Was ist der nächste Schritt?",
    "options": {
      "A": "Gabe von Adrenalin 1 mg und anschließendes Abwarten über 10 Minuten",
      "B": "Sofortige Defibrillation, danach 2 Minuten Herzdruckmassage",
      "C": "Synchronisierte Kardioversion mit 100 J und danach erneute Rhythmusanalyse",
      "D": "Atropin 3 mg als Bolus mit anschließender Gabe von Magnesium"
    },
    "answer": "B",
    "explanation": "Kammerflimmern ist ein defibrillierbarer Rhythmus. Nach dem Schock wird sofort mit der Thoraxkompression fortgefahren und erst nach 2 Minuten der Rhythmus geprüft.",
    "id": 763
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Wann werden bei Kammerflimmern in der ERC-Leitlinie Adrenalin und Amiodaron erstmals gegeben?",
    "options": {
      "A": "Nach dem ersten Schock, Adrenalin 0,1 mg und Amiodaron 150 mg",
      "B": "Nach dem dritten erfolglosen Schock, Adrenalin 1 mg und Amiodaron 300 mg",
      "C": "Vor dem ersten Schock, Adrenalin 5 mg und Amiodaron 900 mg",
      "D": "Nach dem zehnten Schock, Adrenalin 0,5 mg und Amiodaron 450 mg je Gabe"
    },
    "answer": "B",
    "explanation": "Bei refraktärem Kammerflimmern werden Adrenalin 1 mg und Amiodaron 300 mg nach dem dritten Schock gegeben. Eine weitere Dosis Amiodaron von 150 mg folgt nach dem fünften Schock.",
    "id": 764
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Der Patient hat Asystolie. Wie wird bei nicht defibrillierbarem Rhythmus mit der Adrenalingabe vorgegangen?",
    "options": {
      "A": "Adrenalin erst nach dem dritten Zyklus und danach einmal nach Rhythmuskontrolle",
      "B": "Adrenalin 10 mg alle 30 Minuten",
      "C": "Keine Adrenalingabe, stattdessen Atropin 3 mg",
      "D": "Adrenalin 1 mg so früh wie möglich und danach alle 3 bis 5 Minuten"
    },
    "answer": "D",
    "explanation": "Bei Asystolie und pulsloser elektrischer Aktivität wird Adrenalin 1 mg schnellstmöglich und dann alle 3 bis 5 Minuten, also in jedem zweiten Zyklus, gegeben.",
    "id": 765
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Elektrodenposition wird bei der Defibrillation mit Klebepads empfohlen?",
    "options": {
      "A": "Rechts unterhalb der Klavikula und in der linken mittleren Axillarlinie",
      "B": "Beide Elektroden rechts neben dem Sternum im gleichen Abstand zueinander",
      "C": "Eine Elektrode über dem Bauchnabel und die andere im Nacken des Patienten",
      "D": "Beide Elektroden auf dem Rücken zwischen den beiden Schulterblättern"
    },
    "answer": "A",
    "explanation": "Die Anterolateral-Position führt den Strom durch das Herz. Bei Herzschrittmachern wird mit einem Abstand von mindestens 8 cm zum Aggregat geklebt.",
    "id": 766
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Aussage zu reversiblen Ursachen beim Kreislaufstillstand ist richtig?",
    "options": {
      "A": "Die 4 H und 4 T umfassen Hypertonie, Hyperglykämie, Hypoalbuminämie und Hyperthermie sowie Tumor, Trauma, Tetanus und Thyreotoxikose",
      "B": "Die 4 H und 4 T umfassen Hypoxie, Hypovolämie, Elektrolytstörungen, Hypothermie sowie Thrombose, Tamponade, Toxine, Spannungspneumothorax",
      "C": "Die Ursachen beschränken sich auf Herzrhythmusstörungen",
      "D": "Es gibt keine reversiblen Ursachen, da der Kreislaufstillstand primär kardial ist"
    },
    "answer": "B",
    "explanation": "Das Suchen nach reversiblen Ursachen gehört zu jedem Reanimationszyklus. Ultraschall am Patienten kann Tamponade, Pneumothorax oder Rechtsherzbelastung zeigen.",
    "id": 767
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Eine 30-jährige Patientin entwickelt nach Wespenstich Stridor, Hypotonie und Urtikaria. Welches Medikament ist zuerst indiziert?",
    "options": {
      "A": "Prednisolon 100 mg intravenös als alleinige Maßnahme bei Atemwegsschwellung",
      "B": "Adrenalin 0,5 mg intramuskulär in den lateralen Oberschenkel",
      "C": "Clemastin 2 mg intravenös als alleinige Maßnahme",
      "D": "Adrenalin 1 mg intravenös als Bolus ohne Verdünnung"
    },
    "answer": "B",
    "explanation": "Die Anaphylaxie wird mit intramuskulärem Adrenalin behandelt, das bei Bedarf nach 5 bis 15 Minuten wiederholt wird. Antihistaminika und Steroide sind Zusatzmaßnahmen und wirken zu spät.",
    "id": 768
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Maßnahme gehört zum Atemwegsmanagement bei bewusstlosem Patienten mit Verdacht auf Zungengrundverlegung?",
    "options": {
      "A": "Kopf in tiefe Beugung bringen und das Kinn zur Brust des Patienten ziehen ohne Hilfsmittel",
      "B": "Kopf überstrecken und Kinn anheben, bei Halswirbelverdacht Esmarch-Handgriff",
      "C": "Patienten aufsetzen und kleine Mengen Flüssigkeit zum Trinken einflößen",
      "D": "Zunge mit den Fingern hervorziehen und ohne Hilfsmittel offen halten"
    },
    "answer": "B",
    "explanation": "Der Kopf wird überstreckt und das Kinn angehoben. Bei Trauma wird der Esmarch-Handgriff eingesetzt. Hilfsmittel sind der Guedel-Tubus oder Wendl-Tubus.",
    "id": 769
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Wie lautet die Empfehlung zur Pulskontrolle während der Reanimation durch geschulte Helfer?",
    "options": {
      "A": "Der Puls wird höchstens 10 Sekunden getastet",
      "B": "Der Puls wird 60 Sekunden getastet, um Fehler auszuschließen",
      "C": "Der Puls wird gar nicht kontrolliert, auch nicht nach Rhythmusanalyse",
      "D": "Der Puls wird an der Radialarterie getastet"
    },
    "answer": "A",
    "explanation": "Lange Pausen verschlechtern die Prognose. Bei Zweifel wird mit der Kompression begonnen. Geübte Helfer tasten die Karotisarterie höchstens 10 Sekunden.",
    "id": 770
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Maßnahme gehört zur Postreanimationsbehandlung nach ROSC?",
    "options": {
      "A": "Hyperventilation mit PaCO2 von 20 mmHg zur Senkung des Hirndrucks und Verbesserung der Perfusion",
      "B": "Sauerstoffsättigung über 99 Prozent durch Gabe hoher Sauerstoffdosen zum Schutz des Gehirns",
      "C": "Zielsättigung 94 bis 98 Prozent, normaler PaCO2, MAP mindestens 65 mmHg, Fieber vermeiden",
      "D": "Gezielte Hypotonie mit MAP unter 50 mmHg zur Entlastung des Herzens und Reduktion des Sauerstoffbedarfs"
    },
    "answer": "C",
    "explanation": "Hyperoxie und Hypokapnie schaden dem Gehirn. Nach Reanimation werden Ursache gesucht, Koronarangiografie bei Verdacht auf Infarkt und Temperaturkontrolle durchgeführt.",
    "id": 771
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Wann sollte frühestens eine neurologische Prognoseeinschätzung nach Reanimation erfolgen?",
    "options": {
      "A": "Bereits 30 Minuten nach ROSC, wenn ein einzelner Befund vorliegt",
      "B": "Frühestens 72 Stunden nach ROSC, multimodal und ohne Einfluss von Sedativa",
      "C": "Nach 6 Stunden auf Grundlage eines einzelnen EEG ohne weitere Untersuchung",
      "D": "Erst nach 7 Tagen, da ein früherer Zeitpunkt nicht zulässig ist"
    },
    "answer": "B",
    "explanation": "Zu frühe Prognosen führen zu Therapiebegrenzung bei Patienten, die sich erholt hätten. Sedativa verfälschen die Untersuchung.",
    "id": 772
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Ein Patient mit Hypothermie von 26 Grad Celsius hat Kammerflimmern. Wie wird defibrilliert?",
    "options": {
      "A": "Beliebig viele Schocks und Adrenalin alle 3 Minuten wie bei normaler Temperatur",
      "B": "Keine Defibrillation, solange die Körpertemperatur unter 35 Grad Celsius liegt",
      "C": "Zuerst Erwärmung auf 37 Grad Celsius, dann Defibrillation ohne Reanimation",
      "D": "Bis zu 3 Schocks, weitere Schocks und Adrenalin erst über 30 Grad Celsius"
    },
    "answer": "D",
    "explanation": "Das hypotherme Herz reagiert schlecht auf Medikamente und Schocks. Die Reanimation wird fortgesetzt und der Patient aktiv erwärmt, bis zur Wiedererwärmung wird die Reanimation nicht abgebrochen.",
    "id": 773
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Bei einem Verdacht auf Spannungspneumothorax im Kreislaufstillstand wird welche Maßnahme ergriffen?",
    "options": {
      "A": "Abwarten und die Reanimation ohne Zusatzmaßnahmen unverändert fortsetzen",
      "B": "Gabe von Heparin 5000 IE zur Auflösung eines möglichen Thrombus",
      "C": "Entlastung per Thorakostomie oder Nadeldekompression, danach Drainage",
      "D": "Transport ohne Sicherung der Atemwege in die nächste Klinik"
    },
    "answer": "C",
    "explanation": "Der Spannungspneumothorax ist eine reversible Ursache. Die sofortige Entlastung stellt den venösen Rückstrom wieder her. Danach erfolgt die Drainage.",
    "id": 774
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Rolle spielt die Kapnografie während der Reanimation?",
    "options": {
      "A": "Messung des Sauerstoffpartialdrucks im arteriellen Blut des Patienten",
      "B": "Ersatz der Rhythmusanalyse am Monitor durch eine Kurvenbeurteilung",
      "C": "Bestätigung der Tubuslage, Qualität der Kompressionen",
      "D": "Anzeige des Ausmaßes einer Hirnschädigung nach der Reanimation"
    },
    "answer": "C",
    "explanation": "Das endtidale CO2 ist ein verlässlicher Hinweis auf Perfusion und Tubuslage. Werte unter 10 mmHg trotz guter Reanimation sprechen für schlechte Prognose, sind aber kein alleiniges Abbruchkriterium.",
    "id": 775
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Dosis Adrenalin wird bei der Reanimation eines Erwachsenen intravenös pro Gabe verwendet?",
    "options": {
      "A": "10 mg, entspricht 10 ml einer unverdünnten 1:1000-Lösung",
      "B": "1 mg, entspricht 10 ml einer 1:10.000-Verdünnung",
      "C": "0,01 mg, entspricht 1 ml einer 1:100-Verdünnung",
      "D": "0,1 mg, entspricht 1 ml einer 1:1000-Verdünnung"
    },
    "answer": "B",
    "explanation": "Eine Ampulle enthält 1 mg in 1 ml und wird auf 10 ml verdünnt, sodass 0,1 mg pro ml entstehen. Eine Gabe von 1 mg entspricht dann 10 ml.",
    "id": 776
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Eine Rechnung: Eine Ampulle Adrenalin enthält 1 mg in 1 ml. Sie wird mit NaCl auf 10 ml aufgezogen. Wie viel Milligramm sind in 5 ml der Lösung?",
    "options": {
      "A": "0,5 mg",
      "B": "0,1 mg",
      "C": "5 mg",
      "D": "0,05 mg"
    },
    "answer": "A",
    "explanation": "Die Verdünnung ergibt 0,1 mg pro ml. In 5 ml sind demnach 0,5 mg enthalten.",
    "id": 777
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Antiarrhythmikum-Alternative wird bei refraktärem Kammerflimmern erwogen, wenn Amiodaron nicht verfügbar ist?",
    "options": {
      "A": "Verapamil 5 mg intravenös als Bolus",
      "B": "Digoxin 0,5 mg intravenös als Bolus",
      "C": "Lidocain 1 bis 1,5 mg/kg intravenös",
      "D": "Metoprolol 5 mg intravenös langsam"
    },
    "answer": "C",
    "explanation": "Lidocain ist eine anerkannte Alternative zu Amiodaron bei defibrillationsrefraktärem Kammerflimmern. Verapamil und Digoxin sind keine Reanimationsmedikamente.",
    "id": 778
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Ein Patient mit akuter Lungenembolie erleidet einen Kreislaufstillstand. Welche Therapie kommt in Betracht?",
    "options": {
      "A": "Niedermolekulares Heparin subkutan als Therapie der Embolie, ohne Thrombolyse",
      "B": "Reanimationsabbruch nach 5 Minuten wegen der schlechten Prognose bei Lungenembolie",
      "C": "Antibiotikatherapie mit Cephalosporinen und Verlegung auf die Normalstation",
      "D": "Systemische Thrombolyse mit anschließend verlängerter Reanimation über 60 bis 90 Minuten"
    },
    "answer": "D",
    "explanation": "Bei Lungenembolie als Ursache wird lysiert. Wegen der Wirkdauer der Fibrinolytika wird die Reanimation länger durchgeführt.",
    "id": 779
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Aussage zur Beatmung beim Erwachsenen mit Beutel und Maske ist richtig?",
    "options": {
      "A": "Beatmung über 5 Sekunden mit maximalem Volumen von 1500 ml",
      "B": "Etwa 1 Sekunde pro Beatmung, sichtbare Hebung des Thorax",
      "C": "Schnelle kurze Stöße mit je 2000 ml zur Verbesserung der Oxygenierung",
      "D": "Kontinuierliche Beatmung ohne Pausen während der Kompression"
    },
    "answer": "B",
    "explanation": "Zu hohe Volumina und Frequenzen führen zu Magenblähung und senken den venösen Rückstrom. Wichtig ist eine sichtbare Thoraxhebung.",
    "id": 780
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Wie wird der initiale Reanimationsalgorithmus bei einem Kind nach ERC begonnen?",
    "options": {
      "A": "Mit 30 Kompressionen und sofort 2 Beatmungen wie beim Erwachsenen ohne Vorbeatmung",
      "B": "Mit Defibrillation 4 J/kg ohne vorherige Beatmung des Kindes",
      "C": "Mit 5 initialen Beatmungen, danach Herzdruckmassage im Verhältnis 15 zu 2",
      "D": "Mit Adrenalin 1 mg intraossär und dann ohne weitere Maßnahmen"
    },
    "answer": "C",
    "explanation": "Bei Kindern ist die Ursache häufig respiratorisch. Daher werden zuerst 5 Beatmungen gegeben. Bei Helfern in der Mehrzahl gilt 15:2.",
    "id": 781
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Ein Patient mit symptomatischer Bradykardie von 30 pro Minute und Hypotonie spricht auf Atropin nicht an. Was ist als Nächstes sinnvoll?",
    "options": {
      "A": "Betablocker intravenös zur Frequenzkontrolle mit anschließender Beobachtung",
      "B": "Defibrillation mit 200 J zur Wiederherstellung eines Sinusrhythmus",
      "C": "Transkutane Stimulation oder Katecholamininfusion",
      "D": "Metoprolol und Nitroglycerin zur Entlastung des Herzens im Verlauf"
    },
    "answer": "C",
    "explanation": "Die Therapie der instabilen Bradykardie erfolgt nach Atropin 0,5 mg wiederholt bis maximal 3 mg, dann Pacing oder Katecholamine.",
    "id": 782
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Ein Patient mit Kammertachykardie und Puls, Blutdruck 70/40 mmHg und Bewusstseinsstörung. Welche Maßnahme ist angezeigt?",
    "options": {
      "A": "Synchronisierte elektrische Kardioversion in Kurznarkose",
      "B": "Unsynchronisierter Schock mit 200 J ohne Sedierung",
      "C": "Gabe von Atropin 3 mg intravenös als Bolus",
      "D": "Beobachtung mit Monitorüberwachung ohne Therapie"
    },
    "answer": "A",
    "explanation": "Bei instabiler Tachykardie mit Zeichen der Schockbeeinträchtigung wird synchronisiert kardiovertiert. Stabil bei Kammertachykardie sind Antiarrhythmika möglich.",
    "id": 783
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Ursache steht bei einer Reanimation nach Ertrinken im Vordergrund?",
    "options": {
      "A": "Kammerflimmern durch Elektrolytstörung, daher sofort Defibrillation ohne Beatmung",
      "B": "Hypoxie, daher sind 5 initiale Beatmungen vorrangig",
      "C": "Lungenembolie, daher Lyse",
      "D": "Aortendissektion, daher Operation"
    },
    "answer": "B",
    "explanation": "Beim Ertrinken führt die Hypoxie zum Herzstillstand. Atemwegssicherung und Beatmung haben Vorrang vor Defibrillation.",
    "id": 784
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welcher Hinweis gehört zu den Gefahren bei Verwendung eines automatisierten externen Defibrillators (AED)?",
    "options": {
      "A": "Der AED darf wegen der Gefahr der Fehlbedienung Ärzten überlassen werden",
      "B": "Der AED wird bei nassem Boden ohne Vorsichtsmaßnahmen verwendet",
      "C": "Der Patient wird beim Schock nicht berührt",
      "D": "Der AED gibt auch bei Asystolie Schocks ab, wenn der Helfer es wünscht"
    },
    "answer": "C",
    "explanation": "Der AED gibt nur bei defibrillierbarem Rhythmus einen Schock frei. Laien dürfen ihn einsetzen. Bei Nässe wird die Brust trocken gewischt.",
    "id": 785
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Bei einer Hyperkaliämie als vermutlicher Ursache des Kreislaufstillstands wird welches Medikament frühzeitig erwogen?",
    "options": {
      "A": "Kalziumchlorid 10 Prozent, 10 ml intravenös",
      "B": "Kaliumchlorid zur Stabilisierung der Membran",
      "C": "Furosemid als alleinige Therapie",
      "D": "Atropin 3 mg"
    },
    "answer": "A",
    "explanation": "Kalzium stabilisiert die Herzmuskelzellmembran. Zusätzlich werden Insulin mit Glukose, Bikarbonat und gegebenenfalls Dialyse eingesetzt.",
    "id": 786
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Wie wird ein Atemwegshindernis durch Fremdkörper bei einem hustenden, ansprechbaren Erwachsenen behandelt?",
    "options": {
      "A": "Sofort den Heimlich-Handgriff durchführen, auch wenn der Patient hustet und spricht",
      "B": "Flüssigkeit zum Trinken geben, um den Fremdkörper hinunterzuspülen",
      "C": "Rückenlage und Beatmung ohne Entfernung des Fremdkörpers",
      "D": "Kontrolle von Atemweg und Atmung, bei fehlender Atmung Reanimation"
    },
    "answer": "D",
    "explanation": "Bei effektivem Husten wird der Patient beobachtet. Bei Ineffektivität folgen Rückenschläge und Oberbauchkompressionen im Wechsel.",
    "id": 787
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welches Vorgehen gilt bei Bewusstlosigkeit mit normaler Atmung und Puls?",
    "options": {
      "A": "Stabile Seitenlage, Überwachung und Alarmierung des Rettungsdienstes",
      "B": "Herzdruckmassage und Defibrillation, da keine Reaktion besteht",
      "C": "Flach auf dem Rücken lassen und die Beine zur Kreislaufstützung anheben",
      "D": "Aufsetzen und kleine Schlucke Wasser verabreichen"
    },
    "answer": "A",
    "explanation": "Bei normaler Atmung wird die Atemwegsfreiheit durch Seitenlage gesichert. Eine Reanimation ist ohne Kreislaufstillstand nicht angezeigt.",
    "id": 788
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Bei welcher Patientengruppe gilt für Reanimationsentscheidungen zuerst der dokumentierte Patientenwille?",
    "options": {
      "A": "Bei Patienten über 80 Jahre, auch wenn keine Verfügung vorliegt",
      "B": "Bei Patienten mit Tumorerkrankung, auch ohne schriftliche Dokumentation",
      "C": "Bei wirksamer Patientenverfügung mit Ablehnung der Wiederbelebung",
      "D": "Bei allen Patienten auf der Intensivstation unabhängig vom Befund"
    },
    "answer": "C",
    "explanation": "Der Patientenwille ist bindend, wenn er dokumentiert und auf die Situation anwendbar ist. Im Zweifel wird in der Notfallsituation reanimiert und später überprüft.",
    "id": 789
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Ein Verkehrsunfall: Eine Person liegt reglos, ohne Atmung. Ein Passant zögert. Welche Rechtsnorm verpflichtet zur Hilfeleistung?",
    "options": {
      "A": "§ 212 StGB, Totschlag durch Unterlassen bei Zeugen des Unfalls",
      "B": "§ 630a BGB, Behandlungsvertrag",
      "C": "§ 323c StGB, unterlassene Hilfeleistung bei Unglücksfällen",
      "D": "§ 3 Strahlenschutzgesetz"
    },
    "answer": "C",
    "explanation": "Wer bei Unglücksfällen nicht Hilfe leistet, obwohl dies erforderlich und zumutbar ist, macht sich nach § 323c StGB strafbar. Die Hilfe darf in eigener Gefahr nicht gefordert werden.",
    "id": 790
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Maßnahme gehört zu den Zeichen einer effektiven Thoraxkompression?",
    "options": {
      "A": "Aufstützen auf dem Brustkorb zwischen den einzelnen Kompressionen",
      "B": "Druckpunkt am Oberbauch unterhalb des Schwertfortsatzes",
      "C": "Kompression mit den Fingerspitzen bei gestreckten Armen",
      "D": "Vollständige Entlastung nach jeder Kompression"
    },
    "answer": "D",
    "explanation": "Ein dauerhaftes Aufstützen verhindert die Füllung des Herzens. Der Druckpunkt liegt auf der unteren Sternumhälfte.",
    "id": 791
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Aussage zur Sauerstoffgabe während der Reanimation ist zutreffend?",
    "options": {
      "A": "Sauerstoff ist bei Reanimation schädlich und wird deshalb gar nicht gegeben",
      "B": "Im Stillstand Sauerstoff in maximaler Konzentration, nach ROSC Titration nach Sättigung",
      "C": "Nach ROSC wird über Stunden 100 Prozent Sauerstoff beibehalten, um Hirnschäden zu verhindern",
      "D": "Sauerstoff wird nach Intubation gegeben, davor wird Raumluft verwendet"
    },
    "answer": "B",
    "explanation": "Im Stillstand zählt die Sauerstoffversorgung. Nach ROSC wird eine Hyperoxie vermieden und die Sättigung auf 94 bis 98 Prozent eingestellt.",
    "id": 792
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Wie wird bei einem Opioid-überdosierten Patienten mit Atemdepression, Miosis und Bewusstlosigkeit therapiert?",
    "options": {
      "A": "Atemweg sichern und beatmen, danach Naloxon in kleinen Dosen titrieren",
      "B": "Flumazenil 1 mg intravenös als Antidot",
      "C": "Atropin 3 mg intravenös zur Anhebung der Atemfrequenz",
      "D": "Physostigmin 2 mg intravenös zur Antagonisierung der Opioide bei Atemstillstand"
    },
    "answer": "A",
    "explanation": "Naloxon ist der Opioidantagonist. Flumazenil antagonisiert Benzodiazepine. Die Wirkdauer von Naloxon ist kürzer als die vieler Opioide, daher wird nachbeobachtet.",
    "id": 793
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Verabreichungsform von Medikamenten ist im Kreislaufstillstand bevorzugt, wenn ein intravenöser Zugang nicht möglich ist?",
    "options": {
      "A": "Endotracheale Gabe in doppelter Dosis",
      "B": "Subkutane Injektion am Oberarm",
      "C": "Intraossärer Zugang",
      "D": "Orale Gabe über Magensonde"
    },
    "answer": "C",
    "explanation": "Der intraossäre Zugang hat die endotracheale Gabe abgelöst. Er ist schnell zu legen und erlaubt die Gabe aller Reanimationsmedikamente.",
    "id": 794
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Wann kann eine Reanimation abgebrochen werden?",
    "options": {
      "A": "Nach zehn Minuten Reanimation ohne Rückkehr des Kreislaufs, auch bei defibrillierbarem Rhythmus",
      "B": "Wenn der Patient älter als 75 Jahre ist und keine Begleitperson anwesend ist",
      "C": "Sobald keine Angehörigen anwesend sind und der Rhythmus über längere Zeit gleich bleibt",
      "D": "Bei sicheren Todeszeichen, gültiger Ablehnung oder fehlender Aussicht auf Erfolg, Teamentscheidung"
    },
    "answer": "D",
    "explanation": "Es gibt keine feste Zeitgrenze. Entscheidend sind Ausgangsrhythmus, Ursache, Komorbidität, Dauer und Verlauf. Die Entscheidung trifft das Team.",
    "id": 795
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Zeichen sind sichere Todeszeichen?",
    "options": {
      "A": "Totenflecken, Totenstarre, Fäulnis und mit dem Leben nicht vereinbare Verletzungen",
      "B": "Fehlende Atmung und fehlender Puls über die Dauer einer Minute",
      "C": "Weite lichtstarre Pupillen und kühle Extremitäten nach dem Kollaps",
      "D": "Bewusstlosigkeit und Blässe der Haut mit fehlender Schmerzreaktion"
    },
    "answer": "A",
    "explanation": "Sichere Todeszeichen erlauben die Todesfeststellung. Fehlender Puls und Atmung sind unsichere Zeichen und erfordern Reanimation, wenn kein Patientenwille entgegensteht.",
    "id": 796
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Eine Patientin im Rettungswagen hat eine Herzfrequenz von 200 pro Minute, schmale Komplexe, Blutdruck 110/70 mmHg, keine Schocksymptome. Welcher Schritt ist zuerst angezeigt?",
    "options": {
      "A": "Vagale Manöver wie Valsalva, bei Misserfolg Adenosin als schneller Bolus",
      "B": "Synchronisierte Kardioversion mit 200 J ohne vorherige Maßnahmen bei Tachykardie",
      "C": "Defibrillation mit 360 J bei bestehender Tachykardie mit Puls",
      "D": "Amiodaron 300 mg als Bolus über 1 Minute bei normalem Blutdruck"
    },
    "answer": "A",
    "explanation": "Bei stabiler supraventrikulärer Tachykardie sind vagale Manöver und Adenosin die ersten Schritte. Die Kardioversion ist bei Instabilität nötig.",
    "id": 797
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Was ist der Hauptunterschied zwischen Kardioversion und Defibrillation?",
    "options": {
      "A": "Die Kardioversion wird mit dem QRS-Komplex synchronisiert",
      "B": "Die Kardioversion erfolgt ohne Synchronisation, die Defibrillation mit Synchronisation",
      "C": "Beide Verfahren unterscheiden sich nicht",
      "D": "Die Kardioversion wird bei Kindern eingesetzt"
    },
    "answer": "A",
    "explanation": "Ein Schock auf die T-Welle könnte Kammerflimmern auslösen, daher wird bei Kardioversion synchronisiert. Die Defibrillation ist bei Flimmern nötig.",
    "id": 798
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Aussage über die Lagerung eines Patienten mit akutem Lungenödem ist richtig?",
    "options": {
      "A": "Oberkörperhochlagerung mit herabhängenden Beinen",
      "B": "Flachlagerung mit erhöhten Beinen für mehr venösen Rückstrom",
      "C": "Kopftieflage nach Trendelenburg zur Entlastung der Lunge",
      "D": "Bauchlage zur besseren Belüftung der Lungenbasis"
    },
    "answer": "A",
    "explanation": "Die Oberkörperhochlagerung entlastet die Atmung und verringert den venösen Rückstrom. Die Schocklagerung würde die Vorlast erhöhen.",
    "id": 799
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Wie viel Zeit sollte eine Unterbrechung der Thoraxkompressionen vor einem Schock möglichst höchstens dauern?",
    "options": {
      "A": "Mindestens 30 Sekunden zur Rhythmusanalyse vor dem Schock",
      "B": "Etwa 2 Minuten für das Aufladen und die Elektrodenkontrolle",
      "C": "Zehn bis fünfzehn Sekunden, da die Perfusion rasch zurückkehrt",
      "D": "Unter 5 Sekunden, auch mit Hands-on-Defibrillation möglichst kurz"
    },
    "answer": "D",
    "explanation": "Jede Unterbrechung senkt den Koronarperfusionsdruck. Das Gerät wird während der Kompressionen aufgeladen.",
    "id": 800
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Bei welcher Konstellation ist die extrakorporale Reanimation (ECPR) eine Option?",
    "options": {
      "A": "Bei Patienten über 90 Jahre mit Kreislaufstillstand zuhause und unklarer Vorgeschichte",
      "B": "Bei unbeobachtetem Stillstand nach einer Stunde ohne Basismaßnahmen im Pflegeheim",
      "C": "Bei Patienten mit dokumentierter Ablehnung einer Wiederbelebung, wenn Angehörige zustimmen",
      "D": "Beobachteter Stillstand mit potenziell reversibler Ursache in einem dafür ausgerüsteten Zentrum"
    },
    "answer": "D",
    "explanation": "ECPR ist ein Verfahren für ausgewählte Patienten. Voraussetzung sind kurze No-Flow-Zeit und ein reversibles Problem.",
    "id": 801
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Aussage zur Thoraxkompression bei einer Schwangeren im Kreislaufstillstand ist richtig?",
    "options": {
      "A": "Es wird nicht komprimiert, um das Ungeborene nicht zu gefährden",
      "B": "Uterus nach links verlagern, Reanimation läuft nach dem Standardalgorithmus",
      "C": "Lagerung in Bauchlage und Kompression zwischen den Schulterblättern der Schwangeren",
      "D": "Kompression auf dem Oberbauch und Beatmung mit hohen Drücken"
    },
    "answer": "B",
    "explanation": "Die Linksverlagerung des Uterus verbessert den venösen Rückstrom. Bei fehlendem Erfolg wird ein Notkaiserschnitt erwogen.",
    "id": 802
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Ein Patient erleidet auf Station einen beobachteten Kollaps. Welche Reihenfolge entspricht dem Vorgehen?",
    "options": {
      "A": "Blutdruck messen, Labor abnehmen und erst danach Hilfe rufen",
      "B": "Angehörige informieren, danach EKG schreiben und Arzt verständigen",
      "C": "Ansprechen, Atmung prüfen, Hilfe rufen",
      "D": "Infusion anlegen, anschließend Atmung prüfen und Monitor anschließen"
    },
    "answer": "C",
    "explanation": "Das Hilfesystem und die Reanimation beginnen unverzüglich. Das Anlegen von Zugängen oder Labor verzögern lebensrettende Maßnahmen.",
    "id": 803
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Maßnahme zur Atemwegssicherung gilt bei fehlender Intubationserfahrung als vertretbare Alternative?",
    "options": {
      "A": "Larynxmaske oder Larynxtubus, einfacher zu platzieren als die Intubation",
      "B": "Koniotomie als Erstmaßnahme bei jedem Patienten im Stillstand ohne Beatmungsversuch",
      "C": "Beatmung ohne Atemwegshilfe über mehrere Zyklen",
      "D": "Nasale Intubation mit blindem Vorschieben des Tubus"
    },
    "answer": "A",
    "explanation": "Supraglottische Atemwegshilfen sind schnell zu platzieren und erlauben kontinuierliche Kompressionen. Die Intubation soll von Erfahrenen vorgenommen werden.",
    "id": 804
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welches Rhythmusbild zeigt die pulslose elektrische Aktivität?",
    "options": {
      "A": "Chaotische unregelmäßige Wellen ohne QRS-Komplexe, wie bei Kammerflimmern",
      "B": "Eine flache Linie ohne elektrische Aktivität, wie bei einer Asystolie",
      "C": "Breite Tachykardie mit tastbarem Puls, wie bei einer Kammertachykardie",
      "D": "Organisierte elektrische Aktivität im Monitor ohne tastbaren Puls"
    },
    "answer": "D",
    "explanation": "Bei PEA besteht eine elektrische Aktivität ohne mechanische Herzauswurfleistung. Ursachen sind meist reversibel: Hypovolämie, Tamponade, Spannungspneumothorax, Lungenembolie.",
    "id": 805
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Aussage zu Defibrillationsenergie bei biphasischen Geräten ist richtig?",
    "options": {
      "A": "Es werden 5 J pro Schock verwendet",
      "B": "Es werden mindestens 150 J verwendet, bei Hersteller-Angaben entsprechend",
      "C": "Es werden 1000 J gewählt, um Wiederholung zu vermeiden",
      "D": "Die Energie ist bedeutungslos, da alle Geräte gleich arbeiten und Kinder ausgenommen sind"
    },
    "answer": "B",
    "explanation": "Biphasische Defibrillatoren arbeiten ab 150 J, einige mit höherer Energie. Die Herstellerangabe ist maßgeblich.",
    "id": 806
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Aufgabe haben die Teamrollen beim strukturierten Reanimationsablauf?",
    "options": {
      "A": "Alle Mitglieder handeln unabhängig voneinander und ohne Rückmeldung",
      "B": "Der Teamleiter übernimmt zusätzlich sämtliche Kompressionen selbst",
      "C": "Ein Teamleiter koordiniert und delegiert",
      "D": "Die Rollen werden erst nach der Reanimation festgelegt und dokumentiert"
    },
    "answer": "C",
    "explanation": "Strukturierte Kommunikation mit Aufgabenverteilung und Closed-Loop-Kommunikation verbessert die Qualität der Reanimation.",
    "id": 807
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Aussage zur Defibrillation bei einem Patienten mit implantiertem ICD ist richtig?",
    "options": {
      "A": "Bei Patienten mit ICD ist eine Defibrillation verboten",
      "B": "Pads mit Abstand zum Aggregat kleben, Schock nicht verzögern",
      "C": "Die Elektroden werden direkt auf das Aggregat geklebt",
      "D": "Das Gerät wird per Magnet ausgeschaltet und erst später gewechselt"
    },
    "answer": "B",
    "explanation": "Der Schock darf nicht verzögert werden. Die Abstandsregel verhindert Schäden am Aggregat.",
    "id": 808
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Aussage zum frühen Beginn der Reanimation durch Laien in Deutschland ist richtig?",
    "options": {
      "A": "Laien dürfen nicht reanimieren, da ihnen die ärztliche Zulassung fehlt",
      "B": "Laien führen Beatmung ohne Kompression durch, weil das sicherer ist",
      "C": "Die Anleitung durch die Leitstelle erhöht die Laienreanimationsrate",
      "D": "Laien warten, bis der Notarzt eintrifft und die Verantwortung übernimmt"
    },
    "answer": "C",
    "explanation": "Anleitung durch die Leitstelle verkürzt die Zeit bis zur ersten Kompression. Laien sollen bei fehlender Atmung sofort drücken.",
    "id": 809
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Ein Patient im Kreislaufstillstand mit Verdacht auf Herzbeuteltamponade nach Thoraxtrauma. Welche Maßnahme ist vorrangig?",
    "options": {
      "A": "Gabe von Heparin zur Auflösung des Perikardergusses",
      "B": "Notfallthorakotomie oder Perikardpunktion durch erfahrene Ärzte",
      "C": "Beatmung mit hohen Drücken",
      "D": "Beobachtung ohne Intervention"
    },
    "answer": "B",
    "explanation": "Die Tamponade ist eine reversible Ursache. Die Entlastung des Herzbeutels stellt die Füllung wieder her.",
    "id": 810
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Medikamentengruppe ist bei einem Kreislaufstillstand durch Intoxikation mit trizyklischen Antidepressiva und breitem QRS eine gezielte Therapie?",
    "options": {
      "A": "Betablocker",
      "B": "Digitalis",
      "C": "Kalziumantagonisten",
      "D": "Natriumbikarbonat"
    },
    "answer": "D",
    "explanation": "Natriumbikarbonat verringert die Natriumkanalblockade und die Alkalisierung verbessert die Erregungsleitung. Die Toxine gehören zu den 4 T.",
    "id": 811
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welcher Zugangsweg ist bei Kindern im Kreislaufstillstand neben dem venösen Zugang gleichwertig empfohlen?",
    "options": {
      "A": "Subkutaner Zugang",
      "B": "Endotrachealer Zugang als erste Wahl",
      "C": "Orale Gabe",
      "D": "Intraossärer Zugang"
    },
    "answer": "D",
    "explanation": "Der intraossäre Zugang ist auch bei Kindern ein schneller Weg für Medikamente und Flüssigkeit.",
    "id": 812
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welcher EKG-Befund passt am besten zu Torsade-de-pointes-Tachykardie?",
    "options": {
      "A": "Polymorphe Kammertachykardie mit wechselnder QRS-Achse bei verlängerter QT-Zeit",
      "B": "Monomorphe breite Tachykardie bei normaler QT-Zeit und fixierter QRS-Achse nach altem Infarkt",
      "C": "Schmale Tachykardie mit Delta-Welle und kurzer PQ-Zeit bei Präexzitationssyndrom",
      "D": "Sinusbradykardie mit AV-Block III° und verbreitertem QRS-Komplex im Ersatzrhythmus"
    },
    "answer": "A",
    "explanation": "Torsade de pointes wird mit Magnesium 2 g intravenös behandelt. Auslöser sind QT-verlängernde Medikamente und Hypokaliämie.",
    "id": 813
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Maßnahme ist bei Torsade de pointes mit Puls als Erstmaßnahme angezeigt?",
    "options": {
      "A": "Amiodaron 300 mg, da es die QT-Zeit verlängert und dadurch hilft bei Torsade",
      "B": "Verapamil 5 mg zur Frequenzkontrolle bei breitem Komplex",
      "C": "Sotalol zur Rhythmusstabilisierung nach Elektrolytausgleich",
      "D": "Magnesium, da Amiodaron und Sotalol die QT-Zeit zusätzlich verlängern"
    },
    "answer": "D",
    "explanation": "Amiodaron und Sotalol verlängern die QT-Zeit und können die Torsade verstärken. Magnesium stabilisiert die Membran.",
    "id": 814
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Vorgehensweise gilt bei einem Neugeborenen, das nach der Geburt schlaff ist und keine Atmung zeigt?",
    "options": {
      "A": "Trocknen, wärmen, Atemweg freimachen und 5 Beatmungen mit Raumluft",
      "B": "Sofort Adrenalin 1 mg intravenös ohne Beatmung",
      "C": "Herzdruckmassage allein ohne vorherige Beatmung des Kindes",
      "D": "Abwarten bis zum ersten Schrei und weitere Beobachtung"
    },
    "answer": "A",
    "explanation": "Beim Neugeborenen steht die Beatmung im Vordergrund. Kompressionen folgen erst bei Frequenz unter 60 trotz Beatmung.",
    "id": 815
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Rolle hat der Begriff 'No-Flow-Zeit'?",
    "options": {
      "A": "Zeitraum der Postreanimationsphase auf der Intensivstation nach ROSC",
      "B": "Zeitspanne zwischen zwei Schockabgaben des Defibrillators",
      "C": "Dauer der Beatmung ohne zusätzliche Sauerstoffgabe im Rettungswagen",
      "D": "Zeit zwischen Stillstand und Beginn der Reanimation ohne jede Kompression"
    },
    "answer": "D",
    "explanation": "Eine kurze No-Flow-Zeit verbessert die Prognose deutlich, besonders durch sofortige Laienreanimation.",
    "id": 816
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welche Antwort beschreibt korrekt die Bedeutung der Kette der Rettung?",
    "options": {
      "A": "Früher Transport, späte Defibrillation und Verzicht auf Nachsorge",
      "B": "Früher Notruf, frühe Reanimation, frühe Defibrillation und strukturierte Nachsorge",
      "C": "Zuerst Angehörige informieren, danach Notruf und Basismaßnahmen",
      "D": "Späte Defibrillation zur Schonung des Herzmuskels bis zum Eintreffen der Klinik"
    },
    "answer": "B",
    "explanation": "Jedes Glied der Kette beeinflusst das Überleben. Die Verzögerung eines Gliedes verschlechtert die Prognose.",
    "id": 817
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Welches Medikament wird bei einer Anaphylaxie mit Bronchospasmus ergänzend zum Adrenalin inhalativ gegeben?",
    "options": {
      "A": "Ipratropiumbromid als alleiniges Mittel",
      "B": "Morphin",
      "C": "Furosemid",
      "D": "Salbutamol"
    },
    "answer": "D",
    "explanation": "Beta-2-Mimetika lindern den Bronchospasmus. Adrenalin bleibt die lebensrettende Basismaßnahme.",
    "id": 818
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Eine Rechnung: Bei einem Patienten mit 70 kg liegt die Atemfrequenz nach Intubation bei 10 pro Minute und das Atemzugvolumen bei 7 ml/kg. Wie hoch ist das Atemminutenvolumen?",
    "options": {
      "A": "4,9 Liter pro Minute",
      "B": "0,49 Liter pro Minute",
      "C": "49 Liter pro Minute",
      "D": "7 Liter pro Minute"
    },
    "answer": "A",
    "explanation": "70 kg mal 7 ml ergibt 490 ml. Mal 10 Atemzüge ergibt 4900 ml, also 4,9 Liter pro Minute.",
    "id": 819
  },
  {
    "domain": "sh_reanimation_notfall",
    "question": "Was bedeutet die Abkürzung ALS im Zusammenhang mit der Reanimation?",
    "options": {
      "A": "Alleinige Lagerung des Patienten in Seitenlage bis zum Eintreffen des Notarztes",
      "B": "Anamnese, Labor und Sonografie als Basisdiagnostik im Schockraum",
      "C": "Erweiterte lebensrettende Maßnahmen mit Defibrillation",
      "D": "Ambulante Leistung für Senioren im Rahmen der Notfallversorgung"
    },
    "answer": "C",
    "explanation": "ALS steht für Advanced Life Support. BLS bezeichnet die Basismaßnahmen ohne Hilfsmittel.",
    "id": 820
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein 78-jähriger Patient unter Phenprocoumon hat eine schwere gastrointestinale Blutung, INR 6,2. Was ist die richtige Akuttherapie?",
    "options": {
      "A": "Prothrombinkomplex-Konzentrat und Vitamin K intravenös",
      "B": "Frischplasma ohne Vitamin K, da es die Faktoren rasch ersetzt",
      "C": "Protamin intravenös nach Körpergewicht zur Antagonisierung",
      "D": "Idarucizumab intravenös als Einzeldosis zur Antagonisierung"
    },
    "answer": "A",
    "explanation": "Bei lebensbedrohlicher Blutung unter Vitamin-K-Antagonisten wirkt Prothrombinkomplex rasch, Vitamin K sichert die Wirkung nach einigen Stunden. Protamin antagonisiert Heparin, Idarucizumab nur Dabigatran.",
    "id": 821
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient unter Phenprocoumon hat bei Routinekontrolle einen INR von 7,8, keine Blutung. Was ist angemessen?",
    "options": {
      "A": "Sofortige Gabe von Prothrombinkomplex und Vitamin K intravenös mit stationärer Aufnahme zur Überwachung auf der Intensivstation",
      "B": "Phenprocoumon pausieren und niedrig dosiert Vitamin K oral erwägen, INR engmaschig kontrollieren",
      "C": "Unveränderte Weiterführung und Kontrolle in vier Wochen",
      "D": "Gabe von Protamin zur Normalisierung des INR"
    },
    "answer": "B",
    "explanation": "Ohne Blutung genügen Pause, Kontrollen und gegebenenfalls Vitamin K in kleiner Dosis oral. Prothrombinkomplex ist Blutungen vorbehalten, Protamin wirkt nicht bei Vitamin-K-Antagonisten.",
    "id": 822
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient mit Vorhofflimmern unter Dabigatran hat eine lebensbedrohliche Blutung. Welches spezifische Antidot steht zur Verfügung?",
    "options": {
      "A": "Andexanet",
      "B": "Idarucizumab",
      "C": "Flumazenil",
      "D": "Vitamin K1"
    },
    "answer": "B",
    "explanation": "Idarucizumab ist ein monoklonales Antikörperfragment, das Dabigatran bindet. Protamin wirkt gegen Heparin, Vitamin K gegen Vitamin-K-Antagonisten und Naloxon gegen Opioide.",
    "id": 823
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein 62-jähriger Patient bekommt unfraktioniertes Heparin 25.000 IE in 50 ml Spritze, Zielgabe 18 IE pro kg und Stunde. Er wiegt 80 kg. Welche Laufrate ist einzustellen?",
    "options": {
      "A": "Etwa 28,8 ml pro Stunde",
      "B": "Etwa 14,4 ml pro Stunde",
      "C": "Etwa 0,9 ml pro Stunde",
      "D": "Etwa 2,9 ml pro Stunde"
    },
    "answer": "D",
    "explanation": "Bedarf: 18 mal 80 gleich 1.440 IE pro Stunde. Konzentration: 25.000 IE in 50 ml gleich 500 IE pro ml. Rate: 1.440 geteilt durch 500, also 2,88 ml pro Stunde. Eine Verschiebung des Kommas führt zu einer Zehnerpotenz-Fehldosis.",
    "id": 824
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Wie viel Protamin neutralisiert nach üblicher Faustregel etwa 100 IE unfraktioniertes Heparin?",
    "options": {
      "A": "Etwa 10 mg Protamin",
      "B": "Etwa 0,1 mg Protamin",
      "C": "Etwa 1 mg Protamin",
      "D": "Etwa 100 mg Protamin"
    },
    "answer": "C",
    "explanation": "Etwa 1 mg Protamin hebt rund 100 IE Heparin auf, wobei die bereits abgebaute Menge berücksichtigt wird. Zu schnelle Gabe kann Hypotonie und Anaphylaxie auslösen.",
    "id": 825
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein 75-jähriger Mann wiegt 70 kg, Serumkreatinin 1,4 mg/dl. Wie hoch ist die Kreatinin-Clearance nach Cockcroft-Gault?",
    "options": {
      "A": "Etwa 65 ml/min",
      "B": "Etwa 25 ml/min",
      "C": "Etwa 90 ml/min",
      "D": "Etwa 45 ml/min"
    },
    "answer": "D",
    "explanation": "Formel: (140 minus Alter) mal Gewicht geteilt durch 72 mal Kreatinin. Hier 65 mal 70 gleich 4.550, geteilt durch 100,8 ergibt etwa 45 ml/min. Bei Frauen wird das Ergebnis mit 0,85 multipliziert.",
    "id": 826
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Eine 68-jährige Diabetikerin unter Metformin hat eine eGFR von 28 ml/min. Was ist zu tun?",
    "options": {
      "A": "Metformin absetzen und auf eine geeignete Alternative umstellen",
      "B": "Metformin in unveränderter Dosis weitergeben",
      "C": "Metformin bei Kontrastmittelgabe pausieren und sonst in unveränderter Dosis weiterführen",
      "D": "Metformin verdoppeln, um die Wirkung zu halten"
    },
    "answer": "A",
    "explanation": "Metformin ist bei einer eGFR unter 30 ml/min kontraindiziert, weil das Risiko einer Laktatazidose steigt. Zwischen 30 und 44 wird die Dosis reduziert.",
    "id": 827
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Welche Kombination ist als sogenannte Triple Whammy für ein akutes Nierenversagen besonders gefährlich?",
    "options": {
      "A": "Betablocker, Statin und Protonenpumpenhemmer",
      "B": "Digoxin, Spironolacton und Paracetamol",
      "C": "ACE-Hemmer, Diuretikum und nichtsteroidales Antirheumatikum",
      "D": "Metformin, ASS und Levothyroxin in Kombination mit einem Protonenpumpenhemmer"
    },
    "answer": "C",
    "explanation": "ACE-Hemmer oder Sartane weiten das Vas efferens, Diuretika senken das Volumen, NSAR verengen das Vas afferens. Zusammen bricht der Filtrationsdruck ein, vor allem bei Exsikkose.",
    "id": 828
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient unter Simvastatin 40 mg erhält wegen Pneumonie Clarithromycin. Welches Risiko besteht?",
    "options": {
      "A": "Wirkverlust des Statins durch Enzyminduktion",
      "B": "Myopathie bis zur Rhabdomyolyse durch erhöhte Statinspiegel",
      "C": "Hyperkaliämie durch verminderte renale Ausscheidung von Kalium und Herzrhythmusstörungen",
      "D": "Hypoglykämie durch Hemmung der Insulinfreisetzung"
    },
    "answer": "B",
    "explanation": "Clarithromycin hemmt CYP3A4 und erhöht die Simvastatinspiegel stark. Folge sind Muskelschmerzen, CK-Anstieg und Nierenschäden. Das Statin sollte pausiert oder ein anderes Antibiotikum gewählt werden.",
    "id": 829
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient unter Phenprocoumon erhält zusätzlich Amiodaron. Worauf ist zu achten?",
    "options": {
      "A": "Der INR fällt, die Phenprocoumon-Dosis muss meist erhöht werden",
      "B": "Der INR steigt, die Phenprocoumon-Dosis muss meist reduziert und engmaschig kontrolliert werden",
      "C": "Es gibt keine Wechselwirkung und keine Kontrollen sind nötig",
      "D": "Die Wirkung von Amiodaron geht verloren, sodass der Patient auf ein anderes Antiarrhythmikum umgestellt werden muss"
    },
    "answer": "B",
    "explanation": "Amiodaron hemmt den Abbau von Vitamin-K-Antagonisten über CYP2C9 und erhöht deren Wirkung. Der INR sollte in den ersten Wochen häufiger kontrolliert werden.",
    "id": 830
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein 80-jähriger Patient unter Digoxin und Furosemid hat Übelkeit, Gelbsehen und Bradykardie. Kalium 2,9 mmol/l. Was trifft zu?",
    "options": {
      "A": "Hyperkaliämie durch Furosemid mit Herzrhythmusstörungen; Gabe von Insulin und Glukose zur Kaliumsenkung",
      "B": "Sulfonylharnstoff-Überdosierung; Gabe von Glukose",
      "C": "Digitalisintoxikation, begünstigt durch Hypokaliämie; bei schwerem Verlauf Digitalis-Antitoxin",
      "D": "Betablocker-Überdosierung; Gabe von Glukagon"
    },
    "answer": "C",
    "explanation": "Hypokaliämie sensibilisiert für Digoxin, ebenso Niereninsuffizienz. Typisch sind Sehstörungen mit Gelbsehen, Übelkeit und Rhythmusstörungen. Bei lebensbedrohlicher Intoxikation wirkt Digitalis-Antitoxin.",
    "id": 831
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Warum ist die gleichzeitige Gabe von Sildenafil und Nitroglyzerin gefährlich?",
    "options": {
      "A": "Die Kombination fördert Blutungen aus der Magenschleimhaut",
      "B": "Beide senken den Blutdruck, die Kombination kann zu schwerer Hypotonie führen",
      "C": "Beide erhöhen die Herzfrequenz auf über 200/min",
      "D": "Nitroglyzerin hebt die Wirkung von Sildenafil auf und es kommt zur Impotenz"
    },
    "answer": "B",
    "explanation": "PDE-5-Hemmer verstärken die cGMP-vermittelte Gefäßerweiterung der Nitrate. Eine Kombination ist daher kontraindiziert, etwa auch bei akutem Koronarsyndrom nach Einnahme.",
    "id": 832
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient mit Niereninsuffizienz benötigt starke Opioidtherapie. Warum wird Morphin hier mit Vorsicht eingesetzt?",
    "options": {
      "A": "Morphin hemmt die renale Ausscheidung von Kalium und führt dadurch zu einer gefährlichen Hyperkaliämie",
      "B": "Morphin wird in der Niere zu inaktiven Stoffen abgebaut und wirkt nicht",
      "C": "Der aktive Metabolit Morphin-6-Glukuronid reichert sich an und kann Atemdepression auslösen",
      "D": "Morphin erhöht die Nierendurchblutung und führt zu Hyperfiltration"
    },
    "answer": "C",
    "explanation": "Bei eingeschränkter Nierenfunktion kumulieren die Glukuronide, insbesondere der aktive Metabolit. Hydromorphon oder Fentanyl sind besser steuerbar und werden bevorzugt.",
    "id": 833
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient mit Opioidüberdosierung hat Atemfrequenz 6/min und Miosis. Er erhält Naloxon. Was ist zu beachten?",
    "options": {
      "A": "Naloxon wirkt länger als die meisten Opioide, sodass nach einer Gabe keine weitere Überwachung nötig ist und der Patient entlassen werden kann",
      "B": "Naloxon verstärkt die Atemdepression bei hohen Dosen",
      "C": "Naloxon darf nicht intravenös gegeben werden",
      "D": "Die Wirkdauer von Naloxon ist kürzer als die des Opioids, daher sind Überwachung und ggf. Wiederholung nötig"
    },
    "answer": "D",
    "explanation": "Naloxon wirkt etwa 30 bis 90 Minuten, retardierte Opioide länger. Es wird titriert gegeben, um Entzugssymptome zu begrenzen, und der Patient bleibt beobachtet.",
    "id": 834
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Eine 65-jährige Patientin beginnt eine Dauertherapie mit Opioiden. Welche begleitende Maßnahme ist sinnvoll?",
    "options": {
      "A": "Gabe eines Laxans erst bei Auftreten eines Ileus, da eine Prophylaxe die Opioidwirkung abschwächt",
      "B": "Gabe von Benzodiazepinen zur Beruhigung des Darmes",
      "C": "Frühzeitige Gabe eines Laxans, da sich gegen Obstipation keine Toleranz entwickelt",
      "D": "Kein Laxans, weil Opioide die Darmmotilität steigern"
    },
    "answer": "C",
    "explanation": "Opioide verlangsamen die Darmpassage, und die Obstipation bildet sich nicht zurück wie Übelkeit oder Sedierung. Eine vorbeugende Laxanziengabe gehört deshalb zur Therapie.",
    "id": 835
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient erhält 90 mg Morphin oral pro Tag und soll auf intravenöse Gabe umgestellt werden. Bei einem Umrechnungsverhältnis von etwa 3 zu 1 beträgt die Tagesdosis?",
    "options": {
      "A": "Etwa 30 mg Morphin intravenös",
      "B": "Etwa 90 mg Morphin intravenös",
      "C": "Etwa 9 mg Morphin intravenös",
      "D": "Etwa 270 mg Morphin intravenös"
    },
    "answer": "A",
    "explanation": "Wegen des First-Pass-Effekts ist die orale Bioverfügbarkeit geringer, die orale Dosis liegt etwa dreimal so hoch wie die intravenöse. Also 90 geteilt durch 3 gleich 30 mg.",
    "id": 836
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Wie viele Teile hat das Betäubungsmittelrezept und wo verbleibt der letzte Teil?",
    "options": {
      "A": "Vier Teile; der vierte Teil verbleibt in der Apotheke",
      "B": "Zwei Teile; der zweite Teil verbleibt beim Patienten",
      "C": "Drei Teile; Teil III wird nach der Ausstellung an die zuständige Krankenkasse des Patienten gesendet",
      "D": "Drei Teile; Teil III verbleibt beim Arzt und wird drei Jahre aufbewahrt"
    },
    "answer": "D",
    "explanation": "Die Teile I und II gehen an die Apotheke, Teil III bleibt beim Arzt und ist drei Jahre gesichert aufzubewahren. Die Krankenkasse erhält die Teile über die Apotheke, nicht vom Arzt.",
    "id": 837
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Wie lange ist ein Betäubungsmittelrezept nach der Ausstellung gültig?",
    "options": {
      "A": "28 Tage ab dem Ausstellungsdatum",
      "B": "14 Tage ab dem Ausstellungsdatum",
      "C": "Drei Monate ab dem Ausstellungsdatum",
      "D": "Acht Tage ab dem Ausstellungsdatum"
    },
    "answer": "D",
    "explanation": "Betäubungsmittelverschreibungen sind acht Tage gültig, das Kassenrezept 28 Tage, das Privatrezept drei Monate. Wer abweichende Fristen verwechselt, löst Rezepte fehlerhaft aus.",
    "id": 838
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Eine Hausärztin benötigt Betäubungsmittel für den Notfallkoffer. Wie wird der Praxisbedarf beschafft?",
    "options": {
      "A": "Mit einem Privatrezept auf den Namen der Ärztin",
      "B": "Mit dem BtM-Anforderungsschein, der in der Praxis aufbewahrt wird",
      "C": "Mit einem normalen Kassenrezept auf den Namen eines Patienten, das in der Apotheke eingelöst wird",
      "D": "Mit einem Betäubungsmittelrezept auf den Namen eines Patienten"
    },
    "answer": "B",
    "explanation": "Betäubungsmittel für den Praxisbedarf werden mit dem Betäubungsmittel-Anforderungsschein bezogen. Das Rezept dient der Versorgung eines namentlich genannten Patienten, nicht dem Praxisbedarf.",
    "id": 839
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Wie lange ist ein reguläres Kassenrezept zulasten der GKV zur Einlösung gültig?",
    "options": {
      "A": "Ein Jahr ab Ausstellung",
      "B": "Drei Monate ab Ausstellung",
      "C": "Acht Tage ab Ausstellung",
      "D": "28 Tage ab Ausstellung"
    },
    "answer": "D",
    "explanation": "Das Kassenrezept gilt 28 Tage, Privatrezepte in der Regel drei Monate, Betäubungsmittelrezepte acht Tage und das T-Rezept sechs Tage. Die Frist ist wichtig für Entlassrezepte.",
    "id": 840
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Welche Voraussetzung gilt für einen Off-Label-Use eines Arzneimittels in der gesetzlichen Krankenversicherung?",
    "options": {
      "A": "Der Patient muss die Kosten selbst tragen",
      "B": "Der Einsatz ist verboten, solange keine Zulassung besteht",
      "C": "Schwere Erkrankung, keine zugelassene Alternative und begründete Aussicht auf Erfolg, mit Aufklärung des Patienten",
      "D": "Es genügt die Empfehlung eines Pharmaunternehmens oder der Kollegen, auch ohne Studienlage und ohne Aufklärung des Patienten"
    },
    "answer": "C",
    "explanation": "Off-Label-Use verlangt eine schwerwiegende Erkrankung, das Fehlen einer Alternative und eine begründete Erfolgsaussicht. Der Patient muss besonders über den fehlenden Zulassungsstatus aufgeklärt werden.",
    "id": 841
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Arzt beobachtet eine schwere, bisher nicht bekannte Nebenwirkung eines Arzneimittels. An wen soll sie nach der Berufsordnung gemeldet werden?",
    "options": {
      "A": "An die Arzneimittelkommission der deutschen Ärzteschaft",
      "B": "An die Krankenkasse des Patienten",
      "C": "An den Hersteller des Arzneimittels, ohne weitere Stelle",
      "D": "An das Finanzamt"
    },
    "answer": "A",
    "explanation": "Die Berufsordnung verpflichtet Ärzte, Nebenwirkungen der Arzneimittelkommission der deutschen Ärzteschaft mitzuteilen. Diese leitet sie an die Bundesoberbehörde weiter, die Hersteller werden zusätzlich informiert.",
    "id": 842
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Was ist ein Rote-Hand-Brief?",
    "options": {
      "A": "Eine Information des Herstellers an Ärzte über wichtige neue Arzneimittelrisiken",
      "B": "Eine Warnung der Polizei vor Medikamentenmissbrauch",
      "C": "Eine Zulassung für ein neues Arzneimittel durch den Arzt",
      "D": "Ein Rezept für besonders teure Medikamente, das von der Krankenkasse genehmigt werden muss"
    },
    "answer": "A",
    "explanation": "Rote-Hand-Briefe informieren Fachkreise über neue Sicherheitsinformationen, Rückrufe oder Einschränkungen. Sie sind kein Zulassungsdokument und kein Rezept.",
    "id": 843
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient mit Herzinsuffizienz soll von Enalapril auf Sacubitril mit Valsartan umgestellt werden. Was gilt?",
    "options": {
      "A": "Zwischen letzter ACE-Hemmer-Gabe und Beginn des ARNI müssen mindestens 36 Stunden liegen",
      "B": "Der ARNI wird am Tag nach dem ACE-Hemmer begonnen",
      "C": "Beide Medikamente werden in den ersten Wochen zur Sicherheit gemeinsam gegeben und danach getrennt",
      "D": "Ein Abstand ist bei Nierenversagen nötig"
    },
    "answer": "A",
    "explanation": "Die gleichzeitige Hemmung von Neprilysin und ACE erhöht das Risiko für ein Angioödem. Deshalb ist ein Abstand von 36 Stunden vorgeschrieben.",
    "id": 844
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Welche Nebenwirkung ist unter Amiodaron-Langzeittherapie typisch?",
    "options": {
      "A": "Gingivahyperplasie und Hirsutismus",
      "B": "Hörverlust, Nierenversagen und Muskelschwäche mit Schluckstörungen im Verlauf der Therapie",
      "C": "Schilddrüsenfunktionsstörung, Lungenfibrose und Hornhautablagerungen",
      "D": "Hypoglykämie und Gewichtsverlust"
    },
    "answer": "C",
    "explanation": "Amiodaron ist jodhaltig und lipophil. Es kann Hyper- oder Hypothyreose, Lungenfibrose, Lebertoxizität, Photosensibilität und Mikroablagerungen in der Kornea auslösen.",
    "id": 845
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient unter Atorvastatin klagt über Muskelschmerzen, die CK ist auf das Zehnfache der Norm erhöht. Was ist angezeigt?",
    "options": {
      "A": "Nichts unternehmen, da CK-Anstiege harmlos sind",
      "B": "Statin auf die doppelte Dosis erhöhen",
      "C": "Zusätzlich ein Fibrat geben, um die Fettwerte und damit die Muskelenzyme weiter zu senken",
      "D": "Statin absetzen, Nierenfunktion prüfen und Verlauf der CK kontrollieren"
    },
    "answer": "D",
    "explanation": "Ein CK-Anstieg über das Zehnfache mit Beschwerden spricht für eine Statin-Myopathie. Das Medikament wird abgesetzt, eine Rhabdomyolyse mit Nierenversagen ist auszuschließen.",
    "id": 846
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Warum sollte bei Clopidogrel-Therapie Pantoprazol statt Omeprazol eingesetzt werden?",
    "options": {
      "A": "Omeprazol hemmt CYP2C19 und kann die Aktivierung des Prodrugs Clopidogrel vermindern",
      "B": "Pantoprazol erhöht die Wirkung von Clopidogrel auf das Doppelte",
      "C": "Omeprazol bindet Clopidogrel im Magen und verhindert die Aufnahme",
      "D": "Omeprazol beschleunigt die Ausscheidung von Clopidogrel über die Niere und senkt dadurch den Wirkspiegel"
    },
    "answer": "A",
    "explanation": "Clopidogrel muss über CYP2C19 in der Leber aktiviert werden. Omeprazol und Esomeprazol hemmen dieses Enzym, Pantoprazol beeinflusst es kaum.",
    "id": 847
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Medikament hat eine Halbwertszeit von 6 Stunden und wird regelmäßig gegeben. Nach welcher Zeit ist etwa ein Steady State erreicht?",
    "options": {
      "A": "Nach etwa 60 Stunden",
      "B": "Nach etwa 30 Stunden",
      "C": "Nach etwa 6 Stunden",
      "D": "Nach etwa 12 Stunden"
    },
    "answer": "B",
    "explanation": "Ein Steady State wird nach etwa fünf Halbwertszeiten erreicht, hier also 5 mal 6 gleich 30 Stunden. Für die Abschätzung von Wirkung und Spiegeln ist diese Regel zentral.",
    "id": 848
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient hat nach Penicillingabe Nesselsucht, Lippenschwellung und Atemnot gezeigt. Was gilt für die weitere Antibiotikawahl?",
    "options": {
      "A": "Penicillin mit Antihistaminikum vorbehandeln und erneut geben",
      "B": "Cephalosporine der ersten Generation geben",
      "C": "Penicillin ohne Bedenken erneut geben",
      "D": "Betalaktame meiden und allergologische Abklärung veranlassen"
    },
    "answer": "D",
    "explanation": "Eine Soforttypreaktion macht eine neue Gabe gefährlich. Es werden Alternativen verwendet und die Allergie wird abgeklärt, auch weil viele angegebene Allergien nicht bestätigt werden.",
    "id": 849
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Eine schwangere Patientin mit Bluthochdruck nimmt Ramipril ein. Was ist zu tun?",
    "options": {
      "A": "Ramipril absetzen und auf ein in der Schwangerschaft geeignetes Mittel wie Methyldopa oder Labetalol wechseln",
      "B": "Auf einen Sartan wechseln, da dieser sicher ist",
      "C": "Ramipril in unveränderter Dosis weitergeben, da es bei Bluthochdruck in der Schwangerschaft als sicher und gut erprobt gilt",
      "D": "Dosis verdoppeln wegen höherem Blutvolumen"
    },
    "answer": "A",
    "explanation": "ACE-Hemmer und Sartane sind fetotoxisch, sie können Oligohydramnion und Nierenschäden verursachen. Alternativen sind Methyldopa, Labetalol und Nifedipin.",
    "id": 850
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient nimmt täglich ASS 100 mg zur Sekundärprävention und Ibuprofen gegen Rückenschmerzen. Welches Problem besteht?",
    "options": {
      "A": "Ibuprofen kann die thrombozytenhemmende Wirkung von ASS abschwächen",
      "B": "ASS hebt die schmerzlindernde Wirkung von Ibuprofen auf",
      "C": "Beide Medikamente neutralisieren sich in der Leber",
      "D": "Ibuprofen verstärkt die thrombozytenhemmende Wirkung von ASS auf das Doppelte der üblichen Wirkung"
    },
    "answer": "A",
    "explanation": "Ibuprofen konkurriert um die Bindungsstelle der Cyclooxygenase. Wird es vor ASS eingenommen, kann der Schutz verloren gehen. Ein anderes Analgetikum oder gestaffelte Einnahme ist sinnvoll.",
    "id": 851
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient mit Gelenkbeschwerden erhält langfristig ein NSAR und ist 72 Jahre alt, Ulkus in der Vorgeschichte. Welche Begleitmaßnahme ist sinnvoll?",
    "options": {
      "A": "Gabe eines Protonenpumpenhemmers zur Magenprotektion",
      "B": "Verzicht auf Begleitmedikation, da die Magenschleimhaut sich schützt",
      "C": "Kombination mit einem zweiten NSAR zur besseren Schmerzkontrolle",
      "D": "Gabe eines Antazidums bei Bedarf als ausreichender Schutz"
    },
    "answer": "A",
    "explanation": "Alter und Ulkusanamnese erhöhen das Risiko gastrointestinaler Blutungen. Protonenpumpenhemmer senken es. Die Kombination mehrerer NSAR erhöht das Risiko ohne zusätzlichen Nutzen.",
    "id": 852
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient nach Paracetamol-Intoxikation wird eingeliefert. Welches Antidot wird eingesetzt?",
    "options": {
      "A": "Naloxon",
      "B": "Atropinsulfat",
      "C": "N-Acetylcystein",
      "D": "Methylenblau"
    },
    "answer": "C",
    "explanation": "N-Acetylcystein füllt die Glutathionspeicher der Leber auf und bindet den toxischen Metaboliten NAPQI. Flumazenil wirkt gegen Benzodiazepine, Naloxon gegen Opioide, Atropin gegen Cholinesterasehemmer.",
    "id": 853
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient hat durch Metoprolol-Überdosierung Bradykardie und Hypotonie, Atropin hilft kaum. Was ist eine weitere Therapieoption?",
    "options": {
      "A": "Glukagon intravenös",
      "B": "Digoxin oral",
      "C": "Verapamil intravenös",
      "D": "Naloxon intravenös"
    },
    "answer": "A",
    "explanation": "Glukagon erhöht über einen Betarezeptor-unabhängigen Weg das zyklische AMP und steigert Frequenz und Kontraktilität. Verapamil würde die Bradykardie und Hypotonie weiter verstärken.",
    "id": 854
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Warum ist die Kombination von Verapamil und Metoprolol gefährlich?",
    "options": {
      "A": "Beide hemmen die Insulinausschüttung und führen dadurch zu schwerer Hyperglykämie mit Ketoazidose bei Diabetikern",
      "B": "Beide verlangsamen die AV-Überleitung, es können hochgradige Bradykardie und AV-Block auftreten",
      "C": "Beide senken den Blutdruck, steigern aber die Herzfrequenz deutlich",
      "D": "Beide steigern den Kaliumspiegel an"
    },
    "answer": "B",
    "explanation": "Verapamil und Betablocker wirken negativ chronotrop und dromotrop. Besonders bei Gabe von Verapamil intravenös unter Betablocker kann es zum Herzstillstand kommen.",
    "id": 855
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient unter Rivaroxaban nimmt Johanniskraut-Präparate ein. Was ist die Folge?",
    "options": {
      "A": "Es besteht keine Wechselwirkung",
      "B": "Rivaroxaban wird in der Niere nicht mehr ausgeschieden",
      "C": "Der Wirkspiegel steigt durch Enzymhemmung an, sodass das Blutungsrisiko deutlich zunimmt und die Dosis reduziert werden muss",
      "D": "Der Wirkspiegel sinkt durch Enzym- und Transporterinduktion, das Thromboserisiko steigt"
    },
    "answer": "D",
    "explanation": "Johanniskraut induziert CYP3A4 und P-Glykoprotein. Dadurch fallen die Spiegel von DOAK, Phenprocoumon, Digoxin und Ciclosporin. Die Kombination ist zu vermeiden.",
    "id": 856
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Eine Patientin unter Glibenclamid erhält wegen Harnwegsinfekt Cotrimoxazol. Welche Gefahr besteht?",
    "options": {
      "A": "Ketoazidose durch Hemmung der Glukoneogenese",
      "B": "Schwere Hypoglykämie durch verstärkte Wirkung des Sulfonylharnstoffs",
      "C": "Hyperglykämie durch Hemmung der Insulinsekretion und Verdrängung des Sulfonylharnstoffs aus dem Plasma",
      "D": "Lactatazidose durch Hemmung der Niere"
    },
    "answer": "B",
    "explanation": "Cotrimoxazol hemmt CYP2C9 und verdrängt Sulfonylharnstoffe aus der Eiweißbindung, daher verlängert und verstärkt sich deren blutzuckersenkende Wirkung.",
    "id": 857
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient unter Ramipril und Spironolacton erhält zusätzlich Trimethoprim. Welche Laborveränderung ist am wahrscheinlichsten?",
    "options": {
      "A": "Hypernatriämie",
      "B": "Hyperkaliämie",
      "C": "Hypokaliämie",
      "D": "Hypokalzämie"
    },
    "answer": "B",
    "explanation": "ACE-Hemmer, Spironolacton und Trimethoprim verringern jeweils die renale Kaliumausscheidung. Bei Niereninsuffizienz kann es zu gefährlicher Hyperkaliämie kommen.",
    "id": 858
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Warum wird bei Dauertherapie mit Nitraten ein nitratfreies Intervall empfohlen?",
    "options": {
      "A": "Um die Leber vor einer Überlastung durch den Abbau zu entlasten",
      "B": "Um die Nierenfunktion zu schonen und eine Retention zu vermeiden",
      "C": "Um einer Toleranzentwicklung mit Wirkverlust vorzubeugen",
      "D": "Um eine Hyperkaliämie durch Hemmung der Reninfreisetzung zu verhindern"
    },
    "answer": "C",
    "explanation": "Bei kontinuierlicher Nitratgabe lässt die Wirkung nach. Ein Intervall von acht bis zwölf Stunden, meist nachts, erhält die Wirksamkeit.",
    "id": 859
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein 82-jähriger Patient, 55 kg, Kreatinin 1,6 mg/dl, hat Vorhofflimmern. Welche Dosis Apixaban ist angezeigt?",
    "options": {
      "A": "10 mg zweimal täglich zur Anfangsbehandlung",
      "B": "2,5 mg zweimal täglich, da zwei der drei Reduktionskriterien erfüllt sind",
      "C": "2,5 mg einmal täglich bei Niereninsuffizienz",
      "D": "5 mg zweimal täglich, da lediglich ein Reduktionskriterium erfüllt ist und die Nierenfunktion nicht zählt"
    },
    "answer": "B",
    "explanation": "Die Dosis wird reduziert, wenn mindestens zwei von drei Kriterien vorliegen: Alter ab 80 Jahren, Gewicht bis 60 kg, Kreatinin ab 1,5 mg/dl. Hier sind alle drei erfüllt.",
    "id": 860
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient mit mechanischer Mitralklappe soll antikoaguliert werden. Welche Therapie ist angezeigt?",
    "options": {
      "A": "Apixaban 5 mg zweimal täglich als Standard",
      "B": "Vitamin-K-Antagonist mit Ziel-INR von etwa 3,0",
      "C": "ASS 100 mg täglich plus Clopidogrel",
      "D": "Rivaroxaban 20 mg einmal täglich zum Essen"
    },
    "answer": "B",
    "explanation": "Bei mechanischen Klappen sind DOAK kontraindiziert, da sie in Studien schlechter abschneiden. Für die Mitralposition liegt das Ziel bei einem INR um 3,0.",
    "id": 861
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient erhält Gentamicin wegen einer schweren Infektion. Welche Maßnahme dient der Sicherheit?",
    "options": {
      "A": "Kontrolle der Leberwerte als wichtigste Maßnahme",
      "B": "Gabe in möglichst niedriger Dosis und verzichtbarer Spiegelkontrolle",
      "C": "Kontrolle von Talspiegel und Nierenfunktion wegen Nephro- und Ototoxizität",
      "D": "Kombination mit Furosemid zur Verbesserung der Ausscheidung"
    },
    "answer": "C",
    "explanation": "Aminoglykoside schädigen Niere und Innenohr, die Schäden hängen von Spitzen und Talspiegeln ab. Furosemid erhöht das Risiko der Ototoxizität.",
    "id": 862
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Welche Aussage zur Medikationsplan-Verordnung nach SGB V trifft zu?",
    "options": {
      "A": "Anspruch besteht bei mindestens drei dauerhaft verordneten, systemisch wirkenden Arzneimitteln",
      "B": "Anspruch besteht bei einer einmaligen Verordnung",
      "C": "Der Plan wird von der Apotheke erstellt und muss vom Arzt noch unterschrieben und dem Patienten übergeben werden",
      "D": "Anspruch besteht erst ab zehn Medikamenten"
    },
    "answer": "A",
    "explanation": "Patienten mit mindestens drei dauerhaft verordneten systemisch wirkenden Arzneimitteln haben Anspruch auf einen bundeseinheitlichen Medikationsplan, der vom Arzt erstellt wird.",
    "id": 863
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Wann ist die Aufklärung über ein neu verordnetes risikoreiches Medikament wie Phenprocoumon zu erteilen?",
    "options": {
      "A": "Durch eine Pflegekraft ohne ärztliche Beteiligung",
      "B": "Nach Beginn der Therapie, sobald Nebenwirkungen auftreten",
      "C": "Schriftlich durch die Apotheke bei der Abgabe des Präparats ohne ärztliches Gespräch",
      "D": "Rechtzeitig vor Beginn, mündlich und verständlich durch den Behandelnden"
    },
    "answer": "D",
    "explanation": "Die Aufklärung erfolgt mündlich, rechtzeitig vor der Maßnahme und verständlich durch den Behandelnden, ergänzend können Unterlagen dienen. Eine Aufklärung erst nach Beginn ist unwirksam.",
    "id": 864
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient mit Herzinsuffizienz unter ACE-Hemmer entwickelt anhaltenden trockenen Husten ohne andere Ursache. Was ist sinnvoll?",
    "options": {
      "A": "Erhöhung der ACE-Hemmer-Dosis",
      "B": "Absetzen der gesamten Herzinsuffizienztherapie",
      "C": "Umstellung auf einen Angiotensin-Rezeptorblocker",
      "D": "Zusätzliche Gabe eines zweiten ACE-Hemmers"
    },
    "answer": "C",
    "explanation": "Der Husten entsteht durch Bradykinin-Akkumulation und ist ein Klasseneffekt. Sartane haben diesen Effekt kaum. Ein Angioödem wäre dagegen ein Anlass, ACE-Hemmer sofort zu beenden.",
    "id": 865
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient mit Niereninsuffizienz (Kreatinin-Clearance 25 ml/min) benötigt eine therapeutische Antikoagulation mit Enoxaparin. Was gilt?",
    "options": {
      "A": "Die Dosis bleibt unverändert, da Enoxaparin leberabhängig ausgeschieden wird",
      "B": "Die Dosis wird auf 2 mg/kg zweimal täglich erhöht",
      "C": "Die Dosis wird auf 1 mg/kg einmal täglich reduziert",
      "D": "Enoxaparin ist bei Niereninsuffizienz unwirksam"
    },
    "answer": "C",
    "explanation": "Enoxaparin wird überwiegend renal eliminiert und kumuliert bei einer Clearance unter 30 ml/min. Die Dosis wird gesenkt oder auf unfraktioniertes Heparin gewechselt.",
    "id": 866
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein 66-jähriger Patient mit Herzinsuffizienz erhält Furosemid und Spironolacton. Warum sind regelmäßige Laborkontrollen nötig?",
    "options": {
      "A": "Wegen Gefahr eines Anstiegs der Leukozyten",
      "B": "Wegen Gefahr einer Thrombozytose",
      "C": "Wegen Gefahr einer Hyperglykämie durch Furosemid und einer Hypoglykämie durch Spironolacton im Verlauf",
      "D": "Wegen Gefahr von Kaliumentgleisung und Nierenfunktionsverschlechterung"
    },
    "answer": "D",
    "explanation": "Furosemid senkt, Spironolacton erhöht das Kalium. Beide beeinflussen die Nierenfunktion. Kalium und Kreatinin müssen daher in den ersten Wochen und bei Änderungen kontrolliert werden.",
    "id": 867
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Welche Aussage über Grapefruitsaft und Arzneimittel trifft zu?",
    "options": {
      "A": "Er hemmt intestinales CYP3A4 und kann die Spiegel etwa von Simvastatin erhöhen",
      "B": "Er hat keinen Einfluss auf Wirkstoffe, die über CYP3A4 abgebaut werden",
      "C": "Er induziert CYP3A4 in der Leber und senkt dadurch die Spiegel von Simvastatin deutlich",
      "D": "Er hemmt die Aufnahme von Metformin im Darm"
    },
    "answer": "A",
    "explanation": "Inhaltsstoffe der Grapefruit hemmen den Abbau in der Darmwand. Das erhöht die Bioverfügbarkeit von Statinen, Calciumantagonisten und anderen CYP3A4-Substraten.",
    "id": 868
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Ein Patient unter Phenprocoumon mit INR-Zielbereich 2 bis 3 hat Vorhofflimmern und soll vor einem kleinen Eingriff mit niedrigem Blutungsrisiko behandelt werden. Was ist üblich?",
    "options": {
      "A": "Verdoppelung der Dosis am Vortag",
      "B": "Weiterführen unter engmaschiger Kontrolle, ohne Überbrückung mit Heparin",
      "C": "Absetzen mehrere Tage vor dem Eingriff und Überbrückung mit hochdosiertem Heparin in therapeutischer Dosis",
      "D": "Absetzen ohne Kontrolle für vier Wochen"
    },
    "answer": "B",
    "explanation": "Bei Eingriffen mit niedrigem Blutungsrisiko kann Phenprocoumon oft fortgeführt werden. Eine Heparinüberbrückung wird nur bei sehr hohem Thromboserisiko erwogen.",
    "id": 869
  },
  {
    "domain": "pharma_arzneimittel",
    "question": "Welche Eigenschaft kennzeichnet unfraktioniertes Heparin im Vergleich mit niedermolekularem Heparin?",
    "options": {
      "A": "Orale Gabe möglich und Wirkung über Faktor-Xa-Hemmung",
      "B": "Rein renale Elimination und höhere Gefahr der Kumulation",
      "C": "Längere Halbwertszeit, ohne Überwachung anwendbar und ohne Möglichkeit zur Antagonisierung durch Protamin",
      "D": "Kürzere Halbwertszeit, steuerbar über aPTT und mit Protamin gut antagonisierbar"
    },
    "answer": "D",
    "explanation": "UFH wird über Zellen und Niere eliminiert, die Wirkung lässt sich gut steuern, Protamin neutralisiert es. Niedermolekulare Heparine wirken länger und werden vor allem renal ausgeschieden.",
    "id": 870
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein 45-jähriger Mann hat seit Stunden kolikartige rechtsseitige Flankenschmerzen mit Mikrohämaturie. Welche Bildgebung ist als erste Untersuchung ohne Strahlenbelastung sinnvoll?",
    "options": {
      "A": "Szintigrafie der Nieren mit Technetium",
      "B": "Röntgen-Thorax im Stehen",
      "C": "Sonografie der Nieren und ableitenden Harnwege auf Harnstau",
      "D": "Native CT des Abdomens als obligate Erstuntersuchung"
    },
    "answer": "C",
    "explanation": "Die Sonografie weist einen Harnstau nach und belastet nicht mit Strahlen. Sie ist bei Kolik die übliche Erstdiagnostik. Eine Low-Dose-CT ist erst bei unklarem Befund oder Komplikationen gerechtfertigt.",
    "id": 871
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Wer darf nach dem Strahlenschutzrecht die rechtfertigende Indikation für eine Röntgenuntersuchung stellen?",
    "options": {
      "A": "Ein Arzt mit der erforderlichen Fachkunde im Strahlenschutz, im persönlichen Kontakt mit dem Patienten",
      "B": "Der Patient selbst durch Ausfüllen des Anmeldeformulars in der Röntgenabteilung vor der Aufnahme",
      "C": "Eine medizinische Fachangestellte nach telefonischer Rücksprache mit dem anfordernden Arzt und Dokumentation",
      "D": "Der Hausarzt ohne Fachkunde, wenn er den Patienten gut kennt und die Anforderung begründet"
    },
    "answer": "A",
    "explanation": "Die rechtfertigende Indikation wägt Nutzen und Strahlenrisiko ab und ist ärztliche Aufgabe. Sie setzt die Fachkunde im Strahlenschutz voraus und erfolgt im Regelfall im Kontakt mit dem Patienten. Delegation an nichtärztliches Personal ist unzulässig.",
    "id": 872
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welches Prinzip steht hinter dem Strahlenschutz in der Medizin?",
    "options": {
      "A": "Die Dosis so hoch wählen, dass keine Wiederholung nötig wird und die Bildqualität maximal ist",
      "B": "Die Untersuchung zur Qualitätskontrolle wiederholen und Ergebnisse vergleichen",
      "C": "Die Dosis nach dem Wunsch des Patienten festlegen und an der Bildqualität ausrichten",
      "D": "Die Dosis so gering halten, wie es mit dem diagnostischen Ziel vereinbar ist (ALARA)"
    },
    "answer": "D",
    "explanation": "ALARA bedeutet, die Strahlenexposition so niedrig wie vernünftigerweise erreichbar zu halten, ohne den diagnostischen Wert zu mindern. Hinzu kommen Rechtfertigung und Dosisgrenzwerte für Personal.",
    "id": 873
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Wie hoch ist der Grenzwert der effektiven Dosis für beruflich strahlenexponierte Personen pro Kalenderjahr?",
    "options": {
      "A": "1 mSv",
      "B": "6 mSv",
      "C": "50 mSv",
      "D": "20 mSv"
    },
    "answer": "D",
    "explanation": "Der Grenzwert der effektiven Dosis beträgt 20 mSv im Kalenderjahr. Für die Bevölkerung gilt 1 mSv, und 6 mSv markiert die Schwelle zur Kategorie A der beruflich exponierten Personen.",
    "id": 874
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Eine Assistenzärztin teilt mit, dass sie im zweiten Monat schwanger ist, und arbeitet im Herzkatheterlabor. Was gilt?",
    "options": {
      "A": "Es besteht ein Beschäftigungsverbot in Bereichen mit Strahlenexposition, sobald die Schwangerschaft bekannt ist",
      "B": "Die Schwangerschaft muss im Strahlenschutz nicht berücksichtigt werden, da die Schürze die Dosis ausreichend senkt",
      "C": "Der Arbeitsplatz muss so gestaltet sein, dass die Dosis des ungeborenen Kindes ab Mitteilung 1 mSv nicht überschreitet",
      "D": "Die Dosisgrenze für das Kind beträgt 20 mSv im Jahr, wie für die Mutter, daher keine Anpassung nötig"
    },
    "answer": "C",
    "explanation": "Nach Mitteilung der Schwangerschaft gilt für das Kind ein Grenzwert von 1 mSv für den Rest der Schwangerschaft. Der Arbeitgeber muss die Bedingungen entsprechend gestalten. Ein pauschales Verbot besteht nicht, die Betroffene kann aber freiwillig wechseln.",
    "id": 875
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Eine 29-Jährige mit Verdacht auf Lungenembolie ist in der 16. Schwangerschaftswoche. Wie wird die Indikation zur Bildgebung gesehen?",
    "options": {
      "A": "Bildgebung ist wegen der Strahlenexposition des Fötus in der Schwangerschaft kontraindiziert, Zuwarten bis zur Entbindung",
      "B": "Es wird abgewartet, bis die Schwangerschaft beendet ist, und bis dahin Heparin gegeben",
      "C": "Eine CT wird ohne Bleischürze und ohne Aufklärung der Patientin durchgeführt",
      "D": "Die Indikation wird bei vitaler Gefährdung gestellt, da der Nutzen das geringe fetale Risiko überwiegt"
    },
    "answer": "D",
    "explanation": "Eine Lungenembolie ist lebensbedrohlich. Die Dosis für das Kind bei Thorax-CT oder Szintigrafie ist gering. Nutzen und Risiko werden abgewogen, die Patientin wird aufgeklärt, und alternative Verfahren wie Sonografie der Beinvenen werden einbezogen.",
    "id": 876
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein Patient hat nach Sturz Verdacht auf Pneumothorax. Welche Aussage zur Röntgenuntersuchung trifft zu?",
    "options": {
      "A": "Die Sonografie kann Pleuragleiten nicht beurteilen und ist deshalb zum Nachweis nicht geeignet",
      "B": "Eine Röntgen-Thorax-Aufnahme zeigt die Pleuralinie und kann den Pneumothorax bestätigen",
      "C": "Der Pneumothorax ist bei Aufnahmen im Stehen nicht sichtbar, sondern erst in Seitenlage",
      "D": "Röntgen ist bei Pneumothorax entbehrlich, da erst die CT einen Nachweis erlaubt"
    },
    "answer": "B",
    "explanation": "Im Röntgenbild erkennt man die Visceralpleura als feine Linie mit fehlender Lungenzeichnung peripher. Auch die Sonografie ist hilfreich, da fehlendes Pleuragleiten für einen Pneumothorax spricht.",
    "id": 877
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein Patient hat Zeichen eines Spannungspneumothorax: Hypotonie, gestauten Halsvenen, einseitig aufgehobenes Atemgeräusch. Was ist richtig?",
    "options": {
      "A": "Zuerst Röntgen-Thorax und CT zur Sicherung, dann erst die Therapie",
      "B": "Sofortige Entlastung, ohne vorher Röntgenbilder abzuwarten",
      "C": "Zuerst ein MRT des Thorax zur Absicherung der Diagnose",
      "D": "Lungenfunktionsprüfung zur Beurteilung der Schwere vor der Therapie"
    },
    "answer": "B",
    "explanation": "Der Spannungspneumothorax ist eine klinische Diagnose. Wegen der Kreislaufgefährdung wird sofort entlastet, zum Beispiel durch Nadeldekompression und Thoraxdrainage. Bildgebung darf die Therapie nicht verzögern.",
    "id": 878
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Bei einem Patienten mit Verdacht auf Perforation eines Hohlorgans soll rasch ein Röntgenbild das Wichtigste zeigen. Welches Zeichen sucht man?",
    "options": {
      "A": "Kerley-B-Linien als Zeichen eines Lungenödems im Stehen",
      "B": "Ein verbreitertes Mediastinum im Liegen, Trachea verlagert",
      "C": "Eine Verdichtung des Mittellappens mit Bronchopneumogramm",
      "D": "Freie Luft unter dem Zwerchfell auf der Thoraxaufnahme im Stehen"
    },
    "answer": "D",
    "explanation": "Bei Perforation sammelt sich Luft im Stehen unter dem Zwerchfell. Das Zeichen kann sich auch in Linksseitenlage zeigen. Die CT ist empfindlicher, das Röntgenbild liefert aber rasch einen Hinweis.",
    "id": 879
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche Bildgebung ist bei Verdacht auf Subarachnoidalblutung innerhalb weniger Stunden nach Beginn zuerst angezeigt?",
    "options": {
      "A": "Röntgen-Schädel in zwei Ebenen",
      "B": "MRT mit Gadolinium als Erstuntersuchung",
      "C": "Sonografie des Schädels",
      "D": "Native Schädel-CT ohne Kontrastmittel"
    },
    "answer": "D",
    "explanation": "Die native CT ist rasch verfügbar und in den ersten Stunden sehr sensitiv für Blut im Subarachnoidalraum. Kontrastmittel ist dafür nicht nötig, das Röntgen des Schädels ist ohne Bedeutung.",
    "id": 880
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein 7-jähriges Kind hat rechtsseitige Unterbauchschmerzen und Verdacht auf Appendizitis. Welche Bildgebung wird zuerst empfohlen?",
    "options": {
      "A": "Abdomen-CT mit Kontrastmittel als Erstuntersuchung wegen hoher Sensitivität",
      "B": "PET-CT zur Darstellung der Entzündungsaktivität",
      "C": "Sonografie des Abdomens, da sie ohne Strahlenbelastung auskommt",
      "D": "Röntgen-Abdomen im Stehen und in Linksseitenlage"
    },
    "answer": "C",
    "explanation": "Bei Kindern wird wegen der höheren Strahlensensibilität zuerst Sonografie eingesetzt. Eine CT ist nur bei unklarem Befund nach Abwägung gerechtfertigt.",
    "id": 881
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein Patient nach Hochrasanztrauma ist kreislaufinstabil. Welche Untersuchung wird im Schockraum bereits während der Reanimationsphase eingesetzt, um freie Flüssigkeit zu finden?",
    "options": {
      "A": "MRT des Abdomens zur Darstellung der Organverletzungen",
      "B": "Fokussierte Sonografie (FAST) von Abdomen, Perikard und Thorax",
      "C": "Szintigrafie der Milz zum Nachweis einer Verletzung",
      "D": "Kontrastdarstellung des Magens zur Perforationssuche"
    },
    "answer": "B",
    "explanation": "FAST erkennt freie Flüssigkeit in Morison-Raum, Milzloge, Becken und Perikard schnell am Bett. Sie belastet den Patienten nicht und lässt sich parallel zur Reanimation durchführen. MRT ist bei Instabilität nicht geeignet.",
    "id": 882
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein stabiler polytraumatisierter Patient wird nach der Erstversorgung zur Bildgebung gebracht. Welche Untersuchung ist als Trauma-Bildgebung etabliert?",
    "options": {
      "A": "Ganzkörper-MRT ohne Kontrastmittel als Standard",
      "B": "Knochenszintigrafie am Folgetag zur Frakturdiagnostik",
      "C": "Ganzkörper-CT mit Kontrastmittel nach Standardprotokoll",
      "D": "Röntgenserie der Extremitäten und der Wirbelsäule"
    },
    "answer": "C",
    "explanation": "Die Ganzkörper-CT erkennt Blutungen, Frakturen und Organverletzungen schnell. Sie ist bei stabilen Polytraumapatienten üblich und rechtfertigt die Strahlendosis durch den klinischen Nutzen.",
    "id": 883
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Bei einem 60-Jährigen mit akutem Rückenschmerz und neu aufgetretenen Blasenentleerungsstörungen sowie Reithosenanästhesie besteht Verdacht auf Cauda-equina-Syndrom. Welche Bildgebung ist angezeigt?",
    "options": {
      "A": "Notfall-MRT der Lendenwirbelsäule",
      "B": "Röntgen der Lendenwirbelsäule im Stehen",
      "C": "Ultraschall des Rückens",
      "D": "Szintigrafie des Skeletts im Verlauf"
    },
    "answer": "A",
    "explanation": "Das MRT stellt Nervenwurzeln und Bandscheibenvorfälle am besten dar. Das Cauda-equina-Syndrom ist ein neurochirurgischer Notfall. Röntgen und Sonografie erkennen die Kompression nicht.",
    "id": 884
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche Kontraindikation gilt für eine MRT-Untersuchung?",
    "options": {
      "A": "Eine arterielle Hypertonie unter Therapie mit Betablockern",
      "B": "Ein Zustand nach Appendektomie vor mehreren Jahren ohne Komplikationen",
      "C": "Ein Gelenkersatz aus Titan in der Hüfte, da Titan stark magnetisch ist",
      "D": "Nicht MRT-taugliche Herzschrittmacher oder metallische Fremdkörper im Auge"
    },
    "answer": "D",
    "explanation": "Magnetfeld und Hochfrequenz können Schrittmacher stören und Metall im Auge verlagern. Viele Implantate aus Titan sind unproblematisch. Bei MRT-tauglichen Schrittmachern gelten besondere Auflagen.",
    "id": 885
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche Vorsichtsmaßnahme gilt vor einer CT mit jodhaltigem Kontrastmittel bei einem 70-Jährigen mit eGFR von 35 ml/min?",
    "options": {
      "A": "Zusätzliche Gabe von nichtsteroidalen Antirheumatika zur Schmerzvorbeugung",
      "B": "Gabe von Kontrastmittel ohne Prüfung der Nierenfunktion, da der Wert bekannt ist",
      "C": "Hydratation, Abwägung der Indikation und Nierenwerte nach der Untersuchung kontrollieren",
      "D": "Flüssigkeitsrestriktion am Untersuchungstag, um die Niere zu entlasten"
    },
    "answer": "C",
    "explanation": "Bei eingeschränkter Nierenfunktion droht eine kontrastmittelinduzierte Nephropathie. Man gleicht das Volumen aus, meidet Nephrotoxika wie NSAR und kontrolliert das Kreatinin.",
    "id": 886
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Eine Patientin mit unbehandelter Hyperthyreose (TSH supprimiert) soll eine Kontrast-CT erhalten. Was ist zu beachten?",
    "options": {
      "A": "Das Jod des Kontrastmittels kann eine thyreotoxische Krise auslösen, die Indikation ist streng zu prüfen",
      "B": "Jod senkt die Schilddrüsenhormone und ist bei Hyperthyreose zur Vorbereitung zu empfehlen",
      "C": "Die Hyperthyreose hat keine Bedeutung für jodhaltige Kontrastmittel, da die Schilddrüse ohnehin blockiert und geschützt ist",
      "D": "Die Untersuchung ist mit Gadolinium zulässig, da jodhaltige Kontrastmittel nicht erlaubt sind"
    },
    "answer": "A",
    "explanation": "Bei manifester Hyperthyreose kann die Jodlast eine thyreotoxische Krise auslösen. Man verschiebt die Untersuchung, behandelt zuvor oder wählt ein anderes Verfahren. Gadolinium löst das Problem nicht für die CT.",
    "id": 887
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Nach Kontrastmittelgabe entwickelt ein Patient Urtikaria, Atemnot und Blutdruckabfall. Was ist die erste Maßnahme?",
    "options": {
      "A": "Weitere Gabe des Kontrastmittels, um die Untersuchung zu beenden",
      "B": "Kontrastmittelgabe stoppen und Adrenalin intramuskulär geben",
      "C": "Kalte Wickel anlegen und abwarten",
      "D": "Antihistaminikum oral geben und beobachten"
    },
    "answer": "B",
    "explanation": "Das Bild entspricht einer anaphylaktischen Reaktion. Man beendet die Zufuhr, gibt Adrenalin intramuskulär, sichert Atemwege und Kreislauf und gibt Volumen. Antihistaminika sind nur ergänzend wirksam.",
    "id": 888
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Bei welcher Patientengruppe besteht nach linearem gadoliniumhaltigem Kontrastmittel das Risiko einer nephrogenen systemischen Fibrose?",
    "options": {
      "A": "Bei Patienten mit stark eingeschränkter Nierenfunktion unter 30 ml/min",
      "B": "Bei jungen Patienten mit bekannter Kontrastmittelallergie",
      "C": "Bei Patienten mit Asthma bronchiale und häufigen Exazerbationen",
      "D": "Bei Patienten mit Hypothyreose unter Levothyroxin-Therapie"
    },
    "answer": "A",
    "explanation": "Die nephrogene systemische Fibrose tritt bei stark eingeschränkter Nierenfunktion nach bestimmten Gadolinium-Präparaten auf. Heute werden bei niedriger eGFR makrozyklische, stabile Präparate bevorzugt.",
    "id": 889
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche effektive Dosis bringt eine Röntgenaufnahme des Thorax in zwei Ebenen im Vergleich zu einer CT-Thorax ungefähr mit?",
    "options": {
      "A": "Etwa 0,1 mSv gegenüber mehreren mSv bei der CT",
      "B": "Beide liegen bei etwa 10 mSv",
      "C": "Etwa 20 mSv gegenüber 0,1 mSv bei der CT",
      "D": "Etwa 50 mSv gegenüber 10 mSv bei der CT"
    },
    "answer": "A",
    "explanation": "Das Röntgen-Thorax belastet mit etwa 0,1 mSv, eine Thorax-CT mit einigen mSv, also dem Vielfachen. Deshalb muss die CT besonders gerechtfertigt sein.",
    "id": 890
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche Strahlenbelastung entspricht in Deutschland ungefähr der mittleren jährlichen natürlichen Strahlenexposition?",
    "options": {
      "A": "Etwa 0,01 mSv pro Jahr",
      "B": "Etwa 100 mSv pro Jahr",
      "C": "Etwa 2 bis 3 mSv pro Jahr",
      "D": "Etwa 20 mSv pro Jahr"
    },
    "answer": "C",
    "explanation": "Die natürliche Strahlung, vor allem durch Radon, kosmische und terrestrische Strahlung, liegt in Deutschland im Mittel bei etwa 2 bis 3 mSv jährlich. Das hilft, die Dosis medizinischer Untersuchungen einzuordnen.",
    "id": 891
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Was bedeutet der Abstand im Strahlenschutz für das Personal?",
    "options": {
      "A": "Die Dosis bleibt gleich, weil Photonen nicht abgeschwächt werden",
      "B": "Die Dosis nimmt mit dem Quadrat der Entfernung zur Strahlenquelle ab",
      "C": "Die Dosis nimmt linear mit der Entfernung zu, da Streuung steigt",
      "D": "Die Dosis halbiert sich bei doppeltem Abstand, linear fallend"
    },
    "answer": "B",
    "explanation": "Nach dem Abstandsquadratgesetz sinkt die Dosisleistung mit dem Quadrat der Entfernung. Bei doppeltem Abstand beträgt sie ein Viertel. Zeit, Abstand, Abschirmung sind die Grundpfeiler.",
    "id": 892
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche Schutzmaßnahmen sind im Röntgenraum für das Personal vorgesehen?",
    "options": {
      "A": "Handschuhe aus Latex und eine Schutzbrille als Strahlenschutz",
      "B": "Ein chirurgischer Mundschutz als Hauptmaßnahme gegen Streustrahlung",
      "C": "Keine Maßnahmen, da Streustrahlung bei Aufnahmen unbedeutend ist",
      "D": "Bleischürze, Schilddrüsenschutz, Dosimeter und möglichst großer Abstand"
    },
    "answer": "D",
    "explanation": "Streustrahlung belastet das Personal. Bleischürze, Schilddrüsenschutz und Dosimeter, ergänzt durch Abstand und Abschirmung, senken die Dosis. Ein Mundschutz ist kein Strahlenschutz.",
    "id": 893
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Wie lange ist die Fachkunde im Strahlenschutz laut Strahlenschutzrecht gültig, bevor sie aktualisiert werden muss?",
    "options": {
      "A": "Zehn Jahre ohne weitere Nachweise, danach erlischt die Berechtigung",
      "B": "Fünf Jahre, danach ist ein Aktualisierungskurs nachzuweisen",
      "C": "Sie bleibt ohne zeitliche Begrenzung gültig, sobald die Prüfung bestanden wurde",
      "D": "Ein Jahr, danach ist eine erneute Prüfung bei der Behörde nötig"
    },
    "answer": "B",
    "explanation": "Die Fachkunde muss in Abständen von höchstens fünf Jahren durch einen anerkannten Kurs oder andere Fortbildung aktualisiert werden. Andernfalls erlischt die Berechtigung.",
    "id": 894
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein Hausarzt erwägt eine Röntgenaufnahme der Lendenwirbelsäule bei unkompliziertem Kreuzschmerz seit zwei Tagen ohne Warnzeichen. Wie ist das zu bewerten?",
    "options": {
      "A": "Die rechtfertigende Indikation fehlt in der Regel, da keine Warnzeichen vorliegen",
      "B": "Eine CT der gesamten Wirbelsäule ist die bessere Alternative",
      "C": "Eine Szintigrafie schließt Frakturen und Entzündungen aus",
      "D": "Die Röntgenuntersuchung ist notwendig, um mögliche Ursachen auszuschließen"
    },
    "answer": "A",
    "explanation": "Unspezifischer Kreuzschmerz ohne Red Flags rechtfertigt keine Strahlen. Bildgebung ist angezeigt bei Trauma, Fieber, neurologischen Ausfällen oder Tumorverdacht. Strahlenschutzrechtlich zählt die Abwägung.",
    "id": 895
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein Patient mit Verdacht auf Lungenembolie hat eine eGFR von 25 ml/min und Kontrastmittelallergie. Welche Alternative zur CT-Angiografie kommt in Betracht?",
    "options": {
      "A": "Ventilations-Perfusions-Szintigrafie",
      "B": "Röntgen des Abdomens im Stehen",
      "C": "Röntgen-Thorax als beweisende Untersuchung",
      "D": "Native Sonografie des Abdomens"
    },
    "answer": "A",
    "explanation": "Die Szintigrafie benötigt kein jodhaltiges Kontrastmittel und ist bei Kontraindikationen eine Alternative. Ein Röntgen-Thorax kann eine Lungenembolie nicht beweisen oder ausschließen.",
    "id": 896
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welches Verfahren eignet sich zur Beurteilung von Weichteilen wie Menisken und Kreuzbändern am besten?",
    "options": {
      "A": "MRT des Kniegelenks",
      "B": "Sonografie der Lunge",
      "C": "Konventionelles Röntgen des Knies",
      "D": "Computertomografie des Kopfes"
    },
    "answer": "A",
    "explanation": "Das MRT stellt Weichteile, Knorpel und Bänder mit hohem Kontrast dar und ist für Meniskus- und Kreuzbandverletzungen die Methode der Wahl. Das Röntgenbild zeigt vor allem Knochen.",
    "id": 897
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein Patient hat akut Fieber, Husten und atemabhängigen Schmerz. Die Röntgenaufnahme zeigt eine segmentale Verdichtung mit Aerobronchogramm. Was bedeutet dieser Befund?",
    "options": {
      "A": "Die Verdichtung passt zu einem Pneumonie-Infiltrat mit luftgefüllten Bronchien im Infiltrat",
      "B": "Es handelt sich um ein kardiales Lungenödem mit Kerley-Linien und beidseitigen perihilären Verdichtungen",
      "C": "Der Befund beweist einen Pneumothorax mit sichtbarer Pleuralinie und Lungenkollaps",
      "D": "Es liegt eine Aortendissektion mit Mediastinalverbreiterung und Pleuraerguss vor"
    },
    "answer": "A",
    "explanation": "Ein Aerobronchogramm entsteht, wenn luftgefüllte Bronchien in verdichtetem Lungengewebe sichtbar werden. Es spricht für ein alveoläres Infiltrat, etwa bei Pneumonie.",
    "id": 898
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein Patient mit akuter Luftnot hat im Röntgen-Thorax beidseitige perihiläre schmetterlingsförmige Verschattungen, Kerley-B-Linien und kleine Pleuraergüsse. Welche Diagnose liegt nahe?",
    "options": {
      "A": "Lungenembolie mit Hampton-Buckel und Pleuraerguss",
      "B": "Kardiales Lungenödem bei akuter Linksherzinsuffizienz",
      "C": "Spannungspneumothorax mit Mediastinalverlagerung",
      "D": "Lobärpneumonie mit Pleuraerguss rechts"
    },
    "answer": "B",
    "explanation": "Perihiläre Verschattung, Kerley-B-Linien und Ergüsse sind typisch für ein kardiales Lungenödem. Beim Pneumothorax fehlt die Lungenzeichnung, die Lobärpneumonie ist einseitig und segmentbezogen.",
    "id": 899
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche Bildgebung wird bei Verdacht auf Aortendissektion bei stabilem Patienten bevorzugt?",
    "options": {
      "A": "Ruhe-EKG",
      "B": "CT-Angiografie der Aorta",
      "C": "Nativ-Sonografie der Leber",
      "D": "Röntgen-Thorax als beweisende Methode"
    },
    "answer": "B",
    "explanation": "Die CT-Angiografie stellt die Dissektionsmembran und das wahre sowie falsche Lumen dar. Bei instabilen Patienten kommt die transösophageale Echokardiografie infrage. Röntgen und EKG schließen die Diagnose nicht aus.",
    "id": 900
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein stabiler Patient hat einen schweren Schädel-Hirn-Unfall mit Bewusstseinstrübung. Welche Reihenfolge ist bei der Bildgebung sinnvoll?",
    "options": {
      "A": "Szintigrafie des Gehirns zur Beurteilung der Hirndurchblutung und Herdsuche",
      "B": "MRT des Gehirns vor Sicherung der Atemwege wegen besserer Weichteildarstellung",
      "C": "Native Schädel-CT und Beurteilung der HWS, nachdem die Vitalfunktionen gesichert sind",
      "D": "Röntgen des Schädels in zwei Ebenen als ausreichende Diagnostik"
    },
    "answer": "C",
    "explanation": "Zuerst werden Atemweg, Atmung und Kreislauf gesichert. Dann erfolgt rasch eine native Schädel-CT, die Blutungen und Frakturen zeigt. Eine HWS-Verletzung ist mitzubeurteilen.",
    "id": 901
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein Mensch erhält durch seine Tätigkeit am C-Bogen eine erhöhte Dosis an der Augenlinse. Welcher Grenzwert gilt für die Organdosis der Augenlinse beruflich Exponierter?",
    "options": {
      "A": "500 mSv im Kalenderjahr",
      "B": "1 mSv im Kalenderjahr",
      "C": "20 mSv im Kalenderjahr",
      "D": "150 mSv im Kalenderjahr"
    },
    "answer": "C",
    "explanation": "Für die Augenlinse gilt seit der Absenkung ein Grenzwert von 20 mSv pro Jahr. Früher lag er bei 150 mSv. Strahlenschutzbrillen und Abstand senken die Dosis.",
    "id": 902
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche Aussage zu einer Röntgenuntersuchung bei einer Frau im gebärfähigen Alter trifft zu?",
    "options": {
      "A": "Bei Schwangerschaftsverdacht wird eine MRT der Gebärmutter verlangt, bevor weitere Aufnahmen erfolgen",
      "B": "Vor Untersuchungen im Beckenbereich wird nach einer möglichen Schwangerschaft gefragt und diese dokumentiert",
      "C": "Eine Befragung ist unnötig, da Röntgen im Beckenbereich keinen Einfluss auf eine Schwangerschaft hat",
      "D": "Ein Schwangerschaftstest wird ohne Einwilligung der Patientin bei Aufnahmen im Becken durchgeführt"
    },
    "answer": "B",
    "explanation": "Vor Untersuchungen mit Strahlung im Beckenbereich wird die Möglichkeit einer Schwangerschaft erfragt. Bei Unsicherheit wird die Indikation neu bewertet oder eine strahlenfreie Methode gewählt.",
    "id": 903
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein Patient mit Verdacht auf akute Cholezystitis (Murphy-Zeichen positiv, Fieber, Oberbauchschmerz) soll abgeklärt werden. Welches Verfahren ist zuerst indiziert?",
    "options": {
      "A": "Sonografie des rechten Oberbauchs",
      "B": "PET-CT des Abdomens zur Entzündungsdiagnostik",
      "C": "Kontrastmittel-MRT des kleinen Beckens",
      "D": "Röntgen-Abdomen im Liegen zur Steinsuche"
    },
    "answer": "A",
    "explanation": "Die Sonografie zeigt Gallensteine, Wandverdickung und Flüssigkeit um die Gallenblase. Sie ist schnell, strahlenfrei und für die Cholezystitis Methode der ersten Wahl.",
    "id": 904
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Auf einer Thoraxaufnahme eines Patienten nach Verkehrsunfall zeigt sich ein verbreitertes Mediastinum. Welche Verletzung muss ausgeschlossen werden?",
    "options": {
      "A": "Retrosternale Struma mit Trachealverlagerung",
      "B": "Hiatushernie mit Luft-Flüssigkeits-Spiegel",
      "C": "Rippenserienfraktur mit Hautemphysem",
      "D": "Aortenruptur oder Verletzung der thorakalen Aorta"
    },
    "answer": "D",
    "explanation": "Ein verbreitertes Mediastinum nach Dezelerationstrauma weist auf eine Blutung bei Aortenverletzung hin. Es folgt eine CT-Angiografie des Thorax.",
    "id": 905
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein Arzt hat eine Notfall-CT für einen bewusstlosen Patienten angeordnet. Wie ist das Einwilligungsproblem rechtlich zu beurteilen?",
    "options": {
      "A": "Die Angehörigen müssen auch bei Lebensgefahr unterschreiben, sonst ist die Maßnahme unzulässig",
      "B": "Die Einwilligung ist unnötig, weil Bildgebung kein Eingriff in die körperliche Integrität ist und keine Risiken birgt",
      "C": "Die mutmaßliche Einwilligung gilt, wenn die Maßnahme dringend ist und der Patient nicht entscheiden kann",
      "D": "Ohne schriftliche Einwilligung ist eine Untersuchung als Körperverletzung strafbar, auch im Notfall"
    },
    "answer": "C",
    "explanation": "Bei einwilligungsunfähigen Patienten in einer Notlage gilt die mutmaßliche Einwilligung. Eine Verzögerung zugunsten formaler Unterschriften würde das Leben gefährden. Die Aufklärung wird nachgeholt, sobald möglich.",
    "id": 906
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche Information gehört auf die Anforderung einer Röntgen- oder CT-Untersuchung, damit der Radiologe die rechtfertigende Indikation prüfen kann?",
    "options": {
      "A": "Die Wunschmethode des Patienten ohne weitere medizinische Begründung der Anforderung",
      "B": "Die Station und die Telefonnummer des Hausarztes sowie die Versichertennummer der Patientin und das Datum",
      "C": "Name, Geburtsdatum und Anschrift des Patienten sowie das gewünschte Datum der Untersuchung",
      "D": "Klinische Fragestellung, relevante Vorbefunde, mögliche Schwangerschaft und Kontrastmittelrisiken"
    },
    "answer": "D",
    "explanation": "Eine präzise Fragestellung und relevante Informationen erlauben die Wahl des optimalen Verfahrens. Fehlende Angaben, etwa zur Nierenfunktion oder Schwangerschaft, können Risiken bedeuten.",
    "id": 907
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein Radiologe weist in der Befundung auf eine Zufallsbefund-Raumforderung (Inzidentalom) der Nebenniere hin. Was ist ärztlich zu beachten?",
    "options": {
      "A": "Der Befund wird nicht mitgeteilt, damit der Patient nicht beunruhigt wird und keine Angst entwickelt",
      "B": "Der Befund wird nicht beachtet, da er nicht angefordert war und nicht zur Fragestellung gehört",
      "C": "Der Befund ist abzuklären, etwa hormonell und nach Bildgebungsmerkmalen, und mit dem Patienten zu besprechen",
      "D": "Eine Operation wird bei einem Inzidentalom unabhängig von Größe und Hormonstatus empfohlen"
    },
    "answer": "C",
    "explanation": "Zufallsbefunde müssen dokumentiert und mit dem Patienten besprochen werden. Die Abklärung erfolgt nach Größe, Dichte und Hormonaktivität. Eine pauschale Operation ist nicht angezeigt.",
    "id": 908
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Welche Aussage zur Sonografie ist richtig?",
    "options": {
      "A": "Sie erfordert jodhaltiges Kontrastmittel zur Darstellung der Gefäße und Organe, daher Nierenwerte vorab",
      "B": "Sie arbeitet mit Ultraschallwellen und belastet den Patienten nicht mit ionisierender Strahlung",
      "C": "Sie darf bei Schwangeren nicht eingesetzt werden, weil Ultraschallwellen das Kind schädigen können",
      "D": "Sie erzeugt Bilder mittels Röntgenstrahlen niedriger Dosis und ist daher strahlungsarm"
    },
    "answer": "B",
    "explanation": "Die Sonografie nutzt Schallwellen und ist ohne Strahlenbelastung wiederholbar. Sie ist bei Schwangeren üblich. Kontrastmittel sind optional.",
    "id": 909
  },
  {
    "domain": "bildgebung_strahlenschutz",
    "question": "Ein 68-Jähriger mit Verdacht auf Gallengangsstein hat gestörte Leberwerte (Cholestase). Welche Untersuchung stellt die Gallenwege ohne Strahlen und ohne Eingriff dar?",
    "options": {
      "A": "Röntgen-Thorax im Stehen",
      "B": "ERCP als diagnostische Erstmaßnahme bei jedem Verdacht",
      "C": "Skelettszintigrafie",
      "D": "MRCP, die magnetresonanztomografische Darstellung der Gallenwege"
    },
    "answer": "D",
    "explanation": "Die MRCP bildet Gallengänge und Pankreasgang nicht invasiv ab. Die ERCP wird bei nachgewiesener Obstruktion therapeutisch eingesetzt, da sie Risiken wie Pankreatitis birgt.",
    "id": 910
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Eine ausländische Ärztin besteht die Kenntnisprüfung und möchte in Baden-Württemberg als Ärztin arbeiten. Welche Berechtigung erhält sie damit nach Erfüllung der übrigen Voraussetzungen?",
    "answer": "A",
    "explanation": "Die Approbation ist die staatliche Zulassung zur Ausübung des Arztberufs und nach der Bundesärzteordnung unbefristet. Die Berufserlaubnis ist dagegen befristet und widerruflich, die Kassenzulassung ein eigenes Verfahren.",
    "options": {
      "A": "Die Approbation, unbefristet und nicht an eine Stelle gebunden",
      "B": "Eine Zulassung als Vertragsärztin im Rahmen der Kassenärztlichen Vereinigung",
      "C": "Eine befristete Berufserlaubnis, die auf den bisherigen Arbeitgeber beschränkt bleibt",
      "D": "Die Fachkunde im Strahlenschutz als Ersatz der Approbation"
    },
    "id": 911
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Worin unterscheidet sich die Berufserlaubnis von der Approbation?",
    "answer": "B",
    "explanation": "Die Berufserlaubnis nach der Bundesärzteordnung ist zeitlich begrenzt und kann widerrufen werden; sie dient der Berufsausübung in einem begrenzten Rahmen, bis die Approbation vorliegt.",
    "options": {
      "A": "Sie ersetzt die Kenntnisprüfung bei gleichwertiger Ausbildung",
      "B": "Sie ist befristet und widerruflich und gilt für die ärztliche Tätigkeit im festgelegten Rahmen",
      "C": "Sie gilt unbefristet und berechtigt zur selbstständigen Niederlassung als Fachärztin",
      "D": "Sie wird nach bestandener Fachsprachenprüfung zur Approbation"
    },
    "id": 912
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Welche Behörde prüft in Baden-Württemberg die Unterlagen für das Approbationsverfahren und meldet die Antragstellenden zur Kenntnisprüfung an?",
    "answer": "B",
    "explanation": "Das Regierungspräsidium Stuttgart ist die zuständige Stelle für akademische Heilberufe, prüft die Unterlagen und meldet zur Prüfung an. Die Prüfung selbst führt seit 1. Februar 2025 die Landesärztekammer durch.",
    "options": {
      "A": "Die Kassenärztliche Vereinigung Baden-Württemberg",
      "B": "Das Regierungspräsidium Stuttgart",
      "C": "Das Bundesministerium für Gesundheit in Berlin",
      "D": "Das Landratsamt am Wohnort der Antragsstellerin"
    },
    "id": 913
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Seit wann führt die Landesärztekammer Baden-Württemberg die Kenntnisprüfung durch?",
    "answer": "D",
    "explanation": "Nach den Angaben des Regierungspräsidiums Stuttgart ist die Landesärztekammer seit dem 1. Februar 2025 für die Durchführung zuständig.",
    "options": {
      "A": "Seit dem 1. Januar 2015",
      "B": "Seit dem 1. Januar 2030",
      "C": "Seit dem 1. Oktober 2018 durch Beschluss des Landtags",
      "D": "Seit dem 1. Februar 2025"
    },
    "id": 914
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Welche Aussage zum Ablauf der Kenntnisprüfung in Baden-Württemberg trifft zu?",
    "answer": "C",
    "explanation": "Die Prüfung wird vor einer staatlichen Kommission abgelegt, umfasst Patientenvorstellung, praktische Aufgaben und fallbezogene Fragen und ist insgesamt zweimal wiederholbar.",
    "options": {
      "A": "Sie besteht aus einem Telefoninterview und kann nicht wiederholt werden",
      "B": "Sie ist eine schriftliche Multiple-Choice-Prüfung über drei Tage mit unbegrenzter Zahl von Wiederholungen",
      "C": "Sie ist mündlich und praktisch, deutschsprachig, dauert einen Tag und kann zweimal wiederholt werden",
      "D": "Sie wird in englischer Sprache abgenommen und ist einmal wiederholbar"
    },
    "id": 915
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Eine Antragstellerin hat sich für die Kenntnisprüfung entschieden. Nach vier Wochen möchte sie stattdessen das Gutachten nutzen. Was gilt?",
    "answer": "D",
    "explanation": "Wer sich für Kenntnisprüfung oder Gutachten entscheidet, ist an die Wahl gebunden, wenn die Frist von vier Wochen verstrichen ist.",
    "options": {
      "A": "Ein Wechsel ist jederzeit bis zum Prüfungstag möglich",
      "B": "Das Regierungspräsidium entscheidet über den Wechsel per Losverfahren",
      "C": "Ein Wechsel ist möglich, wenn die Gebühr erneut gezahlt und ein Antrag gestellt wird",
      "D": "Die Wahl ist nach Ablauf der Frist verbindlich, ein Wechsel ist nicht mehr möglich"
    },
    "id": 916
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Mit welchem Vorlauf wird zur Kenntnisprüfung spätestens geladen?",
    "answer": "A",
    "explanation": "Laut Regierungspräsidium Stuttgart erfolgt die Ladung spätestens fünf Kalendertage vor dem Termin; eine Verschiebung ist nicht möglich.",
    "options": {
      "A": "Spätestens fünf Kalendertage vorher",
      "B": "Mindestens sechs Monate vorher",
      "C": "Mindestens 30 Tage vorher per Einschreiben",
      "D": "Spätestens am Prüfungstag per Telefon"
    },
    "id": 917
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Eine Kandidatin erkrankt am Morgen der Kenntnisprüfung. Was muss sie tun?",
    "answer": "C",
    "explanation": "Bei Krankheit ist ein Attest erforderlich, aus dem die Diagnose und die Auswirkung auf die Prüfungsfähigkeit hervorgehen, damit der Termin nicht als nicht bestanden gewertet wird.",
    "options": {
      "A": "Die Prüfung ohne Nachweis auf einen anderen Tag verschieben",
      "B": "Zum Termin erscheinen und die Erkrankung nachträglich mündlich erwähnen, ohne Attest",
      "C": "Sofort ein ärztliches Attest mit Diagnose und Prüfungsfähigkeit vorlegen",
      "D": "Eine formlose Nachricht an den Prüfer schicken"
    },
    "id": 918
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Ein Arzt hat eine Patientin behandelt, die zwei Jahre später verstirbt. Wie lange besteht die ärztliche Schweigepflicht?",
    "answer": "B",
    "explanation": "Die Schweigepflicht nach Paragraf 203 des Strafgesetzbuchs gilt über den Tod hinaus. Der Arzt darf Informationen nur offenbaren, wenn eine Einwilligung, der mutmaßliche Wille oder eine gesetzliche Grundlage vorliegt.",
    "options": {
      "A": "Sie endet nach fünf Jahren",
      "B": "Sie besteht auch nach dem Tod des Patienten fort",
      "C": "Sie endet mit Ende des Arbeitsverhältnisses des Arztes",
      "D": "Sie endet mit dem Tod des Patienten"
    },
    "id": 919
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Ein Ehemann ruft in der Praxis an und fragt nach den Laborwerten seiner erwachsenen Ehefrau. Wie ist zu verfahren?",
    "answer": "B",
    "explanation": "Auch gegenüber Angehörigen gilt die Schweigepflicht; nötig ist die ausdrückliche oder mutmaßliche Einwilligung der Patientin.",
    "options": {
      "A": "Auskunft erteilen, da Ehepartner ein Recht auf Information haben",
      "B": "Ohne Einwilligung der Patientin keine Auskunft erteilen",
      "C": "Auskunft erteilen, wenn er seinen Ausweis nennt",
      "D": "Auskunft erteilen, solange der Befund unauffällig ist"
    },
    "id": 920
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "In welchem Fall darf ein Arzt ausnahmsweise die Schweigepflicht brechen?",
    "answer": "C",
    "explanation": "Der rechtfertigende Notstand nach Paragraf 34 des Strafgesetzbuchs oder gesetzliche Meldepflichten können eine Offenbarung erlauben. Neugier oder das Interesse Dritter genügen nicht.",
    "options": {
      "A": "Wenn der Arzt die Praxis aufgibt und Akten weitergeben möchte",
      "B": "Wenn ein Kollege aus fachlichem Interesse nach dem Fall des Patienten fragt und Hilfe anbietet",
      "C": "Bei rechtfertigendem Notstand, wenn ein anderer sonst schwer gefährdet wäre und kein milderes Mittel besteht",
      "D": "Wenn der Arbeitgeber des Patienten die Diagnose wissen will"
    },
    "id": 921
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Welche Anforderungen stellt das Bürgerliche Gesetzbuch an die Aufklärung vor einem Eingriff?",
    "answer": "B",
    "explanation": "Paragraf 630e BGB verlangt eine mündliche, verständliche Aufklärung rechtzeitig vor dem Eingriff, ergänzend können Unterlagen in Textform übergeben werden.",
    "options": {
      "A": "Sie ist bei Operationen erforderlich, nicht bei Medikamenten",
      "B": "Sie muss mündlich, rechtzeitig und verständlich vor dem Eingriff erfolgen",
      "C": "Sie kann unmittelbar vor der Narkoseeinleitung erfolgen",
      "D": "Sie darf schriftlich per Formular ohne Gespräch erfolgen, wenn der Patient unterschreibt"
    },
    "id": 922
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Ein Patient lehnt eine empfohlene Bluttransfusion trotz Aufklärung ab. Er ist einwilligungsfähig. Was gilt?",
    "answer": "C",
    "explanation": "Jede Behandlung bedarf der Einwilligung des einwilligungsfähigen Patienten. Eine Behandlung gegen den Willen wäre eine Körperverletzung.",
    "options": {
      "A": "Der Arzt darf gegen den Willen transfundieren, wenn es medizinisch sinnvoll ist",
      "B": "Der Arzt muss die Polizei zur Durchsetzung holen",
      "C": "Der Wille des Patienten ist zu respektieren, die Ablehnung wird dokumentiert",
      "D": "Der Arzt entscheidet, weil Ärzte besser informiert sind"
    },
    "id": 923
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Ein bewusstloser Patient wird mit akuter Blutung eingeliefert, eine Einwilligung ist nicht einholbar. Worauf stützt sich die Behandlung?",
    "answer": "D",
    "explanation": "Wenn eine Einwilligung nicht rechtzeitig eingeholt werden kann und die Maßnahme unaufschiebbar ist, gilt die mutmaßliche Einwilligung nach Paragraf 630d BGB.",
    "options": {
      "A": "Auf den Wunsch der nächsten anwesenden Person ohne Vollmacht",
      "B": "Auf die ausdrückliche Einwilligung des behandelnden Arztes nach eigener Einschätzung",
      "C": "Auf die Zustimmung der Krankenkasse nach telefonischer Nachfrage",
      "D": "Auf die mutmaßliche Einwilligung, beurteilt nach Interesse und Willen des Patienten"
    },
    "id": 924
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Wie lange sind Patientenakten nach Abschluss der Behandlung nach dem Bürgerlichen Gesetzbuch üblicherweise aufzubewahren?",
    "answer": "C",
    "explanation": "Paragraf 630f BGB verlangt die Aufbewahrung für zehn Jahre nach Abschluss der Behandlung, soweit nicht andere Vorschriften längere Fristen vorsehen.",
    "options": {
      "A": "Ein Jahr",
      "B": "Dreißig Tage",
      "C": "Zehn Jahre",
      "D": "Fünf Jahre bei Privatpatienten"
    },
    "id": 925
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Ein Patient bittet um Einsicht in seine Behandlungsakte. Was gilt?",
    "answer": "A",
    "explanation": "Paragraf 630g BGB gibt Patienten ein Recht auf Einsicht in die vollständige Patientenakte; Kopien können gegen Kostenerstattung verlangt werden.",
    "options": {
      "A": "Unverzüglich Einsicht gewähren, wenn keine erheblichen therapeutischen Gründe entgegenstehen",
      "B": "Die Einsicht ist für Privatpatienten möglich",
      "C": "Einsicht wird erst nach fünf Jahren gewährt",
      "D": "Einsicht gibt es erst mit richterlichem Beschluss oder nach einer Anfrage der Staatsanwaltschaft"
    },
    "id": 926
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Welche Pflicht hat ein Arzt, der einen eigenen Behandlungsfehler bemerkt?",
    "answer": "D",
    "explanation": "Nach Paragraf 630c BGB besteht eine Informationspflicht über erkennbare Behandlungsfehler, wobei die Information in einem Strafverfahren nicht ohne Zustimmung verwendet werden darf.",
    "options": {
      "A": "Er darf den Fehler verschweigen, solange der Patient nicht ausdrücklich danach fragt und keine Gefahr besteht",
      "B": "Er darf die Akte nachträglich ändern, um einen Schaden zu vermeiden",
      "C": "Er muss den Fehler zuerst dem Arbeitgeber melden und den Patienten später informieren",
      "D": "Er muss den Patienten auf Nachfrage oder zur Abwehr von Gefahren über den Fehler informieren"
    },
    "id": 927
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Wann kommt es nach dem Bürgerlichen Gesetzbuch zur Beweislastumkehr zulasten des Behandelnden?",
    "answer": "D",
    "explanation": "Paragraf 630h BGB regelt die Beweislast. Bei grobem Behandlungsfehler wird vermutet, dass der Fehler ursächlich für den Schaden war.",
    "options": {
      "A": "Wenn der Arzt in Teilzeit angestellt ist",
      "B": "Wenn der Patient die Behandlung abgebrochen hat",
      "C": "Bei Komplikationen, auch wenn der Arzt nach dem Facharztstandard vorgegangen ist",
      "D": "Bei einem groben Behandlungsfehler, der geeignet ist, den Schaden herbeizuführen"
    },
    "id": 928
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Was ist eine ärztliche Leichenschau?",
    "answer": "B",
    "explanation": "Nach den Bestattungsvorschriften ist die Leichenschau unverzüglich und sorgfältig durchzuführen; dazu gehört die vollständige Untersuchung der entkleideten Leiche.",
    "options": {
      "A": "Die Obduktion durch einen Pathologen mit Gewebeuntersuchung",
      "B": "Die sorgfältige Untersuchung der entkleideten Leiche zur Feststellung von Tod, Todeszeit und Todesursache",
      "C": "Eine kurze Sichtung bekleideter Verstorbener zur Ausstellung eines Totenscheins nach Aktenlage",
      "D": "Die Identifizierung der Leiche durch Angehörige in der Leichenhalle"
    },
    "id": 929
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Welche sind sichere Todeszeichen?",
    "answer": "D",
    "explanation": "Sichere Todeszeichen sind Totenflecke, Totenstarre, Fäulnis und nicht mit dem Leben vereinbare Verletzungen. Fehlender Puls oder Atmung sind unsichere Zeichen.",
    "options": {
      "A": "Fehlender Lidschlussreflex und Tachypnoe",
      "B": "Bewusstlosigkeit, fehlender Puls und fehlende Atmung vor Beginn der Reanimation",
      "C": "Pupillenerweiterung, Blässe, kalte Haut und fehlende Reaktion auf Schmerzreize",
      "D": "Totenflecke, Totenstarre, Fäulnis und mit dem Leben nicht vereinbare Verletzungen"
    },
    "id": 930
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Nach wie vielen Minuten sind Totenflecke nach dem Tod meist erstmals sichtbar?",
    "answer": "C",
    "explanation": "Totenflecke entstehen durch das Absinken des Blutes und sind frühestens nach 20 bis 30 Minuten erkennbar; sie sind anfangs wegdrückbar und umlagerbar.",
    "options": {
      "A": "Nach etwa 48 bis 72 Stunden",
      "B": "Nach etwa 14 Tagen",
      "C": "Nach etwa 20 bis 30 Minuten",
      "D": "Nach etwa 5 Sekunden"
    },
    "id": 931
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Ein Arzt findet bei der Leichenschau einen Strangulationsabdruck am Hals. Welche Todesart bescheinigt er?",
    "answer": "A",
    "explanation": "Bei Anhaltspunkten für einen nicht natürlichen Tod darf kein Totenschein als natürlich ausgestellt werden; die Polizei wird unverzüglich benachrichtigt.",
    "options": {
      "A": "Nicht natürlicher Tod, die Polizei wird verständigt",
      "B": "Natürlicher Tod, wenn die Familie zustimmt",
      "C": "Natürlicher Tod mit Herzstillstand, die Bescheinigung wird wie üblich ausgestellt",
      "D": "Ungeklärte Todesart ohne weitere Maßnahmen"
    },
    "id": 932
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Ein 84-jähriger Heimbewohner mit bekannter Herzinsuffizienz wird tot im Bett gefunden, Hausarzt bestätigt keine Auffälligkeiten. Welche Todesart wird bescheinigt?",
    "answer": "A",
    "explanation": "Bei bekannter Vorerkrankung und ohne Anhaltspunkte für Fremdeinwirkung kann ein natürlicher Tod bescheinigt werden. Bleiben Zweifel, wird die Todesart als ungeklärt bezeichnet.",
    "options": {
      "A": "Natürlicher Tod, wenn kein Anhalt für äußere Einwirkung besteht",
      "B": "Ungeklärter Tod, da kein Zeuge bei dem Todesfall anwesend war und keine Obduktion vorliegt",
      "C": "Keine Bescheinigung, bis die Staatsanwaltschaft ausdrücklich zustimmt",
      "D": "Nicht natürlicher Tod, weil der Verstorbene hochbetagt war"
    },
    "id": 933
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Wer muss die Todesbescheinigung (Leichenschauschein) in Baden-Württemberg ausstellen?",
    "answer": "A",
    "explanation": "Die Bescheinigung wird vom Arzt nach der Leichenschau ausgestellt. Der vertrauliche Teil dient der Todesursache und wird ans Gesundheitsamt gegeben.",
    "options": {
      "A": "Ein approbierter Arzt, der die Leichenschau durchführt",
      "B": "Ein Angehöriger mit schriftlichem Antrag",
      "C": "Die Polizei nach Auswertung der Spuren am Fundort und im Umfeld",
      "D": "Ein Bestatter nach Begutachtung"
    },
    "id": 934
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Welches Gesetz regelt in Baden-Württemberg die Aufgaben der Landesärztekammer und die Berufspflichten der Kammermitglieder auf Landesebene?",
    "answer": "C",
    "explanation": "Das Heilberufe-Kammergesetz regelt Organisation und Aufgaben der Kammern; die Berufsordnung der Landesärztekammer konkretisiert die Berufspflichten.",
    "options": {
      "A": "Das Infektionsschutzgesetz des Bundes mit den Meldepflichten",
      "B": "Das Sozialgesetzbuch Fünftes Buch zur gesetzlichen Krankenversicherung",
      "C": "Das Heilberufe-Kammergesetz des Landes Baden-Württemberg",
      "D": "Das Betäubungsmittelgesetz des Bundes"
    },
    "id": 935
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Wozu dient die Berufsordnung der Landesärztekammer Baden-Württemberg?",
    "answer": "D",
    "explanation": "Die Berufsordnung wird von der Kammer als Satzung erlassen und bindet alle Kammerangehörigen. Zulassung und Vergütung folgen anderen Regeln.",
    "options": {
      "A": "Sie regelt die Vergütung der Ärzte nach der Gebührenordnung und die Abrechnung mit Kassen",
      "B": "Sie bestimmt die Studieninhalte der Medizin",
      "C": "Sie legt die Zulassung zur Kassenärztlichen Versorgung fest",
      "D": "Sie konkretisiert die ärztlichen Berufspflichten wie Schweigepflicht und Dokumentation"
    },
    "id": 936
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Muss ein approbierter Arzt in Baden-Württemberg Mitglied der Landesärztekammer sein?",
    "answer": "A",
    "explanation": "Ärzte, die ihren Beruf im Kammerbezirk ausüben, sind Pflichtmitglieder der Landesärztekammer; dazu gehören auch Pflichten zur Fortbildung.",
    "options": {
      "A": "Ja, wer als Arzt im Land berufstätig ist, gehört der Kammer an",
      "B": "Wenn er eine eigene Praxis im Land eröffnet",
      "C": "Nein, die Mitgliedschaft ist freiwillig und für Fachärzte gedacht",
      "D": "Wenn er den Facharzttitel erworben hat"
    },
    "id": 937
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Eine Fachsprachenprüfung ist für ausländische Ärzte vorgesehen. Was wird dort geprüft?",
    "answer": "B",
    "explanation": "Die Fachsprachenprüfung stellt fest, ob die Sprachkompetenz für die Berufsausübung reicht, und ist von der Kenntnisprüfung getrennt.",
    "options": {
      "A": "Die praktischen Operationstechniken am Modell",
      "B": "Die medizinische Fachsprache in Gespräch, Arztbrief und Fachgespräch auf dem Niveau C1",
      "C": "Die Facharztkenntnisse in schriftlicher Form in einer Multiple-Choice-Klausur über mehrere Stunden",
      "D": "Der allgemeine Wortschatz auf dem Niveau A1"
    },
    "id": 938
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Ein Arzt untersucht einen 15-jährigen Jungen mit Verdacht auf eine Hodentorsion. Die Eltern sind nicht erreichbar. Wie ist die Einwilligung zu bewerten?",
    "answer": "D",
    "explanation": "Bei Minderjährigen kommt es auf die Einsichts- und Urteilsfähigkeit an. Bei einer Notfallindikation darf die Behandlung auf mutmaßliche Einwilligung gestützt werden.",
    "options": {
      "A": "Der Arzt entscheidet nach eigener Einschätzung, ohne den Jungen zu fragen",
      "B": "Die Einwilligung des Jugendlichen hat rechtlich kein Gewicht",
      "C": "Es darf nicht behandelt werden, bis ein Elternteil zugestimmt hat, auch bei drohendem Organverlust",
      "D": "Bei dringender Behandlung gilt die mutmaßliche Einwilligung, die Einsichtsfähigkeit des Jungen zählt"
    },
    "id": 939
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Welche Voraussetzung muss eine Patientenverfügung erfüllen, um bindend zu sein?",
    "answer": "A",
    "explanation": "Nach dem Betreuungsrecht (Paragraf 1827 BGB) ist die schriftliche Patientenverfügung bindend, wenn sie auf die konkrete Situation zutrifft. Eine notarielle Form oder regelmäßige Erneuerung ist nicht vorgeschrieben.",
    "options": {
      "A": "Sie muss schriftlich vorliegen, von einem einwilligungsfähigen Volljährigen stammen und zur Situation passen",
      "B": "Sie gilt, wenn ein Gericht sie vorab bestätigt hat",
      "C": "Sie kann mündlich gegenüber einem Nachbarn erklärt werden",
      "D": "Sie muss notariell beglaubigt sein und regelmäßig mit Unterschrift neu bestätigt werden"
    },
    "id": 940
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Wie unterscheidet sich eine Vorsorgevollmacht von einer Patientenverfügung?",
    "answer": "A",
    "explanation": "Mit der Vorsorgevollmacht bevollmächtigt man eine Person, bei Einwilligungsunfähigkeit zu handeln. Die Patientenverfügung dokumentiert den Willen zu bestimmten Maßnahmen.",
    "options": {
      "A": "Die Vollmacht bestimmt eine Vertrauensperson, die Verfügung legt Behandlungswünsche fest",
      "B": "Beide Dokumente sind inhaltlich identisch und austauschbar",
      "C": "Die Vollmacht ist für Minderjährige gedacht, die Verfügung für Erwachsene",
      "D": "Die Vollmacht regelt die Organspende, die Verfügung dagegen den Ablauf der Erbfolge im Todesfall"
    },
    "id": 941
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Welche Meldung ist bei Verdacht auf eine Erkrankung an Masern nach dem Infektionsschutzgesetz erforderlich?",
    "answer": "A",
    "explanation": "Masern gehören zu den namentlich meldepflichtigen Krankheiten bereits bei Verdacht, Erkrankung und Tod. Die Meldung erfolgt spätestens innerhalb von 24 Stunden an das zuständige Gesundheitsamt.",
    "options": {
      "A": "Namentliche Meldung an das Gesundheitsamt innerhalb von 24 Stunden",
      "B": "Anonyme Meldung an das Gesundheitsamt innerhalb von drei Wochen nach Diagnose",
      "C": "Meldung an das Finanzamt",
      "D": "Keine Meldung im ambulanten Setting"
    },
    "id": 942
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Wer ist nach dem Infektionsschutzgesetz zur Meldung einer meldepflichtigen Krankheit verpflichtet?",
    "answer": "C",
    "explanation": "Der behandelnde Arzt meldet Krankheitsverdacht, Erkrankung oder Tod; Labore melden den Erregernachweis. Beide Meldewege ergänzen sich.",
    "options": {
      "A": "Der Hausmeister des Krankenhauses",
      "B": "Der Patient selbst über ein Internetformular der Behörde, der Arzt wird informiert",
      "C": "Der feststellende Arzt und bei Labornachweisen auch das Labor",
      "D": "Der Apotheker bei der Einlösung des Rezepts"
    },
    "id": 943
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Ein Arzt wird von einem Anwalt telefonisch nach Befunden eines Patienten gefragt. Wie ist zu handeln?",
    "answer": "A",
    "explanation": "Die Schweigepflicht gilt gegenüber Dritten, auch gegenüber Rechtsanwälten, wenn keine Einwilligung vorliegt. Eine Entbindung durch den Patienten ist nötig.",
    "options": {
      "A": "Ohne Schweigepflichtentbindung durch die Patientin keine Auskunft erteilen",
      "B": "Auskunft erteilen, wenn der Anrufer seinen Ausweis nennt und die Ehe bestätigt",
      "C": "Auskunft erteilen, solange der Befund unauffällig ist",
      "D": "Auskunft erteilen, da Ehepartner ein Recht auf Information haben"
    },
    "id": 944
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Welche Pflicht trifft den Arzt nach Paragraf 323c des Strafgesetzbuchs?",
    "answer": "B",
    "explanation": "Die Pflicht zur Hilfeleistung gilt für jedermann, ist aber bei Ärzten wegen der Sachkunde besonders relevant. Zumutbarkeit ist Grenze der Pflicht.",
    "options": {
      "A": "Patienten auch in der Freizeit kostenfrei zu behandeln, wenn sie darum bitten",
      "B": "Bei Unglücksfällen oder gemeiner Gefahr Hilfe zu leisten, soweit erforderlich und zumutbar",
      "C": "Notfälle in der Praxis außerhalb der Sprechzeiten zu übernehmen",
      "D": "Behandlungen erst nach Zustimmung der Landesärztekammer zu beginnen"
    },
    "id": 945
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Ein Arzt operiert einen Patienten, obwohl dieser nicht eingewilligt hat. Welche rechtliche Einordnung ist möglich?",
    "answer": "D",
    "explanation": "Ärztliche Eingriffe erfüllen den Tatbestand der Körperverletzung und sind nur durch wirksame Einwilligung gerechtfertigt.",
    "options": {
      "A": "Zulässige Heilbehandlung, da der Eingriff medizinisch indiziert und fachgerecht war",
      "B": "Eine Berufspflichtverletzung ohne strafrechtliche Relevanz",
      "C": "Ordnungswidrigkeit mit Bußgeld",
      "D": "Körperverletzung nach dem Strafgesetzbuch, auch bei fachgerechtem Vorgehen"
    },
    "id": 946
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Wer führt in Baden-Württemberg die Kenntnisprüfung durch und wer prüft die Unterlagen? Welche Zuordnung stimmt?",
    "answer": "B",
    "explanation": "Seit 1. Februar 2025 liegt die Durchführung bei der Landesärztekammer. Das Regierungspräsidium Stuttgart ist als Approbationsbehörde zuständig und meldet an.",
    "options": {
      "A": "Die Kassenärztliche Vereinigung führt beides gemeinsam durch",
      "B": "Die Landesärztekammer führt die Prüfung durch, das Regierungspräsidium Stuttgart prüft die Unterlagen",
      "C": "Das Bundesgesundheitsministerium führt beides gemeinsam durch",
      "D": "Das Regierungspräsidium führt die Prüfung durch, die Landesärztekammer prüft die Unterlagen und meldet an"
    },
    "id": 947
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Wie hoch ist die derzeitige Gebühr der Kenntnisprüfung laut Regierungspräsidium Stuttgart?",
    "answer": "B",
    "explanation": "Nach den veröffentlichten Angaben beträgt die Gebühr derzeit 1.100 Euro. Gebühren können sich ändern, aktuelle Angaben stehen auf den Seiten der Behörde.",
    "options": {
      "A": "110 Euro",
      "B": "1.100 Euro",
      "C": "550 Euro",
      "D": "11.000 Euro"
    },
    "id": 948
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Wie oft kann die Kenntnisprüfung bei Nichtbestehen wiederholt werden?",
    "answer": "C",
    "explanation": "Die Prüfung ist insgesamt zweimal wiederholbar. Danach kann das Verfahren nicht erneut über diesen Weg fortgesetzt werden.",
    "options": {
      "A": "Oft innerhalb von 10 Jahren",
      "B": "Gar nicht",
      "C": "Insgesamt zweimal",
      "D": "Genau fünfmal innerhalb eines Jahres"
    },
    "id": 949
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Welche Fachgebiete stehen laut Regierungspräsidium Stuttgart im Mittelpunkt der Kenntnisprüfung?",
    "answer": "B",
    "explanation": "Die Prüfung ist als Gleichwertigkeitsprüfung zum Staatsexamen angelegt und deckt Kernfächer sowie ergänzende Gebiete ab; seit November 2026 kommt ärztliche Kommunikation hinzu.",
    "options": {
      "A": "Psychiatrie und Dermatologie als Schwerpunkte mit ergänzender Augenheilkunde und Orthopädie",
      "B": "Innere Medizin und Chirurgie, ergänzend Notfallmedizin, Pharmakologie, Bildgebung und Recht",
      "C": "Anästhesiologie und Radiologie als Schwerpunkte mit ergänzender Urologie",
      "D": "Geburtshilfe und Kinderheilkunde als Schwerpunkte mit ergänzender Neurologie"
    },
    "id": 950
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Welche Pflicht besteht nach dem Bürgerlichen Gesetzbuch bei der Dokumentation der Behandlung?",
    "answer": "B",
    "explanation": "Paragraf 630f BGB verlangt die Dokumentation in unmittelbarem zeitlichen Zusammenhang mit der Behandlung; nachträgliche Änderungen müssen erkennbar bleiben.",
    "options": {
      "A": "Eine Zusammenfassung am Jahresende genügt zur Erfüllung der Pflicht",
      "B": "Alle wesentlichen Maßnahmen und Ergebnisse sind zeitnah in der Akte aufzuzeichnen",
      "C": "Dokumentation ist freiwillig und dient der Abrechnung",
      "D": "Dokumentation ist bei Komplikationen vorgeschrieben, bei Routinefällen genügt die mündliche Absprache"
    },
    "id": 951
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Ein Arzt korrigiert nachträglich einen Eintrag in der elektronischen Akte. Was gilt?",
    "answer": "C",
    "explanation": "Berichtigungen und Änderungen müssen den ursprünglichen Inhalt erkennen lassen und mit Datum versehen sein. So wird Manipulation verhindert.",
    "options": {
      "A": "Der ursprüngliche Eintrag muss gelöscht werden",
      "B": "Änderungen sind bei Papierakten strenger geregelt als bei elektronischen Akten",
      "C": "Die Änderung ist nur zulässig, wenn der ursprüngliche Inhalt erkennbar bleibt",
      "D": "Änderungen sind ohne Kennzeichnung zulässig, wenn der Chef zustimmt"
    },
    "id": 952
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Was gehört in der Regel nicht zur Aufklärung vor einer Operation?",
    "answer": "A",
    "explanation": "Nach Paragraf 630e BGB umfasst die Aufklärung wesentliche Umstände wie Diagnose, Verlauf, Risiken und Alternativen, nicht eine private Bewertung der Lebensführung.",
    "options": {
      "A": "Die persönliche Meinung des Arztes zur Lebensführung des Patienten",
      "B": "Erfolgsaussichten und mögliche Risiken",
      "C": "Die Risiken und mögliche Behandlungsalternativen, die den Patienten betreffen und den Eingriff betreffen",
      "D": "Art, Umfang und Durchführung des Eingriffs"
    },
    "id": 953
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Wer kann in Deutschland im Normalfall die Einwilligung für eine Operation bei einem einwilligungsunfähigen Erwachsenen geben?",
    "answer": "D",
    "explanation": "Seit der Betreuungsrechtsreform gibt es ein zeitlich befristetes Notvertretungsrecht für Ehegatten in akuten Gesundheitsfragen, im Normalfall entscheiden jedoch Bevollmächtigte oder Betreuer.",
    "options": {
      "A": "Der Ehepartner, ohne Vollmacht und ohne gerichtliche Bestellung",
      "B": "Der Chefarzt der behandelnden Klinik nach eigenem Ermessen",
      "C": "Die Krankenkasse des Patienten nach Antrag",
      "D": "Der Bevollmächtigte oder rechtliche Betreuer im Rahmen seines Aufgabenkreises"
    },
    "id": 954
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Welche Aussage zur Schweigepflicht gegenüber Kollegen im Behandlungsteam trifft zu?",
    "answer": "C",
    "explanation": "Innerhalb des Behandlungsteams ist eine Weitergabe erlaubt, soweit es für Diagnostik und Therapie nötig ist; darüber hinaus gilt die Schweigepflicht.",
    "options": {
      "A": "Informationen dürfen mit der gesamten Klinik geteilt werden, wenn sie interessant für die Lehre sind",
      "B": "Informationen dürfen an Kollegen weitergegeben werden, die den Patienten kennen",
      "C": "Informationen dürfen ausgetauscht werden, soweit sie für die gemeinsame Behandlung nötig sind",
      "D": "Information darf im Team nicht geteilt werden, auch wenn sie nötig ist"
    },
    "id": 955
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Eine Kollegin bittet, ob sie im Sozialnetzwerk ein Foto eines interessanten Röntgenbefundes mit Namen des Patienten teilen darf. Wie ist das zu bewerten?",
    "answer": "C",
    "explanation": "Bildgebung mit Namen ist ein Gesundheitsdatum und unterliegt Schweigepflicht und Datenschutz. Ohne Einwilligung ist eine Weitergabe unzulässig.",
    "options": {
      "A": "Zulässig, wenn das Netzwerk geschlossen und privat betrieben wird",
      "B": "Zulässig, da Röntgenbilder ohne Namen keine persönlichen Daten enthalten, auch bei Namensnennung",
      "C": "Unzulässig ohne ausdrückliche Einwilligung des Patienten, auch Anonymisierung ist zu prüfen",
      "D": "Zulässig, wenn der Name mit Initialen angegeben wird"
    },
    "id": 956
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Welche Aufgabe hat der vertrauliche Teil des Leichenschauscheins?",
    "answer": "D",
    "explanation": "Der vertrauliche Teil ist nicht für Angehörige oder Bestatter bestimmt und wird im Gesundheitsamt für Statistik und Rechtsmedizin genutzt.",
    "options": {
      "A": "Er wird an den Arbeitgeber des Verstorbenen gesendet",
      "B": "Er wird dem Bestatter zur Gestaltung der Trauerfeier und zur Organisation der Bestattung übergeben",
      "C": "Er enthält die Grabnummer des Friedhofs",
      "D": "Er enthält Todesursache und Todesart und dient der Statistik und Gesundheitsverwaltung"
    },
    "id": 957
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Welches Merkmal gilt als unsicheres Todeszeichen?",
    "answer": "A",
    "explanation": "Fehlende Atmung und Puls können auch bei tiefer Hypothermie oder Intoxikation vorkommen und sind daher nicht sicher. Totenflecke, Totenstarre und Fäulnis sind sichere Zeichen.",
    "options": {
      "A": "Fehlende Atmung und fehlender tastbarer Puls",
      "B": "Totenflecke, die sich nicht mehr wegdrücken lassen",
      "C": "Fäulnis",
      "D": "Totenstarre"
    },
    "id": 958
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Eine Ärztin soll einem Patienten mitteilen, dass die Biopsie einen bösartigen Tumor ergeben hat. Welche Voraussetzung gilt nach dem Bürgerlichen Gesetzbuch für die Information über die Diagnose?",
    "answer": "B",
    "explanation": "Nach Paragraf 630c BGB hat der Behandelnde den Patienten verständlich zu informieren. Das Recht auf Nichtwissen besteht, wenn der Patient dies ausdrücklich wünscht.",
    "options": {
      "A": "Sie wird zunächst an Angehörige gegeben, damit der Patient geschont wird und Zeit gewinnt",
      "B": "Sie muss dem Patienten verständlich gegeben werden, mit Gelegenheit zu Rückfragen",
      "C": "Sie wird schriftlich per Post ohne Gespräch versendet",
      "D": "Sie wird erst nach Behandlungsbeginn erteilt"
    },
    "id": 959
  },
  {
    "domain": "recht_berufsrecht_bw",
    "question": "Wie heißt das Zeichen, bei dem sich nach Aufpumpen einer Blutdruckmanschette über den systolischen Wert die Hand krampfartig zusammenzieht, und worauf weist es hin?",
    "answer": "D",
    "explanation": "Durch die Ischämie unter der Manschette löst sich bei Hypokalzämie ein Karpopedalspasmus aus. Das Chvostek-Zeichen wird dagegen am Gesichtsnerv geprüft und weist ebenfalls auf Hypokalzämie hin.",
    "options": {
      "A": "Lasègue-Zeichen als Hinweis auf eine Hypomagnesiämie",
      "B": "Brudzinski-Zeichen als Hinweis auf eine Hyperkaliämie",
      "C": "Chvostek-Zeichen als Hinweis auf eine Hyperkalzämie mit ausgeprägter Muskelschwäche und Lethargie",
      "D": "Trousseau-Zeichen als Hinweis auf eine Hypokalzämie mit Übererregbarkeit"
    },
    "id": 960
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Sie stellen in der Kenntnisprüfung einen Patienten mit Vorderwandinfarkt vor. Wie beginnen Sie die mündliche Fallvorstellung am besten?",
    "options": {
      "A": "Mit einer chronologischen Schilderung des gesamten Lebenslaufs bis zur Aufnahme",
      "B": "Mit einem Eingangssatz zu Alter, Geschlecht, Leitsymptom und Hauptdiagnose, danach geordnet weiter",
      "C": "Mit der Aufzählung aller Laborwerte in der Reihenfolge des Laborblatts",
      "D": "Mit der Therapieempfehlung, ohne den Patienten zu nennen"
    },
    "answer": "B",
    "explanation": "Eine gute Vorstellung beginnt mit einem Einleitungssatz, der Patient, Leitsymptom und Kernproblem nennt. Danach folgen Anamnese, Befunde, Beurteilung und Plan in klarer Struktur. So bleibt der Zuhörer orientiert.",
    "id": 961
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Welche Gliederung hat ein vollständiger schriftlicher Patientenbericht, wie ihn die Kenntnisprüfung verlangt?",
    "options": {
      "A": "Anamnese, Befund und Medikamentenliste, jedoch ohne Prognose und Epikrise",
      "B": "Beschwerden, Pflegeplanung und Besucherregelung der Station",
      "C": "Anamnese, Befund, Diagnose, Therapieplan, Prognose und Epikrise",
      "D": "Diagnose, Abrechnungsziffern und Entlassdatum in dieser Reihenfolge"
    },
    "answer": "C",
    "explanation": "Der Patientenbericht gibt den Weg von der Anamnese über Befunde und Diagnose zum Therapieplan wieder und schließt mit Prognose und Epikrise ab. Die mündliche Prüfung bezieht sich darauf.",
    "id": 962
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Was ist eine Epikrise?",
    "options": {
      "A": "Der Aufklärungsbogen vor einer Operation mit Unterschrift des Patienten und des Arztes",
      "B": "Eine Liste der verwendeten Medikamente mit Dosierung und Einnahmezeitpunkten",
      "C": "Eine zusammenfassende ärztliche Beurteilung von Verlauf, Diagnose und weiterem Vorgehen",
      "D": "Ein Formular für die Abrechnung der Leistungen gegenüber der Krankenkasse und dem Medizinischen Dienst"
    },
    "answer": "C",
    "explanation": "Die Epikrise bewertet den Krankheitsverlauf, nennt Diagnosen, Therapie und Empfehlungen für die Weiterbehandlung. Sie ist Teil des Arztbriefs und keine bloße Aufzählung von Daten.",
    "id": 963
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Bei einer Patientenvorstellung nennen Sie die Anamnese eines Patienten mit Dyspnoe. Welcher Bestandteil gehört in jedem Fall zur Anamnese?",
    "options": {
      "A": "Die Laborwerte der letzten Woche ohne Bezug zu Beschwerden",
      "B": "Die Versicherungsnummer und die Konfession des Patienten",
      "C": "Die aktuelle Hauptbeschwerde ohne weitere Angaben zur Vorgeschichte",
      "D": "Vorerkrankungen, Dauermedikation und Allergien"
    },
    "answer": "D",
    "explanation": "Zur Anamnese gehören aktuelle Beschwerden, Vorerkrankungen, Medikamente, Allergien, Familien- und Sozialanamnese sowie Risikofaktoren. Diese Angaben sind für Diagnose und Therapie entscheidend.",
    "id": 964
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Welche Aufklärungsmerkmale fordert das Bürgerliche Gesetzbuch für die Einwilligung des Patienten in einen Eingriff?",
    "options": {
      "A": "Aufklärung über den Nutzen des Eingriffs, ohne Hinweis auf seltene Risiken",
      "B": "Aufklärung durch das Pflegepersonal vor dem Eingriff, bei Zeitdruck auch ohne Arzt",
      "C": "Aufklärung mündlich, rechtzeitig und verständlich, mit Hinweis auf Risiken und Alternativen",
      "D": "Aufklärung schriftlich per Formular, eine mündliche Erläuterung entfällt"
    },
    "answer": "C",
    "explanation": "Die Aufklärung erfolgt mündlich durch den Behandelnden, rechtzeitig vor dem Eingriff und für den Patienten verständlich. Sie umfasst Diagnose, Nutzen, Risiken und Alternativen. Unterlagen sind zu übergeben.",
    "id": 965
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Eine 74-jährige Patientin mit Vorhofflimmern soll auf einen Gerinnungshemmer eingestellt werden und versteht Ihre Fachbegriffe nicht. Wie verhalten Sie sich?",
    "options": {
      "A": "Sie überlassen die Entscheidung der Tochter der Patientin und besprechen die Therapie mit dieser",
      "B": "Sie erklären die Fachbegriffe mit korrekten Definitionen ausführlich und fragen nicht nach, ob die Patientin sie verstanden hat",
      "C": "Sie beschränken sich auf das Aushändigen des Medikationsplans und eines schriftlichen Merkblatts",
      "D": "Sie erklären in einfacher Sprache, nutzen Beispiele und prüfen das Verständnis mit eigenen Worten der Patientin"
    },
    "answer": "D",
    "explanation": "Verständliche Sprache und Rückfragen sind Pflicht. Das Verständnis wird mit der Teach-back-Methode geprüft, bei der der Patient das Gehörte in eigenen Worten wiedergibt. Die Patientin ist die Entscheidungsträgerin.",
    "id": 966
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Was beschreibt das SPIKES-Modell?",
    "options": {
      "A": "Ein Score zur Einschätzung der Lungenembolie bei Verdacht",
      "B": "Ein Schema der Reanimation bei Kindern mit fünf Beatmungen",
      "C": "Ein Klassifikationssystem für Frakturen nach Gelenkbeteiligung",
      "D": "Ein sechsstufiges Vorgehen zum Überbringen schlechter Nachrichten"
    },
    "answer": "D",
    "explanation": "SPIKES steht für Setting, Perception, Invitation, Knowledge, Emotions und Strategy/Summary. Es strukturiert Gespräche über Diagnosen mit schlechter Prognose.",
    "id": 967
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Sie müssen einem 58-jährigen Mann eine metastasierte Erkrankung mitteilen. Was ist der erste Schritt nach SPIKES?",
    "options": {
      "A": "Sofort die Prognose in Monaten nennen, damit der Patient planen kann",
      "B": "Die Diagnose zügig im Stationsflur mitteilen, um Zeit zu sparen",
      "C": "Die Therapieoptionen ohne Einleitung aufzählen und Studien erläutern",
      "D": "Einen ruhigen Rahmen schaffen (Setting), Zeit einplanen, Störungen vermeiden"
    },
    "answer": "D",
    "explanation": "Der erste Schritt ist das Setting: ein ruhiger Raum, Sitzgelegenheit, ungestörte Zeit und gegebenenfalls Vertrauensperson. Dann erst fragt man nach dem Wissensstand des Patienten.",
    "id": 968
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Welche Schritte folgen im SPIKES-Modell auf die Gesprächssituation?",
    "options": {
      "A": "Emotionen besprechen, Plan festlegen und das Gespräch beenden",
      "B": "Wahrnehmung des Patienten erfragen, Einladung zur Information, Wissensvermittlung",
      "C": "Prognose nennen, Hoffnung nehmen und das Gespräch beenden",
      "D": "Therapie ankündigen, Aufklärungsbogen unterschreiben lassen, verabschieden"
    },
    "answer": "B",
    "explanation": "Nach dem Setting erfragt man, was der Patient schon weiß (Perception), klärt, wie viel er wissen möchte (Invitation) und teilt dann die Informationen in kleinen verständlichen Schritten mit (Knowledge).",
    "id": 969
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Ein Angehöriger fragt nach dem Befund eines volljährigen Patienten, der einwilligungsfähig und wach ist. Was gilt?",
    "options": {
      "A": "Nahe Angehörige haben ein gesetzliches Auskunftsrecht über alle Befunde",
      "B": "Ohne Einwilligung des Patienten darf die Schweigepflicht nicht gebrochen werden",
      "C": "Die Auskunft ist erlaubt, wenn der Angehörige selbst Arzt ist",
      "D": "Die Auskunft ist erlaubt, wenn der Angehörige den Patienten begleitet hat"
    },
    "answer": "B",
    "explanation": "Die ärztliche Schweigepflicht gilt auch gegenüber Angehörigen. Auskünfte sind nur mit Einwilligung des Patienten oder bei gesetzlicher Ausnahme zulässig. Daher fragt man zuerst den Patienten.",
    "id": 970
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Welche Dokumente sind bei einem nicht einwilligungsfähigen Patienten in der Notaufnahme für Entscheidungen über lebenserhaltende Maßnahmen besonders wichtig?",
    "options": {
      "A": "Der Versicherungsnachweis der Krankenkasse mit Angabe der Nummer",
      "B": "Der Organspendeausweis des Patienten, da er die Entscheidungen regelt",
      "C": "Patientenverfügung und Vorsorgevollmacht, falls vorhanden",
      "D": "Der letzte Arztbrief des Hausarztes mit den Diagnosen"
    },
    "answer": "C",
    "explanation": "Eine Patientenverfügung legt fest, welche Behandlungen gewünscht sind, und die Vorsorgevollmacht benennt die vertretungsberechtigte Person. Bei Zweifeln wird der mutmaßliche Wille ermittelt.",
    "id": 971
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Ein Patient mit akuter Pankreatitis fragt nach den Folgen und ist verängstigt. Welche Reaktion entspricht empathischer Gesprächsführung (NURSE)?",
    "options": {
      "A": "Den Patienten mit der Aussage beruhigen, es werde gut ausgehen, und das Thema wechseln",
      "B": "Die Emotion benennen, Verständnis zeigen und Unterstützung anbieten, bevor weitere Informationen folgen",
      "C": "Die Angst übergehen und mit Zahlen und Laborwerten fortfahren, um das Gespräch sachlich zu halten",
      "D": "Das Gespräch abbrechen und später wiederkommen, wenn der Patient sich beruhigt hat"
    },
    "answer": "B",
    "explanation": "NURSE steht für Naming, Understanding, Respecting, Supporting, Exploring. Das Benennen und Würdigen der Gefühle schafft Vertrauen. Falsche Beruhigung wirkt abwertend.",
    "id": 972
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Welche Fragetechnik eignet sich am Beginn der Anamnese, um die Beschwerden des Patienten möglichst umfassend zu erfassen?",
    "options": {
      "A": "Mehrere Fragen gleichzeitig in einem Satz",
      "B": "Geschlossene Ja-Nein-Fragen zur Zeitersparnis",
      "C": "Offene Fragen wie: Was führt Sie zu uns?",
      "D": "Suggestivfragen mit der erwarteten Antwort"
    },
    "answer": "C",
    "explanation": "Offene Fragen lassen den Patienten selbst erzählen. Später ergänzt man mit geschlossenen Fragen. Suggestivfragen verfälschen die Anamnese.",
    "id": 973
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Was gehört zur strukturierten Übergabe nach dem SBAR-Schema?",
    "options": {
      "A": "Situation, Background, Assessment und Recommendation",
      "B": "Station, Bett, Alter, Raum",
      "C": "Sicherheit, Benachrichtigung, Antrag, Rechnung",
      "D": "Symptom, Beschwerde, Antwort, Reaktion"
    },
    "answer": "A",
    "explanation": "SBAR strukturiert die Kommunikation zwischen Behandelnden: aktuelle Situation, Hintergrund, Einschätzung und Empfehlung. Das verringert Informationsverluste, etwa bei Übergaben oder Notfallanrufen.",
    "id": 974
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Ein Patient mit Diabetes mellitus lehnt die empfohlene Insulintherapie ab. Wie verhalten Sie sich korrekt?",
    "options": {
      "A": "Die Therapie gegen den Willen durchsetzen, weil der Patient sich sonst gefährdet",
      "B": "Den Patienten zur Unterschrift drängen, damit der Therapieverzicht sofort rechtlich gesichert ist",
      "C": "Die Ablehnung als Unvernunft werten und die Insulingabe über die Angehörigen durchsetzen",
      "D": "Gründe erfragen, informieren, Alternativen besprechen und die Entscheidung dokumentieren"
    },
    "answer": "D",
    "explanation": "Ein einwilligungsfähiger Patient darf eine Behandlung ablehnen. Der Arzt informiert über Folgen, bietet Alternativen an und dokumentiert Aufklärung und Ablehnung. Zwang wäre rechtswidrig.",
    "id": 975
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Wer führt die Kenntnisprüfung für Ärzte in Baden-Württemberg seit dem 1. Februar 2025 durch?",
    "options": {
      "A": "Das Sozialministerium Baden-Württemberg",
      "B": "Die Landesärztekammer Baden-Württemberg",
      "C": "Das Regierungspräsidium Stuttgart",
      "D": "Die Bundesärztekammer in Berlin"
    },
    "answer": "B",
    "explanation": "Seit dem 01.02.2025 führt die Landesärztekammer die Kenntnisprüfung durch. Das Regierungspräsidium Stuttgart prüft die Unterlagen und meldet automatisch an.",
    "id": 976
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Welche Aufgabe hat das Regierungspräsidium Stuttgart im Verfahren der Kenntnisprüfung?",
    "options": {
      "A": "Es prüft die Unterlagen und meldet die Antragstellenden zur Prüfung an",
      "B": "Es führt die Prüfung durch und teilt das Ergebnis schriftlich mit",
      "C": "Es stellt die Fragen und bewertet die Antworten der Prüflinge",
      "D": "Es beurteilt die Sprachkenntnisse der Antragstellenden im Vorfeld"
    },
    "answer": "A",
    "explanation": "Das RP Stuttgart ist für die Antragsprüfung zuständig und leitet die Anmeldung an die Landesärztekammer weiter. Die Prüfung selbst erfolgt durch die Landesärztekammer.",
    "id": 977
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Wie sieht das Format der Kenntnisprüfung laut Regierungspräsidium Stuttgart aus?",
    "options": {
      "A": "Schriftliche Klausur an zwei Tagen mit mündlichem Nachgespräch vor der Kommission",
      "B": "Mündlich vor einem Einzelprüfer ohne Patientenbezug, überwiegend in englischer Sprache und ohne Kommission",
      "C": "Praktische Prüfung am Phantom ohne Gespräch mit der Kommission an einem Tag",
      "D": "Mündlich und praktisch an einem Tag vor einer staatlichen Prüfungskommission in deutscher Sprache"
    },
    "answer": "D",
    "explanation": "Die Kenntnisprüfung ist keine Multiple-Choice-Klausur, sondern eine mündlich-praktische Prüfung an einem Tag in deutscher Sprache. Sie bezieht sich auf einen zugeteilten Patienten.",
    "id": 978
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Wie oft kann die Kenntnisprüfung insgesamt wiederholt werden?",
    "options": {
      "A": "Zweimal",
      "B": "Viermal",
      "C": "Einmal",
      "D": "Dreimal"
    },
    "answer": "A",
    "explanation": "Laut RP Stuttgart kann die Kenntnisprüfung insgesamt zweimal wiederholt werden. Danach kann das Verfahren ohne Erfolg enden.",
    "id": 979
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Welcher Betrag ist für die Kenntnisprüfung laut den vorliegenden Angaben derzeit zu zahlen?",
    "options": {
      "A": "2.200 Euro",
      "B": "1.100 Euro",
      "C": "1.600 Euro",
      "D": "800 Euro"
    },
    "answer": "B",
    "explanation": "Als Gebühr wird derzeit ein Betrag von 1.100 Euro genannt. Die aktuelle Gebührenordnung sollte vor der Anmeldung geprüft werden.",
    "id": 980
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Bis wann spätestens wird die Ladung zur Kenntnisprüfung versandt?",
    "options": {
      "A": "Spätestens fünf Kalendertage vor dem Prüfungstermin",
      "B": "Mindestens zwei Wochen vor dem Prüfungstermin",
      "C": "Spätestens zehn Kalendertage vor dem Prüfungstermin",
      "D": "Etwa vier Wochen vor dem Prüfungstermin in schriftlicher Form"
    },
    "answer": "A",
    "explanation": "Die Ladung erfolgt kurzfristig, spätestens fünf Kalendertage vor dem Termin. Eine Verschiebung des Termins ist nicht möglich, daher muss man jederzeit vorbereitet sein.",
    "id": 981
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Ein Prüfling erkrankt zwei Tage vor der Prüfung an einer Pneumonie. Wie muss er sich verhalten?",
    "options": {
      "A": "Sofort ein ärztliches Attest mit Diagnose und Auswirkung auf die Prüfungsfähigkeit vorlegen",
      "B": "Die Prüfung trotz Fieber absolvieren und das Attest erst nach einem schlechten Ergebnis nachreichen",
      "C": "Eine Mail an die Prüfungsstelle nach dem Prüfungstermin schicken und die Erkrankung schildern",
      "D": "Zur Prüfung nicht erscheinen und die Erkrankung später mündlich erklären"
    },
    "answer": "A",
    "explanation": "Bei Krankheit ist unverzüglich ein Attest mit Diagnose und Aussage zur Prüfungsfähigkeit vorzulegen. Sonst droht die Wertung als nicht bestanden.",
    "id": 982
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Wann werden die Ergebnisse der Kenntnisprüfung bekannt gegeben?",
    "options": {
      "A": "Per Brief durch das Regierungspräsidium nach mehreren Wochen",
      "B": "Mündlich durch die Prüfungskommission, danach per E-Mail durch das Regierungspräsidium",
      "C": "Telefonisch durch das Bundesministerium am Folgetag der Prüfung",
      "D": "Schriftlich innerhalb von vier Wochen allein durch die Landesärztekammer"
    },
    "answer": "B",
    "explanation": "Die Kommission teilt das Ergebnis mündlich mit. Anschließend informiert das RP Stuttgart per E-Mail. Die Bekanntgabe erfolgt also zeitnah.",
    "id": 983
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Warum ist der schriftliche Patientenbericht in der Kenntnisprüfung für das mündliche Prüfungsgespräch wichtig?",
    "options": {
      "A": "Die mündliche Prüfung bezieht sich auf den Bericht, Lücken oder Fehler werden vertieft abgefragt",
      "B": "Er wird von der Prüfungskommission redigiert und anschließend als Prüfungsvorlage verwendet, ohne Rückfragen",
      "C": "Er ersetzt die mündliche Prüfung weitgehend, weil die Kommission die Dokumentation bewertet",
      "D": "Er wird nicht benutzt und bleibt im Archiv, weil die Prüfung auf frei gewählten Fällen beruht"
    },
    "answer": "A",
    "explanation": "Die Kommission nutzt den Bericht als Ausgangspunkt für Fragen zu Diagnose, Therapie und Prognose. Ein geordneter Bericht erleichtert das Gespräch und zeigt strukturiertes Denken.",
    "id": 984
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Ein Prüfling wird nach der Pharmakotherapie bei Herzinsuffizienz gefragt und weiß einen Punkt nicht. Welches Verhalten ist professionell?",
    "options": {
      "A": "Eine Dosierung schätzen und ohne Rückfrage mit dem nächsten Thema fortfahren, um den Eindruck von Sicherheit zu wahren",
      "B": "Die Wissenslücke offen benennen und mit sicherem Wissen und einem Vorschlag zur Informationsbeschaffung fortfahren",
      "C": "Die Frage unbeantwortet lassen und zur Epikrise des Patienten übergehen, um Zeit zu gewinnen",
      "D": "Die Frage mit einer Gegenfrage zum Prüfungsablauf beantworten und um Wiederholung bitten"
    },
    "answer": "B",
    "explanation": "Ehrlichkeit über Wissenslücken ist ein ärztliches Sicherheitsprinzip. Erfundene Angaben können Patienten gefährden und wirken in der Prüfung unglaubwürdig.",
    "id": 985
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Bei einem Patienten mit akutem Nierenversagen sollen Sie in der Vorstellung die Differenzialdiagnosen nennen. Was ist sinnvoll?",
    "options": {
      "A": "Die Differenzialdiagnosen ohne Gewichtung in der Reihenfolge der Laborwerte und der Aufnahme nennen",
      "B": "Die im Aufnahmebrief genannte Diagnose übernehmen und die übrigen Befunde sowie die möglichen Gefahren nicht eigens erwähnen",
      "C": "Zuerst seltene Diagnosen, danach die häufigen, um das breite Wissen zu zeigen",
      "D": "Die wahrscheinlichste Diagnose zuerst, dann gefährliche Alternativen und prärenale, renale und postrenale Ursachen"
    },
    "answer": "D",
    "explanation": "Eine strukturierte Differenzialdiagnose nennt die wahrscheinlichste und die gefährlichste Ursache und ordnet sie logisch. Beim Nierenversagen bietet sich die Einteilung nach prärenal, renal, postrenal an.",
    "id": 986
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Wie bereitet man nach der Kenntnisprüfung den Therapieplan eines Patienten mit akutem Koronarsyndrom im Bericht auf?",
    "options": {
      "A": "Die Entlassmedikation mit Dosierungen, aber ohne Angaben zu Akutmaßnahmen und Reperfusion",
      "B": "Akutmaßnahmen und Reperfusionsstrategie, aber ohne Hinweise zur Sekundärprävention und Kontrollen",
      "C": "Sofortmaßnahmen, Medikamente mit Dosis, Reperfusionsstrategie, Überwachung und Sekundärprävention nennen",
      "D": "Die Medikamentennamen in einer Liste, ohne Dosis, Begründung und Verlaufskontrolle"
    },
    "answer": "C",
    "explanation": "Ein vollständiger Therapieplan nennt Akutmaßnahmen, Pharmakotherapie, Reperfusion, Überwachung und langfristige Prävention. Dosierungen und Begründungen zeigen klinisches Verständnis.",
    "id": 987
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Welche Aussage zur Prognose im Patientenbericht ist korrekt?",
    "options": {
      "A": "Sie ersetzt den Therapieplan im Patientenbericht und nennt die Dosierungen",
      "B": "Sie ist bei Tumorerkrankungen vorgesehen und bei anderen Erkrankungen entbehrlich",
      "C": "Sie beschreibt den erwarteten Verlauf unter Therapie und nennt wichtige Einflussfaktoren",
      "D": "Sie vermeidet Unsicherheiten und nennt feste Überlebenszeiten für den Einzelfall"
    },
    "answer": "C",
    "explanation": "Die Prognose gibt den wahrscheinlichen Verlauf wieder und benennt Faktoren wie Komorbidität, Alter und Therapieansprechen. Ehrliche Aussagen zu Unsicherheiten gehören dazu.",
    "id": 988
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Ein Patient nach Schenkelhalsfraktur verlangt zornig, sofort entlassen zu werden, weil er sich schlecht behandelt fühlt. Wie reagieren Sie ärztlich?",
    "options": {
      "A": "Auf die Hausordnung verweisen, das Gespräch beenden und den Patienten an die Pflege übergeben",
      "B": "Die Entlassung anordnen, damit sich die Lage beruhigt, ohne Aufklärung über Risiken",
      "C": "Dem Patienten sachlich erklären, dass seine Wahrnehmung nicht stimmt und die Versorgung gut ist",
      "D": "Ruhig zuhören, Ärger anerkennen, Anliegen klären und über Risiken einer vorzeitigen Entlassung informieren"
    },
    "answer": "D",
    "explanation": "Wut hat oft einen Grund. Aktives Zuhören und Anerkennen deeskalieren, danach wird sachlich über Folgen aufgeklärt. Drohungen sind unärztlich.",
    "id": 989
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Sie sollen eine Familie über den Tod eines Patienten nach erfolgloser Reanimation informieren. Was ist richtig?",
    "options": {
      "A": "Zuerst über Organspende sprechen, dann den Tod mitteilen und danach die Formalitäten klären",
      "B": "Einen ruhigen Ort wählen, die Nachricht klar mit dem Wort verstorben mitteilen und Raum für Fragen und Trauer lassen",
      "C": "Die Nachricht der Pflege überlassen und später nachfragen, ob die Familie Fragen hat",
      "D": "Ausführlich die Reanimationsmaßnahmen schildern, bevor die Nachricht folgt, zur Beruhigung der Familie"
    },
    "answer": "B",
    "explanation": "Klare Sprache vermeidet Missverständnisse. Euphemismen können Hoffnung wecken. Ein ruhiger Raum und Zeit für Reaktionen sind nach SPIKES und allgemeinen Prinzipien wichtig.",
    "id": 990
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Welche Funktion hat ein Dolmetscher im ärztlichen Gespräch mit einem Patienten, der nicht ausreichend Deutsch spricht?",
    "options": {
      "A": "Er überträgt wortgetreu und neutral, die Vertraulichkeit wird beachtet",
      "B": "Er ersetzt die ärztliche Aufklärung und erklärt dem Patienten die Risiken des Eingriffs",
      "C": "Er kürzt medizinische Inhalte nach eigenem Ermessen, damit das Gespräch schneller endet",
      "D": "Er entscheidet anstelle des Patienten über Einwilligung und Therapie"
    },
    "answer": "A",
    "explanation": "Dolmetscher sind Sprachmittler und kein Ersatz für die ärztliche Aufklärung. Angehörige sind wegen Interessenkonflikten nur im Notfall geeignet.",
    "id": 991
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Bei einem Patienten mit Typ-1-Diabetes und Ketoazidose sollen Sie bei der Aufnahme den Blutzucker, das Kalium und den pH erwähnen. Wie ordnen Sie das in der Fallvorstellung?",
    "options": {
      "A": "Als Teil der Sozialanamnese zusammen mit Beruf und Wohnsituation",
      "B": "Im Therapieplan noch vor der Diagnose als Begründung der Behandlung",
      "C": "Als Befunde im Abschnitt Untersuchung und Labor, mit Bewertung in der Beurteilung",
      "D": "Im Abschnitt Familienanamnese bei den Vorerkrankungen der Eltern"
    },
    "answer": "C",
    "explanation": "Messwerte gehören in den Befundteil. In der Beurteilung wird erklärt, was sie bedeuten. So bleibt die Vorstellung logisch gegliedert.",
    "id": 992
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Welche Bedeutung hat eine ärztliche Dokumentation nach dem Patientenrecht im Bürgerlichen Gesetzbuch?",
    "options": {
      "A": "Wesentliche Maßnahmen und Ergebnisse sind zeitnah in der Patientenakte festzuhalten",
      "B": "Sie genügt als mündliche Absprache im Team, eine Akte ist nicht gefordert",
      "C": "Sie gehört dem Arzt und wird dem Patienten aus Datenschutzgründen vorenthalten",
      "D": "Dokumentation ist freiwillig und wird bei Komplikationen angefertigt"
    },
    "answer": "A",
    "explanation": "Die Behandelnden müssen die für die Behandlung wesentlichen Maßnahmen und Ergebnisse zeitnah dokumentieren. Patienten haben ein Recht auf Einsicht.",
    "id": 993
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Ein Prüfling stellt einen Patienten mit Lungenembolie vor. Welche Reihenfolge der Beurteilung ist am überzeugendsten?",
    "options": {
      "A": "Wahrscheinlichkeitsabschätzung, Risikostratifizierung, Therapieentscheidung und Begründung",
      "B": "Eine Aufzählung der Befunde ohne Begründung der Wahrscheinlichkeit und der Therapie, dafür mit Einzelwerten",
      "C": "Die Kosten der Untersuchungen und der Aufenthaltsdauer im Vergleich zu anderen Patienten",
      "D": "Therapie zuerst, die Diagnose später, damit der Prüfer die Handlungsbereitschaft erkennt"
    },
    "answer": "A",
    "explanation": "Eine Beurteilung zeigt klinisches Denken: Wahrscheinlichkeit (zum Beispiel Wells-Score), Schweregrad und Risiko, dann die Therapie mit Begründung. Das zeigt, dass Entscheidungen nachvollziehbar sind.",
    "id": 994
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Wie reagieren Sie, wenn der Prüfer in der mündlichen Prüfung eine Frage anders stellt, als Sie sie erwartet haben, und Sie sie nicht verstehen?",
    "options": {
      "A": "Eine Antwort raten und ohne Nachfrage fortfahren, um Sicherheit zu zeigen",
      "B": "Die Frage unbeantwortet lassen und auf den Fall verweisen, der besprochen wird",
      "C": "Höflich nachfragen oder mit eigenen Worten umformulieren, um das Verständnis zu sichern",
      "D": "Das Thema wechseln und auf die nächste Frage des Prüfers warten"
    },
    "answer": "C",
    "explanation": "Nachfragen zeigt Sorgfalt. Eine Umformulierung hilft, Missverständnisse zu vermeiden. In der Kommunikation mit Patienten gilt dasselbe Prinzip.",
    "id": 995
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Eine Angehörige einer Patientin mit Schlaganfall ist verzweifelt und fragt wiederholt, ob die Patientin wieder gesund wird. Was ist die beste Antwort?",
    "options": {
      "A": "Mitteilen, dass es aussichtslos ist, und auf das Gespräch mit dem Oberarzt am nächsten Tag verweisen",
      "B": "Auf die Pflege verweisen und selbst kein Gespräch führen, da die Pflege den Alltag besser kennt",
      "C": "Zusichern, dass sie sich gut erholen wird, um die Angehörige zu beruhigen und Hoffnung zu geben",
      "D": "Ehrlich mitteilen, was bekannt und was unsicher ist, und weitere Gespräche anbieten"
    },
    "answer": "D",
    "explanation": "Ehrlichkeit, Empathie und Verlässlichkeit sind Grundlagen. Falsche Versprechen zerstören Vertrauen. Die Prognose wird mit Unsicherheit benannt und ein Folgegespräch vereinbart.",
    "id": 996
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Welche Information darf der Arzt bei einer Patientenvorstellung in der Prüfung aus Datenschutzgründen nicht nennen?",
    "options": {
      "A": "Name, Adresse und weitere identifizierende Daten des Patienten",
      "B": "Alter und Geschlecht der Patientin oder des Patienten",
      "C": "Die Befunde der körperlichen Untersuchung und die Ergebnisse der Labordiagnostik",
      "D": "Die Leitsymptome und der zeitliche Verlauf der Beschwerden"
    },
    "answer": "A",
    "explanation": "Für Fallvorstellungen werden Patienten pseudonymisiert, etwa mit Alter und Geschlecht. Identifizierende Angaben wie Name oder Adresse gehören nicht in die Vorstellung.",
    "id": 997
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Ein Patient mit Pneumonie soll aufgeklärt werden, spricht kaum Deutsch und seine 15-jährige Tochter bietet an zu übersetzen. Was ist vorzuziehen?",
    "options": {
      "A": "Ein Zettel mit Fachbegriffen und Skizzen genügt, wenn die Tochter ergänzend erklärt",
      "B": "Die Tochter übersetzt Satz für Satz, auch Risiken und Diagnose, da sie die Sprache gut spricht",
      "C": "Ein professioneller Dolmetscher oder Videodolmetschdienst, nicht das minderjährige Kind",
      "D": "Auf Aufklärung verzichten, da eine Behandlung bei Pneumonie dringlich ist und die Sprache hindert"
    },
    "answer": "C",
    "explanation": "Minderjährige Kinder sollten nicht dolmetschen, da sie belastet werden und Inhalte verfälschen können. Eine qualifizierte Sprachmittlung sichert eine rechtlich wirksame Aufklärung.",
    "id": 998
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Ein Patient fragt, warum er nach dem Herzinfarkt Thrombozytenaggregationshemmer lebenslang nehmen soll. Welche Antwort ist patientengerecht?",
    "options": {
      "A": "Sie senken die Körpertemperatur und verhindern dadurch Fieberschübe nach dem Infarkt",
      "B": "Die Tabletten verhindern, dass sich an der verengten Stelle erneut ein Blutgerinnsel bildet",
      "C": "Sie ersetzen die Funktion des Herzschrittmachers und regulieren den Herzrhythmus",
      "D": "Sie sind ein Vitaminpräparat zur Stärkung der Gefäßwand ohne Einfluss auf Gerinnsel"
    },
    "answer": "B",
    "explanation": "Eine einfache Erklärung des Wirkmechanismus fördert die Therapietreue. Fachbegriffe werden in Alltagssprache übersetzt, und der Nutzen wird konkret gemacht.",
    "id": 999
  },
  {
    "domain": "ablauf_patientenvorstellung",
    "question": "Welche Aufgabe hat der Arzt, wenn im Prüfungsgespräch ein praktisches Element wie das Auskultieren oder Messen des Blutdrucks verlangt wird?",
    "options": {
      "A": "Die Maßnahme theoretisch beschreiben, ohne am Patienten zu arbeiten, da dies im Gespräch genügt",
      "B": "Die Maßnahme auf Nachfrage der Kommission überspringen und stattdessen die Befundbewertung vortragen",
      "C": "Den Prüfer die Maßnahme selbst durchführen lassen und das Vorgehen kommentierend begleiten",
      "D": "Die Maßnahme korrekt, sicher und mit Erklärung am Patienten durchführen und das Ergebnis deuten"
    },
    "answer": "D",
    "explanation": "Der praktische Teil prüft Handgriffe und ärztliches Auftreten. Dazu gehören Hygiene, Information des Patienten, korrekte Technik und eine Interpretation des Befundes.",
    "id": 1000
  }
];
