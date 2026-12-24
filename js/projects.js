/* =====================================================================
   Makan Buddies: the projects behind each "What I served" card.

   HOW TO EDIT (on GitHub, the pencil icon on this file):
   - title / summary: the card on Our Menu and the top of the project page.
   - description: the longer text on the project page.
   - media: one line per photo or video, in the order you want them.
       file    = the file name inside assets/<person>/<project>/
       caption = the white text shown over the bottom of the picture.
       wide: true (optional) = stretch it across the full width, on top.
       sound: true (optional, videos) = keep the sound and show a play button.
       poster: "1-poster.jpg" (optional, videos) = the picture shown before it plays.
     Upload the files into that folder with exactly these names.
     Photos: .jpg or .png. Videos: .mp4 (under about 25 MB each).
   - cover.jpg in the same folder becomes the picture on the card.
   Keep the quotes and commas as they are.
   ===================================================================== */
window.MB_PROJECTS = {
  maxwell: [
    {
      slug: "shoebot",
      title: "ShoeBot",
      summary: "My first freelance job: videos and posts for a shoe-cleaning locker brand.",
      description: "My first freelance project, for a client who reached out to me. I made ShoeBot’s videos, from who they are to how their shoe-cleaning lockers work, plus a social media carousel.",
      media: [
        { file: "1.mp4", poster: "1-poster.jpg", sound: true, caption: "Who is ShoeBot" },
        { file: "2.mp4", poster: "2-poster.jpg", sound: true, caption: "How to use ShoeBot" },
        { file: "3.mp4", poster: "3-poster.jpg", sound: true, caption: "A day with ShoeBot" },
        { file: "4.mp4", poster: "4-poster.jpg", sound: true, caption: "Behind the workshop" },
        { file: "5.jpg", caption: "Carousel post, slide 1: We’re sorry for the delay" },
        { file: "6.jpg", caption: "Slide 2: 500+ shoe cleaning orders during the marathon" },
        { file: "7.jpg", caption: "Slide 3: Our mission" },
        { file: "8.jpg", caption: "Slide 4: Thank you for trusting ShoeBot" },
        { file: "9.jpg", caption: "Slide 5: Here’s to more fresh kicks together" }
      ]
    },
    {
      slug: "sheep-campaign",
      title: "Sheep Campaign",
      summary: "A marketing campaign teasing Joey Mattress’s new flagship store.",
      description: "A marketing campaign teasing Joey Mattress’s new flagship store, taken from the first idea through filming, editing and the final designs.",
      media: [
        { file: "7.jpg", caption: "The crew, actors and everyone behind the video", wide: true },
        { file: "1.jpg", caption: "Filming the outdoor scene early in the morning" },
        { file: "2.jpg", caption: "Setting the scene" },
        { file: "3.mp4", caption: "Behind the scenes with the actor and the sheep" },
        { file: "4.jpg", caption: "Our filming checklist" },
        { file: "5.mp4", caption: "Behind the scenes of the indoor scene" },
        { file: "6.jpg", caption: "Mum and dad with our child actor" }
      ]
    },
    {
      slug: "ypc-corporate-video",
      title: "YPC corporate video",
      summary: "Script and shot list for the college’s campus video.",
      description: "The script and shot list for YPC International College’s campus video.",
      media: [
        { file: "1.mp4", caption: "Caption for video 1" },
        { file: "2.jpg", caption: "Caption for photo 2" },
        { file: "3.jpg", caption: "Caption for photo 3" },
        { file: "4.jpg", caption: "Caption for photo 4" }
      ]
    },
    {
      slug: "thunder-scopes",
      title: "Thunder Scopes UX review",
      summary: "Usability review and redesign of a telescope shop.",
      description: "A usability review of an online telescope shop, and a redesign that fixes what users struggled with.",
      media: [
        { file: "1.jpg", caption: "Caption for photo 1" },
        { file: "2.jpg", caption: "Caption for photo 2" },
        { file: "3.jpg", caption: "Caption for photo 3" },
        { file: "4.jpg", caption: "Caption for photo 4" }
      ]
    },
    {
      slug: "vlog-workshop",
      title: "VLOG workshop",
      summary: "Hosted and spoke at a college vlogging workshop.",
      description: "Hosting and speaking at a vlogging workshop for students at the college.",
      media: [
        { file: "1.jpg", caption: "Everyone who joined the workshop", wide: true },
        { file: "2.jpg", caption: "Interacting with the students" },
        { file: "3.jpg", caption: "Content Crash Course 101" },
        { file: "4.jpg", caption: "With the workshop team" }
      ]
    }
  ],
  aleeya: [
    {
      slug: "best-creator-award",
      title: "Best Creator Award 2025",
      summary: "Named Petour Malaysia’s top creator for fun, engaging, high-impact content.",
      description: "Petour Malaysia named Aleeya its top creator of 2025 for fun, engaging, high-impact content.",
      media: [
        { file: "1.jpg", caption: "Caption for photo 1" },
        { file: "2.jpg", caption: "Caption for photo 2" },
        { file: "3.jpg", caption: "Caption for photo 3" },
        { file: "4.mp4", caption: "Caption for video 4" }
      ]
    },
    {
      slug: "content-creator-live-host",
      title: "Content creator and live host",
      summary: "Petour Malaysia, 2025 to now: social content, live sessions, brand collabs, campaigns and event booths.",
      description: "At Petour Malaysia since 2025: creating social content, hosting live sessions, and helping with brand collaborations, campaigns and event booths.",
      media: [
        { file: "1.mp4", caption: "Caption for video 1" },
        { file: "2.jpg", caption: "Caption for photo 2" },
        { file: "3.jpg", caption: "Caption for photo 3" },
        { file: "4.jpg", caption: "Caption for photo 4" }
      ]
    },
    {
      slug: "student-representative",
      title: "Student Representative",
      summary: "2024 to 2026: voiced student ideas and helped plan campus events and campaigns.",
      description: "From 2024 to 2026, a voice for students’ ideas and feedback, and part of the team planning campus events and campaigns.",
      media: [
        { file: "1.jpg", caption: "Caption for photo 1" },
        { file: "2.jpg", caption: "Caption for photo 2" },
        { file: "3.jpg", caption: "Caption for photo 3" },
        { file: "4.jpg", caption: "Caption for photo 4" }
      ]
    },
    {
      slug: "makan-buddies-direction",
      title: "Makan Buddies creative direction",
      summary: "Moodboard, colour palette and fonts for this site, plus the food-buddy concept.",
      description: "The creative direction for this website: the tourism theme, the food-buddy idea, the moodboard, colour palette and fonts, and the design of both buddies.",
      media: [
        { file: "1.jpg", caption: "Caption for photo 1" },
        { file: "2.jpg", caption: "Caption for photo 2" },
        { file: "3.jpg", caption: "Caption for photo 3" },
        { file: "4.jpg", caption: "Caption for photo 4" }
      ]
    }
  ]
};
