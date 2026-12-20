const de = {
  pageTitle: 'Gianni — Softwareentwickler',
  projectLabels: {
    number: 'Nr.',
    previous: 'Vorheriges Bild',
    next: 'Nächstes Bild',
    goTo: 'Zu Bild',
    audioFallback: 'Dein Browser unterstützt die Audiowiedergabe nicht.',
  },
  nav: {
    about: 'über mich',
    projects: 'projekte',
  },

  hero: {
    kicker: '// willkommen in meinem portfolio',
    greeting: 'gianni.',
    tagline: "softwareentwickler & masterstudent der informatik.",
    cta: 'projekte ansehen',
    intro:
      "Hi, ich bin Gianni. Ich finde gern heraus, wie Dinge funktionieren, wie sie kaputtgehen und wie man sie besser bauen kann. Mich interessieren maschinelles Lernen und verteilte Systeme genauso wie IT-Sicherheit und Spatial Computing.",
  },

  about: {
    heading: 'über mich',
    paragraphs: [
      "Zur Informatik bin ich über Computerspiele gekommen. Ich habe gern an Software getüftelt und wollte wissen, wie man einen Jailbreak hinbekommt. Mit der Zeit habe ich die Arbeit schätzen gelernt, die in all den Dingen steckte, die ich auseinandernehmen wollte.",
      "Zurzeit beschäftige ich mich vor allem mit maschinellem Lernen und IT-Infrastruktur. Besonders spannend finde ich Adversarial Machine Learning, weil da einiges zusammenkommt, was mir an der Informatik Spaß macht.",
      "Ich habe auch eine Schwäche für Mensch-Computer-Interaktion. Ich habe an Mixed-Reality-Anwendungen für die Apple Vision Pro gearbeitet. Gerade beschäftige ich mich damit, wie sich Kunstobjekte in Unity digital rekonstruieren lassen.",
      "Während meines Auslandssemesters in Japan habe ich mich zum ersten Mal mit Data Science beschäftigt. Dort bin ich auch ziemlich tief in die Welt der experimentellen elektronischen Musik eingetaucht. Japanisch lerne ich immer noch.",
    ],
    skillsHeading: 'Kenntnisse & Sprachen',
    skills: [
      { label: 'Programmiersprachen', value: 'Python, C, Swift' },
      { label: 'Maschinelles Lernen & Data Science', value: 'PyTorch, scikit-learn, NumPy, Pandas' },
      { label: 'Backend-Entwicklung & Datenbanken', value: 'Django, Flask, MySQL, MongoDB' },
      { label: 'DevOps & IT-Infrastruktur', value: 'Linux, Git, Docker, Kubernetes, Vagrant' },
      { label: '3D & Spatial Computing', value: 'Unity, Reality Composer Pro, Blender' },
      { label: 'Sprachen', value: 'Deutsch (Muttersprache), Englisch (fließend), Griechisch (Herkunftssprache), Japanisch (N4)' },
      { label: 'Interessen', value: 'Elektronische Musikproduktion & Klangsynthese (Max/MSP, Ableton Live), CTFs' },
    ],
  },

  projectsHeading: 'projekte',

  projects: [
    {
      id: 'ctf',
      nr: 0,
      year: 2026,
      title: 'CTF-Plattform für IT-Sicherheit',
      images: [
        { src: '/img/ctf/flag.png', caption: "Eine der ersten Flags, versteckt im Profil eines Mitglieds." },
        { src: '/img/ctf/code.png', caption: "Ein Blick ins Django-Backend. Da hat wohl jemand ein TODO übersehen." },
        { src: '/img/ctf/cctv.png', caption: "Die interne Videoüberwachung. Jemand hat im Serverraum einen Klebezettel hinterlassen." },
        { src: '/img/ctf/nmap.png', caption: "Mit Nmap auf Erkundungstour im virtuellen Netzwerk." },
        { src: '/img/ctf/win.png', caption: "Drei virtuelle Maschinen später ist auch die letzte Flag gefunden." },
      ],
      paragraphs: [
        "Eine eigene Capture-the-Flag-Challenge zu entwickeln, war ein interessanter Perspektivwechsel. Diesmal durfte ich die Sicherheitslücken absichtlich einbauen.",
        "Ich habe mit Django eine Webanwendung entwickelt, über die man in ein Netzwerk aus drei virtuellen Maschinen gelangt. Wer die Schwachstellen in der Anwendung findet und ausnutzt, bekommt Zugriff auf eine Shell. Von dort aus geht die Suche nach den übrigen Flags im Netzwerk weiter.",
        "Mir war wichtig, dass die Studierenden die Challenge auf ihrem eigenen Rechner schnell zum Laufen bringen, unabhängig vom Betriebssystem. Mit Vagrant habe ich die Einrichtung der gesamten Umgebung automatisiert. Ein Befehl genügt.",
      ],
      tech: [
        { label: 'Plattform', value: 'Web, virtuelle Maschinen' },
        { label: 'Sprachen', value: 'Python, Bash, HTML/CSS' },
        { label: 'Framework', value: 'Django' },
        { label: 'Tools', value: 'Vagrant, Nmap, Git' },
      ],
    },
    {
      id: 'thesis',
      nr: 1,
      year: 2025,
      title: 'Datenschutz mit der Apple Vision Pro greifbar machen',
      images: [
        {
          src: '/img/thesis/addison.png',
          caption: 'Musik hören auf einem echten Smartphone. Die kleinen schwebenden Kugeln stehen für die Daten, die dabei gesammelt werden.',
        },
        {
          src: '/img/thesis/blender.png',
          caption: "Die Begleitfigur habe ich in Blender von Grund auf selbst modelliert. Die ziemlich schicke lila Mütze übrigens auch.",
        },
        {
          src: '/img/thesis/reality composer.png',
          caption: "In Reality Composer Pro füge ich die Szene zusammen. Mit dabei ist das digitale Gegenstück zum physischen Portal.",
        },
        {
          src: '/img/thesis/xcode.png',
          caption: 'Ein Blick auf den SwiftUI-Code hinter den schwebenden Menüs. Auch Buttons brauchen ihren Platz im dreidimensionalen Raum.',
        },
      ],
      paragraphs: [
        "Wie erklärt man einem zehnjährigen Kind, was mit seinen Daten passiert, wenn es auf dem Handy Musik hört?",
        "Für meine Bachelorarbeit habe ich eine Mixed-Reality-Anwendung für die Apple Vision Pro entwickelt. Damit können Kinder erkunden, wie Alltagsgeräte Daten sammeln und wie daraus ein Profil von ihnen entsteht.",
        "Hört ein Kind zum Beispiel auf einem echten Smartphone Musik, erscheinen um das Gerät herum kleine virtuelle Kugeln. Jede steht für eine einzelne Information. Das Kind kann die Kugeln einsammeln und zu einem virtuellen Portal bringen. Dort erklärt eine Begleitfigur, was sich aus den gesammelten Informationen ableiten lässt.",
        "Besonders spannend fand ich die Frage, wie zwei Objekte miteinander interagieren können, wenn jedes sein eigenes Koordinatensystem hat. Per Image Tracking habe ich virtuelle Inhalte an realen Gegenständen verankert. Für die Kollisionserkennung habe ich die lokalen Koordinaten der Objekte in ein gemeinsames System umgerechnet. Dessen Ursprung war die Position der Person mit dem Headset. So konnte ich die Position eines Objekts speichern und es in einem anderen Koordinatensystem neu erzeugen. Im Headset blieb es dabei an Ort und Stelle.",
        "Das Konzept stammt aus einer früheren Masterarbeit. Ich habe die Anwendung mit SwiftUI, RealityKit, ARKit und Combine umgesetzt und die Begleitfigur in Blender von Grund auf selbst modelliert.",
      ],
      tech: [
        { label: 'Plattform', value: 'Apple Vision Pro (visionOS)' },
        { label: 'Technologien', value: 'SwiftUI, RealityKit, ARKit, Combine, Blender, Reality Composer Pro' },
        { label: 'Schwerpunkte', value: 'Mixed Reality, räumliche Interaktion, Datenschutzbildung' },
      ],
    },
    {
      id: 'unity',
      nr: 2,
      year: 2024,
      title: 'VR-Escape-Room: Navigation in virtuellen Umgebungen',
      images: [
        { src: '/img/unity/poster.png', caption: "Ein Semester Arbeit auf einem Poster. Wie findet man sich in VR zurecht?" },
        { src: '/img/unity/hamster.png', caption: "Das ist Gary. Ich habe erstaunlich viel Zeit mit der Frage verbracht, wann dieser Hamster auftauchen und was er sagen soll." },
        { src: '/img/unity/ants.png', caption: "Im Zweifel einfach den Ameisen folgen." },
        { src: '/img/unity/minimap.png', caption: "Wer sich lieber an einer Karte orientiert, kann unsere 3D-Minikarte per Knopfdruck vergrößern." },
        { src: '/img/unity/sliding_puzzle.png', caption: "Eines der Rätsel, die es vor dem nächsten Level zu lösen gilt." },
        { src: '/img/unity/game soundtrack.png', caption: "Endlich konnte ich all die Stunden in Ableton Live auch fürs Studium nutzen." },
      ],
      paragraphs: [
        "In einem Kurs zur Mensch-Computer-Interaktion haben wir zu dritt einen VR-Escape-Room für die Meta Quest 3 entwickelt. Wir haben verschiedene Orientierungshilfen ausprobiert, darunter einen Kompass, eine vergrößerbare Minikarte und eine Ameisenstraße, die zum nächsten Ziel führt.",
        "Ziemlich viel Zeit habe ich in die Programmierung von Gary gesteckt. Das ist der Hamster, der einen durch das Spiel begleitet. Für sein Verhalten habe ich einen endlichen Zustandsautomaten programmiert. Je nach Spielstand entscheidet er, wann und wo Gary auftaucht und was er zu sagen hat.",
        "Außerdem habe ich eine Aufgabe mit Zeitlimit entwickelt. Wir nannten sie Dark Mode, ein kleiner Seitenhieb auf die Beliebtheit dunkler Designs. Dabei konnten wir untersuchen, wie sich Spieler unter Zeitdruck orientieren.",
        "In unserem Dreierteam war ich auch Scrum Master. Wir haben unsere Sprints in Jira geplant und uns für montags ein kleines Ritual angewöhnt. An den „Merge Mondays“ haben wir unsere Änderungen zusammengeführt, damit die Git-Branches nicht zu weit auseinanderdriften.",
        "Den Soundtrack zum Spiel habe ich in Ableton Live komponiert. Du kannst ihn dir unten anhören.",
      ],
      audio: { src: '/img/unity/game soundtrack.wav', label: 'Soundtrack zum Spiel' },
      tech: [
        { label: 'Plattform', value: 'Meta Quest 3' },
        { label: 'Technologien', value: 'Unity, C#, OpenXR, NavMesh' },
        { label: 'Zusammenarbeit', value: 'Scrum, Jira, Git, GitHub' },
        { label: 'Audio', value: 'Ableton Live' },
      ],
    },
    {
      id: 'spotify',
      nr: 3,
      year: 2023,
      title: 'Vorhersage der Beliebtheit von Songs auf Spotify',
      images: [
        { src: '/img/report/report1.png', caption: "Ein erster Blick auf einige der meistgestreamten Songs auf Spotify im Jahr 2023." },
        { src: '/img/report/report2.png', caption: "Die Verteilung der Tonarten im Detail. Cis (C♯) scheint ein gutes Jahr zu haben." },
        { src: '/img/report/report3.png', caption: "Ein Blick auf einige der interessanteren Kennzahlen von Spotify, darunter „Liveness“ und „Speechiness“." },
        { src: '/img/report/report4.png', caption: "Hier teilen wir den Datensatz in Trainings- und Testdaten auf und trainieren mit scikit-learn ein lineares Regressionsmodell." },
        { src: '/img/report/report5.png', caption: "Vorhergesagte und tatsächliche Streamingzahlen im Vergleich. Im Idealfall lägen all die kleinen blauen Punkte auf der roten Linie." },
        { src: '/img/report/report6.png', caption: "Die Musikindustrie kann wohl erst mal aufatmen. Die Formel für einen Hit habe ich noch nicht gefunden." },
      ],
      paragraphs: [
        "Während meines Auslandssemesters in Japan habe ich mich zum ersten Mal an Data Science versucht. Damals habe ich viel Musik gehört und selbst gemacht. Da lag es nahe, mit Spotify anzufangen.",
        "Wir wollten herausfinden, ob sich anhand der musikalischen Eigenschaften eines Songs vorhersagen lässt, wie oft er gestreamt wird. Dazu haben wir einen Datensatz mit den meistgestreamten Songs auf Spotify untersucht. Uns interessierten unter anderem das Tempo, die Tonart, die Energie und das, was Spotify als „Danceability“ bezeichnet.",
        "Wir haben die Daten in Python bereinigt und analysiert, drei lineare Regressionsmodelle mit unterschiedlichen Kombinationen von Merkmalen trainiert und ihre Vorhersagen mit den tatsächlichen Streamingzahlen verglichen.",
        "Wie gut man zu einem Song tanzen kann, sagt offenbar wenig darüber aus, wie oft er gehört wird. Viel aussagekräftiger war die Zahl der Playlists, auf denen er zu finden war. Damit hatten wir allerdings ein Henne-Ei-Problem. Beliebte Songs landen auf mehr Playlists. Und je mehr Playlists einen Song enthalten, desto bekannter kann er dadurch werden.",
        "Dabei habe ich früh gelernt, dass ein Modell immer besser vorhersagen kann, was passiert, und trotzdem kaum etwas darüber verrät, warum es passiert.",
      ],
      footnote: "Übrigens war Cis (C♯) die häufigste Tonart unter den 100 meistgestreamten Songs in unserem Datensatz.",
      tech: [
        { label: 'Sprache', value: 'Python (Jupyter Notebooks)' },
        { label: 'Bibliotheken', value: 'Pandas, scikit-learn, Matplotlib, Seaborn' },
        { label: 'Schwerpunkte', value: 'Explorative Datenanalyse, Merkmalsauswahl, lineare Regression' },
      ],
    },
    {
      id: 'flappy',
      nr: 4,
      year: 2022,
      title: 'Flappy Speaker: Meine ersten Schritte in der Spieleentwicklung',
      images: [
        { src: '/img/flappySpeaker/title.png', caption: "Der Titelbildschirm von Flappy Speaker." },
        { src: '/img/flappySpeaker/ground.png', caption: "Ein kleines Zugeständnis. Bis zu den ersten Hindernissen kannst du einfach über den Boden rutschen." },
        { src: '/img/flappySpeaker/game.png', caption: "Ich habe mit der Schwerkraft und den Abständen zwischen den Hindernissen experimentiert, damit es sich halbwegs natürlich anfühlt, einen Lautsprecher zu fliegen." },
        { src: '/img/flappySpeaker/game2.png', caption: "Ein vielversprechender Start." },
        { src: '/img/flappySpeaker/lost.png', caption: "Das Spiel ist immer noch nicht einfach..." },
        { src: '/img/flappySpeaker/speakerGrid.png', caption: "Hier zeichne ich den Protagonisten in GIMP, Pixel für Pixel." },
        { src: '/img/flappySpeaker/discGrid.png', caption: "So stelle ich mir das mit dem CD-Brennen vor." },
        { src: '/img/flappySpeaker/vscode.png', caption: "Hier hat alles angefangen. Der ursprüngliche Lua-Code aus dem GD50-Kurs der Harvard University." },
      ],
      paragraphs: [
        "Bei einem meiner ersten Programmierprojekte musste ich herausfinden, wie man einen Lautsprecher zwischen brennenden CDs hindurchfliegen lässt.",
        "2022 habe ich den Onlinekurs GD50 der Harvard University zur Spieleentwicklung durchgearbeitet. Eine der Aufgaben war es, eine bestehende Version von Flappy Bird zu verändern. Sie war in Lua geschrieben und nutzte das Framework LÖVE 2D.",
        "Um mich mit dem Code vertraut zu machen, habe ich mit der Schwerkraft, der Kollisionserkennung und den Abständen zwischen den Hindernissen experimentiert. Außerdem kann der Lautsprecher jetzt bis zum ersten Hindernis über den Boden rutschen. So bleibt am Anfang etwas mehr Zeit, um sich zu orientieren.",
        "Für den neuen Look habe ich in GIMP eigene Pixelgrafiken gezeichnet, mit Motiven aus der Musikwelt und viel Lila.",
        "Trotz aller Bemühungen ist das Spiel immer noch ziemlich schwierig.",
      ],
      tech: [
        { label: 'Plattform', value: 'PC' },
        { label: 'Technologien', value: 'Lua, LÖVE 2D' },
        { label: 'Tools', value: 'GIMP' },
        { label: 'Kurs', value: 'Harvard GD50 — Introduction to Game Development' },
      ],
    },
  ],

  footer: {
    line1: 'entworfen & entwickelt von gianni',
    before: 'v2 mit React und Vite · v1 mit Bootstrap im Kurs ',
    linkText: '„Webtechnologien“',
    after: ' an der TU Berlin',
    courseUrl:
      'https://moseskonto.tu-berlin.de/moses/modultransfersystem/bolognamodule/beschreibung/anzeigen.html?nummer=40000&version=10',
  },
}

export default de
