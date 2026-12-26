# PickyBits User Guide

## Inspect and edit binary files on Mac and iPad

# Part I — Getting started

# Chapter 1: Meet PickyBits

PickyBits is a hex editor and binary analyzer. It shows the bytes of any file, lets you change them, and uses *grammars* to explain what they mean. It can also search, compare, hash and scan what you open.

## What you need

- A Mac with macOS 14 or later, or an iPad with iPadOS 17 or later.

PickyBits's menus and buttons are in English.

## Words used in this guide

| Word | Meaning |
| --- | --- |
| **Offset** | The position of a byte, counted from 0 at the start of the file |
| **Grammar** | A description of a file format that PickyBits uses to build a structure tree |
| **Inspector** | The side panel with seven tabs: **Value**, **Search**, **Histogram**, **Hashes**, **Rules**, **Preview** and **Bookmarks** |
| **Structure pane** | The panel under the bytes that shows the tree |

# Chapter 2: Open, create and save files

## Open a file

Choose **Open File…** on the start screen, or **File ▸ Open…** on the Mac. PickyBits can open any kind of file.

## Create a file

Choose **New Document**, or **File ▸ New**, then switch to **Insert** and start typing.

## Work with several files

The file name in the toolbar pulls down the list of open documents. Choose one to switch to it, or use the cross beside it to close it. An orange dot marks unsaved changes. You can also press `⇧⌘O`, or move between documents with `⇧⌘[` and `⇧⌘]`.

## Save

- **Save** (`⌘S`) writes your changes to the file.
- **Save As…** (`⇧⌘S`) writes a new file and continues working in it.

PickyBits asks before closing a document with unsaved changes.

## After a crash

Unsaved edits are recorded as you work. If PickyBits quits before you save, it offers to **Recover** them the next time it opens, along with their bookmarks. It does not reapply edits to a file that has since changed on disk.

## Import encoded text

You can also open the bytes that a text file stands for. See [Copy, export and print](/pickybits/guide/20-copy-import-export-and-print.html).

# Chapter 3: Find your way around

## The window

| Area | What it is for |
| --- | --- |
| Toolbar | Text encoding, unit size, byte order, bytes per row, **Overwrite** or **Insert**, and more tools |
| Hex view | Offsets, byte values and the text column |
| Structure pane | The tree a grammar makes of the file (`⇧⌘P`) |
| Inspector | Tools for the bytes, one to a tab (`⌥⌘I`) |
| Change bar | How many unsaved changes there are, with buttons to step through and undo them. It appears once you edit |
| Status strip | Start, end, length and first bytes of the selection, and the file size |

When the toolbar is short of room, some buttons move into the overflow menu at its end.

## The inspector's tabs

The tabs are icons; point at one on the Mac to see its name.

| Tab | What it is for |
| --- | --- |
| **Value** | The bytes at the cursor as numbers, text, dates and more |
| **Search** | Find and replace |
| **Histogram** | Byte frequencies and entropy |
| **Hashes** | Checksums and digests |
| **Rules** | YARA rule scanning |
| **Preview** | The bytes as a picture, sound or map |
| **Bookmarks** | Places you have marked |

## The More menu

The toolbar's **More** menu holds commands for the open document, such as **Undo**, **Fill Selection…**, **Copy As**, **Import…**, **Print…** and **Compare Files…**. On iPad it is also the way to **Themes…** and **Support…**.

# Part II — Reading and editing bytes

# Chapter 4: Read the hex view

## Columns

The left column is the offset in hexadecimal. The middle holds the byte values, and the right column shows the same bytes as text. Bytes with no printable character appear as a dot.

## Unit size and byte order

Choose **Byte**, **Word (2)**, **DWord (4)** or **QWord (8)** to group bytes into larger values, and **Little-endian** or **Big-endian** to set their order. This changes only what you see, never the file. The text column stays byte based.

## Bytes per row

Choose 8, 16, 24 or 32 bytes per row, or **Auto-fit**.

## Select

Click or tap a byte, then drag to extend. On iPad, touch and hold before dragging. With a keyboard, hold `⇧` while moving. `Tab` moves between the hex and text columns.

# Chapter 5: Edit bytes

## Overwrite or insert

In **Overwrite** mode, typing replaces bytes. In **Insert** mode, typing adds bytes and moves the rest along. Switch with the control in the toolbar or with `⌘I`.

## Type

In the hex column, type hexadecimal digits. In the text column, type text; it is written in the chosen encoding.

## Delete

In **Insert** mode, deleting removes bytes. In **Overwrite** mode, deleting a single byte sets it to zero. Deleting a selection of several bytes removes them.

## Paste

Text made of pairs of hexadecimal digits is pasted as those bytes. Other text is pasted in the current encoding.

## Fill a selection

Select several bytes and choose **Fill Selection…** from the **Edit** menu or the **More** menu. Fill them with a pattern of **Hex** bytes or **Text**, repeated as often as needed, or with **Random** bytes. The file's length does not change.

## Undo

Use `⌘Z` and `⇧⌘Z`.

## The iPad keypad

The hex keypad has the digits, delete keys and arrows. **Select** makes the arrows extend the selection. Show or hide it with the **Keypad** button.

# Chapter 6: Review and undo changes

## See what changed

Until you save, PickyBits marks what is different from the saved file. Changed and inserted bytes are boxed in red, and their row's offset is marked. A red bar shows where bytes were removed. In the structure pane, a pencil marks a changed field, which also shows the value it **was**.

## The change bar

The bar above the status strip counts your changes.

1. Use the up and down arrows to go from one change to the next.
2. Read what the selected bytes were, or that they were inserted or removed.
3. Choose **Revert** to put back the saved bytes there, or **Revert All** to put back every one.

To put back a single field, choose **Revert to Saved** from its context menu in the structure pane.

# Chapter 7: Inspect values

Open the inspector and choose **Value**. It shows the bytes at the cursor in every form that fits.

| Group | Forms |
| --- | --- |
| Integers | Signed and unsigned, 8, 16, 24, 32, 48 and 64 bits, and the bits of the first byte |
| Floating point | `Float16`, `Float32` and `Float64` |
| Variable length | `ULEB128` and `SLEB128` |
| Text | ASCII, UTF-8 and UTF-16 characters, and a C string |
| Date and time | Unix time in 32 or 64 bits, Windows `FILETIME`, and DOS date and time |
| Identifiers and colour | GUID, `RGBA8` and `RGB565`, with a color swatch |

## Change how bytes are read

1. Choose the **Byte order**.
2. Choose **Show as** to use hex, unsigned, signed, octal or binary in the hex view.
3. With a unit of 4 or 8 bytes, turn on **Float** to show the hex view as floating-point numbers.
4. Turn on **Invert bits** to read data that is stored with every bit flipped.

## Change a value

Edit an integer, `Float32` or `Float64` field and press Return. The new value overwrites the bytes at the cursor. The other forms are for reading only.

# Chapter 8: Text encodings

## Choose an encoding

Use the encoding menu in the toolbar. PickyBits offers ASCII, ISO 8859-1 and 8859-2, Windows 1250, 1251 and 1252, Mac OS Roman, UTF-8, UTF-16 (little and big endian), Shift JIS and EUC-JP.

## Character tables

Some files, such as game data, use their own characters. A character table, a `.tbl` file, says which text each byte or run of bytes stands for.

1. Choose **Character Tables…** from the **File** menu or the **More** menu.
2. Choose **Add Table…** and pick the file. It is put to use at once.

A table has one entry on each line.

| Line | Meaning |
| --- | --- |
| `41=A` | The byte 41 reads as A |
| `8001=the` | Two bytes read as a word |
| `*FE` | A line break |
| `/FF` | The end of a string |

Your tables join the encodings in the text column, search and **Compare Code Pages**. PickyBits keeps a copy of each, which you can delete from the same window.

## Compare code pages

If text looks wrong, select some of it and choose **Compare Code Pages…** from the **Analyze** menu or the toolbar's **More** menu. The same bytes are shown under every encoding. Choose **Use** beside the one that reads correctly.

# Part III — Finding and analyzing

# Chapter 9: Search and replace

## Search

Press `⌘F`, or open the inspector's **Search** tab, and pick a kind of search.

| Kind | What you enter |
| --- | --- |
| **Text** | Words, an encoding, and whether case matters, or a regular expression |
| **Number** | A value or a range, its type, size and byte order |
| **Mask** | Hex bytes, where `?` stands for half a byte and `??` for a whole one |
| **Strings** | An encoding and a minimum length |

Turn on **Selection only** to limit the search. Move between matches with `⌘G` and `⇧⌘G`, or choose one in the list.

## Regular expressions

Turn on **Regular expression** in a text search. The expression matches bytes: `.` is any byte, and `\xFF` is the byte FF. A very long match, over 4,096 bytes, may be cut short.

## Ranges of numbers

In a number search, enter the lowest value and then the highest under **Up to**. Turn on **Aligned to size only** to look only at offsets that are a multiple of the number's size.

## Replace

1. Search by **Text**, **Number** or **Mask**.
2. Enter the new content under **Replace with**.
3. Choose **Replace** for one match at a time, or **Replace All**.

With a regular expression, `$1` in the replacement stands for what the first group matched. A replacement of a different length changes the size of the file. One `⌘Z` undoes a whole **Replace All**.

## Go to a position

Press `⌘L` and enter one of these.

| Entry | Goes to |
| --- | --- |
| `0x1F` or `1Fh` | That hexadecimal offset |
| `255` | That decimal offset |
| `+16` | 16 bytes after the cursor |
| `-4` | 4 bytes before the end of the file |

# Chapter 10: Bookmarks

A bookmark names a place in a file and highlights it in color.

## Add one

Select the bytes and press `⌘D`, or open the inspector's **Bookmarks** tab and choose **Bookmark Selection**.

## Use them

- Choose a bookmark in the list to select its bytes.
- Move between bookmarks with `⌥⌘]` and `⌥⌘[`.
- From a bookmark's options, choose **Edit…** to give it a name, a comment and a color, or **Delete**.

Bookmarks move with their bytes when you insert or delete before them.

## Where they are kept

PickyBits keeps bookmarks on your device, not inside the file, and finds them again by the file's location. A file that you move, rename or copy to another device does not bring them along. Bookmarks changed while a file has unsaved edits are kept when you save it.

# Chapter 11: Histogram and entropy

Press `⇧⌘H`, or open the inspector's **Histogram** tab. Choose **Whole file** or **Selection**, then a view.

## Frequency

This view counts how often each byte value occurs.

- **Log scale** makes rare values visible.
- **Absent values** also lists values that never occur.
- The summary gives the number of bytes, distinct values, entropy and the most common value.
- **Mute** leaves a value, often `0x00`, out of the chart so that the others can be seen. **Unmute All** brings them back.

Choose **Find This Byte** from a row's context menu to search for it.

## Along file

This view draws two graphs from the start of the file to its end: entropy, and the share of zero, text, control and high bytes. Orange stretches look compressed or encrypted. Select a point on a graph to read its values, then **Show in Editor** to select those bytes. Likely compressed or encrypted ranges are also listed under the graphs.

# Chapter 12: Hashes and checksums

Open the inspector's **Hashes** tab. It works on the selection, or on the whole file when you have not selected several bytes.

| Kind | Values |
| --- | --- |
| CRC | CRC-8, CRC-16 (ARC, CCITT-FALSE, MODBUS and XMODEM), CRC-32 and CRC-32C |
| Checksum | Adler-32 |
| Digest | MD5, SHA-1, SHA-256, SHA-384 and SHA-512 |

Use the button beside a value to copy it.

## A CRC of your own

Turn on **Include a custom CRC**, then set its width (8, 16 or 32 bits), polynomial, initial value, final XOR and whether it is reflected.

> MD5 and SHA-1 are fine for spotting accidental damage, but not for showing that nobody has tampered with a file.

# Chapter 13: Scan with YARA rules

YARA rules describe patterns to look for, and when they add up to a match.

## Add rules and scan

1. Open the inspector's **Rules** tab.
2. Choose **Add Rules…** and pick a rule file.
3. Choose **Scan File**.

Each rule that matches is listed with its file and tags. Open it to see where its strings were found, and choose one to select it. The matches are highlighted in the hex view while the tab is shown. Results are cleared when you edit the file, so scan again.

## What is supported

PickyBits reads the common core of the language with its own reader. Modules such as `pe`, `include`, `xor` and `base64` strings, text operators and wide regular expressions are not supported. A rule that needs one of these is listed under **Not run**, with the line and the reason.

A rule file can be up to 4 MB. PickyBits keeps a copy of each on your device, which you can delete from the tab.

> A match means that a pattern is present, not that a file is harmful, and no match does not mean that it is safe.

# Chapter 14: Preview images, sound and maps

The inspector's **Preview** tab shows what bytes look or sound like. It reads the selection, or the file from the cursor on.

## Images and sound

Choose **Image or Sound**, and put the cursor on the first byte of one. This also finds a picture or recording stored inside a larger file.

| Kind | Formats |
| --- | --- |
| Images | PNG, JPEG, GIF, TIFF, BMP, ICO, WebP and HEIF |
| Sound | WAV, AIFF, FLAC, CAF, M4A and MP3 |

## Raw pixels

Choose **Raw Pixels** for picture data with no header. Pick the pixel format (1-bit, greyscale, RGB565, RGB, BGR, RGBA or BGRA) and change the **Width** until the picture lines up.

## Map

Choose **Map** to read a latitude and longitude. Set how they are stored (`Float32` or `Float64` degrees, degrees times 10,000,000, or semicircles), their byte order and their order.

> **Show Map** loads the map from Apple, which receives the area shown. Nothing is sent before you choose it.

# Chapter 15: Compare files

## Start

Choose **Compare Files…** from the **Analyze** menu or the **More** menu, then pick what to set beside this file:

- a file you choose;
- the saved version of this file, when you have unsaved changes; or
- another open document.

## Read the result

The two files are shown side by side, with inserted and removed bytes lined up.

| Color | Meaning |
| --- | --- |
| Orange | The byte differs |
| Red | Only in the first file |
| Green | Only in the second file |

Move between differences with `⌥↑` and `⌥↓`. **Show in Editor** selects the current one in this file. Comparing does not change either file.

PickyBits lists up to 10,000 differences. A very long insertion or removal, of about a megabyte or more, can show as one changed stretch.

# Part IV — Structure and grammars

# Chapter 16: Read a file's structure

## Show the tree

Choose **Structure** in the toolbar, or **Analyze ▸ Show Structure**. PickyBits picks a grammar from the file's signature or extension. To choose another, or **None**, use the grammar menu at the top of the pane.

## Built-in grammars

| Kind | Formats |
| --- | --- |
| Images and textures | PNG, JPEG, GIF, BMP, TIFF, WebP, ICO, TGA, QOI, DDS, KTX, KTX2 |
| Audio and video | MP4 and QuickTime, Matroska and WebM, AVI, WAV, AIFF, CAF, FLAC, Ogg, AAC, AC-3, AU, MIDI, MPEG-TS, H.264 |
| Programs | Mach-O, ELF, PE, COFF, WebAssembly |
| Archives | ZIP, TAR |
| Data | SQLite databases and journals, dBASE, shapefiles |
| Captures and protocols | PCAP, PCAPNG, snoop, BTSnoop, ERF, Network Monitor, DNS, DHCP, TLS, HTTP/2 |

A grammar describes layout. Compressed or coded data appears as raw bytes, and some variants of a format are not followed.

## Use the tree

Select a row to outline and select its bytes, or click a byte to find its row. The arrow keys move through the tree. **Colors** tints the hex view by structure. **Auto** reads the file again after you edit.

## Edit a field

Double-click a value, or select its row and choose **Edit Value…**. Type the new value; PickyBits shows the bytes it will write, and **Write** puts them in the file. A field keeps its size, so nothing after it moves. Numbers can be entered in decimal, or with `0x`, `0o` or `0b`. Not every field can be edited.

## Problems

A warning triangle marks a value that does not fit the format. Choose the count of **issues** at the top of the pane to list what is wrong and where, then choose one to go to it.

# Chapter 17: Make your own grammar

## Start

Choose **New Grammar** from the grammar menu, then **Blank…** or a template. To change a built-in grammar, choose **Edit a Copy**.

## Build it

The editor has an outline of structures and elements, the settings for the selected item, and a preview. The preview reads the open document, or a test file you choose.

1. Add structures and elements.
2. Set each element's type, length, byte order, display and color.
3. Add conditions, repeats and required values where the format needs them.
4. Choose **Save** to keep the grammar and use it.

## Turn automatic choice off

To stop PickyBits picking a grammar by itself, choose **Never Choose … Automatically** from the grammar menu.

## Share it

Choose **Export** to save a `.pbgrammar` file. Opening such a file adds it to your grammars.

A grammar saved with a test file keeps a copy of that file's bytes on your device.

# Part V — Captures and live streams

# Chapter 18: Work with network captures

Open a PCAP or PCAPNG file and show the structure pane. Large captures are grouped into pages that are read when you open them.

Put the cursor in a packet, then choose a command from the **Analyze** menu or the toolbar's **More** menu.

| Command | What opens in a new document |
| --- | --- |
| **Open TCP Stream** | What that packet's sender sent on the connection, in order |
| **Open Reassembled Datagram** | The whole IP datagram the packet is a fragment of |
| **Open QUIC Handshake** | The TLS hello that side sent, if the client's first initial packet was captured |

PickyBits decrypts only QUIC initial packets, whose keys can be worked out from the capture itself.

# Chapter 19: Receive a live stream on Mac

1. Choose **File ▸ New Live Stream** (`⌥⌘N`).
2. Choose **Show Command…** and copy a command.
3. Run it in Terminal.

For example, a capture looks like this.

```sh
tcpdump -i en0 -U -w - | pbstream --connect 127.0.0.1:PORT --token TOKEN --type pcap
```

Use the command PickyBits shows, which has the real port, token and path to `pbstream`, the helper inside the app. Capturing with `tcpdump` usually needs administrator rights. Capture only traffic you are allowed to see.

While bytes arrive the document is read-only. **Follow Tail** keeps the newest bytes in view, **Pause** freezes the display and **Stop** ends the stream. Afterwards you can edit and save it.

PickyBits listens only on your own Mac. The token works once and expires after 10 minutes.

# Part VI — Output, settings and help

# Chapter 20: Copy, import, export and print

## Copy

`⌘C` copies the selection as hex and `⇧⌘C` as text. **Copy As** offers these forms of a selection.

| Kind | Forms |
| --- | --- |
| Plain | Hex, text, hex dump |
| Source code | C array, Swift array, Python bytes, Rust array |
| Encoded | Base64, Intel HEX, Motorola S-Record |

C, Swift and Rust arrays use the unit size and byte order you are viewing. A copy can be up to 16 MiB.

## Import

Choose **Import…** and pick an Intel HEX, S-record or Base64 file. The bytes it stands for open in a new document. If the data starts at an address other than 0, PickyBits tells you which. Gaps between records read as FF.

## Apply an IPS patch

With the file to patch open, choose **Apply IPS Patch…** from the **File** menu or the **More** menu. The patch is one step, so `⌘Z` takes it all back. Nothing is written to disk until you save.

## Export

**Save Selection As…** writes the selected bytes to a new file. **Export Hex Dump…** writes a text listing.

## Print

**Print…** (`⌘P`) prints the selection, or the whole document when nothing is selected, up to 1 MiB.

# Chapter 21: Themes

On the Mac, choose a theme from **View ▸ Theme**, or open **Manage Themes…**. On iPad, choose **Themes…** from the **More** menu.

Built-in themes are read-only. Duplicate one to change its colors, or make a new one. Themes can be imported and exported as JSON files.

# Chapter 22: Privacy and stored data

PickyBits does not send your files or anything about them to Pluria Labs by itself. A bug report holds only what you choose to put in it, and it is public. PickyBits keeps these on your device:

- records of unsaved edits, so they can be recovered;
- your grammars, their test files, and your themes;
- your bookmarks, and the character table and YARA rule files you add;
- settings such as the chosen theme;
- a diagnostic log, crash reports and the bug reports you follow.

If you select **Show Map** in the Preview tab, the map is loaded from Apple, which receives the area shown. Nothing is sent before you select it.

Saving a document or discarding its changes removes its recovery record. Read the [privacy policy](/pickybits/privacy.html) for details.

# Chapter 23: Get help and support PickyBits

On the Mac, these are in the **Help** menu and in **PickyBits ▸ Settings**. On iPad, choose **Support…** from the **More** menu.

## Report a bug

1. Choose **Report a Bug…**.
2. PickyBits may offer to record the problem first. If you accept, repeat what went wrong, then open **Support** and choose **Finish Bug Report…**. Recording stops after 30 minutes.
3. Describe the problem. You can add the diagnostic log after reviewing it.
4. Sign in to GitHub with the short code PickyBits shows, and submit the report.

Reports are public. Never include a password, a key, or the contents of a private file or capture. **My Reports** lists what you filed, and PickyBits can notify you when one is answered or closed.

## The diagnostic log

Choose **View Diagnostic Log…** to read, save or clear it. Warnings and errors are always kept. Turn on **Record detailed diagnostic log** for more; it stops after 24 hours. The log stays on your device until you copy, save or submit it.

## Support development

Every PickyBits feature is free. If you want to support its development, there is a monthly subscription that brings three voting credits for each paid month, and single credits you can buy. Apple handles the purchase and the subscription, and **Restore Purchases** brings back what you bought.

## Vote on what comes next

Where voting is available, the roadmap lists what could be built, and you spend credits on what you want. It needs an iCloud account. A vote cannot be taken back. Subscription votes are used first and expire when the paid month ends; bought votes do not expire.

# Chapter 24: Keyboard shortcuts

| Keys | Action |
| --- | --- |
| `⌘N` | New document |
| `⌘O` | Open |
| `⌘S`, `⇧⌘S` | Save, Save As |
| `⌘W` | Close the document (Mac) |
| `⌘P` | Print |
| `⌘Z`, `⇧⌘Z` | Undo, redo |
| `⌘C`, `⇧⌘C` | Copy as hex, copy as text |
| `⌘V`, `⌘A` | Paste, select all |
| `⌘F`, `⌘G`, `⇧⌘G` | Find, next, previous |
| `⌥⌘F` | Find and replace |
| `⌘D` | Add a bookmark |
| `⌥⌘]`, `⌥⌘[` | Next, previous bookmark |
| `⌥↓`, `⌥↑` | Next, previous difference, while comparing files |
| `⌘L` | Go to position |
| `⌘I` | Overwrite or insert |
| `⌥⌘I` | Inspector |
| `⇧⌘P` | Structure pane |
| `⇧⌘H` | Histogram |
| `⇧⌘O` | Open documents |
| `⇧⌘[`, `⇧⌘]` | Previous, next document |
| `⌥⌘N` | New live stream (Mac) |

# Chapter 25: Troubleshoot common problems

## No structure appears

Choose a grammar from the grammar menu. If there is none for the format, make one.

## Text looks wrong

Use **Compare Code Pages…** to find the encoding.

## A preview shows nothing

Put the cursor on the first byte of the image or sound, or use **Raw Pixels**.

## A YARA rule was not run

The **Not run** list gives the line and the reason. The rule may need something PickyBits does not support, such as a module.

## Replace is unavailable

Enter a search and a replacement first. A **Strings** search cannot replace.

## Bookmarks are missing

They are found by the file's location. A file that was moved or renamed has none.

## The file changed on disk

Another app or a sync service changed it. Choose **Keep My Version** to allow your save to replace it, or use **Save As…** to keep both.

## A live stream does not connect

The token works once and expires after 10 minutes. Start a new live stream and copy the new command.

## A grammar file cannot be used

The grammar menu offers **Unreadable Grammar Files** when there are some. Moving them aside keeps them; nothing is deleted.

## Still stuck

See [Support](/pickybits/support.html).
