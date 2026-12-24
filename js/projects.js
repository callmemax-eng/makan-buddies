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
      slug: "joey-sofa-cover",
      title: "Joey Sofa Cover campaign",
      summary: "A launch campaign for Joey’s sofa covers: ads, short films, posts and a photo shoot.",
      description: "A launch campaign for Joey’s sofa covers, from planning the shoot to the finished ads, short films, social posts and campaign photos.",
      media: [
        { file: "1.jpg", caption: "A post from the campaign", wide: true },
        { file: "2.mp4", poster: "2-poster.jpg", sound: true, caption: "teaser video" },
        { file: "3.mp4", poster: "3-poster.jpg", sound: true, caption: "Why Joey Sofa Cover?" },
        { file: "4.mp4", poster: "4-poster.jpg", sound: true, caption: "Thai ads but made in Malaysia, part 1" },
        { file: "5.mp4", poster: "5-poster.jpg", sound: true, caption: "Thai ads but made in Malaysia, part 2" },
        { file: "6.mp4", poster: "6-poster.jpg", sound: true, caption: "The Kardashians" },
        { file: "19.mp4", poster: "19-poster.jpg", sound: true, caption: "JSC documentary: behind Joey" },
        { file: "7.jpg", caption: "From the photo shoot" },
        { file: "8.jpg", caption: "From the photo shoot" },
        { file: "9.jpg", caption: "Carousel post, slide 1" },
        { file: "10.jpg", caption: "Slide 2" },
        { file: "11.jpg", caption: "Slide 3" },
        { file: "12.jpg", caption: "Slide 4" },
        { file: "13.jpg", caption: "Slide 5" },
        { file: "14.mp4", caption: "Behind the scenes" },
        { file: "15.mp4", caption: "Behind the scenes" },
        { file: "16.mp4", caption: "Behind the scenes" },
        { file: "17.mp4", caption: "Behind the scenes" },
        { file: "18.mp4", caption: "Behind the scenes" }
      ]
    },
    {
      slug: "mattress-makers-jb",
      title: "Mattress Makers JB grand opening",
      summary: "Videos and posts for the grand opening of Mattress Makers in Johor Bahru.",
      description: "Content for the grand opening of the Mattress Makers store in Johor Bahru: a teaser, videos from the day and a “moments you missed” carousel.",
      media: [
        { file: "1.mp4", poster: "1-poster.jpg", sound: true, caption: "Teaser" },
        { file: "2.mp4", poster: "2-poster.jpg", sound: true, caption: "The BASS grand opening" },
        { file: "3.mp4", poster: "3-poster.jpg", sound: true, caption: "Surprising BASS with a mattress" },
        { file: "4.mp4", poster: "4-poster.jpg", sound: true, caption: "Customise your mattress" },
        { file: "5.jpg", caption: "Carousel post, slide 1: Moments you missed" },
        { file: "6.jpg", caption: "Slide 2" },
        { file: "7.jpg", caption: "Slide 3" },
        { file: "8.jpg", caption: "Slide 4" },
        { file: "9.jpg", caption: "Slide 5" },
        { file: "10.jpg", caption: "Slide 6" },
        { file: "11.jpg", caption: "Slide 7" },
        { file: "12.jpg", caption: "Slide 8" }
      ]
    },
    {
      slug: "mattress-makers",
      title: "Mattress Makers",
      summary: "Social videos for Mattress Makers: store tours, event recaps and a behind-the-scenes series.",
      description: "Short social videos for Mattress Makers, from teasers and store tours to event recaps, episodes of their series and a look behind the factory.",
      media: [
        { file: "1.mp4", poster: "1-poster.jpg", sound: true, caption: "Teaser 2" },
        { file: "2.mp4", poster: "2-poster.jpg", sound: true, caption: "Space tour: the only mattress store you need" },
        { file: "3.mp4", poster: "3-poster.jpg", sound: true, caption: "MMJB space walkthrough" },
        { file: "4.mp4", poster: "4-poster.jpg", sound: true, caption: "MMJB event recap: the open house" },
        { file: "5.mp4", poster: "5-poster.jpg", sound: true, caption: "MMJB episode 6" },
        { file: "6.mp4", poster: "6-poster.jpg", sound: true, caption: "Episode 9" },
        { file: "7.mp4", poster: "7-poster.jpg", sound: true, caption: "Behind Mattress Makers" },
        { file: "8.mp4", poster: "8-poster.jpg", sound: true, caption: "Behind the factory" },
        { file: "9.mp4", poster: "9-poster.jpg", sound: true, caption: "Trusting the right people" },
        { file: "10.jpg", caption: "With the crew" }
      ]
    },
    {
      slug: "joey-mattress",
      title: "Joey Mattress",
      summary: "Social videos for Joey Mattress: interviews, challenges, explainers and skits.",
      description: "Short social videos for Joey Mattress, from expert interviews and buying tips to a delivery challenge, a look inside the factory and playful skits.",
      media: [
        { file: "1.mp4", poster: "1-poster.jpg", sound: true, caption: "The delivery challenge" },
        { file: "2.mp4", poster: "2-poster.jpg", sound: true, caption: "5 questions before buying a mattress" },
        { file: "3.mp4", poster: "3-poster.jpg", sound: true, caption: "Bay interview" },
        { file: "4.mp4", poster: "4-poster.jpg", sound: true, caption: "Chiropractor interview" },
        { file: "5.mp4", poster: "5-poster.jpg", sound: true, caption: "Joey sofa (self-designed log)" },
        { file: "6.mp4", poster: "6-poster.jpg", sound: true, caption: "Netflix documentary" },
        { file: "7.mp4", poster: "7-poster.jpg", sound: true, caption: "Continue my word" },
        { file: "8.mp4", poster: "8-poster.jpg", sound: true, caption: "In every sit-uation" },
        { file: "9.mp4", poster: "9-poster.jpg", sound: true, caption: "Why we compress our mattresses" }
      ]
    },
    {
      slug: "bec-leader-retreat",
      title: "BEC leader retreat",
      summary: "A series of short interview videos filmed at a church leaders’ retreat.",
      description: "A four-part series of short interview videos filmed at a BEC leader retreat, with the speaker and members sharing their thoughts on camera.",
      media: [
        { file: "1.mp4", poster: "1-poster.jpg", sound: true, caption: "The interview with Damian Prakash" },
        { file: "2.mp4", poster: "2-poster.jpg", sound: true, caption: "The lost sheep activity" },
        { file: "3.mp4", poster: "3-poster.jpg", sound: true, caption: "The challenge" },
        { file: "4.mp4", poster: "4-poster.jpg", sound: true, caption: "The final one" }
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
      slug: "vortex-malaysia",
      title: "VORTEX Malaysia website",
      summary: "Designed and built the whole website for a gym equipment brand and private club in Kuala Lumpur.",
      description: "Aleeya designed and built the whole website for VORTEX Malaysia, a gym equipment brand and private club in Kuala Lumpur. It has an equipment catalogue, gym setup services, club membership details and a layout that works on phones.",
      media: [
        { file: "1.jpg", caption: "The home page" },
        { file: "2.jpg", caption: "The equipment catalogue" },
        { file: "3.jpg", caption: "The Private Club 1013 page" },
        { file: "4.jpg", caption: "The home page on a phone" }
      ]
    },
    {
      slug: "mrvet",
      title: "Mr.Vet",
      summary: "Video editor and talent for Mr.Vet’s social videos.",
      description: "Aleeya worked on Mr.Vet’s social videos as both video editor and talent, editing the clips and appearing on camera.",
      media: [
        { file: "1.mp4", poster: "1-poster.jpg?v=2", sound: true, caption: "A visit to a new pet shop in Johor Bahru" },
        { file: "2.mp4", poster: "2-poster.jpg?v=2", sound: true, caption: "Why cats love sitting on laptops" },
        { file: "3.mp4", poster: "3-poster.jpg?v=2", sound: true, caption: "Signs your cat may have heart problems" },
        { file: "4.mp4", poster: "4-poster.jpg?v=2", sound: true, caption: "Can cats eat wet food every day?" },
        { file: "5.mp4", poster: "5-poster.jpg?v=2", sound: true, caption: "Why cats suddenly bite" },
        { file: "6.mp4", poster: "6-poster.jpg?v=2", sound: true, caption: "Why bladder stones are dangerous for cats" }
      ]
    },
    {
      slug: "farmina",
      title: "Farmina Pet Foods",
      summary: "Video editor and talent for Farmina Pet Foods’ social videos.",
      description: "Aleeya worked on Farmina Pet Foods’ social videos as both video editor and talent, editing the clips and appearing on camera.",
      media: [
        { file: "1.mp4", poster: "1-poster.jpg?v=2", sound: true, caption: "Pet Minions: choosing the right food for your pet" },
        { file: "2.mp4", poster: "2-poster.jpg?v=2", sound: true, caption: "Seria Pet Mart: the Farmina Genius Club" },
        { file: "3.mp4", poster: "3-poster.jpg?v=2", sound: true, caption: "Urban Tails: joining the Farmina Genius Club" }
      ]
    },
    {
      slug: "best-creator-award",
      title: "Best Creator Award 2025",
      summary: "Named Petour Malaysia’s top creator for fun, engaging, high-impact content.",
      description: "Petour Malaysia named Aleeya its top creator of 2025 for fun, engaging, high-impact content. Aleeya also gained more than 1 million overall post views in less than 2 weeks.",
      media: [
        { file: "1.jpg", caption: "Top Creators, August 2025" }
      ]
    },
    {
      slug: "makan-buddies-direction",
      title: "Makan Buddies creative direction",
      summary: "Moodboard, colour palette and fonts for this site, plus the food-buddy concept.",
      description: "The creative direction for this website: the tourism theme, the food-buddy idea, the moodboard, colour palette and fonts, and the design of both buddies.",
      media: [
        { file: "1.jpg", caption: "The moodboard: characters, colours, fonts and textures" },
        { file: "2.jpg", caption: "The first sketches of both buddies" },
        { file: "3.jpg", caption: "Fonts and interface style" },
        { file: "4.jpg", caption: "Page layout plans for the five pages" }
      ]
    },
    {
      slug: "photography",
      title: "Photography",
      summary: "Graduation, couple and family portraits, shot on location.",
      description: "Aleeya photographs graduation, couple and family portraits on location, from big group shots to quiet close-ups. See more at @lensatasya_.",
      media: [
        { file: "1.jpg", caption: "Two friends, one graduation walk" },
        { file: "2.jpg", caption: "The whole graduation crew" },
        { file: "3.jpg", caption: "Graduation day smiles" },
        { file: "4.jpg", caption: "A graduate portrait" },
        { file: "5.jpg", caption: "Celebrating together" },
        { file: "6.jpg", caption: "Portrait in warm light" },
        { file: "7.jpg", caption: "By the lake" },
        { file: "8.jpg", caption: "Family laughs, in colour and black and white" }
      ]
    }
  ]
};
