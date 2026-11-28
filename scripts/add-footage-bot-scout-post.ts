import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';

const adapter = new PrismaLibSQL({
  url: process.env.DATABASE_URL!,
  authToken: process.env.DATABASE_AUTH_TOKEN!,
  intMode: 'number',
});

const prisma = new PrismaClient({ adapter });

const content = `This is the free Scout guide from Morning with Sterling, Episode 1. It's the exact workflow Scout, my footage bot, uses: how the library was opened, how all **1,836** videos were reviewed, how the spreadsheet was built, and how Scout then picks a clip for every line of a script.

You can copy this with your own bot. You don't need a team of bots on day one. Start with one footage bot and this process.

I use [Air](https://air.inc) to store my raw footage. Your clips might live in Air, Google Drive, Dropbox, iCloud or Apple Photos, Frame.io, or a folder on your computer or an external drive. The same steps work in all of them. Keep the index in a spreadsheet you and your bot can both open. [Google Sheets](https://sheets.google.com) is an easy place to do that.

## What you'll have when you're done

1. A footage bot with access to your footage library, signed in as itself where the tool allows that, or working from a folder you've given it. I invited mine into my Air board the same way I'd invite a teammate.
2. A searchable spreadsheet with one row per video. Each row describes what is on screen by the second, so the bot can find a shot without rewatching the whole library.
3. A simple usage log of which clips have already been used, and a banned list of what should never be used again.
4. A repeatable way to match one strong clip to every line of a new script.

## What you need

- A bot you can name and give a job. This one is your footage bot. Mine is called Scout.
- Your footage in one place. Mine is Air. Yours can be Air, Google Drive, Dropbox, iCloud or Apple Photos, Frame.io, or a local folder or hard drive.
- An email address that belongs to the bot or to your AI team, not your personal inbox. You'll use this to share cloud libraries. Some tools can't share a whole library to an email, and a local folder doesn't need one.
- A spreadsheet for the index. Google Sheets works well, because you can filter it and share it with the same email.

Write your rules down before you start. The ones that matter most: which folders the bot should skip, which it should log but never use, whether other people's faces can appear, what to do about logos, and any outfits, rooms, or clips you never want on screen again.

## Step 1. Give the bot access to your footage

The bot should get into your footage library as itself. Don't have it borrow your login.

That's what I did. I invited my AI team's email address to my footage board in Air. Scout then signs in with that account and only sees what I have shared with it.

Do the same with your bot's own email, not mine, when your tool can share that way. Use the method that matches where your footage lives.

**Air.** Open the board that holds your footage. Click the people icon in the top-right corner of the board, labeled Invite to board. Enter the bot's email address. Choose a role that lets it view and download clips. Commenter or Viewer can download, and they can't edit or delete your files. Only give Editor access if you also want it to upload or organize the board. Send the invite, then ask the bot to open Air and sign in with that email. You'll complete the sign-in, and any confirmation code, yourself.

**Google Drive.** Select the footage folder and click Share. Enter the bot's email address, choose Viewer, and click Send or Share. Viewer lets the bot open the files without changing or deleting them. The bot will need a Google Account on that email, or visitor access if your organization allows it, then sign in as itself. If it can see the folder but can't download a clip, check that downloads aren't turned off for viewers on that folder.

**Dropbox.** On dropbox.com, hover over the footage folder and click Share, then Add people. Enter the bot's email, choose can view, not can edit, and click Share. The bot needs a Dropbox account with that verified email so it can join the folder and sign in as itself.

**Frame.io.** Open the project that holds your footage. Click the People icon in the top-right corner, enter the bot's email, choose an access level that lets it view and download, and click Add. The bot must sign in with that same email. Some plans charge for a new project member, so check your plan first. A lighter option is a Share link: select the files or folders, click Share, and turn on the download permission. A Share link covers the media you put in that share, not automatically the whole project.

**iCloud Drive.** The folder has to be in iCloud Drive. Share it, choose Share a Link, set access to People you choose, and set permissions to Can view or download so the bot can get the files without changing them. Send the invitation by Mail to the bot's email, or copy the link and give it to the bot. You can also add the bot later as a participant with its email.

**iCloud Photos or the Apple Photos app.** You usually can't invite a bot email to your whole camera roll the way you share a Drive folder. Use one of these instead:

- Create a Shared Album of the videos you want indexed, then invite the bot's email or share the album link. In Photos, that lives under Collections, then Shared Albums. Albums created in older software versions deliver videos at up to 720p and up to 15 minutes long. Newer versions keep photos and videos at full resolution in their original format.
- Or export or copy the videos into a regular folder, then share that folder through iCloud Drive, Google Drive, or Dropbox, or copy it to the bot's computer.

An iCloud Shared Photo Library is built for sharing a library with up to five other people, and everyone in it can add, edit, and delete. That's usually the wrong fit for a bot.

**A local folder or hard drive.** Copy or upload the footage folder onto the bot's computer, or point the bot at a folder you've already placed there. If the files are on an external drive, copy just that footage folder, not your whole computer. There's no email invite for this option.

If you keep the index in Google Sheets, share that spreadsheet with the bot's email so the bot can read and update it.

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

## Step 2. Tell the bot the rules, then map the library

Don't start downloading or copying videos yet. First, have the bot walk every folder and subfolder, count the videos in each one, and save each clip's own link or file path. Then show you that list and wait.

This is how Scout started. I pointed it at my main Air board and asked it to index every video so edits would no longer depend on me handing over a folder. I also told it:

- Audio doesn't matter. Only log what is visible on screen.
- Skip folders I don't want used as supporting footage, such as talking-head or voiceover boards.
- Some boards can be logged but marked never use, so they aren't rediscovered later.
- After a video is indexed, delete the local copy unless that file is already being used in an edit.
- Download clips in small batches, one at a time. Never download a whole board or a zip. That keeps disk space under control.

If your footage is already on the bot's computer, it can read the files in place, still in small batches. If the files live in a cloud library, it should download one clip at a time, never a whole folder or a zip. Photos can be left out of this index. This sheet is for videos.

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

Wait until you've signed off on the folder list. That's your inventory.

## Step 3. Review every video and build the spreadsheet

Scout's finished index has 1,836 rows: one row per video, 1,836 unique files, each with its own link. Every row has a timeline of what is happening in the clip, and a note about the best few seconds.

### Work in small batches

Work through about 5 to 10 clips at a time, one file at a time. If the files are in a cloud library, download one at a time. If they're already on the bot's computer, open them in place. For each clip:

1. Read the file details: length, resolution, orientation, frame rate, whether it is HDR, when it was shot, and the device, if that information is there.
2. Make a contact sheet: a strip of still frames through the whole clip, about one frame per second. Look at those real frames. For any moment you might actually use, look at a larger frame too. Don't log a clip from the file name or a tiny thumbnail alone.
3. Fill in one spreadsheet row. Put the clip's own link in the source column when your tool has one. For a local file, use the file path.
4. If the bot downloaded a copy from the cloud, delete that local copy, unless it is already being used in a current edit. Don't delete the only copy of a file you placed on the bot's computer.
5. Keep a short resume note: last clip finished, next folder, anything still uncertain.

Even on a high-frame-rate video, Scout is sampling about one frame per second and writing a timeline for each stretch of seconds. A very quick moment between those sampled frames can be missed, so the bot should flag anything it's unsure about.

### One row per video, described by the second

The sheet has one row per video. The second-by-second detail lives inside that row, as a timestamped description. A good actions field looks like this:

**walking 0-4s, sits 4-6s, typing 6-12s**

That's how Scout can later search "typing in a cafe, smiling" and jump to the exact seconds.

### Columns to put in your spreadsheet

Paste this header row into Google Sheets, or any spreadsheet. It's the same set of details Scout logs, written in plain language.

\`\`\`
clip_id, file_name, board_or_folder, source_url, duration_seconds, resolution, orientation, frame_rate, hdr, capture_date, file_size, city_or_trip, specific_location, indoor_or_outdoor, time_of_day, lighting, you_on_screen, how_much_you_are_on_screen, face_clearly_visible, framing, camera_angle, camera_support, outfit, hair, actions_by_the_second, action_tags, items_in_the_shot, logos_or_brands_visible, stranger_faces_visible, mood, smiling_or_looking_at_camera, best_few_seconds, good_closer, setup_or_stop_moments, quality_issues, quality_rating_1_to_5, safe_for_sponsored_videos, usage_rules, content_themes, search_tags, notes, contact_sheet, date_indexed, codec, gps, device, local_copy, also_on_other_boards
\`\`\`

How to fill the judgment columns:

- **actions_by_the_second.** Every action with timestamps, like the example above. **action_tags.** The same actions as searchable words.
- **framing.** Close-up, medium, or wide. **camera_angle.** Eye level, high, or low. Flag low, up-the-chin angles. **camera_support.** Tripod, handheld, or propped.
- **setup_or_stop_moments.** Seconds where you reach for the lens, adjust the phone, or walk back from it. Those moments shouldn't be used in an edit.
- **best_few_seconds.** A steady, sharp, on-subject window, usually 2 to 4 seconds. For clips longer than 8 seconds, skip the first 3 seconds and the last 3 seconds.
- **quality_rating.** 1 to 5, compared with your best-looking clips. Note blur, soft focus, shake, flare, or darkness.
- **good_closer.** Yes if you are on screen, ideally smiling at the camera.
- **mood and smiling_or_looking_at_camera.** This is how the bot later answers a question like "is she happy?" without opening the file.
- **logos_or_brands_visible and stranger_faces_visible.** List them plainly.
- **safe_for_sponsored_videos.** No if other logos or visible stranger faces appear, or if the clip comes from a folder that belongs to a different sponsor.
- **usage_rules.** The folder-level rule, such as "no restriction," "non-sponsored videos only," or "never use."
- **source_url.** The clip's own link in your footage tool, or the file path if the clip is on the bot's computer.
- **also_on_other_boards.** If the same file appears in more than one folder or board, note it so you don't count it twice.

Freeze the header row so it stays visible when you scroll, and turn on filters. That's what makes the sheet searchable.

Prompt to paste:

\`\`\`
Now build the index. Use the folder map I approved.

Work in small batches of 5 to 10 videos. Download or open
one clip at a time, never a whole library or a zip. For each
clip:

1. Read the file details (length, resolution, orientation, frame
   rate, HDR, capture date, device)
2. Make a contact sheet of real frames through the clip, about
   one frame per second, and look at those frames. Do not log
   from the file name or a thumbnail
3. Add one row to the spreadsheet I shared with you, using the
   column list I gave you. The actions field must be a timeline
   with seconds, like "walking 0-4s, sits 4-6s, typing 6-12s".
   Put each clip's own link, or its file path, in the source
   column
4. If you downloaded a copy from the cloud, delete that local
   copy after you log it, unless that file is already being
   used in a current edit. Do not delete the only copy of a
   file I placed on your computer
5. Keep a resume note: last clip done, next folder, anything
   you could not quite see

Show me progress after each batch. If you are unsure about a
face, a logo, an angle, or a moment between frames, flag it
instead of guessing.
\`\`\`

## Step 4. Check the counts before you call it done

After each folder, have the bot compare three numbers: how many videos that folder shows in your footage tool, how many it processed, and how many rows are in the spreadsheet. If those numbers don't match, something was missed.

That check is how Scout caught 40 videos that hadn't been indexed yet, went back, and finished them. After that pass, the sheet had 1,836 rows, every row had its own clip link, there were no duplicate files, and every included board's count matched Air.

Have the bot also fill any blank fields it skipped earlier, and make the usage tags consistent. For example, every "never use" folder should say that in the same way.

Then glance at a few rows yourself. Check that the timelines look specific, the angles are honest, and the "never use" tags are in the right places.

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

## Step 5. Keep a usage log and a banned list

The index tells you what is in a clip. Two smaller lists stop you from using the same shots over and over, or bringing back a clip you already rejected.

### Usage log

Keep a second sheet, a new tab is fine, with one row each time a clip is chosen for a video:

- clip name and link or file path
- which video it was used in
- which cut or seconds were used
- the date
- status: draft, approved, or published

A video stays "approved" until it has actually been posted. Update the log when the cut list is locked, again when you approve the video, and again when it goes live.

When Scout searches for new shots, it prefers clips that have never been used, then the ones used least recently. It also sets aside clips that are already in a video that hasn't been posted yet, clips used in the last 4 videos, and clips used in the last 60 days.

### Banned list

This is a standing do-not-use list, separate from the index. Add:

- a specific file, including any other window of that same file
- an outfit you never want to see again, even under a different file name
- a setting or room you have retired
- anything you called out as unflattering or low quality and don't want back

When you hate a shot, say so clearly. A prompt as simple as this is enough:

\`\`\`
Never use this clip again, in this video or any future video:
[paste the file name, the link, or the file path]. Add it to
the banned list, and tell me what you recorded.
\`\`\`

If you only mean that one file, say so. If you mean the whole outfit, room, or day, say that too.

## Step 6. Pick a clip for every line of the script

Once the index exists, Scout doesn't rewatch 1,836 videos to start an edit. It reads the locked script, and the timed voiceover if you have one, searches the spreadsheet, then pulls only the clips it actually wants to use.

Here are the rules it uses.

**Match the meaning of the line.** If the line is about being asleep, the shot should be you asleep. If it is about a place or a feeling, use a real clip of that thing, not a stand-in. When you name a specific clip, use that clip.

**Keep shots to 2 seconds or less.** In this style of video, no shot stays on screen longer than 2 seconds. If a line runs longer than that, split it across two shots and change the picture. The best-few-seconds window in the index can be 2 to 4 seconds; the cut that appears in the video should still be 2 seconds or less.

**Build in variety, and don't repeat yourself.** Aim for one different source clip per cut. Don't use the same source more than twice in one video. The same outfit in the same place counts as one look, so spread the picks across days, outfits, locations, and activities. Prefer never-used clips, then the least recently used ones, and follow the usage-log window above.

**Be on camera in most of the video.** I aim to be on camera in at least 60% of the cuts. Hands-only shots are fine when they show real typing on a keyboard or phone. Never end a video on a shot that doesn't include me.

**Honor the banned list and the folder rules.** Skip anything on the banned list. Don't open folders you asked the bot to skip. On a regular video, folders you marked non-sponsored only are allowed. On a sponsored video, those folders stay out, and so do other logos unless you pre-approved them.

**Use flattering, eye-level frames, and leave room for text.** Pick shots where your face is clear and the angle is at eye level, not low or up the chin. Skip clips that are mostly fumbling, chewing with a full mouth, or a phone covering your face. Captions shouldn't cover your face or hair. If a clip is so tight that there's no safe place for text, pick a wider one. On-screen text should also stay out of the top of the frame, where the app's username and buttons sit. If text is already below that area, leave it. If it sits in that top area, move it down just enough.

**Trim carefully.** For files longer than 8 seconds, stay out of the first 3 seconds and the last 3 seconds, and out of any setup or stop moments. Check the real frames of the window you plan to use, not just the index description. If a file is HDR, tell the editor so it can be tone-mapped before color work.

When the picks are locked, write them into the usage log. Hand the batch over with a short note for each shot: file name, folder, length, the line it is for, the exact seconds to use, whether you are on camera, and any flags, such as logos, a sign to blur, HDR, or a tight frame.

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

1. Give your bot access to your footage. Invite its email, share a folder or album, or copy files to its computer, then have it sign in as itself where that's possible.
2. Have it map every folder and show you the counts before it downloads or copies anything.
3. Have it review each video from real frames, about one frame per second, and write one spreadsheet row with a second-by-second timeline.
4. Check the counts folder by folder until they match.
5. Keep a usage log and a banned list, and update them every time you approve or retire a shot.
6. For each new script, search the spreadsheet, pick a 2-second shot that matches the line, and pull only what you need.

That's the system behind Episode 1. Once the index is in place, the bot can grab a clip for every line of the script, and the videos stay more engaging, more fun, and more unique.

If you correct the bot, ask it to save the lesson so the next video starts where this one ended.`;

async function main() {
  const slug = 'how-to-build-your-own-footage-bot';

  const data = {
    title: 'How to Build Your Own Footage Bot',
    excerpt:
      'Scout, my footage bot, indexed 1,836 videos by the second so it can pick the right clip for every line of a script without rewatching the library. Here is the exact spreadsheet, rules and prompts to build your own.',
    content,
    author: 'Nyaradzo',
    category: 'Coding',
    tags: JSON.stringify(['AI', 'AI agents', 'automation', 'content creation', 'video editing']),
    featured: false,
  };

  const existing = await prisma.blogPost.findUnique({ where: { slug } });

  if (existing) {
    await prisma.blogPost.update({ where: { slug }, data });
    console.log('Updated:', slug);
  } else {
    const post = await prisma.blogPost.create({ data: { slug, ...data } });
    console.log('Created:', post.slug);
  }
}

main().finally(() => prisma.$disconnect());
