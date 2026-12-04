/*
  PRINT CATALOG DATA
  ------------------
  Add, edit, delete or reorder entries below. The page shows them in this order,
  and builds the category pills and show/movie dropdown from them automatically.

  id       unique number or text
  title    name of the print
  series   specific show, movie or game
  category broad collection (e.g. "Anime", "Marvel", "Gaming", "Original")
  image    relative path, e.g. "images/print-1.jpg" (case-sensitive on GitHub Pages)

  All prints are A3 with shared pricing, so there are no price or size fields.
*/
const PRINTS = [
  { id: 1,  title: "Gojo",        series: "Jujutsu Kaisen",       category: "Anime",    image: "images/gojo.jpg" },
  { id: 2,  title: "Maki",       series: "Jujutsu Kaisen",       category: "Anime",    image: "images/maki.jpg" },
  { id: 3,  title: "Yuta",       series: "Jujutsu Kaisen",       category: "Anime",    image: "images/yuta.jpg" },
  { id: 4,  title: "Yuji",        series: "Jujutsu Kaisen",       category: "Anime",    image: "images/yuji.jpg" },
  { id: 5,  title: "Sukuna",        series: "Jujutsu Kaisen",           category: "Anime",   image: "images/sukuna.jpg" },
  { id: 6,  title: "Chainsaw man",        series: "Chainsaw man",       category: "Anime",    image: "images/chainsawman.jpg" },
  { id: 7,  title: "Michael Jordan",       series: "NBA",       category: "Sports",    image: "images/mj.jpg" },
  { id: 8,  title: "Rick O'connell",       series: "The Mummy",       category: "Movies",    image: "images/Rick-oconnell.jpg" },
  { id: 9,  title: "Tobey Maguire - Spider-man",        series: "Spider-man",       category: "Marvel",    image: "images/Spiderman-Tobey.jpg" },
  { id: 10,  title: "Tom Holland - Spider-man",        series: "Spider-man",       category: "Marvel",    image: "images/Spiderman-Tom.jpg" },
  { id: 11,  title: "Andrew Garfield - Spider-man",        series: "Spider-man",       category: "Marvel",    image: "images/Spiderman-Andrew.jpg" },
  { id: 12,  title: "Carmy - The Bear",        series: "The Bear",       category: "TV",    image: "images/The-Bear.jpg" },
  { id: 13,  title: "Aragorn",        series: "The Lord of the Rings",       category: "Movies",    image: "images/aragorn.jpg" },
  { id: 14,  title: "Lucy",        series: "Fallout",       category: "TV",    image: "images/fallout.jpg" },
  { id: 15,  title: "Wednesday Addams",        series: "Wednesday",       category: "TV",    image: "images/wednesday.jpg" },
  { id: 16,  title: "Eddie Munson",        series: "Stranger Things",       category: "TV",    image: "images/eddie.jpg" },
  { id: 17,  title: "Steve Harrington",        series: "Stranger Things",       category: "TV",    image: "images/steve.jpg" },
  { id: 18,  title: "Billy Butcher",        series: "The Boys",       category: "TV",    image: "images/butcher.jpg" },
  { id: 19,  title: "Master Chief",        series: "Halo",       category: "TV",    image: "images/halo.jpg" },
  { id: 20,  title: "Charlie",        series: "It's Always Sunny in Philadelphia",       category: "TV",    image: "images/charlie.jpg" },
  { id: 21,  title: "Mac",        series: "It's Always Sunny in Philadelphia",       category: "TV",    image: "images/mac.jpg" },
  { id: 22,  title: "Frank",        series: "It's Always Sunny in Philadelphia",       category: "TV",    image: "images/frank.jpg" },
  { id: 23,  title: "Dennis",        series: "It's Always Sunny in Philadelphia",       category: "TV",    image: "images/dennis.jpg" },
  { id: 24,  title: "Dee",        series: "It's Always Sunny in Philadelphia",       category: "TV",    image: "images/dee.jpg" },
  { id: 25,  title: "Vessel",        series: "Sleep Token",       category: "Music",    image: "images/sleep-token.jpg" },
  { id: 26,  title: "Lazlo",        series: "What we do in the Shadows",       category: "TV",    image: "images/lazlo.jpg" },
  { id: 27,  title: "Bad Omens",        series: "The Death of Peace of Mind",       category: "Music",    image: "images/bad-omens.jpg" },
  { id: 28,  title: "Tanjiro Kamado",        series: "Demon Slayer",       category: "Anime",    image: "images/demon-slayer.jpg" },
  { id: 29,  title: "Sun Jin-woo",        series: "Solo Leveling",       category: "Anime",    image: "images/solo-leveling.jpg" },
  { id: 30,  title: "Momo",        series: "DanDaDan",       category: "Anime",    image: "images/momo.jpg" },
  { id: 31,  title: "Okarun",        series: "DanDaDan",       category: "Anime",    image: "images/okarun.jpg" },
  { id: 32,  title: "Jiji",        series: "DanDaDan",       category: "Anime",    image: "images/jiji.jpg" },
  { id: 33,  title: "Fullmetal Alchemist",        series: "Fullmetal Alchemist",       category: "Anime",    image: "images/fullmetal.jpg" },
  { id: 31,  title: "Vi",        series: "Arcane",       category: "Anime",    image: "images/vi.jpg" },
  { id: 32,  title: "Jinx",        series: "Arcane",       category: "Anime",    image: "images/jinx.jpg" },
  { id: 33,  title: "Jinx 2",        series: "Arcane",       category: "Anime",    image: "images/jinx2.jpg" },
  { id: 34,  title: "Jayce",        series: "Arcane",       category: "Anime",    image: "images/jayce.jpg" },
  { id: 35,  title: "Jayce 2",        series: "Arcane",       category: "Anime",    image: "images/jayce2.jpg" },
  { id: 36,  title: "Caitlyn",        series: "Arcane",       category: "Anime",    image: "images/caitlyn.jpg" },
  { id: 37,  title: "Ekko",        series: "Arcane",       category: "Anime",    image: "images/ekko.jpg" },
  { id: 38,  title: "Heimerdinger",        series: "Arcane",       category: "Anime",    image: "images/heimerdinger.jpg" },
  { id: 39,  title: "Invincible",        series: "Invincible",       category: "TV",    image: "images/invincible.jpg" },
  { id: 40,  title: "Daredevil",        series: "Daredevil",       category: "Marvel",    image: "images/daredevil.jpg" },
  { id: 41,  title: "The Punisher",        series: "The Punisher",       category: "Marvel",    image: "images/punisher.jpg" },
  { id: 42,  title: "The Mandalorian",        series: "The Mandalorian",       category: "Star Wars",    image: "images/mando.jpg" },
  { id: 43,  title: "Darth Vader",        series: "Star Wars",       category: "Star Wars",    image: "images/darth-vader.jpg" },
  { id: 43,  title: "Darth Vader and Obi-wan",        series: "Obi-Wan Kenobi",       category: "Star Wars",    image: "images/darth-vader2.jpg" },
  { id: 44,  title: "Scarlet Witch",        series: "Marvel",       category: "Marvel",    image: "images/scarlet-witch.jpg" },
  { id: 45,  title: "Venom",        series: "Spider-man",       category: "Marvel",    image: "images/venom.jpg" },
  { id: 46,  title: "Spider-man",        series: "Spider-man",       category: "Marvel",    image: "images/spiderman.jpg" },
  { id: 47,  title: "Spider Gwen",        series: "Spider-verse",       category: "Marvel",    image: "images/gwen.jpg" },
  { id: 48,  title: "Yelena Belova",        series: "Black Widow",       category: "Marvel",    image: "images/yelena.jpg" },
  { id: 49,  title: "Natasha Romanoff",        series: "Black Widow",       category: "Marvel",    image: "images/natasha.jpg" },
  { id: 50,  title: "Deadpool and Wolverine",        series: "Deadpool and Wolverine",       category: "Marvel",    image: "images/deadpool.jpg" },
  { id: 51,  title: "Galadriel",        series: "The Rings of Power",       category: "TV",    image: "images/galadriel.jpg" },
  { id: 52,  title: "Cal kestis",        series: "Jedi: Survivor",       category: "Star Wars",    image: "images/cal.jpg" },
];
