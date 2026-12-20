// All site copy lives here, keyed by language.
// DE and EL live in src/i18n/; fields missing there fall back to EN via getContent().

import de from './i18n/de.js'
import el from './i18n/el.js'

const en = {
  pageTitle: 'Gianni — Software Engineer',
  projectLabels: {
    number: 'nr.',
    previous: 'previous image',
    next: 'next image',
    goTo: 'go to image',
    audioFallback: 'Your browser does not support the audio element.',
  },
  nav: {
    about: 'about',
    projects: 'projects',
  },

  hero: {
    kicker: '// welcome to my portfolio',
    greeting: 'gianni.',
    tagline: "software engineer & computer science master's student.",
    cta: 'view projects',
    intro:
      "Hi, I'm Gianni. I enjoy figuring out how things work, how they break, and how to build them better. My interests range from machine learning and distributed systems to cybersecurity and spatial computing.",
  },

  about: {
    heading: 'about me',
    paragraphs: [
      "My interest in computer science grew out of gaming, tinkering with software, and figuring out how to jailbreak devices. Somewhere along the way, I developed a genuine appreciation for the engineering behind the things I was trying to take apart.",
      "These days, I'm spending most of my time deepening my understanding of machine learning and infrastructure. I'm particularly interested in adversarial machine learning, which brings together several of the things I enjoy about computer science.",
      "I also have a soft spot for human-computer interaction. I've worked on mixed-reality applications for Apple Vision Pro and am currently exploring the digital reconstruction of art objects in Unity.",
      "I spent a semester studying in Japan, where I took my first steps into data science and fell down a rabbit hole of experimental electronic music. I'm still learning Japanese.",
    ],
    skillsHeading: 'skill & languages',
    skills: [
      { label: 'Programming Languages', value: 'Python, C, Swift' },
      { label: 'Machine Learning & Data Science', value: 'PyTorch, scikit-learn, NumPy, Pandas' },
      { label: 'Backend Development & Databases', value: 'Django, Flask, MySQL, MongoDB' },
      { label: 'DevOps & IT Infrastructure', value: 'Linux, Git, Docker, Kubernetes, Vagrant' },
      { label: '3D & Spatial Computing', value: 'Unity, Reality Composer Pro, Blender' },
      { label: 'Languages', value: 'German (Native), English (Fluent), Greek (Heritage), Japanese (N4)' },
      { label: 'Interests', value: 'Electronic Music Production & Sound Synthesis (Max/MSP, Ableton Live), CTFs' },
    ],
  },

  projectsHeading: 'projects',

  projects: [
    {
      id: 'ctf',
      nr: 0,
      year: 2026,
      title: 'Cybersecurity CTF Platform',
      shortTitle: 'Cybersecurity CTF-Plattform',
      images: [
        { src: '/img/ctf/flag.png', caption: "One of the first flags, hiding in a member's profile." },
        { src: '/img/ctf/code.png', caption: "A look at the Django backend, complete with a rather conveniently forgotten TODO." },
        { src: '/img/ctf/cctv.png', caption: "An internal CCTV dashboard. Someone left a sticky note in the server room." },
        { src: '/img/ctf/nmap.png', caption: "Exploring the virtual network with Nmap." },
        { src: '/img/ctf/win.png', caption: "Three virtual machines later, the final flag." },
      ],
      paragraphs: [
        "Building a Capture the Flag (CTF) challenge turned out to be an interesting change of perspective. This time, I got to introduce vulnerabilities on purpose.",
        "I built a Django web application that serves as the entry point to a network of three virtual machines. Participants start by identifying and exploiting vulnerabilities in the application, eventually gaining shell access and exploring the underlying network to find the remaining flags.",
        "I wanted the challenge to be easy to set up, regardless of the participant's operating system. Using Vagrant, I automated the provisioning of the entire environment so that students can get started with a single command.",
      ],
      tech: [
        { label: 'Platform', value: 'Web, Virtual Machines' },
        { label: 'Languages', value: 'Python, Bash, HTML/CSS' },
        { label: 'Framework', value: 'Django' },
        { label: 'Tools', value: 'Vagrant, Nmap, Git' },
      ],
    },
    {
      id: 'thesis',
      nr: 1,
      year: 2025,
      title: 'Making Data Privacy Tangible with Apple Vision Pro',
      shortTitle: "Immersive Mixed Reality (Bachelor's Thesis)",
      images: [
        {
          src: '/img/thesis/addison.png',
          caption: 'Listening to music on a physical smartphone. The little floating spheres represent the data being collected along the way.',
        },
        {
          src: '/img/thesis/blender.png',
          caption: 'The virtual companion I modeled from scratch in Blender, complete with a rather fashionable purple hat.',
        },
        {
          src: '/img/thesis/reality composer.png',
          caption: 'Assembling the virtual scene in Reality Composer Pro, including a digital counterpart of the physical portal.',
        },
        {
          src: '/img/thesis/xcode.png',
          caption: 'A look at the SwiftUI code behind the floating menus. Even buttons need somewhere to live in 3D space.',
        },
      ],
      paragraphs: [
        "How do you explain to a ten-year-old what happens to their data when they listen to music on their phone?",
        "For my bachelor's thesis, I built a mixed-reality application for Apple Vision Pro that lets children explore how everyday devices collect data and how that data can be used to build a profile of them.",
        "Listening to music on a physical smartphone, for example, causes small virtual spheres representing individual pieces of information to appear around the device. Children can pick them up and bring them to a virtual portal, where a companion character explains what can be inferred from the information they've collected.",
        "One of the more interesting problems was getting objects that live in different coordinate systems to interact with each other. I used image tracking to anchor virtual content to physical objects. To detect collisions, I converted each object's local position into a shared coordinate space relative to the user. I could then save that position and use it to recreate the object in a different coordinate system without it appearing to move.",
        "Building on a concept developed in a previous master's thesis, I implemented the application using SwiftUI, RealityKit, ARKit, and Combine. I also modeled the companion character from scratch in Blender.",
      ],
      tech: [
        { label: 'Platform', value: 'Apple Vision Pro (visionOS)' },
        { label: 'Technologies', value: 'SwiftUI, RealityKit, ARKit, Combine, Blender, Reality Composer Pro' },
        { label: 'Focus', value: 'Mixed Reality, Spatial Interaction, Data Privacy Education' },
      ],
    },
    {
      id: 'unity',
      nr: 2,
      year: 2024,
      title: 'VR Escape Room: Navigation in Virtual Environments',
      shortTitle: 'Unity Game Development',
      images: [
        { src: '/img/unity/poster.png', caption: "Our research poster, summarizing a semester's worth of work on getting people to find their way around in VR." },
        { src: '/img/unity/hamster.png', caption: "Meet Gary. A surprisingly large portion of my time went into deciding when this hamster should appear and what he should say." },
        { src: '/img/unity/ants.png', caption: "When in doubt, follow the ants." },
        { src: '/img/unity/minimap.png', caption: "For those who prefer a more conventional approach to navigation, we also built an expandable 3D minimap." },
        { src: '/img/unity/sliding_puzzle.png', caption: "One of the puzzles standing between the player and the next level." },
        { src: '/img/unity/game soundtrack.png', caption: "An opportunity to put all those hours spent in Ableton Live to academic use." },
      ],
      paragraphs: [
        "As part of a human-computer interaction course, two teammates and I built a VR escape room for the Meta Quest 3. We explored different ways of guiding players through the environment, including a compass, an expandable minimap, and a trail of ants that leads them to their next objective.",
        "I spent a fair amount of time programming Gary, a hamster who accompanies the player throughout the game. I implemented his behavior using a finite state machine, determining when and where he appears and what he has to say depending on the player's progress.",
        "I also developed a timed challenge that we called Dark Mode, a slightly tongue-in-cheek take on the popularity of dark themes and an opportunity to study how players navigate under time pressure.",
        "Alongside development, I took on the role of Scrum Master for our team of three. We managed our sprints in Jira and introduced a weekly ritual we called Merge Mondays to keep our Git branches from drifting too far apart.",
        "I also composed the game's soundtrack in Ableton Live. You can listen to it below.",
      ],
      audio: { src: '/img/unity/game soundtrack.wav', label: 'game soundtrack' },
      tech: [
        { label: 'Platform', value: 'Meta Quest 3' },
        { label: 'Technologies', value: 'Unity, C#, OpenXR, NavMesh' },
        { label: 'Collaboration', value: 'Scrum, Jira, Git, GitHub' },
        { label: 'Audio', value: 'Ableton Live' },
      ],
    },
    {
      id: 'spotify',
      nr: 3,
      year: 2023,
      title: 'Predicting Song Popularity on Spotify',
      shortTitle: 'Data Science Research Report',
      images: [
        { src: '/img/report/report1.png', caption: "Getting acquainted with some of the most-streamed songs on Spotify in 2023." },
        { src: '/img/report/report2.png', caption: "A closer look at the distribution of musical keys. C♯ seems to be having a good year." },
        { src: '/img/report/report3.png', caption: "Exploring some of Spotify's more interesting metrics, including \"liveness\" and \"speechiness.\"" },
        { src: '/img/report/report4.png', caption: "Splitting the dataset into training and test sets and fitting a linear regression model using scikit-learn." },
        { src: '/img/report/report5.png', caption: "Comparing predicted and actual stream counts. Ideally, all those little blue dots would sit on the red line." },
        { src: '/img/report/report6.png', caption: "Apparently, the music industry can rest easy knowing I haven't figured out the formula for a hit song just yet." },
      ],
      paragraphs: [
        "During my semester abroad in Japan, I took my first steps into data science. Given how much time I was spending listening to and making music at the time, Spotify seemed like a good place to start.",
        "We wanted to find out whether we could predict a song's streaming numbers based on its musical characteristics. Using a dataset of Spotify's most-streamed songs, we explored features such as tempo, key, energy, and what Spotify refers to as \"danceability.\"",
        "We cleaned and explored the data in Python, trained three linear regression models using different combinations of features, and compared their predictions against actual streaming numbers.",
        "As it turns out, knowing how danceable a song is doesn't tell you very much about how many people will listen to it. One of our strongest predictors was the number of playlists a song appeared on, which introduced an interesting chicken-and-egg problem. Popular songs end up on more playlists, and appearing on more playlists can make a song more popular.",
        "It was an early lesson in how a model can get better at predicting something while telling you surprisingly little about why it happens.",
      ],
      footnote: "For what it's worth, C♯ was the most common key among the top 100 songs in our dataset.",
      tech: [
        { label: 'Language', value: 'Python (Jupyter Notebooks)' },
        { label: 'Libraries', value: 'Pandas, scikit-learn, Matplotlib, Seaborn' },
        { label: 'Focus', value: 'Exploratory Data Analysis, Feature Selection, Linear Regression' },
      ],
    },
    {
      id: 'flappy',
      nr: 4,
      year: 2022,
      title: 'Flappy Speaker: My First Steps in Game Development',
      shortTitle: 'Flappy Speaker',
      images: [
        { src: '/img/flappySpeaker/title.png', caption: "The title screen of Flappy Speaker." },
        { src: '/img/flappySpeaker/ground.png', caption: "A small concession to the player. You can slide along the ground until the first set of obstacles arrives." },
        { src: '/img/flappySpeaker/game.png', caption: "Experimenting with gravity and the distance between obstacles to make flying a loudspeaker feel somewhat natural." },
        { src: '/img/flappySpeaker/game2.png', caption: "Off to a promising start." },
        { src: '/img/flappySpeaker/lost.png', caption: "The game is still not easy..." },
        { src: '/img/flappySpeaker/speakerGrid.png', caption: "Drawing the protagonist in GIMP, one pixel at a time." },
        { src: '/img/flappySpeaker/discGrid.png', caption: "My interpretation of what it means to burn a CD." },
        { src: '/img/flappySpeaker/vscode.png', caption: "Where it all started. The original Lua code provided as part of Harvard's GD50 course." },
      ],
      paragraphs: [
        "One of my first programming projects involved figuring out how to get a loudspeaker to fly between burning CDs.",
        "In 2022, I worked through Harvard's online game development course, GD50. One of the assignments was to modify an existing implementation of Flappy Bird written in Lua using the LÖVE 2D framework.",
        "I spent some time getting familiar with the codebase, experimenting with gravity, collision detection, and the distance between obstacles. I also made it possible to slide along the ground before reaching the first obstacle, giving players a little more time to get their bearings.",
        "For the visual overhaul, I drew my own pixel art in GIMP and gave the game a purple, music-themed aesthetic.",
        "Despite my best efforts, the game is still quite difficult.",
      ],
      tech: [
        { label: 'Platform', value: 'PC' },
        { label: 'Technologies', value: 'Lua, LÖVE 2D' },
        { label: 'Tools', value: 'GIMP' },
        { label: 'Course', value: 'Harvard GD50 — Introduction to Game Development' },
      ],
    },
  ],

  footer: {
    line1: 'designed & built by gianni',
    before: 'v2 (react + vite) · v1 built with bootstrap in ',
    linkText: '"Webtechnologien"',
    after: ' @ TU Berlin',
    courseUrl:
      'https://moseskonto.tu-berlin.de/moses/modultransfersystem/bolognamodule/beschreibung/anzeigen.html?nummer=40000&version=10',
  },
}

const translations = { en, de, el }

// Merge requested language over EN so missing fields fall back gracefully.
export function getContent(lang = 'en') {
  if (lang === 'en' || !translations[lang]) return en
  return { ...en, ...translations[lang] }
}

export const availableLanguages = Object.keys(translations)
