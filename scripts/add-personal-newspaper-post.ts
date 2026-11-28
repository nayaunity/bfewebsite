import { PrismaClient } from '@prisma/client';
import { PrismaLibSQL } from '@prisma/adapter-libsql';

// Default: write to the local SQLite dev DB so the post can be rendered and
// reviewed. Pass --apply (with the production Turso env vars) to publish.
const APPLY = process.argv.includes('--apply');

const prisma = APPLY
  ? new PrismaClient({
      adapter: new PrismaLibSQL({
        url: process.env.DATABASE_URL!,
        authToken: process.env.DATABASE_AUTH_TOKEN!,
        intMode: 'number',
      }),
    })
  : new PrismaClient();

const SKOOL_CTA = `[[Join Disgustingly Paid on Skool|https://www.skool.com/disgustingly-paid/about]]`;

const WAITLIST_URL =
  'https://www.theblackfemaleengineer.com/newspaper-waitlist';

const PI_KIT_URL =
  'https://www.amazon.com/dp/B0CVQTWGBX?linkCode=ssc&tag=nyaradzobere-20&creativeASIN=B0CVQTWGBX&asc_item-id=amzn1.shoppablemedia.v1.collage.e1ad1c75-5461-45fa-b7ee-1248a34e6c84&ref_=aipsfphoto_asin&th=1';
const PRINTER_URL =
  'https://www.amazon.com/dp/B0C9QLPSFS?linkCode=ssc&tag=onamznyaradzo-20&creativeASIN=B0C9QLPSFS&asc_item-id=amzn1.shoppablemedia.v1.collage.e1ad1c75-5461-45fa-b7ee-1248a34e6c84&ref_=aip_sf_photo_spv_ons_photo_d_asin';

const content = `${SKOOL_CTA}

A beginner-friendly guide to building your own AI-powered newspaper, even if you have never touched a Raspberry Pi.

Is it possible to quit your phone addiction by waking up to a daily newspaper built entirely around your emails, meeting notes, calendar, and personal updates?

I decided to find out.

I'm obsessed with finding ways to use AI to live more in the physical world. And lately, I've been thinking about how ironic it is that we have access to some of the most intelligent technology in human history, yet we're still spending hours mindlessly scrolling.

Imagine waking up, making your coffee, and picking up a newspaper that was written exclusively for you. Your schedule is there. Your priorities are there. The information you need to know before starting your day is there.

No notifications. No endless feeds. No accidentally spending 45 minutes on Instagram before getting out of bed.

So I built a newspaper with exactly one reader: me.

And despite having absolutely no hardware experience, I managed to build my first working prototype with the help of AI.

Here's how you can build yours.

## 01. What you'll need

Good news: **you only need to purchase two things.** Here are the exact products I used. I ordered both from Amazon, and they arrived the next day.

- [CanaKit Raspberry Pi 5 Essentials Starter Kit (4GB RAM)](${PI_KIT_URL})
- [Rongta 80mm Thermal Receipt Printer](${PRINTER_URL})

As an Amazon Associate, I earn from qualifying purchases.

### [CanaKit Raspberry Pi 5 Essentials Starter Kit (4GB RAM)](${PI_KIT_URL})

A Raspberry Pi is essentially a tiny computer. It's going to run our software, communicate with our printer, and make sure our newspaper prints automatically every morning.

I recommend [this specific starter kit](${PI_KIT_URL}) because it includes:

- Raspberry Pi 5 (4GB RAM)
- Protective case
- Active cooling system
- Power supply
- microSD card
- microSD card reader

You don't need to purchase any of these components separately.

[[Get the CanaKit Raspberry Pi 5 starter kit on Amazon|${PI_KIT_URL}]]

### [Rongta 80mm Thermal Receipt Printer](${PRINTER_URL})

This is what will physically print your newspaper.

Thermal printers use heat instead of ink, which means you don't need to purchase ink cartridges. [This particular printer](${PRINTER_URL}) also has an automatic cutter, so your newspaper will be cut for you once it's finished printing.

Mine came with:

- The thermal printer
- Starter thermal paper
- Power supply and power cable
- USB printer cable

[[Get the Rongta 80mm thermal printer on Amazon|${PRINTER_URL}]]

**That's your entire shopping list.**

Everything else we'll use is either included with these two products or is free software. Assuming you already own a computer with a compatible USB port or adapter and have Wi-Fi, you don't need to purchase anything else to get started.

No soldering. No separate monitor. No complicated electronics shopping list.

## 02. Turn AI into your personal hardware tutor

Rather than giving you dozens of technical instructions to follow on your own, I'm going to encourage you to build this the exact same way I did: with AI walking you through the entire process.

I had never assembled a Raspberry Pi before. There was a lot I didn't know:

- How to install its cooling system
- Which direction the memory card was supposed to face
- How to load a thermal printer

Whenever I got confused, I took a picture of my hardware, uploaded it to AI, and asked it to walk me through the next step.

This is one of my favorite ways to use AI: acquiring an entirely new skill by actually doing the thing.

The prompt below already names my exact equipment, the [CanaKit Raspberry Pi 5 starter kit](${PI_KIT_URL}) and the [Rongta 80mm thermal printer](${PRINTER_URL}), so your AI assistant gives you instructions for the hardware in front of you instead of generic advice.

### Copy and paste this prompt into your AI assistant

\`\`\`
Act as my personal hardware tutor and software engineer. I have
absolutely no hardware or coding experience, and I want to build a
personalized miniature newspaper that automatically prints every
morning.

I have purchased the following exact products:

- CanaKit Raspberry Pi 5 Essentials Starter Kit (4GB RAM):
  https://www.amazon.com/dp/B0CVQTWGBX
- Rongta 80mm USB Thermal Receipt Printer with automatic cutter:
  https://www.amazon.com/dp/B0C9QLPSFS

The Raspberry Pi kit includes a case, active cooler, power supply,
microSD card, and card reader. The printer includes its power supply,
USB cable, and starter thermal paper.

I want you to walk me through the entire build, from opening the boxes
to successfully printing my first newspaper and scheduling it to print
automatically every morning.

Here is the build roadmap:

1. Identify all the hardware components.
2. Install the Raspberry Pi's active cooler.
3. Assemble its protective case.
4. Install Raspberry Pi Imager on my computer.
5. Install Raspberry Pi OS Lite (64-bit) onto the microSD card.
6. Configure my hostname as smartprinter, username as printer, local
   time zone, Wi-Fi credentials, and SSH with password authentication.
7. Safely insert the microSD card and power on the Raspberry Pi.
8. Connect to the Raspberry Pi remotely using SSH.
9. Update its operating system.
10. Load the thermal printer's paper and connect its power supply.
11. Print a hardware self-test receipt.
12. Connect the printer to the Raspberry Pi using USB.
13. Identify the printer's USB vendor ID, product ID, and
    communication endpoints.
14. Install Python, python-escpos, Pillow, and the required fonts in a
    virtual environment.
15. Help me install and customize the newspaper code template I will
    provide.
16. Generate a digital preview before printing.
17. Successfully print and automatically cut my first newspaper while
    minimizing paper waste.
18. Schedule automatic daily printing using Cron, with restricted
    printer permissions rather than running my application as an
    administrator.
19. Verify that the entire system works without my laptop being on.

How I want you to teach me:

- Assume I know absolutely nothing about hardware or coding.
- Guide me through one step at a time. Do not overwhelm me with the
  entire tutorial at once.
- Use graphics, diagrams, and visual references whenever helpful.
- Encourage me to upload photographs of my actual hardware and
  screenshots of my computer.
- Base your instructions on my exact equipment, not generic hardware.
- Explain which direction components face, how far they should be
  inserted, and whether resistance, gaps, or clicking sounds are
  normal.
- Tell me exactly what to click, type, connect, or press.
- Give me complete, copy-and-paste-ready Terminal commands and explain
  which computer I should run them on.
- Tell me what successful completion of each step looks like.
- Troubleshoot errors before moving forward. Do not repeatedly
  reinstall software without investigating the underlying cause.
- Never ask me to share passwords, API keys, or other sensitive
  credentials.
- Do not expose my Raspberry Pi directly to the public internet.

Important troubleshooting information:

The creator of this project had difficulty connecting her Raspberry Pi
to her primary Verizon Wi-Fi network. Switching the Raspberry Pi to a
dedicated 2.4 GHz WPA2 IoT network resolved the issue. If I encounter
similar problems, investigate network compatibility and connectivity
before recommending additional hardware or repeatedly reinstalling the
operating system.

The original Rongta printer was detected with USB vendor ID 0x0fe6,
product ID 0x811e, input endpoint 0x81, and output endpoint 0x01.
Verify these values on my actual device before using them.

The newspaper should use a dynamically sized monochrome image instead
of the printer's native fonts, allowing for beautiful editorial
typography and custom layouts. Minimize unnecessary margins and paper
feeding before cutting.

Initially, we will use manually entered newspaper content. Once that
works, help me explore securely connecting live weather, email,
calendar, meeting notes, and other information sources.

Begin by asking me which operating system my computer uses and whether
I have received and unboxed my hardware. Then guide me through the
first step.
\`\`\`

## 03. Design your newspaper

Because I refuse to wake up to something that looks like a CVS receipt, I designed my own miniature newspaper with Claude Design.

I wanted elegant serif typography, traditional editorial dividers, a proper masthead, and sections that actually felt like they belonged in a newspaper.

My newspaper includes:

- A personalized masthead
- Today's date
- The weather
- My daily engagements
- My priorities and to-do list
- An editorial quote

But yours can look completely different.

Give it your own name. Add your own sections. Make it minimal or elaborate. Build something you'd genuinely be excited to pick up every morning.

You can even upload a screenshot of your dream newspaper design to your AI assistant and ask it to modify the code template below to recreate that aesthetic.

## 04. My free newspaper code template

You don't need to write a single line of code from scratch.

Below is a reusable version of the AI-generated Python code from my build. It creates a newspaper-style image, sends it to the thermal printer, and automatically cuts the paper.

Once your AI assistant has walked you through setting up your Raspberry Pi and installing the necessary libraries, copy the entire code template below and give it to your AI assistant.

Ask it to help you install the code, customize your newspaper, generate a preview, and print your first edition.

**You can personalize everything in the CONTENT section without touching the underlying printing logic.**

\`\`\`
from datetime import date
from pathlib import Path
import argparse
from PIL import Image, ImageDraw, ImageFont

# ========================
# CONTENT. PERSONALIZE YOUR NEWSPAPER HERE.
# ========================

TITLE = "The Morning Slip"
SUBTITLE = "A private edition for one reader"
ISSUE_NUMBER = "001"

# Sample content. Replace with your own.
TEMPERATURE = "48°"
WEATHER_HEADLINE = "A beautiful morning awaits."
WEATHER_DETAILS = "High 52° | Low 38°"

ENGAGEMENTS = [
    ("9:00 AM", "Review today's calendar"),
    ("11:00 AM", "Work on my biggest priority"),
    ("1:00 PM", "Lunch and a walk"),
    ("3:00 PM", "Review outstanding decisions"),
]

TASKS = [
    "Respond to important emails",
    "Make progress on my biggest goal",
    "Plan tomorrow's priorities",
    "Spend time away from my phone",
]

QUOTE = "Make room for what matters."
QUOTE_AUTHOR = "THE EDITOR'S NOTE"

# ========================
# PRINTER CONFIGURATION
# Verify these values using your own hardware.
# ========================

USB_VENDOR_ID = 0x0fe6
USB_PRODUCT_ID = 0x811e
USB_IN_EP = 0x81
USB_OUT_EP = 0x01

WIDTH = 576
MARGIN = 20

# ========================
# TYPOGRAPHY
# ========================

FONT_DIR = Path("/usr/share/fonts/truetype/dejavu")

def font(filename, size):
    return ImageFont.truetype(
        str(FONT_DIR / filename),
        size
    )

TITLE_FONT = font("DejaVuSerif.ttf", 52)
SUBTITLE_FONT = font("DejaVuSerif-Italic.ttf", 22)
BODY_FONT = font("DejaVuSerif.ttf", 24)
BOLD_FONT = font("DejaVuSerif-Bold.ttf", 24)
SECTION_FONT = font("DejaVuSansMono-Bold.ttf", 21)
META_FONT = font("DejaVuSansMono.ttf", 17)
TEMP_FONT = font("DejaVuSerif.ttf", 66)
QUOTE_FONT = font("DejaVuSerif-Italic.ttf", 24)

# ========================
# NEWSPAPER DESIGN ENGINE
# ========================

image = Image.new("L", (WIDTH, 1024), 255)
draw = ImageDraw.Draw(image)

def ensure_space(bottom):
    global image, draw

    if bottom > image.height:
        expanded = Image.new(
            "L",
            (WIDTH, max(bottom + 100, image.height * 2)),
            255
        )
        expanded.paste(image, (0, 0))
        image = expanded
        draw = ImageDraw.Draw(image)

def text_width(text, selected_font):
    return draw.textlength(text, font=selected_font)

def line_height(selected_font):
    ascent, descent = selected_font.getmetrics()
    return ascent + descent

def wrap(text, selected_font, max_width):
    lines = []

    for paragraph in str(text).split("\\n"):
        current = ""

        for word in paragraph.split():
            candidate = (
                f"{current} {word}" if current else word
            )

            if text_width(candidate, selected_font) <= max_width:
                current = candidate
                continue

            if current:
                lines.append(current)
                current = ""

            # Break unusually long words if necessary.
            for character in word:
                candidate = current + character

                if (
                    current and
                    text_width(candidate, selected_font) > max_width
                ):
                    lines.append(current)
                    current = character
                else:
                    current = candidate

        if current:
            lines.append(current)

    return lines or [""]

def centered(text, y, selected_font, gap=3):
    available = WIDTH - MARGIN * 2

    for line in wrap(text, selected_font, available):
        height = line_height(selected_font)
        ensure_space(y + height)

        draw.text(
            (WIDTH // 2, y),
            line,
            font=selected_font,
            fill=0,
            anchor="mt"
        )

        y += height + gap

    return y

def paragraph(
    text, x, y, selected_font,
    max_width, gap=3
):
    for line in wrap(text, selected_font, max_width):
        height = line_height(selected_font)
        ensure_space(y + height)

        draw.text(
            (x, y),
            line,
            font=selected_font,
            fill=0,
            anchor="lt"
        )

        y += height + gap

    return y

def rule(y, thickness=2):
    ensure_space(y + thickness)

    draw.line(
        (MARGIN, y, WIDTH - MARGIN, y),
        fill=0,
        width=thickness
    )

    return y + 10

def section(title, y):
    return paragraph(
        title,
        MARGIN,
        y,
        SECTION_FONT,
        WIDTH - MARGIN * 2
    ) + 5

# ========================
# BUILD THE NEWSPAPER
# ========================

y = 8

# Masthead
y = centered(TITLE, y, TITLE_FONT)
y = centered(SUBTITLE, y, SUBTITLE_FONT)
y += 5
y = rule(y)
y = rule(y, 1)

# Date and edition
today = date.today()

date_text = (
    f"{today.strftime('%A, %B')} "
    f"{today.day}, {today.year}"
).upper()

y = centered(date_text, y, META_FONT)
y = centered(
    f"NO. {ISSUE_NUMBER}  |  PRIVATE EDITION",
    y,
    META_FONT
)

y = rule(y + 3)
y += 4

# Weather
y = section("THE WEATHER", y)

weather_y = y
temperature_width = text_width(
    TEMPERATURE,
    TEMP_FONT
)

weather_x = int(MARGIN + temperature_width + 20)

if WIDTH - weather_x - MARGIN >= 150:
    ensure_space(y + line_height(TEMP_FONT))

    draw.text(
        (MARGIN, y),
        TEMPERATURE,
        font=TEMP_FONT,
        fill=0,
        anchor="lt"
    )

    weather_y = paragraph(
        WEATHER_HEADLINE,
        weather_x,
        y,
        BOLD_FONT,
        WIDTH - weather_x - MARGIN
    )

    weather_y = paragraph(
        WEATHER_DETAILS,
        weather_x,
        weather_y,
        BODY_FONT,
        WIDTH - weather_x - MARGIN
    )

    y = max(
        y + line_height(TEMP_FONT),
        weather_y
    )
else:
    y = centered(TEMPERATURE, y, TEMP_FONT)
    y = centered(WEATHER_HEADLINE, y, BOLD_FONT)
    y = centered(WEATHER_DETAILS, y, BODY_FONT)

y = rule(y + 7)
y += 4

# Calendar
y = section("THE DAY'S ENGAGEMENTS", y)

time_width = int(max(
    [text_width(t, META_FONT) for t, _ in ENGAGEMENTS]
    or [100]
)) + 18

for time, event in ENGAGEMENTS:
    ensure_space(y + line_height(META_FONT))

    draw.text(
        (MARGIN, y),
        time,
        font=META_FONT,
        fill=0,
        anchor="lt"
    )

    event_y = paragraph(
        event,
        MARGIN + time_width,
        y,
        BODY_FONT,
        WIDTH - MARGIN * 2 - time_width
    )

    y = max(
        event_y,
        y + line_height(META_FONT)
    ) + 4

y = rule(y + 4)
y += 4

# To-do list
y = section("ORDERS OF BUSINESS", y)

for task in TASKS:
    ensure_space(y + 24)

    draw.rectangle(
        (MARGIN, y + 3, MARGIN + 19, y + 22),
        outline=0,
        width=2
    )

    y = paragraph(
        task,
        MARGIN + 34,
        y,
        BODY_FONT,
        WIDTH - MARGIN * 2 - 34
    ) + 4

y = rule(y + 4)
y += 4

# Editorial quote
y = centered(
    f'"{QUOTE}"',
    y,
    QUOTE_FONT
)

y = centered(
    QUOTE_AUTHOR,
    y + 5,
    META_FONT
)

y = rule(y + 5, 1)

# ========================
# REMOVE EXCESS PAPER SPACE
# ========================

# Crop the newspaper to its actual content height.
image = image.crop((0, 0, WIDTH, y + 4))

# Convert to high-contrast monochrome.
image = image.point(
    lambda pixel: 0 if pixel < 160 else 255
).convert("1")

# Save a preview alongside the Python script.
preview_path = (
    Path(__file__).resolve().parent
    / "newspaper_preview.png"
)

image.save(preview_path)

print(f"Newspaper preview saved: {preview_path}")

# ========================
# PRINTING
# ========================

parser = argparse.ArgumentParser(
    description="Generate your personal newspaper."
)

parser.add_argument(
    "--print",
    action="store_true",
    dest="print_newspaper",
    help="Send the newspaper to the physical printer."
)

args = parser.parse_args()

if args.print_newspaper:
    from escpos.printer import Usb

    printer = Usb(
        USB_VENDOR_ID,
        USB_PRODUCT_ID,
        in_ep=USB_IN_EP,
        out_ep=USB_OUT_EP,
        timeout=5000
    )

    try:
        printer.image(
            str(preview_path),
            impl="bitImageRaster"
        )

        # Minimize additional paper before cutting.
        printer.cut(feed=False)

        print("Newspaper print commands sent.")

    finally:
        printer.close()

else:
    print("Preview only. Add --print to print.")
\`\`\`

## 05. Bring your newspaper to life

Once you've successfully printed your first edition, you can have your AI assistant help you schedule it to print automatically every morning.

Your Raspberry Pi is capable of running independently of your laptop, which means your laptop doesn't need to stay open or switched on.

As long as your Raspberry Pi and printer are powered on, connected to each other, and loaded with paper, your newspaper can print at your scheduled time.

Start with manually entered information to make sure everything works.

Then, when you're ready, ask your AI assistant to help you connect your actual information sources:

- Your local weather
- Google Calendar
- Emails
- Meeting notes
- Notion tasks
- News and industry updates
- Personal goals and priorities

Use secure, authorized integrations and only give your software access to the information it actually needs.

The ultimate goal is to have AI work as your own personal newsroom overnight, creating a fresh edition that is physically waiting for you when you wake up.

## Frequently asked questions

### Do I need coding experience?

No. AI can walk you through installing, customizing, and running the code.

### Do I need hardware experience?

No. This was my first hardware build. There is no soldering required.

### Do I need to buy anything besides the two linked products?

Not to recreate my initial build, assuming you already have a computer with a compatible USB connection and Wi-Fi. The [CanaKit Raspberry Pi 5 starter kit](${PI_KIT_URL}) and the [Rongta 80mm thermal printer](${PRINTER_URL}) include the necessary components, cables, memory card, and starter paper.

### Does my laptop need to stay on overnight?

No. That's what the Raspberry Pi is for.

### Does the Raspberry Pi need to stay on?

Yes, if you want it to automatically run your scheduled printing tasks. The printer also needs to be powered on when it's time to print.

### Do I need to buy ink?

No. Thermal printers use heat instead of ink. You'll only need replacement thermal paper for the [Rongta printer](${PRINTER_URL}).

### Will the code automatically read my emails and calendar?

Not yet. This starter template uses manually entered information. Connecting live information sources requires additional software integrations, which you can build with the help of your AI assistant.

### Can I customize the newspaper's design?

Absolutely. Give your AI assistant the code and a screenshot of your desired layout, and ask it to modify the design.

## What's next?

This miniature newspaper is only the beginning.

I'm now working towards a full-sized daily publication, with:

- Multiple pages
- Actual articles
- Photographs
- Editorial columns
- Business intelligence
- A personalized newsroom powered by AI

I want to wake up to something that feels like a legitimate newspaper, except every single story has been selected specifically for me.

Because I don't think the future of AI has to mean spending more time staring at screens.

Maybe it can help us spend less.

### Want your own personalized newspaper without building it yourself?

I am building a version that asks you for no hardware and no code. You pick your sections, connect the sources you want, and your edition prints itself.

Join the waitlist and I will tell you the moment the first editions go out.

[[Join the newspaper waitlist|${WAITLIST_URL}]]

Follow along if you want to use AI to live more and scroll less. I share the builds, the prompts, and the parts that break inside my community.

${SKOOL_CTA}`;

async function main() {
  const slug = 'build-your-own-ai-newspaper';

  const data = {
    title: "I Built a Personal Newspaper to Cure My Phone Addiction. Here's How You Can Too.",
    excerpt:
      'A beginner-friendly guide to building an AI-powered miniature newspaper that prints your calendar, priorities, and weather every morning. Two products, one AI tutor prompt, and the full Python template, with no hardware experience needed.',
    content,
    author: 'Nyaradzo',
    category: 'Coding',
    tags: JSON.stringify([
      'AI',
      'Raspberry Pi',
      'hardware',
      'automation',
      'phone addiction',
      'thermal printer',
    ]),
    featured: false,
  };

  const existing = await prisma.blogPost.findUnique({ where: { slug } });

  console.log(APPLY ? 'Target: PRODUCTION (Turso)' : 'Target: local dev.db');
  console.log('Slug:', slug);
  console.log('Title:', data.title);
  console.log('Category:', data.category, '| tags:', data.tags);
  console.log('Content length:', content.length, 'chars');
  console.log('Action:', existing ? 'update existing post' : 'create new post');

  if (existing) {
    await prisma.blogPost.update({ where: { slug }, data });
    console.log('Updated:', slug);
  } else {
    const post = await prisma.blogPost.create({ data: { slug, ...data } });
    console.log('Created:', post.slug);
  }
}

main().finally(() => prisma.$disconnect());
