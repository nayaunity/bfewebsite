import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';

const adapter = new PrismaLibSQL({
  url: process.env.DATABASE_URL,
  authToken: process.env.DATABASE_AUTH_TOKEN,
  intMode: 'number',
});

const prisma = new PrismaClient({ adapter });

const SLUG = 'how-to-build-your-own-footage-bot';
const SKOOL_URL = 'https://www.skool.com/disgustingly-paid/about';
const GROK_URL =
  'https://x.ai/bot?utm_source=naya-bere&utm_medium=creator&utm_campaign=evergreen_oct2026&utm_content=instagram_post1';

const content = `This is a written tutorial for doing this yourself. The full video tutorial and the Scout plugin itself, ready to install, are both inside my Skool community. Check it out here: [Join Disgustingly Paid on Skool](${SKOOL_URL})

## What You'll Need

- **A Grok Bot.** [Get a Grok Bot](${GROK_URL}) and give it one job: finding the right clip for every line of your script. Mine is named Scout.
- **A footage library.** Air, Google Drive, Dropbox, iCloud or Apple Photos, Frame.io, or a local folder or external drive all work. Mine is Air.
- **An email address for the bot**, not your personal inbox. You'll use it to share cloud libraries so the bot can sign in as itself.
- **A spreadsheet for the index.** Google Sheets works well, because you can filter it and share it with the same email.

Write your rules down before you start, then hand them to the bot in the prompts below. The ones that matter most: which folders the bot should skip, which it should log but never use, whether other people's faces can appear, what to do about logos, and any outfits, rooms, or clips you never want on screen again.

This is the free Scout guide from Morning with Sterling, Episode 1. It's the exact workflow Scout, my footage bot, uses: how the library was opened, how all **1,836** videos were reviewed, how the spreadsheet was built, and how Scout then picks a clip for every line of a script.

You can copy this with your own Grok Bot. You don't need a team of bots on day one. Start with one footage bot and this process. Almost every step below is a prompt you hand to the bot. You're not doing this by hand. You're directing it.

## What you'll have when you're done

1. A footage bot with access to your footage library, signed in as itself where the tool allows that, or working from a folder you've given it.
2. A searchable spreadsheet with one row per video, built by the bot. Each row describes what is on screen by the second, so the bot can find a shot without rewatching the whole library.
3. A usage log and a banned list, kept up to date by the bot.
4. A repeatable prompt that matches one strong clip to every line of a new script.

## Step 1. Give the bot access to your footage

This is the one step you do by hand, because it happens inside your footage tool's own sharing screen, not inside a chat with the bot. The bot should get into your footage library as itself. Don't have it borrow your login.

Use the method that matches where your footage lives:

- **Air.** Open the board, click the people icon (Invite to board), enter the bot's email, and choose Commenter or Viewer so it can download without editing or deleting anything.
- **Google Drive.** Select the folder, click Share, enter the bot's email, choose Viewer, and click Share.
- **Dropbox.** Hover the folder, click Share, then Add people, enter the bot's email, choose can view, and click Share.
- **Frame.io.** Open the project, click the People icon, enter the bot's email with view-and-download access, and click Add. Or use a Share link with downloads turned on.
- **iCloud Drive.** Share the folder, choose Share a Link, set access to People you choose, and set permissions to Can view or download.
- **iCloud Photos or Apple Photos.** Create a Shared Album and invite the bot's email, or export the videos into a regular folder and share that folder instead.
- **A local folder or hard drive.** Copy the footage folder onto the bot's computer, or point it at a folder already there. No email invite needed.

If you keep the index in Google Sheets, share that spreadsheet with the bot's email too. Once access is ready, everything else below is a prompt.

Prompt to paste:

\`\`\`
You are my footage bot. I am going to give you access to my
footage in [your footage tool] so you can work as yourself,
not as me.

The email to use is: [your bot's email, not mine]
The board, folder, album, project link, or folder path is:
[paste it here]

When I tell you access is ready, open [your footage tool]
(or the folder I copied to your computer). If a sign-in or
confirmation screen appears, stop so I can complete it.
Then confirm you can see the folders and videos. Do not
download or copy anything yet.
\`\`\`

This is the written version of Step 1. I walk through the real sign-in and invite flow on video, and I share the connector plugin itself, inside Disgustingly Paid. Check it out here: [Join here](${SKOOL_URL})

## Step 2. Hand the bot your rules, then have it map the library

Don't download or copy a single video yourself. Give the bot the rules below and let it do the mapping.

Prompt to paste:

\`\`\`
You are my footage bot. My videos live in [your footage tool]:
[paste the board, folder, album, or project link, or the
folder path]

Before you download or copy anything, map every folder and
subfolder (or board, album, or project). For each one, list
the folder name, the number of videos, and each video's own
link or file path. Then show me the full list and wait.

Rules for the map:
- Skip these folders completely: [for example, talking-head and
  voiceover folders]
- Log these folders but tag them "never use": [any archive or
  old work you do not want in future videos]
- Only count videos, not photos
- Do not download or copy a whole library or a zip

Also confirm these standing rules before you start indexing:
- I am the person on camera, unless I say otherwise
- Visible faces of other people should be flagged. Backs of
  heads, distant crowds, and blurred background people are fine
- Logos and branded items should be listed so we can decide
  later. On a sponsored video, other logos are not allowed
  unless I pre-approve them
- Eye-level shots only. Flag low, up-the-chin angles
- If I later ban a clip, outfit, or setting, add it to a banned
  list and never use it again
\`\`\`

Look over the list the bot gives you and reply "approved," or correct anything that's off, before moving to Step 3.

## Step 3. Have the bot review every video and build the spreadsheet

This is the step that took the longest for Scout: 1,836 rows, one per video, each with a second-by-second timeline. You're not watching the footage. The bot is.

Give it this one prompt. It builds its own header row, works in small batches, and fills in every column itself.

Prompt to paste:

\`\`\`
Now build the index in the spreadsheet I shared with you. Create
a header row with these columns if it doesn't already exist:

clip_id, file_name, board_or_folder, source_url, duration_seconds,
resolution, orientation, frame_rate, hdr, capture_date, file_size,
city_or_trip, specific_location, indoor_or_outdoor, time_of_day,
lighting, you_on_screen, how_much_you_are_on_screen,
face_clearly_visible, framing, camera_angle, camera_support,
outfit, hair, actions_by_the_second, action_tags,
items_in_the_shot, logos_or_brands_visible,
stranger_faces_visible, mood, smiling_or_looking_at_camera,
best_few_seconds, good_closer, setup_or_stop_moments,
quality_issues, quality_rating_1_to_5, safe_for_sponsored_videos,
usage_rules, content_themes, search_tags, notes, contact_sheet,
date_indexed, codec, gps, device, local_copy, also_on_other_boards

Freeze that header row and turn on filters.

Use the folder map I approved. Work in small batches of 5 to 10
videos. Download or open one clip at a time, never a whole
library or a zip. For each clip:

1. Read the file details (length, resolution, orientation, frame
   rate, HDR, capture date, device)
2. Make a contact sheet of real frames through the clip, about
   one frame per second, and look at those frames. Do not log
   from the file name or a thumbnail
3. Add one row to the spreadsheet. The actions_by_the_second field
   must be a timeline with seconds, like "walking 0-4s, sits 4-6s,
   typing 6-12s". Put each clip's own link, or its file path, in
   source_url
4. If you downloaded a copy from the cloud, delete that local
   copy after you log it, unless that file is already being
   used in a current edit. Do not delete the only copy of a
   file I placed on your computer
5. Keep a resume note: last clip done, next folder, anything
   you could not quite see

For the judgment columns: best_few_seconds should be a steady,
sharp, on-subject window, usually 2 to 4 seconds, skipping the
first and last 3 seconds of clips over 8 seconds. quality_rating
is 1 to 5, compared with my best-looking clips. safe_for_sponsored_videos
is "no" if other logos or stranger faces appear, or if the clip
comes from a folder that belongs to a different sponsor.
usage_rules should state the folder-level rule, such as
"no restriction," "non-sponsored videos only," or "never use."

Show me progress after each batch. If you are unsure about a
face, a logo, an angle, or a moment between frames, flag it
instead of guessing.
\`\`\`

The spreadsheet template with every one of these columns already built, plus the video of me filling it in with real footage, lives inside my Skool community. Check it out here: [Join Disgustingly Paid on Skool](${SKOOL_URL})

## Step 4. Have the bot check its own counts

Don't manually count anything. Ask the bot to audit itself.

Prompt to paste:

\`\`\`
Run a coverage check. For every folder we agreed to index,
compare: the number of videos in that folder, the number you
processed, and the number of rows in the spreadsheet. List any
gaps, then download or open and index only the missing videos,
still one at a time.

When the counts match, confirm:
- one row per video, no duplicate files
- every row has its own link or file path
- skipped folders are still out of the sheet
- "never use" folders are in the sheet and clearly tagged
- blank fields in earlier rows are filled from real frames

Show me the final count and the gap list before we move on.
\`\`\`

That check is how Scout caught 40 videos that hadn't been indexed yet, went back, and finished them.

## Step 5. Have the bot set up and maintain a usage log and banned list

The bot keeps these two lists so you never reuse the same shots too often, or bring back a clip you already rejected.

Prompt to paste:

\`\`\`
Create two new tabs in the spreadsheet I shared with you:
"Usage Log" and "Banned List".

Usage Log columns: clip_name, source_url_or_path, used_in_video,
cut_or_seconds, date, status (draft, approved, or published).
Every time a clip is picked for a video, add a row here. Prefer
clips that have never been used, then the least recently used.
Set aside clips already in a video that hasn't been posted yet,
clips used in the last 4 videos, and clips used in the last 60
days.

Banned List columns: item, type (file, outfit, setting, other),
reason, date_added. Anything on this list, or any other window
of a banned file, must never be used again.
\`\`\`

From here, when you want to retire something, just tell the bot:

\`\`\`
Never use this clip again, in this video or any future video:
[paste the file name, the link, or the file path]. Add it to
the banned list, and tell me what you recorded.
\`\`\`

Want these two tabs and the full video walkthrough already built for you, instead of setting them up from scratch? They're inside Disgustingly Paid. Check it out here: [Join here](${SKOOL_URL})

## Step 6. Let the bot pick a clip for every line of the script

Once the index exists, the bot doesn't rewatch 1,836 videos to start an edit. It reads the script, searches the spreadsheet, and pulls only the clips it wants.

Prompt to paste:

\`\`\`
A new script is ready. The video is [regular / sponsored].
The locked script (and line timings, if we have them) is here:
[paste the script or a link]

Search the footage index and pick one strong clip for each
line. Then pull only those clips from [your footage tool],
one at a time.

Rules:
- The picture must match what the line is actually about.
  Use real footage of that thing, not a stand-in
- Each shot 2 seconds or less. If a line is longer, split it
  into two shots
- One different source clip per cut. No source more than twice
  in this video
- Same outfit plus same location counts as one look. Spread
  days, outfits, places, and activities
- Prefer clips that have never been used, then the least
  recently used. Skip clips in any unposted video, in the
  last 4 videos, or in the last 60 days
- I should be on camera in at least 60% of the cuts. Hands-only
  is fine for real typing. Never end on a shot without me
- Eye-level, flattering frames only. No low, up-the-chin angles
- Leave room for captions so text does not cover my face or
  hair, and so text can sit below the top of the frame where
  the app buttons are
- For files longer than 8 seconds, do not use the first or last
  3 seconds, or any setup or stop moments
- Honor the banned list and the folder rules I already gave you
- If I named a specific clip, use that clip

For each pick, give me: the line, the file name, the link or
file path, the exact seconds, whether I am on camera, the look
(outfit and place), and any flags. Then add the locked list
to the usage log as a draft.
\`\`\`

## A simple way to think about the whole flow

1. Give your bot access to your footage by hand, once. Everything after this is a prompt.
2. Hand it your rules and let it map every folder before it downloads or copies anything.
3. Hand it the index prompt. It reviews real frames, about one frame per second, and writes one spreadsheet row per video with a second-by-second timeline.
4. Hand it the coverage-check prompt until the counts match.
5. Hand it the usage log and banned list prompts, and keep updating the bot when you approve or retire a shot.
6. For each new script, hand it the pick-a-clip prompt and let it pull only what it needs.

That's the system behind Episode 1. Once the index is in place, the bot can grab a clip for every line of the script, and the videos stay more engaging, more fun, and more unique.

If you correct the bot, ask it to save the lesson so the next video starts where this one ended.

This is a written tutorial for doing this yourself. The full video tutorial and the Scout plugin itself are in my Skool community. Check it out here: [Join Disgustingly Paid on Skool](${SKOOL_URL})`;

async function main() {
  const existing = await prisma.blogPost.findUnique({ where: { slug: SLUG } });

  if (!existing) {
    throw new Error('Post not found');
  }

  const post = await prisma.blogPost.update({
    where: { slug: SLUG },
    data: { content },
  });

  console.log('Updated:', post.slug);
}

main().finally(() => prisma.$disconnect());
